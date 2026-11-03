'use client'

import { useState } from 'react'
import { Shield, User } from 'lucide-react'
import { setAdminViewMode } from '@/app/actions/view-mode'

/**
 * Control segmentado del sistema: dos destinos, un pulgar.
 * El coral marca el rol activo en el icono; el fondo no se llena de marca.
 */
export function ViewModeSwitcher({ initialMode }: { initialMode: 'admin' | 'student' }) {
  const [mode, setMode] = useState<'admin' | 'student'>(initialMode)
  const [isPending, setIsPending] = useState(false)

  const handleToggle = async (newMode: 'admin' | 'student') => {
    if (isPending || newMode === mode) return
    setIsPending(true)
    await setAdminViewMode(newMode)
    setMode(newMode)
    window.location.reload()
  }

  return (
    <div
      role="group"
      aria-label="Modo de vista"
      className="flex items-center gap-0.5 rounded-[8px] border border-white/10 bg-white/[0.06] p-0.5 shadow-[var(--highlight)]"
    >
      <button
        onClick={() => handleToggle('admin')}
        disabled={isPending}
        aria-pressed={mode === 'admin'}
        className={`flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-[12px] font-medium transition-[background-color,color] duration-150 ${
          mode === 'admin'
            ? 'bg-white/[0.14] text-ink-50 shadow-[var(--highlight)]'
            : 'text-ink-300 hover:bg-white/[0.06] hover:text-ink-100'
        }`}
      >
        <Shield className={`size-3.5 ${mode === 'admin' ? 'text-coral-400' : ''}`} strokeWidth={2} />
        Admin
      </button>

      <button
        onClick={() => handleToggle('student')}
        disabled={isPending}
        aria-pressed={mode === 'student'}
        className={`flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 text-[12px] font-medium transition-[background-color,color] duration-150 ${
          mode === 'student'
            ? 'bg-white/[0.14] text-ink-50 shadow-[var(--highlight)]'
            : 'text-ink-300 hover:bg-white/[0.06] hover:text-ink-100'
        }`}
      >
        <User className={`size-3.5 ${mode === 'student' ? 'text-coral-400' : ''}`} strokeWidth={2} />
        Alumno
      </button>
    </div>
  )
}
