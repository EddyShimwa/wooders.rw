import type { MetadataRoute } from 'next'
import { getAllProducts } from '@/lib/contentful'
import { absoluteUrl } from '@/lib/seo'

export const revalidate = 21600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const products = await getAllProducts().catch(() => [])

  return [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/collection'), lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: absoluteUrl('/delivery'), lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    ...products.map((p) => ({
      url: absoluteUrl(`/products/${p.id}`),
      lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
