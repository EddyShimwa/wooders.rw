import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllProducts, getProductById } from '@/lib/contentful'
import { ProductDetailsClient } from '@/components/ProductDetailsClient'
import type { Product } from '@/types/product'
import { JsonLd } from '@/components/JsonLd'
import { absoluteUrl, breadcrumbJsonLd, pageMetadata, truncate } from '@/lib/seo'
import { slugify } from '@/lib/utils'

export const revalidate = 21600
export const dynamicParams = true

type Props = { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  const products = await getAllProducts().catch(() => [])
  return products.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = await getProductById(id)
  if (!product) return { title: 'Product not found' }

  const name = product.name.trim()
  return pageMetadata({
    title: product.category ? `${name} - ${product.category.trim()}` : name,
    description: truncate(
      product.description ||
        `${name}, a handcrafted wooden piece made by hand in Kigali, Rwanda. Order on WhatsApp with delivery across Rwanda.`
    ),
    path: `/products/${product.id}`,
    image: product.image || undefined,
    imageAlt: name,
  })
}

export default async function ProductDetailsPage({ params }: Props) {
  const { id } = await params
  const product = await getProductById(id)
  if (!product) notFound()

  // Same category first, then the rest, so no product page is a dead end.
  const others = (await getAllProducts()).filter((p) => p.id !== product.id)
  const isSibling = (p: Product) => p.categoryId === product.categoryId
  const related = [...others.filter(isSibling), ...others.filter((p) => !isSibling(p))].slice(0, 4)

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    ...(product.category
      ? [{ name: product.category.trim(), path: `/collection/${slugify(product.category)}` }]
      : []),
    { name: product.name.trim(), path: `/products/${product.id}` },
  ]

  const url = absoluteUrl(`/products/${product.id}`)

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name.trim(),
    description: product.description || undefined,
    image: product.image ? [product.image] : undefined,
    category: product.category || undefined,
    sku: product.slug || product.id,
    brand: { '@type': 'Brand', name: 'Wooders' },
    material: 'Wood',
    countryOfOrigin: 'RW',
    ...(product.price > 0 && {
      offers: {
        '@type': 'Offer',
        url,
        priceCurrency: 'RWF',
        price: product.price,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@id': `${absoluteUrl('/')}#organization` },
        areaServed: 'RW',
      },
    }),
  }

  return (
    <>
      <JsonLd
        data={[
          productJsonLd,
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <ProductDetailsClient product={product} crumbs={crumbs} related={related} />
    </>
  )
}
