import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/server/auth/guards'

export type SoftwareManufacturer = {
  id: string
  name: string
  slug: string
  logo_url: string | null
  description: string | null
}

export type SoftwareCategory = {
  id: string
  name: string
  slug: string
  icon: string | null
}

export type SoftwareProduct = {
  id: string
  manufacturer_id: string
  name: string
  slug: string
  tagline: string | null
  description: string | null
  cover_image_url: string | null
  logo_image_url: string | null
  icon_url: string | null
  version: string | null
  compatibility: string | null
  formats: string[]
  archive_password?: string | null
  is_published: boolean
  is_featured: boolean
  manufacturer?: SoftwareManufacturer
  categories?: SoftwareCategory[]
}

export type SoftwareFeatured = Pick<
  SoftwareProduct,
  'id' | 'name' | 'slug' | 'description' | 'cover_image_url'
>

// Fetch featured products for dashboard
export async function getDashboardFeatured() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('software_products')
    .select('id, name, slug, description, cover_image_url')
    .eq('is_published', true)
    .limit(4)
  return { featuredSoftware: (data || []) as SoftwareFeatured[] }
}

export type SoftwareItem = {
  id: string
  product_id: string
  title: string
  item_type: 'installer_win' | 'installer_mac' | 'installer_amxd' | 'factory_content' | 'expansion' | 'skin' | 'presets' | 'update' | 'plugin_device'
  description: string | null
  cover_image_url: string | null
  file_size: string | null
  version: string | null
  download_url: string
  preset_count: number
  genre_tag: string | null
  sort_order: number
}

// Fetch all hub data
export async function getSoftwareHubData(includeUnpublished = false) {
  const supabase = includeUnpublished ? (await requireAdmin()).admin : await createClient()

  // Featured Products
  const { data: featuredProducts, error: featuredError } = await supabase
    .from('software_products')
    .select('*, manufacturer:software_manufacturers(*)')
    .eq('is_featured', true)
    .eq('is_published', true)

  // All Products
  const { data: allProducts, error: productsError } = await supabase
    .from('software_products')
    .select('*, manufacturer:software_manufacturers(*)')
    .in('is_published', includeUnpublished ? [true, false] : [true])
    .order('created_at', { ascending: false })

  // Manufacturers
  const { data: manufacturers, error: manufacturersError } = await supabase
    .from('software_manufacturers')
    .select('*')
    .order('name', { ascending: true })

  // Categories
  const { data: categories, error: categoriesError } = await supabase
    .from('software_categories')
    .select('*')

  const error = featuredError || productsError || manufacturersError || categoriesError
  if (error) throw error

  return {
    featuredProducts: (featuredProducts || []) as SoftwareProduct[],
    allProducts: (allProducts || []) as SoftwareProduct[],
    manufacturers: (manufacturers || []) as SoftwareManufacturer[],
    categories: (categories || []) as SoftwareCategory[]
  }
}

// Fetch single product ecosystem by slugs
export async function getProductEcosystem(manufacturerSlug: string, productSlug: string, includeUnpublished = false) {
  const supabase = includeUnpublished ? (await requireAdmin()).admin : await createClient()

  // Get Manufacturer
  const { data: manufacturer, error: manufacturerError } = await supabase
    .from('software_manufacturers')
    .select('*')
    .eq('slug', manufacturerSlug)
    .single()

  if (manufacturerError && manufacturerError.code !== 'PGRST116') throw manufacturerError
  if (!manufacturer) return null

  // Get Product
  const { data: product, error: productError } = await supabase
    .from('software_products')
    .select('*')
    .eq('manufacturer_id', manufacturer.id)
    .eq('slug', productSlug)
    .in('is_published', includeUnpublished ? [true, false] : [true])
    .single()

  if (productError && productError.code !== 'PGRST116') throw productError
  if (!product) return null

  // Get Product Items (Ecosystem: Installers, Factory, Expansions)
  const { data: items, error: itemsError } = await supabase
    .from('software_items')
    .select('*')
    .eq('product_id', product.id)
    .in('is_published', includeUnpublished ? [true, false] : [true])
    .order('sort_order', { ascending: true })

  if (itemsError) throw itemsError

  const typedItems = (items || []) as SoftwareItem[]

  // Group items for easy rendering
  const installersWin = typedItems.filter(i => i.item_type === 'installer_win')
  const installersMac = typedItems.filter(i => i.item_type === 'installer_mac')
  const installersAmxd = typedItems.filter(i => i.item_type === 'installer_amxd')
  const factoryContent = typedItems.filter(i => i.item_type === 'factory_content')
  const expansions = typedItems.filter(i => i.item_type === 'expansion')
  const skins = typedItems.filter(i => i.item_type === 'skin')
  const presets = typedItems.filter(i => i.item_type === 'presets')
  const pluginDevices = typedItems.filter(i => i.item_type === 'plugin_device')

  return {
    manufacturer: manufacturer as SoftwareManufacturer,
    product: product as SoftwareProduct,
    items: typedItems,
    grouped: {
      installersWin,
      installersMac,
      installersAmxd,
      factoryContent,
      expansions,
      skins,
      presets,
      pluginDevices
    }
  }
}
