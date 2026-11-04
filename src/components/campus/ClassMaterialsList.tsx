'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search,
  Plus,
  PackageOpen,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ClassMaterialCard } from './ClassMaterialCard'
import { ClassMaterialModal } from '@/components/admin/ClassMaterialModal'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import { Reveal } from '@/components/motion/Reveal'
import { NauticCard } from '@/components/ui/nautic-card'
import type { ClassMaterial, StudentOption } from '@/lib/data/class-materials'
import { deleteClassMaterialAction, togglePublishClassMaterialAction } from '@/app/actions/class-materials'
import { toast } from 'sonner'

interface ClassMaterialsListProps {
  initialMaterials: ClassMaterial[]
  students?: StudentOption[]
  isAdmin?: boolean
  showAdminUI?: boolean
}

export function ClassMaterialsList({
  initialMaterials,
  students = [],
  isAdmin = false,
  showAdminUI = false,
}: ClassMaterialsListProps) {
  const router = useRouter()
  const [materials, setMaterials] = useState<ClassMaterial[]>(initialMaterials)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStudentFilter, setSelectedStudentFilter] = useState<string>('all')

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMaterial, setEditingMaterial] = useState<ClassMaterial | null>(null)

  // Keep state in sync if initialMaterials changes
  const handleOpenCreateModal = () => {
    setEditingMaterial(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (material: ClassMaterial) => {
    setEditingMaterial(material)
    setIsModalOpen(true)
  }

  const handleDeleteMaterial = async (id: string) => {
    const confirm = window.confirm('¿Seguro que deseas eliminar este material de clase?')
    if (!confirm) return

    const res = await deleteClassMaterialAction(id)
    if (res.success) {
      toast.success('Material de clase eliminado.')
      setMaterials((prev) => prev.filter((m) => m.id !== id))
      router.refresh()
    } else {
      toast.error(res.error || 'No se pudo eliminar el material.')
    }
  }

  const handleTogglePublish = async (id: string, currentPublished: boolean) => {
    const nextState = !currentPublished
    const res = await togglePublishClassMaterialAction(id, nextState)
    if (res.success) {
      toast.success(nextState ? 'Material publicado.' : 'Material pasado a borrador.')
      setMaterials((prev) =>
        prev.map((m) => (m.id === id ? { ...m, is_published: nextState } : m))
      )
      router.refresh()
    } else {
      toast.error(res.error || 'No se pudo cambiar el estado.')
    }
  }

  // Filter materials
  const filteredMaterials = materials.filter((m) => {
    // Filter by student if admin
    if (showAdminUI && selectedStudentFilter !== 'all' && m.student_id !== selectedStudentFilter) {
      return false
    }

    if (!searchTerm.trim()) return true

    const query = searchTerm.toLowerCase()
    const matchTitle = m.title.toLowerCase().includes(query)
    const matchDesc = (m.description || '').toLowerCase().includes(query)
    const matchStudent = (m.student?.full_name || m.student?.email || '').toLowerCase().includes(query)
    const matchFiles = m.files.some((f) => f.title.toLowerCase().includes(query) || (f.file_type || '').toLowerCase().includes(query))

    return matchTitle || matchDesc || matchStudent || matchFiles
  })

  return (
    <div className="mx-auto mb-20 max-w-6xl space-y-8 p-6 md:p-10 lg:p-12">
      
      {/* Hero Banner */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[var(--highlight),var(--shadow-pop)] md:p-11">
          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-50 md:text-[40px]">
                Material de Clase
              </h1>
              <p className="text-[14px] font-medium leading-relaxed text-ink-300 md:text-[15px]">
                {showAdminUI
                  ? 'Gestiona y aloja proyectos, revisiones y stems para cada alumno tras cada sesión de producción.'
                  : 'Descarga los proyectos, revisiones, stems y recursos trabajados en tus clases particulares para continuar produciendo.'}
              </p>
            </div>

            {/* Quick Action Button for Admin */}
            {showAdminUI && (
              <div className="shrink-0">
                <Button
                  onClick={handleOpenCreateModal}
                  className="gap-2"
                >
                  <Plus className="size-4" strokeWidth={2.2} />
                  <span>Alojar Nuevo Material</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      {/* Filter / Search Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3 sm:flex-row sm:items-center">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ink-400" strokeWidth={2} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por proyecto, nota o archivo..."
            className="h-9 w-full rounded-[10px] border border-[var(--input)] bg-[var(--surface-input)] pl-9 pr-2 text-[12px] font-medium sm:text-[13px] text-ink-100 outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-400 focus:border-ring focus:ring-3 focus:ring-ring/25"
          />
        </div>

        {/* Student Filter (Admin only) */}
        {showAdminUI && students.length > 0 && (
          <div className="flex items-center gap-2">
            <Users className="size-3.5 shrink-0 text-ink-400" strokeWidth={2} />
            <select
              value={selectedStudentFilter}
              onChange={(e) => setSelectedStudentFilter(e.target.value)}
              className="h-9 rounded-[10px] border border-[var(--input)] bg-[var(--surface-input)] px-2.5 text-[13px] font-medium text-ink-200 outline-none transition-colors duration-150 focus:border-ring focus:ring-3 focus:ring-ring/25"
            >
              <option value="all">Todos los alumnos ({materials.length})</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.full_name || s.email}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="shrink-0 text-right font-mono text-[11px] font-medium text-ink-400 tabular-nums">
          {filteredMaterials.length} {filteredMaterials.length === 1 ? 'entrega' : 'entregas'}
        </div>
      </div>

      {/* Materials List */}
      {filteredMaterials.length === 0 ? (
        <NauticCard className="p-12 text-center space-y-4">
          <div className="mx-auto flex size-12 items-center justify-center rounded-[12px] border border-white/10 bg-white/[0.04] text-coral-400">
            <PackageOpen className="w-7 h-7" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink-50">
              {searchTerm || selectedStudentFilter !== 'all'
                ? 'No se encontraron entregas con ese filtro'
                : 'Aún no hay materiales de clase'}
            </h3>
            <p className="text-xs font-medium text-ink-400 leading-relaxed">
              {showAdminUI
                ? 'Comienza alojando el primer proyecto o material para un alumno haciendo clic en "Alojar Nuevo Material".'
                : 'Cuando realices una clase de producción con Nautic, los proyectos, stems y recursos trabajados aparecerán aquí listos para descargar.'}
            </p>
          </div>

          {showAdminUI && (
            <div className="pt-2">
              <Button
                onClick={handleOpenCreateModal}
                size="sm"
              >
                <Plus className="size-3.5 mr-1.5" strokeWidth={2.2} />
                <span>Alojar Primer Material</span>
              </Button>
            </div>
          )}
        </NauticCard>
      ) : (
        <StaggerGroup className="space-y-4">
          {filteredMaterials.map((material) => (
            <StaggerItem key={material.id}>
              <ClassMaterialCard
                material={material}
                isAdmin={showAdminUI}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteMaterial}
                onTogglePublish={handleTogglePublish}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}

      {/* Admin Modal */}
      {showAdminUI && (
        <ClassMaterialModal
          key={`${isModalOpen ? 'open' : 'closed'}-${editingMaterial?.id ?? 'new'}`}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          materialToEdit={editingMaterial}
          students={students}
          onSuccess={() => {
            router.refresh()
          }}
        />
      )}

    </div>
  )
}
