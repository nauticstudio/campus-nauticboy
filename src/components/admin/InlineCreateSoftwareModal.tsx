'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { SoftwareManufacturer } from '@/lib/data/software'
import { Plus, Loader2, KeyRound, Layers, Cpu, Tag } from 'lucide-react'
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
import { createSoftwareProductAction } from '@/app/actions/software'

export function InlineCreateSoftwareModal({ manufacturers }: { manufacturers: SoftwareManufacturer[] }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ error?: string; redirectUrl?: string } | null>(null)

  const handleCreateProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) return
    setResult(null)
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    let res
    try {
      res = await createSoftwareProductAction(formData)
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
      <DialogTrigger className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--surface-elevated)] text-ink-100 font-bold text-xs hover:bg-ink-800 transition-all border border-white/10 shadow-md">
        <Plus className="w-3.5 h-3.5 text-coral-400" />
        Añadir Software
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[620px] bg-[var(--surface)] text-ink-100 rounded-[var(--radius)] p-6 border border-white/10 shadow-2xl backdrop-blur-xl">
        <form onSubmit={handleCreateProduct}>
          <DialogHeader className="space-y-1.5 mb-5">
            <DialogTitle className="text-xl font-bold font-display text-ink-50 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-coral-400" />
              Añadir Nuevo Producto
            </DialogTitle>
            <DialogDescription className="text-xs font-medium text-ink-400">
              Registra un nuevo sintetizador, plugin o efecto en la biblioteca.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 text-left">
            {/* Fila 1: Fabricante + Nombre */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest flex items-center gap-1.5 mb-1">
                  <Tag className="w-3 h-3 text-coral-400" /> Fabricante *
                </label>
                <select name="manufacturer_id" required className="w-full rounded-[10px] border border-white/10 p-2.5 text-xs font-semibold bg-[var(--surface-elevated)] text-ink-100 focus:outline-none focus:border-coral-500 transition-colors">
                  <option value="">Selecciona un fabricante...</option>
                  {manufacturers.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest flex items-center gap-1.5 mb-1">
                  Nombre del Producto *
                </label>
                <Input name="name" required className="rounded-[10px] bg-[var(--surface-elevated)] border-white/10 text-ink-100 focus:border-coral-500" placeholder="Ej. Sylenth1" />
              </div>
            </div>

            {/* Fila 2: Subtítulo */}
            <div>
              <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1 block">Lema / Subtítulo</label>
              <Input name="tagline" className="rounded-[10px] bg-[var(--surface-elevated)] border-white/10 text-ink-100 focus:border-coral-500" placeholder="Ej. Advanced Virtual Analog Synthesizer" />
            </div>

            {/* Fila 3: Descripción */}
            <div>
              <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1 block">Descripción</label>
              <textarea name="description" className="w-full rounded-[10px] border border-white/10 bg-[var(--surface-elevated)] text-xs p-3 text-ink-100 min-h-[65px] focus:outline-none focus:border-coral-500 transition-colors" placeholder="Descripción detallada del plugin..." />
            </div>

            {/* Fila 4: Portada */}
            <div>
              <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1 block">URL de Portada</label>
              <Input name="cover_image_url" className="rounded-[10px] bg-[var(--surface-elevated)] border-white/10 text-ink-100 focus:border-coral-500" placeholder="https://..." />
            </div>

            {/* Fila 5: Versión + Formatos (Grid compacto 2 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1 block">Versión</label>
                <Input name="version" defaultValue="1.0" className="rounded-[10px] bg-[var(--surface-elevated)] border-white/10 text-ink-100 focus:border-coral-500 font-mono text-xs" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest flex items-center gap-1 mb-1">
                  <Layers className="w-3 h-3 text-coral-400" /> Formatos
                </label>
                <Input name="formats" defaultValue="VST3, AU, AAX" className="rounded-[10px] bg-[var(--surface-elevated)] border-white/10 text-ink-100 focus:border-coral-500 font-mono text-xs" placeholder="Ej. VST3, AU, AAX, .amxd" />
              </div>
            </div>

            {/* Fila 6: Compatibilidad + Contraseña ZIP/RAR (Grid 2 cols) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1 block">Compatibilidad</label>
                <Input name="compatibility" className="rounded-[10px] bg-[var(--surface-elevated)] border-white/10 text-ink-100 focus:border-coral-500" placeholder="Win 10+ / macOS 11+" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1 mb-1">
                  <KeyRound className="w-3 h-3 text-amber-400" /> Contraseña de Descompresión
                </label>
                <Input name="archive_password" className="rounded-[10px] bg-[var(--surface-elevated)] border-amber-500/40 text-amber-200 focus:border-amber-400 font-mono text-xs placeholder:text-ink-600" placeholder="Ej. 1234 o www.4download.net" />
              </div>
            </div>
          </div>

          {result?.error && (
            <div role="alert" className="mt-4 text-sm text-ink-200">
              <p>{result.error}</p>
              {result.redirectUrl && <Link href={result.redirectUrl} className="text-coral-400 underline">Abrir registro existente</Link>}
            </div>
          )}
          <DialogFooter className="mt-6">
            <Button type="submit" disabled={loading} className="w-full bg-coral-500 hover:bg-coral-600 text-primary-foreground font-bold rounded-[10px] h-11 shadow-lg shadow-coral-500/20">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Crear Producto'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
