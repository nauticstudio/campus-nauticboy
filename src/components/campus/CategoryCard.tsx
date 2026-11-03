import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SmartIcon } from '@/components/ui/smart-icon'
import { getCoverStyle } from '@/lib/utils/cover-style'

export type CategoryCardData = {
  name: string
  slug: string
  description: string
  icon: string | null
  icon_url: string | null
  cover_image_url: string | null
  accent_color: 'coral' | 'violet' | 'cyan' | 'emerald' | 'rose'
  count: string
}

/**
 * Card de categoría — mosaico de la galería del campus.
 * Superficie sólida, portada a sangre y pie con metadatos: sin halos ni vidrio,
 * el hover solo eleva 1px y enciende el coral en el icono y la flecha.
 */
export function CategoryCard({ data }: { data: CategoryCardData }) {
  const hasCover = Boolean(data.cover_image_url)

  return (
    <Link
      href={`/academy/${data.slug}`}
      className="group block h-full rounded-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-500"
    >
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--highlight)] transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:border-[var(--border-hover)] hover:shadow-[var(--highlight),var(--shadow-pop)]">

        {/* Portada */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {hasCover ? (
            <>
              <Image
                src={data.cover_image_url!}
                alt={data.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                unoptimized
                style={getCoverStyle(data.cover_image_url)}
                className="object-cover opacity-45 saturate-[0.85] transition-[transform,opacity] duration-300 group-hover:scale-[1.02] group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)]/85 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_0%,rgba(255,98,19,0.10),transparent_60%)]" />
          )}
        </div>

        {/* Cabecera: icono + cantidad */}
        <div className="relative z-10 flex items-start justify-between gap-3 p-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-[var(--surface-elevated)]/90 shadow-[var(--highlight)] transition-transform duration-150 group-hover:scale-[1.03]">
            <SmartIcon
              iconUrl={data.icon_url}
              lucideName={data.icon ?? 'cpu'}
              label={data.name}
              className="size-6"
            />
          </div>

          <span className="rounded-full border border-white/10 bg-black/45 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-ink-200">
            {data.count}
          </span>
        </div>

        {/* Pie: nombre, descripción y entrada */}
        <div className="relative z-10 space-y-2 p-4 pt-8">
          <h3 className="font-display text-[17px] font-semibold leading-tight tracking-[-0.02em] text-ink-50">
            {data.name}
          </h3>
          <p className="line-clamp-2 text-[12px] font-medium leading-relaxed text-ink-300">
            {data.description}
          </p>

          <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink-300 transition-colors group-hover:text-ink-100">
              <span>Entrar</span>
              <ArrowRight className="size-3.5 text-coral-400 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={2.2} />
            </span>
          </div>
        </div>

      </div>
    </Link>
  )
}
