'use client'

import Link from 'next/link'
import { Folder, ArrowRight } from 'lucide-react'
import { InlineEditCollectionModal } from '@/components/admin/InlineEditCollectionModal'

export interface CollectionCardData {
  id: string
  name: string
  slug: string
  description?: string | null
  thumbnail_url?: string | null
  count?: number
  is_published?: boolean
}

export function CollectionCard({
  collection,
  categorySlug,
  isAdmin = false,
}: {
  collection: CollectionCardData
  categorySlug: string
  isAdmin?: boolean
}) {
  const resourceCount = collection.count ?? 0
  const countLabel = resourceCount === 1 ? '1 Recurso' : `${resourceCount} Recursos`

  return (
    <div className="relative group">
      <Link
        href={`/academy/${categorySlug}/${collection.slug}`}
        className="block h-full"
      >
        <div
          className={`flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-5 transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:border-[var(--border-hover)] hover:shadow-[var(--highlight),var(--shadow-pop)] ${
            !collection.is_published ? 'opacity-70 grayscale-[30%]' : ''
          }`}
        >
          {/* Top Row: Category tag + Count badge */}
          <div className="flex items-center justify-between gap-2 z-10">
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink-300">
              <Folder className="size-3 text-coral-400" strokeWidth={2} />
              <span>COLECCIÓN</span>
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] font-medium text-ink-300">
              {countLabel}
            </span>
          </div>

          {/* Center: Brand Logo / Folder Icon & Title & Description */}
          <div className="flex flex-col items-center justify-center text-center my-auto py-3">
            <div className="relative flex size-16 items-center justify-center overflow-hidden rounded-[12px] border border-white/10 bg-[var(--surface-input)] p-2">
              {collection.thumbnail_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={collection.thumbnail_url}
                  alt={collection.name}
                  className="w-full h-full object-contain filter drop-shadow-md"
                />
              ) : (
                <Folder className="size-7 text-coral-400" strokeWidth={1.6} />
              )}
            </div>

            <h3 className="mt-3 w-full truncate text-center font-display text-[16px] font-semibold tracking-[-0.02em] text-ink-50 transition-colors group-hover:text-coral-300">
              {collection.name}
            </h3>
            <p className="mx-auto mt-1 line-clamp-2 max-w-[92%] text-center text-[12px] font-medium text-ink-400">
              {collection.description || 'Explora todos los packs y recursos de esta colección.'}
            </p>
          </div>

          {/* Bottom: Enter action */}
          <div className="z-10 flex w-full items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] font-semibold text-ink-300 transition-colors group-hover:text-coral-300">
            <span>Explorar colección</span>
            <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={2.2} />
          </div>
        </div>
      </Link>

      {/* Admin edit button floating on top-right */}
      {isAdmin && (
        <div className="absolute right-3 top-3 z-20 rounded-[8px] border border-white/10 bg-black/40 backdrop-blur-md">
          <InlineEditCollectionModal
            collection={collection}
            categorySlug={categorySlug}
          />
        </div>
      )}
    </div>
  )
}
