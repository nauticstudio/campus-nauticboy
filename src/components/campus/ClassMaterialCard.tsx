'use client'

import { useState } from 'react'
import {
  Calendar,
  Download,
  ExternalLink,
  FileArchive,
  FileAudio,
  FileCode2,
  FileText,
  Sliders,
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  FolderDown,
  User,
  Sparkles
} from 'lucide-react'
import { NauticCard } from '@/components/ui/nautic-card'
import { formatDate } from '@/lib/date'
import type { ClassMaterial, ClassMaterialFile } from '@/lib/data/class-materials'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ClassMaterialCardProps {
  material: ClassMaterial
  isAdmin?: boolean
  onEdit?: (material: ClassMaterial) => void
  onDelete?: (materialId: string) => void
  onTogglePublish?: (materialId: string, currentPublished: boolean) => void
}

function getFileIcon(type?: string, title?: string) {
  const query = `${type || ''} ${title || ''}`.toLowerCase()
  if (query.includes('als') || query.includes('ableton') || query.includes('flp') || query.includes('project') || query.includes('proyecto')) {
    return FileCode2
  }
  if (query.includes('zip') || query.includes('rar') || query.includes('stems') || query.includes('pack')) {
    return FileArchive
  }
  if (query.includes('wav') || query.includes('mp3') || query.includes('audio') || query.includes('mix') || query.includes('master')) {
    return FileAudio
  }
  if (query.includes('preset') || query.includes('serum') || query.includes('vital') || query.includes('synth')) {
    return Sliders
  }
  return FileText
}

export function ClassMaterialCard({
  material,
  isAdmin = false,
  onEdit,
  onDelete,
  onTogglePublish,
}: ClassMaterialCardProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyUrlToClipboard = (file: ClassMaterialFile) => {
    navigator.clipboard.writeText(file.url)
    setCopiedId(file.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <NauticCard className="relative space-y-5 overflow-hidden p-5 md:p-6 transition-colors duration-150 hover:border-[var(--border-hover)]">
      
      {/* Top Header / Meta */}
      <div className="flex flex-row items-start justify-between gap-3">
        <div className="space-y-2">
          
          {/* Badges / Meta row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] font-medium text-ink-200">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatDate(material.session_date)}</span>
            </span>

            {isAdmin && material.student && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-ink-200">
                <User className="w-3.5 h-3.5 text-coral-400" />
                <span>{material.student.full_name || material.student.email}</span>
              </span>
            )}

            {isAdmin && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                  material.is_published
                    ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
                    : 'border-amber-500/25 bg-amber-500/10 text-amber-200'
                }`}
              >
                {material.is_published ? (
                  <>
                    <Eye className="w-3 h-3" /> Publicado
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3 h-3" /> Borrador
                  </>
                )}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink-50 md:text-[19px]">
            {material.title}
          </h3>
        </div>

        {/* Admin Menu */}
        {isAdmin && (
          <div className="shrink-0 flex items-center">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Opciones del material"
                className="p-2 rounded-xl text-ink-400 hover:text-ink-100 hover:bg-ink-800/80 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-coral-500"
              >
                <MoreVertical className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-48 p-1.5"
              >
                {onEdit && (
                  <DropdownMenuItem
                    onClick={() => onEdit(material)}
                    className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium"
                  >
                    <Pencil className="size-4 text-ink-300" strokeWidth={2} />
                    <span>Editar Material</span>
                  </DropdownMenuItem>
                )}

                {onTogglePublish && (
                  <DropdownMenuItem
                    onClick={() => onTogglePublish(material.id, material.is_published)}
                    className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium"
                  >
                    {material.is_published ? (
                      <>
                        <EyeOff className="w-4 h-4 text-amber-400" />
                        <span>Pasar a Borrador</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 text-emerald-400" />
                        <span>Publicar</span>
                      </>
                    )}
                  </DropdownMenuItem>
                )}

                {onDelete && (
                  <>
                    <DropdownMenuSeparator className="bg-white/[0.08]" />
                    <DropdownMenuItem
                      onClick={() => onDelete(material.id)}
                      className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-rose-400 focus:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Eliminar Material</span>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      {/* Description / Notes if present */}
      {material.description && (
        <div className="space-y-1.5 rounded-[10px] border border-white/[0.06] bg-white/[0.03] p-3.5">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-400">
            <Sparkles className="w-3 h-3" />
            <span>Notas de la sesión y feedback</span>
          </div>
          <p className="text-xs md:text-sm font-normal text-ink-200 leading-relaxed whitespace-pre-line">
            {material.description}
          </p>
        </div>
      )}

      {/* Files List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-400">
          <span className="flex items-center gap-1.5">
            <FolderDown className="w-3.5 h-3.5 text-coral-400" />
            <span>Archivos listos para descargar ({material.files.length})</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {material.files.map((file) => {
            const Icon = getFileIcon(file.file_type, file.title)
            return (
              <div
                key={file.id}
                className="group flex flex-col justify-between gap-3 rounded-[10px] border border-white/[0.06] bg-white/[0.03] p-3.5 transition-colors duration-150 hover:border-white/[0.14] sm:flex-row sm:items-center"
              >
                {/* Left: Icon & details */}
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-white/10 bg-[var(--surface-elevated)] text-coral-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <h4 className="line-clamp-2 text-[13px] font-medium text-ink-50 sm:line-clamp-1">
                      {file.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-400 font-mono">
                      {file.file_type && (
                        <span className="px-2 py-0.5 rounded-md bg-ink-900 border border-ink-800 text-ink-300 font-sans">
                          {file.file_type}
                        </span>
                      )}
                      {file.file_size && (
                        <span className="text-ink-400 font-semibold">{file.file_size}</span>
                      )}
                      {file.note && (
                        <span className="text-ink-300 font-sans italic truncate max-w-xs">
                          {file.note}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Download Actions */}
                <div className="flex items-center gap-2 shrink-0 sm:self-center">
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center justify-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.05] px-3 text-[12px] font-medium text-ink-100 transition-colors duration-150 hover:border-coral-500/40 hover:bg-white/[0.09] hover:text-ink-50 focus-visible:border-coral-500"
                  >
                    <Download className="size-3.5 text-ink-300" strokeWidth={2} />
                    <span>Descargar</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>

    </NauticCard>
  )
}
