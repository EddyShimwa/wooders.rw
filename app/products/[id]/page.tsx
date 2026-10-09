import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllProducts, getProductById } from '@/lib/contentful'
import { ProductDetailsClient } from '@/components/ProductDetailsClient'
import { JsonLd } from '@/components/JsonLd'
import {
  SITE_NAME,
  absoluteUrl,
  breadcrumbJsonLd,
  truncate,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo'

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
  if (!product) return { title: 'Product not found', robots: { index: false, follow: false } }

  const title = product.category ? `${product.name} - ${product.category}` : product.name
  const description = truncate(
    product.description ||
      `${product.name}, a handcrafted wooden piece made by hand in Kigali, Rwanda. Order on WhatsApp with delivery across Rwanda.`
  )
  const url = absoluteUrl(`/products/${product.id}`)
  const image = product.image || absoluteUrl(DEFAULT_OG_IMAGE)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [{ url: image, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
  }
}

export default async function ProductDetailsPage({ params }: Props) {
  const { id } = await params
  const product = await getProductById(id)
  if (!product) notFound()

  const url = absoluteUrl(`/products/${product.id}`)

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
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
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Collection', path: '/collection' },
            { name: product.name, path: `/products/${product.id}` },
          ]),
        ]}
      />
      <ProductDetailsClient product={product} />
    </>
  )
}
