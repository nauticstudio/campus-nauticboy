const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')

function load(file, imports) {
  const exports = {}
  const code = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText
  vm.runInNewContext(code, { exports, require: id => {
    assert.ok(id in imports, `Unexpected import: ${id}`)
    return imports[id]
  }, console: { error() {} } })
  return exports
}

function client(results) {
  const calls = []
  return { calls, from(table) {
    const result = results.shift() || { data: [], error: null }
    const query = { then: resolve => Promise.resolve(result).then(resolve) }
    for (const method of ['select', 'eq', 'in', 'order', 'single', 'maybeSingle', 'insert', 'update', 'delete', 'limit']) {
      query[method] = (...args) => { calls.push([table, method, ...args]); return query }
    }
    return query
  } }
}

const manufacturerId = '11111111-1111-1111-1111-111111111111'
function actions(db, denied = false) {
  const paths = []
  return { paths, ...load('src/app/actions/software.ts', {
    'next/cache': { revalidatePath: (...args) => paths.push(args) },
    '@/server/auth/guards': { requireAdmin: async () => {
      if (denied) throw new Error('Forbidden')
      return { admin: db }
    } },
  }) }
}
function productForm(name = 'Total Bundle') {
  const form = new FormData()
  form.set('name', name)
  form.set('manufacturer_id', manufacturerId)
  return form
}

test('duplicate product links to the existing record without overwriting it', async () => {
  const db = client([
    { error: { code: '23505' } },
    { data: { slug: 'total-bundle' } },
    { data: { slug: 'fabfilter' } },
  ])
  const result = await actions(db).createSoftwareProductAction(productForm())
  assert.equal(result.success, false)
  assert.equal(result.redirectUrl, '/software/fabfilter/total-bundle')
  assert.ok(db.calls.some(c => c[1] === 'eq' && c[2] === 'manufacturer_id' && c[3] === manufacturerId))
  assert.ok(!db.calls.some(c => c[1] === 'update'))
})

test('successful creation invalidates the embedded catalog and detail pages', async () => {
  const api = actions(client([{ error: null }]))
  assert.equal((await api.createSoftwareProductAction(productForm())).success, true)
  assert.ok(api.paths.some(p => p[0] === '/academy/plugins'))
  assert.ok(api.paths.some(p => p[0] === '/software/[manufacturerSlug]/[productSlug]' && p[1] === 'page'))
})

test('manufacturer duplicates identify the existing catalog', async () => {
  const db = client([{ error: { code: '23505' } }, { data: { name: 'FabFilter', slug: 'fabfilter' } }])
  const result = await actions(db).createManufacturerAction(productForm('FabFilter'))
  assert.equal(result.success, false)
  assert.equal(result.redirectUrl, '/academy/plugins?manufacturer=fabfilter#catalog-grid')
})

test('empty slugs and unauthorized mutations never insert', async () => {
  for (const [name, denied] of [['!!!', false], ['Total Bundle', true]]) {
    const db = client([])
    assert.equal((await actions(db, denied).createSoftwareProductAction(productForm(name))).success, false)
    assert.equal(db.calls.length, 0)
  }
})

function dataApi(db, allowAdmin = true) {
  return load('src/lib/data/software.ts', {
    '@/lib/supabase/server': { createClient: async () => db },
    '@/server/auth/guards': { requireAdmin: async () => {
      assert.ok(allowAdmin, 'Admin access denied')
      return { admin: db }
    } },
  })
}

test('student catalog explicitly excludes unpublished products', async () => {
  const db = client([])
  await dataApi(db, false).getSoftwareHubData()
  const filter = db.calls.find(c => c[1] === 'in')
  assert.deepEqual(Array.from(filter[3]), [true])
})

