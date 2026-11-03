'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { login } from '@/lib/actions/auth'
import { Music2, Mail, Loader2, ArrowRight, Waves, Sparkles } from 'lucide-react'

/** El callback de auth redirige aquí con ?error=codigo cuando el enlace falla. */
function authErrorMessage(code: string | null): string | null {
  if (!code) return null
  if (code === 'link-invalid') {
    return 'El enlace de acceso no es válido o ya fue usado. Solicita uno nuevo.'
  }
  return 'No se pudo completar el acceso. Intenta nuevamente.'
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}

function LoginForm() {
  const searchParams = useSearchParams()
  const callbackError = authErrorMessage(searchParams.get('error'))
  const [error, setError] = useState<string | null>(callbackError)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const result = await login(formData)

    if (result?.error) {
      setError(result.error)
    } else if (result?.success) {
      setSuccess(result.success)
    }
    setLoading(false)
  }

  return (
    <div className="w-full space-y-7">
      {/* Marca */}
      <div className="space-y-4 text-center">
        <div className="inline-flex size-12 items-center justify-center rounded-[13px] border border-white/10 bg-white/[0.06] shadow-[var(--highlight)]">
          <Music2 className="size-6 text-coral-400" strokeWidth={2} />
        </div>
        <div className="space-y-1">
          <h1 className="font-display text-[28px] font-semibold tracking-[-0.02em] text-ink-50">
            Nautic <span className="text-coral-500">Campus</span>
          </h1>
          <p className="text-[13px] font-medium text-ink-300">
            Tu estudio de producción musical en la nube
          </p>
        </div>
      </div>

      {/* Panel de acceso */}
      <div className="space-y-6 rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--highlight),var(--shadow-pop)] sm:p-7">
        <div className="flex items-start gap-3">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-coral-500/10 text-coral-400">
            <Waves className="size-4" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-[13px] font-semibold text-ink-50">Acceso con enlace mágico</h2>
            <p className="mt-1 text-xs font-medium leading-relaxed text-ink-300">
              Sin contraseñas. Te enviamos un enlace de un solo uso a tu correo.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-[10px] border border-rose-500/25 bg-rose-500/10 p-3 text-xs font-medium leading-relaxed text-rose-200" role="alert">
              {error}
            </div>
          )}
          {success && (
            <div className="rounded-[10px] border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs font-medium leading-relaxed text-emerald-200" role="status">
              {success}
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor="email" className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-300">
              Correo electrónico
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-ink-400">
                <Mail className="size-4" strokeWidth={2} />
              </div>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="alumno@ejemplo.com"
                className="h-10 w-full rounded-[10px] border border-white/10 bg-[var(--surface-input)] pl-9 pr-3 text-[13px] font-medium text-ink-50 transition-[border-color,box-shadow] duration-150 placeholder:text-ink-400 focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/25"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !!success}
            className="group mt-1 flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-primary text-[13px] font-semibold text-primary-foreground shadow-[var(--highlight)] transition-[background-color,transform] duration-150 hover:bg-coral-400 active:scale-[0.995] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Enviando enlace…</span>
              </>
            ) : success ? (
              <>
                <Sparkles className="size-4" />
                <span>¡Enlace enviado! Revisa tu correo</span>
              </>
            ) : (
              <>
                <span>Enviarme enlace de acceso</span>
                <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Footer */}
      <p className="text-center text-xs font-medium text-ink-400">
        Plataforma exclusiva para alumnos de Nautic Boy Academy.
      </p>
    </div>
  )
}
