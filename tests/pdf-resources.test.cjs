const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { webcrypto } = require('node:crypto')
const vm = require('node:vm')
const ts = require('typescript')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')

function load(file, imports) {
  const exports = {}
  const code = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
  }).outputText
  vm.runInNewContext(code, { exports, URL, crypto: webcrypto, console: { error() {} }, require: id => {
    assert.ok(id in imports, `Unexpected import: ${id}`)
    return imports[id]
  } })
  return exports
}
const categoryId = '11111111-1111-4111-8111-111111111111'
const resourceId = '22222222-2222-4222-8222-222222222222'
function form(overrides = {}) {
  const data = new FormData()
  for (const [k, v] of Object.entries({ mode: 'pdf', title: 'Guía de mezcla Vol. 2', category_id: categoryId, download_url: 'https://drive.google.com/file/d/example/view', ...overrides })) data.set(k, v)
  return data
}
function api(error = null, allowed = true) {
  const calls = []
  const query = { select() { return this }, single: async () => ({ data: { id: resourceId }, error }), eq() { return this } }
  const admin = { from: () => ({
    insert: value => { calls.push(['insert', value]); return query },
    update: value => { calls.push(['update', value]); return query },
  }) }
  return { calls, ...load('src/app/actions/resources.ts', {
    zod: require('zod'),
    'next/cache': { revalidatePath() {} },
    '@/server/auth/guards': { checkAdmin: async () => allowed ? { ok: true, admin } : { ok: false, error: 'Forbidden' } },
    '@/lib/utils/volume': { extractVolumeNumber: () => 2 },
  }) }
}

test('PDF creation stores one document without software, platform or volume defaults', async () => {
  const action = api()
  assert.equal((await action.createUnifiedResourceAction(form({ file_size: '0.5' }))).success, true)
  assert.equal(action.calls.length, 1)
  const row = action.calls[0][1]
  assert.equal(row.file_name, 'Guía de mezcla Vol. 2.pdf')
  assert.equal(row.file_extension, 'pdf')
  assert.equal(row.file_size, 524288)
  assert.equal(row.version, null)
  assert.equal(row.software, null)
  assert.equal(row.storage_path, 'example')
  assert.deepEqual(Array.from(row.tags), ['universal', 'pdf'])
})

test('PDF form rejects invalid URLs, non-PDF names, bad sizes and category IDs before writing', async () => {
  for (const invalid of [{ download_url: 'javascript:alert(1)' }, { file_name: 'plugin.zip' }, { file_size: '-1' }, { file_size: 'Infinity' }, { file_size: 'abc' }, { category_id: 'invalid' }]) {
    const action = api()
    assert.equal((await action.createUnifiedResourceAction(form(invalid))).success, false)
    assert.equal(action.calls.length, 0)
  }
})

test('PDF editing updates the original row and does not modify publication or access', async () => {
  const action = api()
  assert.equal((await action.updateUnifiedResourceAction(form({ universal_id: resourceId, file_name: 'Manual.PDF' }))).success, true)
  assert.equal(action.calls[0][0], 'update')
  assert.equal(action.calls[0][1].file_extension, 'pdf')
  assert.equal(action.calls[0][1].file_size, null)
  assert.ok(!('is_published' in action.calls[0][1]))
  assert.ok(!('is_restricted' in action.calls[0][1]))
  assert.equal((await api().updateUnifiedResourceAction(form())).success, false)
})

test('PDF errors and permissions never report false success', async () => {
  assert.equal((await api(null, false).createUnifiedResourceAction(form())).success, false)
  const result = await api({ code: '23505' }).createUnifiedResourceAction(form())
  assert.equal(result.success, false)
  assert.match(result.error, /ya está cargado/)
})

test('software creation still creates platform installers', async () => {
  const action = api()
  const data = form({ mode: '', mac_download_url: 'https://example.com/mac.dmg', win_download_url: 'https://example.com/win.zip' })
  assert.equal((await action.createUnifiedResourceAction(data)).success, true)
  assert.equal(action.calls.length, 2)
  assert.deepEqual(Array.from(action.calls[0][1].tags), ['macos'])
  assert.deepEqual(Array.from(action.calls[1][1].tags), ['windows'])
})

test('PDF fields expose document inputs and preserve the existing folder', () => {
  const { PdfResourceFields } = load('src/components/admin/PdfResourceFields.tsx', {
    react: React,
    'react/jsx-runtime': require('react/jsx-runtime'),
    '@/components/ui/input': { Input: props => React.createElement('input', props) },
    '@/components/ui/textarea': { Textarea: props => React.createElement('textarea', props) },
  })
  const html = renderToStaticMarkup(React.createElement(PdfResourceFields, { collections: [], resource: {
    title: 'Manual', description: null, file_name: 'Manual.pdf', file_size: 524288, collection_id: categoryId,
  } }))
  for (const name of ['title', 'download_url', 'description', 'file_name', 'file_size']) assert.ok(html.includes(`name="${name}"`))
  assert.ok(html.includes(`name="collection_id" value="${categoryId}"`))
  assert.ok(html.includes('value="0.5"'))
  for (const name of ['software', 'version', 'mac_download_url', 'win_download_url']) assert.ok(!html.includes(`name="${name}"`))
})

test('create and edit dialogs use PDF fields only in the PDF category', () => {
  const passthrough = ({ children }) => React.createElement('div', null, children)
  const dialog = Object.fromEntries(['Dialog', 'DialogContent', 'DialogDescription', 'DialogHeader', 'DialogTitle', 'DialogTrigger', 'DialogFooter'].map(name => [name, passthrough]))
  const imports = {
    react: React,
    'react/jsx-runtime': require('react/jsx-runtime'),
    'lucide-react': require('lucide-react'),
    '@/lib/utils/volume': { extractVolumeNumber: () => null },
    '@/components/ui/dialog': dialog,
    '@/components/ui/input': { Input: props => React.createElement('input', props) },
    '@/components/ui/button': { Button: passthrough },
    '@/app/actions/resources': {},
    '@/components/icons/PlatformLogos': { AppleLogo: passthrough, WindowsLogo: passthrough },
    '@/lib/utils': { formatFileSize: () => '' },
    './PdfResourceFields': { PdfResourceFields: () => React.createElement('p', null, 'PDF_FIELDS') },
  }
  const { InlineCreateResourceModal } = load('src/components/admin/InlineCreateResourceModal.tsx', imports)
  const { InlineEditResourceModal } = load('src/components/admin/InlineEditResourceModal.tsx', imports)
  for (const slug of ['pdfs', 'daws']) {
    const create = renderToStaticMarkup(React.createElement(InlineCreateResourceModal, { categoryId, categoryName: slug, categorySlug: slug }))
    const edit = renderToStaticMarkup(React.createElement(InlineEditResourceModal, { categorySlug: slug, group: { title: 'Manual', software: null, thumbnail_url: null, description: null, category_id: categoryId } }))
    for (const html of [create, edit]) {
      assert.equal(html.includes('PDF_FIELDS'), slug === 'pdfs')
      assert.equal(html.includes('name="mac_download_url"'), slug === 'daws')
    }
  }
})

test('direct PDF downloads with an id query parameter remain external URLs', async () => {
  const action = api()
  const download_url = 'https://example.com/download?id=manual-123'
  assert.equal((await action.createUnifiedResourceAction(form({ download_url }))).success, true)
  assert.equal(action.calls[0][1].storage_path, download_url)
})
