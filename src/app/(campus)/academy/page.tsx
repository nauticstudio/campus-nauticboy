import { createClient } from '@/lib/supabase/server'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import { CategoryCard, type CategoryCardData } from '@/components/campus/CategoryCard'

type CategoryRow = {
  id: string
  name: string
  slug: string
  icon: string | null
  icon_url: string | null
  cover_image_url: string | null
  accent_color: CategoryCardData['accent_color'] | null
  description: string | null
  blurb: string | null
  is_published: boolean | null
}

export default async function AcademyPage() {
  const supabase = await createClient()

  const { data: dbCategories } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })

  const [dbResourcesResult, softwareCountsResult] = await Promise.all([
    supabase.from('resources').select('category_id').eq('is_published', true),
    supabase
      .from('software_products')
      .select('id', { count: 'exact', head: true })
      .eq('is_published', true),
  ])
  const dbResources = dbResourcesResult.data
  const softwareCount = softwareCountsResult.count || 0

  const counts: Record<string, number> = {}
  dbResources?.forEach((r: { category_id: string | null }) => {
    if (r.category_id) counts[r.category_id] = (counts[r.category_id] || 0) + 1
  })

  const categoryRows = (dbCategories ?? []) as CategoryRow[]

  const pluginsCategoryId = categoryRows.find((c) => c.slug === 'plugins')?.id
  if (pluginsCategoryId) {
    counts[pluginsCategoryId] = (counts[pluginsCategoryId] || 0) + softwareCount
  }

  const visibleCategories = categoryRows.filter((cat) => cat.is_published !== false)

  const categories: CategoryCardData[] = visibleCategories.map((cat) => ({
    name: cat.name,
    slug: cat.slug,
    description: cat.blurb?.trim() || cat.description || 'Explora recursos de esta categoría.',
    icon: cat.icon,
    icon_url: cat.icon_url,
    cover_image_url: cat.cover_image_url,
    accent_color: cat.accent_color ?? 'coral',
    count: `${counts[cat.id] || 0} Recursos`,
  }))

  return (
    <div className="p-6 md:p-10 lg:p-12 space-y-10 max-w-6xl mx-auto">

      <Reveal>
        <div className="relative overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[var(--highlight),var(--shadow-pop)] md:p-11">
          <div className="relative z-10 max-w-2xl space-y-4">
            <h1 className="font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-50 md:text-[40px]">
              La Academia
            </h1>
            <p className="max-w-xl text-[15px] font-medium leading-relaxed text-ink-300">
              Explora por categoría todas las plantillas, presets, samples y guías exclusivas de la comunidad.
            </p>
          </div>
        </div>
      </Reveal>

      <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(cat => (
          <StaggerItem key={cat.slug}>
            <CategoryCard data={cat} />
          </StaggerItem>
        ))}
      </StaggerGroup>

    </div>
  )
}
