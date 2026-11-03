import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nautic Campus — Acceso',
  description: 'Campus virtual de producción musical de Nautic Boy Academy',
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[var(--wallpaper)] p-4 text-foreground sm:p-6 lg:p-8">
      <div className="ambient-glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative z-10 w-full max-w-[400px]">
        {children}
      </div>
    </div>
  )
}
