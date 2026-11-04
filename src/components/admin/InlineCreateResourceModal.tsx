'use client'

import { useState } from 'react'
import { Plus, Loader2, Link2, FileText, Folder, FolderArchive, Cpu, ImageIcon, Sparkles, Hash } from 'lucide-react'
import { extractVolumeNumber } from '@/lib/utils/volume'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { PdfResourceFields } from './PdfResourceFields'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { createUnifiedResourceAction } from '@/app/actions/resources'
import { AppleLogo, WindowsLogo } from '@/components/icons/PlatformLogos'

const isUniversalCategory = (slug?: string) => {
  if (!slug) return false
  const s = slug.toLowerCase().trim()
  return ['samples', 'presets', 'plantillas', 'templates', 'librerias', 'loops'].includes(s)
}

export function InlineCreateResourceModal({
  categoryId,
  categoryName,
  categorySlug,
  collectionId,
  collectionName,
  availableCollections = [],
}: {
  categoryId: string
  categoryName: string
  categorySlug?: string
  collectionId?: string
  collectionName?: string
  availableCollections?: { id: string; name: string }[]
}) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [imgError, setImgError] = useState(false)
  const [activeTab, setActiveTab] = useState<'both' | 'macos' | 'windows'>('both')

  const isPdf = ['pdf', 'pdfs'].includes(categorySlug?.toLowerCase().trim() || '')
  const isUniversal = isUniversalCategory(categorySlug)

  // Estados dinámicos para auto-completado de Volumen / Versión
  const [title, setTitle] = useState('')
  const [version, setVersion] = useState(isUniversal ? '1' : '1.0')
  const [userEditedVersion, setUserEditedVersion] = useState(false)
  const [detectedVol, setDetectedVol] = useState<number | null>(null)

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setTitle(val)
    if (isUniversal) {
      const vol = extractVolumeNumber(val)
      setDetectedVol(vol)
      if (!userEditedVersion) {
        if (vol !== null) {
          setVersion(String(vol))
        } else if (!version || version === '1.0') {
          setVersion('1')
        }
      }
    }
  }

  const handleFileNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    if (isUniversal && !userEditedVersion && detectedVol === null) {
      const vol = extractVolumeNumber(val)
      if (vol !== null) {
        setDetectedVol(vol)
        setVersion(String(vol))
      }
    }
  }

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) return
    setError(null)
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    formData.append('category_id', categoryId)
    if (isUniversal) {
      formData.set('mode', 'universal')
    }
    if (isPdf) formData.set('mode', 'pdf')
    if (collectionId) {
      formData.set('collection_id', collectionId)
    }
    let res
    try {
      res = await createUnifiedResourceAction(formData)
    } catch {
      setError('No se pudo guardar. Comprueba la conexión e inténtalo de nuevo.')
      return
    } finally {
      setLoading(false)
    }
    if (res.success) {
      setOpen(false)
      window.location.reload()
    } else {
      setError(res.error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-coral-500 text-primary-foreground font-bold text-xs hover:bg-coral-600 transition-all shadow-[0_4px_16px_rgba(255,98,19,0.35)] active:scale-95 cursor-pointer">
        <Plus className="w-4 h-4" />
        <span>{isPdf ? 'Añadir PDF' : 'Añadir Recurso'}</span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[560px] bg-[var(--surface)] text-ink-100 rounded-[var(--radius)] p-6 border border-white/10 shadow-2xl">
        <form onSubmit={handleCreate}>
          {isUniversal && <input type="hidden" name="mode" value="universal" />}
          {collectionId && <input type="hidden" name="collection_id" value={collectionId} />}

          <DialogHeader className="space-y-2 mb-4">
            <DialogTitle className="text-xl font-bold font-display text-ink-50 flex items-center gap-2">
              <Plus className="w-5 h-5 text-coral-400" />
              {isPdf ? 'Añadir PDF' : `Nuevo Recurso en ${collectionName ? `${collectionName} (${categoryName})` : categoryName}`}
            </DialogTitle>
            <DialogDescription className="text-xs font-medium text-ink-400">
              {isPdf ? (collectionName ? `El documento se añadirá a «${collectionName}».` : 'Añade una guía, un manual o material de lectura con un único enlace al PDF.') : collectionName ? (
                <>Este recurso se agregará directamente dentro de la colección <strong className="text-coral-300">{collectionName}</strong>.</>
              ) : isUniversal ? (
                categorySlug?.toLowerCase() === 'samples'
                  ? 'Sube el sample pack con descarga directa e independiente de sistema operativo o DAW.'
                  : 'Carga el material o recurso con enlace directo independiente de sistema operativo.'
              ) : (
                'Carga el DAW o material una sola vez con soporte para macOS, Windows o ambos.'
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
            {isPdf ? (
              <PdfResourceFields collectionId={collectionId} collections={availableCollections} />
            ) : <>

            {/* General Info Card */}
            <div className="p-3.5 rounded-[12px] bg-[var(--surface-elevated)] border border-white/10 space-y-3">
              {/* Indicador visual destacado de colección pre-asignada */}
              {collectionId && collectionName && (
                <div className="flex items-center gap-2.5 p-2.5 rounded-[10px] bg-coral-500/10 border border-coral-500/30 text-coral-200 text-xs">
                  <Folder className="w-4 h-4 text-coral-400 shrink-0" />
                  <div className="flex-1">
                    <span className="text-[10px] text-coral-400/80 font-bold uppercase tracking-wider block">Carpeta de destino</span>
                    <span className="font-bold text-white text-xs">{collectionName}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-coral-500/20 text-coral-300 px-2 py-0.5 rounded-full font-semibold">
                    Auto-asignado
                  </span>
                </div>
              )}

              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-coral-400" /> Título del Recurso
                </label>
                <Input
                  name="title"
                  value={title}
                  onChange={handleTitleChange}
                  required
                  className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-sm font-semibold"
                  placeholder={isUniversal ? (collectionName ? `Ej. ${collectionName} Essential Pack Vol. 1` : "Ej. Vengeance Essential Clubsound Vol. 1") : "Ej. FL Studio 26 / Ableton Live 12 Suite"}
                />
              </div>

              {/* Selector de Colección si estamos en vista general y existen colecciones */}
              {!collectionId && availableCollections.length > 0 && (
                <div>
                  <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                    <FolderArchive className="w-3.5 h-3.5 text-coral-400" /> Carpeta / Colección (Opcional)
                  </label>
                  <select
                    name="collection_id"
                    className="rounded-[10px] mt-1 bg-[var(--surface)] border border-white/10 text-ink-100 text-xs py-2 px-3 focus:border-coral-500 w-full outline-none transition-colors"
                  >
                    <option value="">(Sin carpeta / Recurso suelto)</option>
                    {availableCollections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5 text-coral-400" /> {isUniversal ? 'Fabricante / Formato' : 'Software / DAW'}
                  </label>
                  <Input
                    name="software"
                    defaultValue={collectionName || ''}
                    className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-xs"
                    placeholder={collectionName || (isUniversal ? "Ej. Vengeance / WAV" : "Ej. FL Studio / Ableton")}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5 text-coral-400" /> Icono / Portada (URL)
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-9 h-9 rounded-[10px] bg-[var(--surface)] border border-white/10 flex items-center justify-center overflow-hidden shrink-0 relative">
                      {thumbnailUrl && !imgError ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumbnailUrl}
                          alt="Preview"
                          className="w-full h-full object-contain p-1"
                          onError={() => setImgError(true)}
                        />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-ink-600" />
                      )}
                    </div>
                    <Input
                      name="thumbnail_url"
                      value={thumbnailUrl}
                      onChange={(e) => {
                        setThumbnailUrl(e.target.value)
                        setImgError(false)
                      }}
                      className="rounded-[10px] bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 font-mono text-[11px]"
                      placeholder="https://iili.io/..."
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Descripción</label>
                <textarea
                  name="description"
                  className="w-full rounded-[10px] border border-white/10 bg-[var(--surface)] text-xs p-2.5 text-ink-100 min-h-[50px] mt-1 focus:outline-none focus:border-coral-500"
                  placeholder="Breve descripción o notas para el alumno..."
                />
              </div>
            </div>

            {/* SECCIÓN DE DESCARGA: MODO UNIVERSAL (SAMPLES, PRESETS, ETC.) */}
            {isUniversal ? (
              <div className="p-4 rounded-[12px] bg-[var(--surface-elevated)] border border-white/10 space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between pb-1 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-coral-500/15 text-coral-400 border border-coral-500/30">
                      <FolderArchive className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-bold text-white tracking-wide">
                      {categorySlug?.toLowerCase() === 'samples' ? 'Paquete de Samples' : 'Archivo de Descarga'}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-coral-300 bg-coral-500/10 px-2.5 py-0.5 rounded-full border border-coral-500/20 uppercase tracking-wider">
                    Multiplataforma (macOS & Windows)
                  </span>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                    <Link2 className="w-3 h-3 text-coral-400" /> Enlace de Google Drive / Descarga Directa
                  </label>
                  <Input
                    name="download_url"
                    type="url"
                    required
                    className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 font-mono text-xs"
                    placeholder="https://drive.google.com/file/d/..."
                  />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                        <Hash className="w-3 h-3 text-coral-400" /> VOL / Edición
                      </label>
                      {detectedVol !== null && (
                        <span className="text-[9px] text-coral-400 font-mono font-bold">
                          ✨ Vol. {detectedVol}
                        </span>
                      )}
                    </div>
                    <Input
                      name="version"
                      value={version}
                      onChange={(e) => {
                        setVersion(e.target.value)
                        setUserEditedVersion(true)
                      }}
                      placeholder="1"
                      className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Tamaño (ej. 1.15 GB)</label>
                    <Input
                      name="file_size"
                      placeholder="1.15 GB"
                      className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Archivo</label>
                    <Input
                      name="file_name"
                      onChange={handleFileNameChange}
                      placeholder={categorySlug?.toLowerCase() === 'samples' ? 'Vengeance_Pack.zip' : 'Material.zip'}
                      className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            ) : (
              /* SECCIÓN DE INSTALADORES: MODO SOFTWARE / DAWS (MAC & WIN) */
              <>
                {/* Platform Selector Tabs */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-bold text-ink-200 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-coral-400" /> Instaladores Disponibles
                  </span>
                  <div className="flex items-center gap-1 bg-[var(--surface-elevated)] p-1 rounded-[10px] border border-white/10 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setActiveTab('both')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        activeTab === 'both' ? 'bg-coral-500 text-primary-foreground font-bold' : 'text-ink-400 hover:text-primary-foreground'
                      }`}
                    >
                      Ambos
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('macos')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                        activeTab === 'macos' ? 'bg-coral-500 text-primary-foreground font-bold' : 'text-ink-400 hover:text-primary-foreground'
                      }`}
                    >
                      <AppleLogo className="w-3 h-3" />
                      <span>Mac</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('windows')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                        activeTab === 'windows' ? 'bg-coral-500 text-primary-foreground font-bold' : 'text-ink-400 hover:text-primary-foreground'
                      }`}
                    >
                      <WindowsLogo className="w-3 h-3" />
                      <span>Win</span>
                    </button>
                  </div>
                </div>

                {/* macOS Installer Section */}
                {(activeTab === 'both' || activeTab === 'macos') && (
                  <div className="p-4 rounded-[12px] bg-[var(--surface-elevated)] border border-white/10 space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between pb-1 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="p-1 rounded-lg bg-white/10 text-white border border-white/20">
                          <AppleLogo className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-bold text-white tracking-wide">
                          Versión Apple macOS
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold text-ink-400 uppercase tracking-wider">
                        {activeTab === 'both' ? 'Opcional si solo hay Windows' : 'Plataforma macOS'}
                      </span>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                        <Link2 className="w-3 h-3 text-coral-400" /> Enlace de Google Drive / Descarga macOS
                      </label>
                      <Input
                        name="mac_download_url"
                        type="url"
                        className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 font-mono text-xs"
                        placeholder="https://drive.google.com/file/d/..."
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Versión Mac</label>
                        <Input
                          name="mac_version"
                          defaultValue="26.1.4.5356"
                          className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Tamaño (ej. 1.15 GB)</label>
                        <Input
                          name="mac_file_size"
                          placeholder="1.15 GB"
                          className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Archivo</label>
                        <Input
                          name="mac_file_name"
                          placeholder="FL_Studio_macOS.dmg"
                          className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-coral-500 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Windows Installer Section */}
                {(activeTab === 'both' || activeTab === 'windows') && (
                  <div className="p-4 rounded-[12px] bg-[#0078D4]/10 border border-[#0078D4]/40 space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between pb-1 border-b border-[#0078D4]/30">
                      <div className="flex items-center gap-2">
                        <span className="p-1 rounded-lg bg-[#0078D4]/25 text-sky-200 border border-[#0078D4]/40">
                          <WindowsLogo className="w-3.5 h-3.5 text-sky-300" />
                        </span>
                        <span className="text-xs font-bold text-sky-100 tracking-wide">
                          Versión Microsoft Windows
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold text-sky-300/70 uppercase tracking-wider">
                        {activeTab === 'both' ? 'Opcional si solo hay Mac' : 'Plataforma Windows'}
                      </span>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider flex items-center gap-1">
                        <Link2 className="w-3 h-3 text-sky-400" /> Enlace de Google Drive / Descarga Windows
                      </label>
                      <Input
                        name="win_download_url"
                        type="url"
                        className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-[#0078D4] font-mono text-xs"
                        placeholder="https://drive.google.com/file/d/..."
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Versión Win</label>
                        <Input
                          name="win_version"
                          defaultValue="26.1.4.5589"
                          className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-[#0078D4] text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Tamaño (ej. 1.04 GB)</label>
                        <Input
                          name="win_file_size"
                          placeholder="1.04 GB"
                          className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-[#0078D4] text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-ink-300 uppercase tracking-wider">Archivo</label>
                        <Input
                          name="win_file_name"
                          placeholder="FL_Studio_WIN.zip"
                          className="rounded-[10px] mt-1 bg-[var(--surface)] border-white/10 text-ink-100 focus:border-[#0078D4] text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
            </>}
          </div>

          {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
          <DialogFooter className="mt-5 gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              className="rounded-[10px] border border-white/10 hover:bg-[var(--surface-elevated)] text-ink-300 h-10 text-xs"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-coral-500 hover:bg-coral-600 text-primary-foreground font-bold rounded-[10px] h-10 px-5 text-xs shadow-lg shadow-coral-500/20"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                  Guardando...
                </>
              ) : (
                isPdf ? 'Publicar PDF' : 'Publicar Recurso'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
