import type { Metadata } from 'next'
import { getCategories, getPaginatedProducts, getHero } from '@/lib/contentful'
import { getApprovedTestimonialsServer } from '@/lib/api/serverTestimonials'
import HomeClient from '@/components/HomeClient'
import { Category } from '@/types/category'
import { JsonLd } from '@/components/JsonLd'
import { itemListJsonLd } from '@/lib/seo'

export const revalidate = 21600

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default async function Home() {
  const [categories, productsRes, hero, testimonialsRes] = await Promise.all([
    getCategories(),
    getPaginatedProducts({ limit: 50 }), 
    getHero(),
    getApprovedTestimonialsServer({ limit: 20 })
  ])

  const products = productsRes.items;
  const testimonials = testimonialsRes.items;
  const categoriesWithProducts: Category[] = categories.map((category) => ({
    ...category,
    productCount: products.filter((p) => p.categoryId === category.id).length,
    products: products.filter((p) => p.categoryId === category.id),
  }))

  return (
    <>
      <JsonLd
        data={itemListJsonLd(products.slice(0, 12), 'Featured handcrafted wooden pieces')}
      />
      <HomeClient
        initialCategories={categoriesWithProducts}
        initialHero={hero}
        initialTestimonials={testimonials}
      />
    </>
  )
}
