import Link from 'next/link'
import { ArrowRight, CheckCircle2, Package, ShieldCheck } from 'lucide-react'
import type { SoftwareProduct, SoftwareManufacturer } from '@/lib/data/software'
import { InlineCreateSoftwareModal } from '@/components/admin/InlineCreateSoftwareModal'
import { InlineCreateManufacturerModal } from '@/components/admin/InlineCreateManufacturerModal'
import { InlineEditManufacturerModal } from '@/components/admin/InlineEditManufacturerModal'

/**
 * Catálogo reutilizable del hub de software y sintetizadores.
 * Superficies sólidas, portadas a sangre y metadatos en mono: el coral
 * marca versión y acción, nunca el fondo de una tarjeta.
 */
export function SoftwareCatalog({
  featuredProducts,
  allProducts,
  manufacturers,
  selectedManufacturer,
  showAdminUI,
}: {
  featuredProducts: SoftwareProduct[]
  allProducts: SoftwareProduct[]
  manufacturers: SoftwareManufacturer[]
  selectedManufacturer?: string
  showAdminUI: boolean
}) {
  const displayProducts = selectedManufacturer
    ? allProducts.filter(p => p.manufacturer?.slug === selectedManufacturer)
    : allProducts

  const heroProduct = featuredProducts[0] || allProducts[0]

  return (
    <div className="space-y-10">

      {/* Destacado */}
      {!selectedManufacturer && heroProduct && (
        <div className="relative overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--highlight),var(--shadow-pop)]">
          <div className="relative z-10 flex flex-col gap-8 p-7 md:flex-row md:items-center md:justify-between md:p-10">

            <div className="max-w-xl space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-300">
                  {heroProduct.manufacturer?.name}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
                  <ShieldCheck className="size-3.5" strokeWidth={2.2} /> Verificado
                </span>
              </div>

              <h2 className="font-display text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-50 md:text-[40px]">
                {heroProduct.name}
              </h2>

              <p className="line-clamp-2 text-[14px] font-medium leading-relaxed text-ink-300">
                {heroProduct.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-ink-400">
                <span>v{heroProduct.version}</span>
                <span className="size-1 rounded-full bg-white/20" />
                <span>{heroProduct.compatibility}</span>
              </div>

              <Link
                href={`/software/${heroProduct.manufacturer?.slug}/${heroProduct.slug}`}
                className="mt-2 inline-flex h-9 w-fit items-center gap-2 rounded-[10px] bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground shadow-[var(--highlight)] transition-colors duration-150 hover:bg-coral-400"
              >
                Explorar Ecosistema <ArrowRight className="size-4" strokeWidth={2.2} />
              </Link>
            </div>

            {heroProduct.cover_image_url && (
              <div className="h-48 w-full shrink-0 overflow-hidden rounded-[12px] border border-white/10 bg-[var(--surface-elevated)] md:h-52 md:w-80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroProduct.cover_image_url}
                  alt={heroProduct.name}
                  className="size-full object-cover opacity-90"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fabricantes */}
      {(manufacturers.length > 0 || showAdminUI) && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink-100">
                Principales Fabricantes
              </h3>
              {showAdminUI && <InlineCreateManufacturerModal />}
            </div>
            {selectedManufacturer && (
              <Link href="/academy/plugins#catalog-grid" className="text-[12px] font-medium text-coral-400 transition-colors hover:text-coral-300">
                Ver Todos
              </Link>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {manufacturers.map((m) => {
              const isSelected = selectedManufacturer === m.slug
              return (
                <div key={m.id} className="group/m-card relative">
                  <Link
                    href={isSelected ? '/academy/plugins#catalog-grid' : `/academy/plugins?manufacturer=${m.slug}#catalog-grid`}
                    className={`flex h-full flex-col items-center justify-center gap-2 rounded-[12px] border p-3 text-center transition-colors duration-150 ${
                      isSelected
                        ? 'border-coral-500/60 bg-coral-500/[0.08]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-hover)] hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <div className="flex size-11 items-center justify-center overflow-hidden rounded-[10px] border border-white/10 bg-[var(--surface-input)]">
                      {m.logo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={m.logo_url} alt={m.name} className="size-full object-contain p-1.5" />
                      ) : (
                        <Package className="size-5 text-coral-400" strokeWidth={1.8} />
                      )}
                    </div>
                    <span className={`text-[12px] font-medium transition-colors ${
                      isSelected ? 'text-coral-300' : 'text-ink-200 group-hover/m-card:text-ink-50'
                    }`}>
                      {m.name}
                    </span>
                  </Link>
                  {showAdminUI && <InlineEditManufacturerModal manufacturer={m} />}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Catálogo */}
      <div id="catalog-grid" className="scroll-mt-28 space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink-50">
              {selectedManufacturer ? 'Productos Filtrados' : 'Catálogo de Productos & Sintetizadores'}
            </h2>
            {showAdminUI && <InlineCreateSoftwareModal manufacturers={manufacturers} />}
          </div>
          <span className="font-mono text-[11px] text-ink-400 tabular-nums">
            {displayProducts.length} productos
          </span>
        </div>

        {displayProducts.length === 0 ? (
          <div className="space-y-4 rounded-[14px] border border-dashed border-white/15 bg-[var(--surface)] p-12 text-center">
            <Package className="mx-auto size-10 text-ink-500" strokeWidth={1.5} />
            <h3 className="text-[15px] font-semibold text-ink-100">
              {selectedManufacturer ? 'No hay productos de esta marca aún.' : 'Aún no hay productos publicados en el campus.'}
            </h3>
            <p className="mx-auto max-w-md text-[12px] font-medium leading-relaxed text-ink-400">
              {selectedManufacturer
                ? 'La biblioteca está siendo preparada. Si eres Administrador, entra a esta categoría en modo edición para añadir productos a este fabricante.'
                : 'La biblioteca está siendo preparada. ¡Pronto subiremos software oficial para que puedas descargarlo!'
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayProducts.map((product) => (
              <Link
                key={product.id}
                href={`/software/${product.manufacturer?.slug}/${product.slug}`}
                className="group flex flex-col justify-between rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-4 transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:border-[var(--border-hover)] hover:shadow-[var(--highlight),var(--shadow-pop)]"
              >
                <div className="space-y-3">
                  <div className="relative h-40 overflow-hidden rounded-[10px] border border-white/[0.06] bg-[var(--surface-input)]">
                    {product.cover_image_url ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.cover_image_url}
                          alt={product.name}
                          className="size-full object-cover opacity-90 transition-opacity duration-150 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      </>
                    ) : (
                      <div className="flex size-full flex-col items-center justify-center gap-1.5 bg-[var(--surface-input)] px-4 text-center">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-400">
                          {product.manufacturer?.name}
                        </span>
                        <span className="font-mono text-[11px] text-ink-500">v{product.version}</span>
                      </div>
                    )}

                    {(product.icon_url || product.logo_image_url) && (
                      <span className="absolute left-2.5 top-2.5 grid size-8 place-items-center rounded-[8px] border border-white/10 bg-black/50 p-1.5 backdrop-blur-md">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={(product.icon_url ?? product.logo_image_url)!} alt="" className="size-full object-contain" />
                      </span>
                    )}

                    {product.cover_image_url && (
                      <div className="absolute bottom-2.5 left-2.5 w-fit rounded-[6px] border border-white/10 bg-black/55 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-200 backdrop-blur-md">
                        {product.manufacturer?.name}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-[16px] font-semibold leading-snug tracking-[-0.02em] text-ink-50 transition-colors group-hover:text-coral-300">
                      {product.name}
                      {showAdminUI && product.is_published === false && <span className="ml-2 text-xs text-ink-400">Sin publicar</span>}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[12px] font-medium leading-relaxed text-ink-300">
                      {product.tagline || product.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-400">
                    <CheckCircle2 className="size-3.5 text-coral-400" strokeWidth={2.2} /> v{product.version}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-coral-400 transition-transform duration-150 group-hover:translate-x-0.5">
                    Ver Ecosistema <ArrowRight className="size-3.5" strokeWidth={2.2} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