test('admin catalog includes unpublished products after checking authorization', async () => {
  const db = client([])
  await dataApi(db).getSoftwareHubData(true)
  const filter = db.calls.find(c => c[1] === 'in')
  assert.deepEqual(Array.from(filter[3]), [true, false])
  await assert.rejects(dataApi(client([]), false).getSoftwareHubData(true))
})

test('database errors are not disguised as an empty catalog', async () => {
  const error = new Error('Database unavailable')
  await assert.rejects(dataApi(client([{ error }])).getSoftwareHubData(), /Database unavailable/)
})

test('deleting a manufacturer with products cannot cascade into data loss', async () => {
  const db = client([{ count: 1, error: null }])
  const result = await actions(db).deleteManufacturerAction(manufacturerId)
  assert.equal(result.success, false)
  assert.ok(!db.calls.some(c => c[1] === 'delete'))
})

test('admin detail can open an unpublished product; students still filter it', async () => {
  for (const admin of [false, true]) {
    const db = client([{ data: { id: manufacturerId } }, { data: { id: 'product' } }, { data: [] }])
    const result = await dataApi(db).getProductEcosystem('fabfilter', 'total-bundle', admin)
    assert.ok(result)
    for (const filter of db.calls.filter(c => c[1] === 'in')) {
      assert.deepEqual(Array.from(filter[3]), admin ? [true, false] : [true])
    }
  }
})

test('product detail does not turn database failures into a 404', async () => {
  await assert.rejects(dataApi(client([{ error: { code: '08006', message: 'Connection failed' } }]))
    .getProductEcosystem('fabfilter', 'total-bundle'))
})

test('suspended administrators cannot obtain the service-role client', async () => {
  for (const status of ['active', 'suspended']) {
    let adminCreated = false
    const db = client([{ data: { role: 'admin', status } }, { data: { role: 'admin', status } }])
    db.auth = { getUser: async () => ({ data: { user: { id: manufacturerId } } }) }
    const guards = load('src/server/auth/guards.ts', {
      'server-only': {},
      react: { cache: fn => fn },
      'next/navigation': { redirect: () => { throw new Error('Redirect') } },
      '@/lib/supabase/server': {
        createClient: async () => db,
        createAdminClient: async () => { adminCreated = true; return {} },
      },
    })
    const result = await guards.checkAdmin()
    assert.equal(result.ok, status === 'active')
    assert.equal(adminCreated, status === 'active')
    if (status !== 'active') await assert.rejects(guards.requireAdmin(), /permisos/)
  }
})

test('upload boundary rejects null bodies, wrong types and negative file sizes', async () => {
  let uploaded = false
  const route = load('src/app/api/upload/session/route.ts', {
    'next/server': { NextResponse: { json: (body, options) => ({ body, status: options?.status || 200 }) } },
    '@/lib/google-drive/files': { createUploadSession: async () => { uploaded = true; return {} } },
    '@/server/auth/guards': { checkAdmin: async () => ({ ok: true }) },
    zod: require('zod'),
  })
  for (const body of [null, [], { fileName: ' ' }, { fileName: 'file', fileSize: -1 }, { fileName: 'file', mimeType: 42 }]) {
    assert.equal((await route.POST({ json: async () => body })).status, 400)
  }
  assert.equal(uploaded, false)
  assert.equal((await route.POST({ json: async () => ({ fileName: 'file', fileSize: 0 }) })).status, 200)
})

test('user role and status actions validate untrusted runtime values', async () => {
  const db = client([])
  const api = load('src/app/actions/users.ts', {
    'next/cache': { revalidatePath() {} },
    '@/server/auth/guards': { checkAdmin: async () => ({ ok: true, admin: db }) },
    zod: require('zod'),
  })
  assert.equal((await api.updateUserRoleAction(manufacturerId, 'owner')).success, false)
  assert.equal((await api.updateUserStatusAction(manufacturerId, 'invalid')).success, false)
  assert.equal((await api.updateUserRoleAction('invalid-id', 'admin')).success, false)
  assert.equal(db.calls.length, 0)
})
