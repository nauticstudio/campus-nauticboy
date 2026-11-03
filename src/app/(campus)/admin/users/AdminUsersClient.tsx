'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { UserPlus, Shield, Search, MoreVertical, CheckCircle, Ban, Mail, Crown, Loader2, UserCog, Power } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { inviteUserAction } from "@/lib/actions/auth"
import { updateUserRoleAction, updateUserStatusAction } from "@/app/actions/users"
import { formatDate } from "@/lib/date"

interface UserProfile {
  id: string
  email: string
  full_name: string
  role: string
  status: string
  created_at: string
}

export function AdminUsersClient({ initialUsers: users }: { initialUsers: UserProfile[] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isInviteOpen, setIsInviteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const router = useRouter()

  const filteredUsers = users.filter(u => 
    (u.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleInviteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const formData = new FormData(e.currentTarget)
    const res = await inviteUserAction(formData)
    setLoading(false)

    if (res.error) {
      setMessage({ type: 'error', text: res.error })
    } else if (res.success) {
      setMessage({ type: 'success', text: res.success })
      setTimeout(() => {
        setIsInviteOpen(false)
        setMessage(null)
        router.refresh()
      }, 2000)
    }
  }

  const handleRoleChange = async (userId: string, currentRole: string) => {
    const newRole = currentRole === 'admin' ? 'student' : 'admin'
    const res = await updateUserRoleAction(userId, newRole)
    if (res.error) {
      setMessage({ type: 'error', text: res.error })
      setTimeout(() => setMessage(null), 4000)
    } else if (res.success && res.message) {
      setMessage({ type: 'success', text: res.message })
      setTimeout(() => setMessage(null), 4000)
      router.refresh()
    }
  }

  const handleStatusChange = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'suspended' : 'active'
    const res = await updateUserStatusAction(userId, newStatus)
    if (res.error) {
      setMessage({ type: 'error', text: res.error })
      setTimeout(() => setMessage(null), 4000)
    } else if (res.success && res.message) {
      setMessage({ type: 'success', text: res.message })
      setTimeout(() => setMessage(null), 4000)
      router.refresh()
    }
  }

  return (
    <div className="p-6 md:p-10 lg:p-12 space-y-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-50 md:text-[40px]">
            Gestión de Usuarios
          </h1>
          <p className="text-[13px] font-medium text-ink-400">
            Invita alumnos, ajusta roles y suspende cuentas del campus.
          </p>
        </div>

        <button 
          onClick={() => {
            setMessage(null)
            setIsInviteOpen(true)
          }}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[10px] bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground shadow-[var(--highlight)] transition-colors duration-150 hover:bg-coral-400"
        >
          <UserPlus className="size-4" strokeWidth={2.2} />
          <span>Invitar Alumno por Correo</span>
        </button>
      </div>

      {/* Invite User Dialog */}
      <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleInviteSubmit}>
            <DialogHeader className="space-y-2 mb-4">
              <DialogTitle className="font-display text-xl font-bold text-ink-50">Invitar Alumno al Campus</DialogTitle>
              <DialogDescription className="text-xs font-medium text-ink-400">
                Se enviará un enlace de acceso directo y seguro de un solo uso al correo del alumno.
              </DialogDescription>
            </DialogHeader>

            {message && (
              <div className={`p-3 rounded-xl text-xs font-bold mb-4 ${
                message.type === 'success' ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800' : 'bg-rose-950/60 text-rose-400 border border-rose-800'
              }`}>
                {message.text}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase">Nombre Completo del Alumno</label>
                <Input name="full_name" placeholder="Ej: Lucas González" required className="rounded-xl mt-1 bg-ink-900 border-ink-800 text-ink-100" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase">Correo Electrónico</label>
                <Input name="email" type="email" placeholder="alumno@ejemplo.com" required className="rounded-xl mt-1 bg-ink-900 border-ink-800 text-ink-100" />
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Enviar Invitación Mágica'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Users Table Card */}
      <div className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--highlight)]">
        
        {/* Table Search Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] p-3.5">
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ink-400" strokeWidth={2} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre o correo..." 
              className="h-9 w-full rounded-[10px] border border-[var(--input)] bg-[var(--surface-input)] pl-9 pr-2 text-[12px] font-medium sm:text-[13px] text-ink-100 outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-400 focus:border-ring focus:ring-3 focus:ring-ring/25"
            />
          </div>

          <span className="hidden font-mono text-[11px] text-ink-400 tabular-nums sm:inline">
            Total: {filteredUsers.length} Usuarios Registrados
          </span>
        </div>

        {/* Tabla (desktop) */}
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-left text-[13px] font-medium">
            <thead className="border-b border-[var(--border)] bg-white/[0.02] text-[11px] uppercase tracking-[0.1em] text-ink-400">
              <tr>
                <th className="py-4 px-6">Usuario</th>
                <th className="py-4 px-6">Rol</th>
                <th className="py-4 px-6">Estado</th>
                <th className="py-4 px-6">Fecha Registro</th>
                <th className="py-4 px-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredUsers.map(u => (
                <tr key={u.id} className="transition-colors duration-150 hover:bg-white/[0.04]">
                  <td className="py-4 px-6 flex items-center gap-3">
                    <div className={`flex size-8 items-center justify-center rounded-full text-[12px] font-semibold ring-1 ring-white/10 ${u.role === 'admin' ? 'bg-coral-500 text-[#08090c]' : 'bg-white/[0.08] text-ink-100'}`}>
                      {u.role === 'admin' && <Crown className="w-4 h-4 absolute -top-1.5 -right-1 text-amber-400 drop-shadow-md rotate-[15deg]" fill="currentColor" />}
                      {(u.full_name || u.email || 'A').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="font-bold text-ink-50 block text-sm">{u.full_name || 'Sin nombre'}</span>
                      <span className="text-ink-400 font-medium flex items-center gap-1">
                        <Mail className="w-3 h-3 text-ink-500" /> {u.email}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                      u.role === 'admin'
                        ? 'border-coral-500/30 bg-coral-500/10 text-coral-300'
                        : 'border-white/10 bg-white/[0.05] text-ink-300'
                    }`}>
                      {u.role === 'admin' && <Crown className="w-3 h-3 text-amber-400" />}
                      {u.role === 'admin' ? 'Fundador & Admin' : 'Alumno'}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                      u.status === 'active'
                        ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
                        : 'border-rose-500/25 bg-rose-500/10 text-rose-300'
                    }`}>
                      {u.status === 'active' ? (
                        <>
                          <CheckCircle className="w-3 h-3 text-emerald-400" /> Activo
                        </>
                      ) : (
                        <>
                          <Ban className="w-3 h-3 text-rose-400" /> Suspendido
                        </>
                      )}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-ink-400 font-mono text-[11px]">
                    {formatDate(u.created_at)}
                  </td>

                  <td className="py-4 px-6 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className="p-2 rounded-lg text-ink-400 hover:text-ink-100 hover:bg-ink-800/60 transition-colors focus:outline-none focus:ring-2 focus:ring-coral-500">
                        <MoreVertical className="w-4 h-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 bg-ink-950 border-ink-800 text-ink-100 rounded-xl shadow-xl">
                        <DropdownMenuGroup>
                          <DropdownMenuLabel className="text-xs text-ink-400 font-semibold px-3 py-2">
                            Acciones
                          </DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-ink-800/80" />
                          <DropdownMenuItem 
                            onClick={() => handleRoleChange(u.id, u.role)}
                            className="px-3 py-2 text-sm cursor-pointer hover:bg-ink-900 focus:bg-ink-900 focus:text-white rounded-lg flex items-center gap-2"
                          >
                            <UserCog className="w-4 h-4 text-amber-400" />
                            {u.role === 'admin' ? 'Quitar Admin' : 'Hacer Admin'}
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleStatusChange(u.id, u.status)}
                            className="px-3 py-2 text-sm cursor-pointer hover:bg-ink-900 focus:bg-ink-900 focus:text-white rounded-lg flex items-center gap-2"
                          >
                            <Power className={`w-4 h-4 ${u.status === 'active' ? 'text-rose-400' : 'text-emerald-400'}`} />
                            {u.status === 'active' ? 'Suspender' : 'Activar'}
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Filas apiladas (móvil): el estado operativo nunca se va de pantalla */}
        <div className="divide-y divide-white/[0.06] sm:hidden">
          {filteredUsers.map((u) => (
            <div key={u.id} className="space-y-3 p-4">
              <div className="flex items-center gap-3">
                <div className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ring-1 ring-white/10 ${u.role === 'admin' ? 'bg-coral-500 text-[#08090c]' : 'bg-white/[0.08] text-ink-100'}`}>
                  {(u.full_name || u.email || 'A').charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <span className="block truncate text-[13px] font-medium text-ink-50">{u.full_name || 'Sin nombre'}</span>
                  <span className="block truncate font-mono text-[11px] text-ink-400">{u.email}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${u.role === 'admin' ? 'border-coral-500/30 bg-coral-500/10 text-coral-300' : 'border-white/10 bg-white/[0.05] text-ink-300'}`}>
                  {u.role === 'admin' ? 'Fundador & Admin' : 'Alumno'}
                </span>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${u.status === 'active' ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300' : 'border-rose-500/25 bg-rose-500/10 text-rose-300'}`}>
                  {u.status === 'active' ? <CheckCircle className="size-3" /> : <Ban className="size-3" />}
                  {u.status === 'active' ? 'Activo' : 'Suspendido'}
                </span>
                <span className="ml-auto font-mono text-[11px] text-ink-500">{formatDate(u.created_at)}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleRoleChange(u.id, u.role)}
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-white/10 bg-white/[0.04] text-[12px] font-medium text-ink-200 transition-colors duration-150 hover:bg-white/[0.08] hover:text-ink-50"
                >
                  <UserCog className="size-3.5" /> {u.role === 'admin' ? 'Quitar Admin' : 'Hacer Admin'}
                </button>
                <button
                  onClick={() => handleStatusChange(u.id, u.status)}
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-white/10 bg-white/[0.04] text-[12px] font-medium text-ink-200 transition-colors duration-150 hover:bg-white/[0.08] hover:text-ink-50"
                >
                  <Power className="size-3.5" /> {u.status === 'active' ? 'Suspender' : 'Activar'}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  )
}
