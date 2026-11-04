'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { createManufacturerAction } from '@/app/actions/software'

export function InlineCreateManufacturerModal() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ error?: string; redirectUrl?: string } | null>(null)

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) return
    setResult(null)
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    let res
    try {
      res = await createManufacturerAction(formData)
    } catch {
      setResult({ error: 'No se pudo guardar. Comprueba la conexión e inténtalo de nuevo.' })
      return
    } finally {
      setLoading(false)
    }
    if (res.success) {
      setOpen(false)
      window.location.reload()
    } else {
      setResult(res)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-coral-500/15 text-coral-300 font-bold text-xs hover:bg-coral-500/25 transition-all border border-coral-500/30">
        <Plus className="w-3.5 h-3.5 text-coral-400" />
        Añadir Fabricante
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[400px] bg-[var(--surface)] text-ink-100 rounded-[var(--radius)] p-6 border border-white/10 shadow-2xl">
        <form onSubmit={handleCreate}>
          <DialogHeader className="space-y-2 mb-4">
            <DialogTitle className="text-xl font-bold font-display text-ink-50">Nuevo Fabricante</DialogTitle>
            <DialogDescription className="text-xs font-medium text-ink-400">
              Añade una nueva marca o desarrollador (ej. Ableton, Xfer).
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-ink-300 uppercase">Nombre</label>
              <Input name="name" required className="rounded-[10px] mt-1 bg-[var(--surface-elevated)] border-white/10 text-ink-100" placeholder="Ej. Xfer Records" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-ink-300 uppercase">Logo URL (Opcional)</label>
              <Input name="logo_url" className="rounded-[10px] mt-1 bg-[var(--surface-elevated)] border-white/10 text-ink-100" placeholder="https://..." />
            </div>

            <div>
              <label className="text-[10px] font-bold text-ink-300 uppercase">Descripción (Opcional)</label>
              <textarea name="description" className="w-full rounded-[10px] border border-white/10 bg-[var(--surface-elevated)] text-xs p-3 text-ink-100 min-h-[70px] mt-1 focus:outline-none focus:border-coral-500" />
            </div>
          </div>

          {result?.error && (
            <div role="alert" className="mt-4 text-sm text-ink-200">
              <p>{result.error}</p>
              {result.redirectUrl && <Link href={result.redirectUrl} className="text-coral-400 underline">Abrir registro existente</Link>}
            </div>
          )}
          <DialogFooter className="mt-6">
            <Button type="submit" disabled={loading} className="w-full bg-coral-500 hover:bg-coral-600 text-primary-foreground font-bold rounded-[10px] h-11">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Crear Fabricante'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
