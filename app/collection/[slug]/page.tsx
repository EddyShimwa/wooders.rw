import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CollectionClient from '@/components/CollectionClient'
import { JsonLd } from '@/components/JsonLd'
import { CollectionCategory, getCollectionCategories } from '@/lib/contentful'
import {
  breadcrumbJsonLd,
  isIndexableCategory,
  itemListJsonLd,
  pageMetadata,
  truncate,
} from '@/lib/seo'

export const revalidate = 21600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const categories = await getCollectionCategories().catch(() => [])
  return categories.map(({ slug }) => ({ slug }))
}

const headingFor = (name: string) => (/wood/i.test(name) ? name : `Wooden ${name}`)

function introFor({ name, description, products }: CollectionCategory) {
  const prices = products.map((p) => p.price).filter((price) => price > 0)
  const from = prices.length ? ` From RWF ${Math.min(...prices).toLocaleString('en-US')}.` : ''
  const lead = (description || `${headingFor(name)} made by hand in Kigali, Rwanda`)
    .trim()
    .replace(/[.\s]*$/, '.')
  return `${lead}${from} Delivery across Rwanda, order on WhatsApp.`
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = (await getCollectionCategories()).find((c) => c.slug === slug)
  if (!category) return { title: 'Category not found' }

  return {
    ...pageMetadata({
      title: `${headingFor(category.name)} Handmade in Kigali`,
      description: truncate(introFor(category)),
      path: `/collection/${slug}`,
      image: category.products.find((p) => p.image)?.image,
      imageAlt: headingFor(category.name),
    }),
    ...(!isIndexableCategory(category) && { robots: { index: false, follow: true } }),
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const categories = await getCollectionCategories()
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const { products } = category
  const heading = headingFor(category.name)

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Collection', path: '/collection' },
            { name: heading, path: `/collection/${slug}` },
          ]),
          itemListJsonLd(products, heading),
        ]}
      />
      <CollectionClient
        initialProducts={{ items: products.slice(0, 24), total: products.length, limit: 24, skip: 0 }}
        categories={categories.map(({ id, name, slug }) => ({ id, name, slug }))}
        activeCategory={{ id: category.id, heading, intro: introFor(category) }}
      />
    </>
  )
}
