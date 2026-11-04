'use client'

import { useId } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

type PdfResource = {
  title: string
  description: string | null
  thumbnail_url?: string | null
  storage_path?: string | null
  file_name: string
  file_size: number | null
  collection_id?: string | null
}

export function PdfResourceFields({ resource, collectionId, collections }: {
  resource?: PdfResource
  collectionId?: string
  collections: { id: string; name: string }[]
}) {
  const id = useId()
  const link = resource?.storage_path
  const downloadUrl = link ? (link.startsWith('http') ? link : `https://drive.google.com/file/d/${link}/view`) : ''
  const labelClass = 'mb-1.5 block text-[13px] font-medium text-ink-200'

  return (
    <div className="space-y-4">
      {(collectionId || collections.length === 0) && <input type="hidden" name="collection_id" value={collectionId || resource?.collection_id || ''} />}
      <div>
        <label htmlFor={`${id}-title`} className={labelClass}>Título del documento *</label>
        <Input id={`${id}-title`} name="title" defaultValue={resource?.title} required minLength={2} placeholder="Ej. Guía de mezcla y ecualización" />
      </div>
      <div>
        <label htmlFor={`${id}-url`} className={labelClass}>Enlace al PDF *</label>
        <Input id={`${id}-url`} name="download_url" type="url" defaultValue={downloadUrl} required placeholder="https://drive.google.com/file/d/..." aria-describedby={`${id}-help`} />
        <p id={`${id}-help`} className="mt-1.5 text-xs text-ink-400">Enlace de Google Drive o descarga directa del documento. El archivo debe estar en formato PDF.</p>
      </div>
      <div>
        <label htmlFor={`${id}-description`} className={labelClass}>Descripción <span className="text-ink-400">(opcional)</span></label>
        <Textarea id={`${id}-description`} name="description" defaultValue={resource?.description || ''} placeholder="Qué encontrará el alumno en este documento…" />
      </div>
      {!collectionId && collections.length > 0 && (
        <div>
          <label htmlFor={`${id}-collection`} className={labelClass}>Carpeta <span className="text-ink-400">(opcional)</span></label>
          <select id={`${id}-collection`} name="collection_id" defaultValue={resource?.collection_id || ''} className="h-9 w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface-input)] px-3 text-[13px] focus-visible:outline-coral-400">
            <option value="">Sin carpeta</option>
            {collections.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      )}
      <details className="rounded-[10px] border border-[var(--border)] p-3">
        <summary className="cursor-pointer text-[13px] font-medium text-ink-200">Detalles opcionales</summary>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor={`${id}-cover`} className={labelClass}>URL de portada</label>
            <Input id={`${id}-cover`} name="thumbnail_url" type="url" defaultValue={resource?.thumbnail_url || ''} placeholder="https://..." />
          </div>
          <div>
            <label htmlFor={`${id}-filename`} className={labelClass}>Nombre del archivo</label>
            <Input id={`${id}-filename`} name="file_name" defaultValue={resource?.file_name} placeholder="guia-de-mezcla.pdf" pattern=".*\.[pP][dD][fF]" title="El nombre debe terminar en .pdf" />
            <p className="mt-1.5 text-xs text-ink-400">Si lo dejas vacío, se usa el título con la extensión .pdf.</p>
          </div>
          <div>
            <label htmlFor={`${id}-size`} className={labelClass}>Tamaño en MB</label>
            <Input id={`${id}-size`} name="file_size" type="number" min="0" step="any" defaultValue={resource?.file_size != null ? resource.file_size / (1024 * 1024) : ''} placeholder="Ej. 2.5" />
          </div>
        </div>
      </details>
    </div>
  )
}
