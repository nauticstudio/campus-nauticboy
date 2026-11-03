import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/server'
import { requireUser } from '@/server/auth/guards'
import { BookOpen, Users, Cpu, Download, Shield, FolderDown } from 'lucide-react'
import { getAdminViewMode } from '@/app/actions/view-mode'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import { NauticCardHover } from '@/components/ui/nautic-card'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const { profile } = await requireUser()
  const isAdmin = profile?.role === 'admin'

  let currentViewMode = await getAdminViewMode()
  if (isAdmin && !currentViewMode) currentViewMode = 'admin'
  const showAdminUI = isAdmin && currentViewMode === 'admin'

  // Si no estamos en vista admin, la home del alumno es La Academia (/academy)
  if (!showAdminUI) {
    redirect('/academy')
  }

  // --- ADMIN DASHBOARD ---
  const adminSupabase = await createAdminClient()
  const [uRes, pRes, cRes, iRes, mRes] = await Promise.all([
    adminSupabase.from('profiles').select('id', { count: 'exact', head: true }),
    adminSupabase.from('software_products').select('id', { count: 'exact', head: true }),
    adminSupabase.from('courses').select('id', { count: 'exact', head: true }),
    adminSupabase.from('software_items').select('id', { count: 'exact', head: true }),
    adminSupabase.from('class_materials').select('id', { count: 'exact', head: true }),
  ])
  const adminStats = {
    users: uRes.count || 0,
    products: pRes.count || 0,
    courses: cRes.count || 0,
    items: iRes.count || 0,
    materials: mRes.count || 0,
  }

  return (
    <div className="p-6 md:p-10 lg:p-12 space-y-10 max-w-6xl mx-auto mb-20">
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h1 className="font-display text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink-50 md:text-[40px]">
              Panel de Control
            </h1>
            <p className="text-[15px] font-medium leading-relaxed text-ink-300">
              Vista general del rendimiento y contenido del campus.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-ink-200 shadow-[var(--highlight)]">
            <Shield className="size-3.5 text-coral-400" strokeWidth={2.2} />
            <span>Modo Administrador</span>
          </div>
        </div>
      </Reveal>

      <StaggerGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--border)] shadow-[var(--highlight)] md:grid-cols-5">
        {[
          { label: 'Alumnos', value: adminStats.users, icon: Users },
          { label: 'Cursos', value: adminStats.courses, icon: BookOpen },
          { label: 'Sintetizadores', value: adminStats.products, icon: Cpu },
          { label: 'Expansiones', value: adminStats.items, icon: Download },
          { label: 'Material de Clase', value: adminStats.materials, icon: FolderDown },
        ].map(({ label, value, icon: Icon }, index) => (
          <StaggerItem
            key={label}
            className={`bg-[var(--surface)] ${index === 4 ? 'col-span-2 md:col-span-1' : ''}`}
          >
            <div className="flex h-full flex-col justify-between gap-6 p-5">
              <Icon className="size-4 text-ink-400" strokeWidth={1.8} />
              <div>
                <span className="block font-display text-[28px] font-semibold leading-none tracking-[-0.03em] text-ink-50 tabular-nums">
                  {value}
                </span>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-400">{label}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Link href="/my-materials" className="block">
          <NauticCardHover className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-ink-50 flex items-center gap-2">
                <FolderDown className="w-5 h-5 text-coral-300" /> Materiales de Clase
              </h3>
              <p className="text-sm font-medium text-ink-400 mt-2">Aloja proyectos de Google Drive, stems y notas para cada alumno por sesión.</p>
            </div>
            <span className="text-xs font-bold text-coral-400 mt-4 block">Abrir panel de entregas →</span>
          </NauticCardHover>
        </Link>
        <Link href="/admin/users" className="block">
          <NauticCardHover className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-ink-50 flex items-center gap-2">
                <Users className="w-5 h-5 text-coral-300" /> Gestionar Usuarios
              </h3>
              <p className="text-sm font-medium text-ink-400 mt-2">Administra alumnos, roles y estados de cuenta del campus.</p>
            </div>
            <span className="text-xs font-bold text-coral-400 mt-4 block">Ver alumnos →</span>
          </NauticCardHover>
        </Link>
        <Link href="/admin/categories" className="block">
          <NauticCardHover className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-ink-50 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-coral-300" /> Gestionar Categorías
              </h3>
              <p className="text-sm font-medium text-ink-400 mt-2">Organiza las categorías de la Academia (plantillas, presets, samples…).</p>
            </div>
            <span className="text-xs font-bold text-coral-400 mt-4 block">Ver categorías →</span>
          </NauticCardHover>
        </Link>
        <Link href="/academy/plugins" className="block">
          <NauticCardHover className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-ink-50 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-coral-300" /> Gestionar Software
              </h3>
              <p className="text-sm font-medium text-ink-400 mt-2">Entra a la categoría Plugins y activa la edición para añadir o modificar productos.</p>
            </div>
            <span className="text-xs font-bold text-coral-400 mt-4 block">Ver software →</span>
          </NauticCardHover>
        </Link>
        <Link href="/academy" className="block">
          <NauticCardHover className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-ink-50 flex items-center gap-2">
                <Download className="w-5 h-5 text-coral-300" /> Gestionar Material
              </h3>
              <p className="text-sm font-medium text-ink-400 mt-2">Sube y publica recursos de la Academia directamente en cada categoría.</p>
            </div>
            <span className="text-xs font-bold text-coral-400 mt-4 block">Ver academia →</span>
          </NauticCardHover>
        </Link>
      </div>
    </div>
  )
}
