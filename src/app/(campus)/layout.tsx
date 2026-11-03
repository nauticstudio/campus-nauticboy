import { requireUser } from '@/server/auth/guards'
import { BottomNav } from '@/components/layout/BottomNav'
import { CommandMenu } from '@/components/layout/CommandMenu'
import { TopBar } from '@/components/layout/TopBar'

import { PageTransition } from '@/components/layout/PageTransition'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function CampusLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // E3: el guard central es la única puerta de acceso. Devuelve el mismo cliente
  // memoizado que usaremos para las lecturas.
  const { user, profile, supabase } = await requireUser()

  const isAdmin = profile?.role === 'admin'
  const userName = profile?.full_name || user.email?.split('@')[0] || 'Alumno'
  const userEmail = user.email ?? ''

  // Fetch View Mode (Admin only setting, defaults to 'admin' if they are an admin)
  const { getAdminViewMode } = await import('@/app/actions/view-mode')
  let currentViewMode = await getAdminViewMode()
  if (isAdmin && !currentViewMode) currentViewMode = 'admin'
  
  // Si no es admin, SIEMPRE el viewMode es student
  if (!isAdmin) currentViewMode = 'student'

  // El booleano que determina si debemos MOSTRAR las interfaces de admin
  const showAdminUI = isAdmin && currentViewMode === 'admin'

  // Dev badge: muestra el estado real del guard para verificar RBAC sin
  // abrir DevTools. Solo se renderiza en desarrollo; nunca en producción.
  const devBadge =
    process.env.NODE_ENV === 'development' ? (
      <div
        className="fixed bottom-28 left-3 z-[70] rounded-md bg-ink-950/85 px-2.5 py-1.5 text-[11px] font-mono text-ink-200 shadow-lg backdrop-blur"
        aria-hidden
      >
        role={<span className="text-emerald-300">{profile?.role ?? 'null'}</span>}{' '}
        · mode=<span className="text-amber-300">{currentViewMode}</span>{' '}
        · adminUI=<span className={showAdminUI ? 'text-emerald-300' : 'text-red-400'}>
          {String(showAdminUI)}
        </span>
      </div>
    ) : null

  // Fetch enrolled courses for the sidebar
  const { data: enrollments } = await supabase
    .from('enrollments')
    .select('courses!inner(title, slug)')
    .eq('user_id', user.id)
    .eq('courses.is_published', true)

  const enrolledCourses = enrollments
    ?.map(e => e.courses)
    .filter(Boolean) as unknown as { title: string, slug: string }[] | undefined

  // Fetch published categories dynamically for the navigation system
  const { data: dbCategories } = await supabase
    .from('categories')
    .select('id, name, slug, icon, icon_url, is_published, sort_order')
    .order('sort_order', { ascending: true })

  const publishedCategories = (dbCategories || []).filter(c => c.is_published !== false)

  // Fetch Content Availability for Sidebar / Drawer
  const [
    announcementsRes,
    classMaterialsRes
  ] = await Promise.all([
    supabase.from('announcements').select('id', { count: 'exact', head: true }),
    isAdmin
      ? supabase.from('class_materials').select('id', { count: 'exact', head: true })
      : supabase.from('class_materials').select('id', { count: 'exact', head: true }).eq('student_id', user.id).eq('is_published', true)
  ])

  const sidebarProps = {
    isAdmin: isAdmin,
    currentViewMode: currentViewMode,
    userName: userName,
    enrolledCourses: enrolledCourses || [],
    publishedCategories: publishedCategories.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      icon: c.icon,
      icon_url: c.icon_url,
    })),
    hasAnnouncements: (announcementsRes.count || 0) > 0,
    hasProgress: (enrolledCourses?.length || 0) > 0,
    hasClassMaterials: isAdmin || (classMaterialsRes.count || 0) > 0,
  }

  return (
    <div className="relative flex min-h-screen w-full overflow-x-hidden bg-[var(--wallpaper)] text-foreground">
      {/* Luz ambiental del escritorio: un solo foco, sin neón */}
      <div className="ambient-glow pointer-events-none fixed inset-0 z-0" aria-hidden />

      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[80] rounded-[10px] bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only"
      >
        Saltar al contenido
      </a>

      {/* Navegación flotante unificada en la parte inferior */}
      <BottomNav {...sidebarProps} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col border-white/[0.05] bg-[var(--window)] min-w-0 md:border-x">
        {/* Toolbar del sistema (desktop) */}
        <TopBar userName={userName} userEmail={userEmail} isAdmin={isAdmin} currentViewMode={currentViewMode} />

        {/* Área de contenido */}
        <main id="main-content" className="relative flex w-full flex-1 flex-col pb-28 md:pb-32" tabIndex={-1}>
          <PageTransition>
            {children}
          </PageTransition>
        </main>
      </div>

      {/* Global Cmd+K Menu */}
      <CommandMenu />

      {/* Dev-only RBAC badge */}
      {devBadge}
    </div>
  )
}
