'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Music2, Search } from 'lucide-react'
import { UserAvatarMenu } from './UserAvatarMenu'
import { ViewModeSwitcher } from './ViewModeSwitcher'

const CRUMB_LABELS: Record<string, string> = {
  dashboard: 'Inicio',
  academy: 'Academia',
  courses: 'Cursos',
  software: 'Software',
  favorites: 'Favoritos',
  progress: 'Progreso',
  updates: 'Novedades',
  admin: 'Admin',
  users: 'Usuarios',
  announcements: 'Anuncios',
  categories: 'Categorías',
  settings: 'Configuración',
  profile: 'Perfil',
  'my-materials': 'Material de Clase',
  materials: 'Materiales',
}

function getBreadcrumbs(pathname: string) {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0) return []
  const crumbs = segments.slice(0, 2).map((seg, i) => ({
    label: CRUMB_LABELS[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' '),
    href: '/' + segments.slice(0, i + 1).join('/'),
  }))
  return crumbs
}

interface TopBarProps {
  userName: string
  userEmail: string
  isAdmin: boolean
  currentViewMode?: 'admin' | 'student'
}

export function TopBar({ userName, userEmail, isAdmin, currentViewMode = 'student' }: TopBarProps) {
  const pathname = usePathname()
  const crumbs = getBreadcrumbs(pathname)

  const homeHref = isAdmin && currentViewMode === 'admin' ? '/dashboard' : '/academy'

  return (
    <>
      {/* Barra compacta (móvil): marca, búsqueda y cuenta */}
      <header className="mac-toolbar sticky top-0 z-40 flex h-11 shrink-0 items-center gap-2 px-3 lg:hidden">
        <Link href={homeHref} className="group flex shrink-0 items-center gap-2" aria-label="Nautic Campus - Inicio">
          <span className="flex size-6 items-center justify-center rounded-[7px] bg-coral-500 text-[#08090c]">
            <Music2 className="size-3.5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-[14px] font-semibold tracking-[-0.02em] text-ink-50">
            Nautic <span className="text-coral-500">Campus</span>
          </span>
        </Link>

        <div className="flex-1" />

        <button
          onClick={() => document.dispatchEvent(new CustomEvent('open-command-menu'))}
          className="flex size-8 items-center justify-center rounded-[8px] text-ink-300 transition-colors duration-150 hover:bg-white/[0.06] hover:text-ink-100"
          aria-label="Buscar en el campus"
        >
          <Search className="size-4" strokeWidth={2} />
        </button>

        <UserAvatarMenu userName={userName} userEmail={userEmail} isAdmin={isAdmin} />
      </header>

      {/* Toolbar del sistema (desktop) */}
      <header className="mac-toolbar sticky top-0 z-40 hidden h-12 shrink-0 items-center gap-3 px-4 lg:flex xl:px-5">
      {/* Marca */}
      <Link href={homeHref} className="group flex shrink-0 items-center gap-2" aria-label="Nautic Campus - Inicio">
        <span className="flex size-6 items-center justify-center rounded-[7px] bg-coral-500 text-[#08090c] transition-transform duration-150 group-hover:scale-[1.04]">
          <Music2 className="size-3.5" strokeWidth={2.2} />
        </span>
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink-50">
          Nautic <span className="text-coral-500">Campus</span>
        </span>
      </Link>

      {/* Ruta actual */}
      {crumbs.length > 0 && (
        <nav aria-label="Navegación del campus" className="ml-2 hidden min-w-0 items-center gap-0.5 text-[12px] font-medium text-ink-400 xl:flex">
          <Link href={homeHref} className="rounded px-1.5 py-0.5 transition-colors hover:bg-white/[0.06] hover:text-ink-200">
            Inicio
          </Link>
          {crumbs.filter((c) => c.href !== '/dashboard').map((c, i, arr) => (
            <span key={c.href + i} className="flex min-w-0 items-center gap-0.5">
              <ChevronRight className="size-3 shrink-0 text-ink-600" strokeWidth={2} />
              <Link
                href={c.href}
                className={
                  i === arr.length - 1
                    ? 'truncate rounded px-1.5 py-0.5 font-semibold text-ink-100'
                    : 'truncate rounded px-1.5 py-0.5 transition-colors hover:bg-white/[0.06] hover:text-ink-200'
                }
              >
                {c.label}
              </Link>
            </span>
          ))}
        </nav>
      )}

      <div className="flex-1" />

      {/* Buscador — gesto Spotlight del sistema */}
      <button
        onClick={() => document.dispatchEvent(new CustomEvent('open-command-menu'))}
        className="flex h-8 w-[220px] items-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.06] px-2.5 text-[12px] font-medium text-ink-300 shadow-[var(--highlight)] transition-colors duration-150 hover:border-white/20 hover:bg-white/[0.09] hover:text-ink-100 xl:w-[260px]"
        aria-label="Buscar en el campus"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <Search className="size-3.5 shrink-0 text-ink-400" strokeWidth={2} />
        <span className="flex-1 truncate text-left">Buscar material…</span>
        <kbd className="hidden items-center rounded-[5px] border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink-400 md:inline-flex">
          ⌘K
        </kbd>
      </button>

      {isAdmin && (
        <div className="shrink-0">
          <ViewModeSwitcher initialMode={currentViewMode} />
        </div>
      )}

      <UserAvatarMenu userName={userName} userEmail={userEmail} isAdmin={isAdmin} />
    </header>
    </>
  )
}
