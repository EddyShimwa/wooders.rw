import type { MetadataRoute } from 'next'
import { getAllProducts, getCollectionCategories } from '@/lib/contentful'
import { absoluteUrl, isIndexableCategory } from '@/lib/seo'
import type { Product } from '@/types/product'

export const revalidate = 21600

const newest = (products: Product[]) =>
  products.map((p) => p.updatedAt).filter(Boolean).sort().at(-1)

// A Contentful error throws, so the last good sitemap keeps being served.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([getAllProducts(), getCollectionCategories()])

  return [
    { url: absoluteUrl('/'), lastModified: newest(products) },
    { url: absoluteUrl('/collection'), lastModified: newest(products) },
    { url: absoluteUrl('/delivery') },
    ...categories.filter(isIndexableCategory).map((c) => ({
      url: absoluteUrl(`/collection/${c.slug}`),
      lastModified: newest(c.products),
    })),
    ...products.map((p) => ({
      url: absoluteUrl(`/products/${p.id}`),
      lastModified: p.updatedAt,
    })),
  ]
}
