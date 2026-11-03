import React from 'react'
import Link from 'next/link'
import { User, ShieldCheck } from 'lucide-react'

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="p-6 md:p-10 lg:p-12 max-w-5xl mx-auto space-y-8">
      {/* Settings Header */}
      <div className="space-y-2">
        <h1 className="font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-50 md:text-[40px]">
          Configuración
        </h1>
        <p className="max-w-xl text-[13px] font-medium leading-relaxed text-ink-400">
          Gestiona la información de tu cuenta, tu nombre de perfil y tus credenciales de acceso al campus.
        </p>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <Link
          href="/settings/profile"
          className="inline-flex h-8 items-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.06] px-3 text-[12px] font-medium text-ink-100 shadow-[var(--highlight)] transition-colors duration-150 hover:bg-white/[0.10]"
        >
          <User className="size-3.5 text-coral-400" strokeWidth={2} />
          <span>Mi Perfil</span>
        </Link>
      </div>

      {/* Main Settings Content */}
      <main className="pt-2">{children}</main>
    </div>
  )
}
