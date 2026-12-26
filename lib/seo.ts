import type { Metadata } from 'next'

export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://wooders.rw').replace(/\/+$/, '')

export const SITE_NAME = 'Wooders Rwanda'
export const SITE_TAGLINE = 'Handcrafted Wooden Furniture & Decor in Kigali'
export const SITE_DESCRIPTION =
  'Wooders is a Kigali woodworking studio making handcrafted wooden furniture and decor for homes, hotels, offices and restaurants. Delivery across Rwanda. Order on WhatsApp.'

export const CONTACT = {
  email: 'woodersrwanda@gmail.com',
  phone: '+250780609878',
  instagram: 'https://www.instagram.com/wooders_rw',
}

export const DEFAULT_OG_IMAGE = '/images/wooders_hero.png'

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export function truncate(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

/** Next replaces a parent's openGraph wholesale, so every page needs the full set. */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = 'Handcrafted wooden furniture by Wooders, Kigali',
}: {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
}): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_RW',
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] },
  }
}

/** A category with a single piece is near-duplicate of that product's page. */
export const isIndexableCategory = (category: { products: unknown[] }) =>
  category.products.length > 1

export function itemListJsonLd(products: { id: string; name: string }[], name?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(`/products/${p.id}`),
      name: p.name.trim(),
    })),
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['FurnitureStore', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Wooders',
    url: SITE_URL,
    logo: absoluteUrl('/images/logo.png'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description: SITE_DESCRIPTION,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    priceRange: 'RWF',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kigali',
      addressCountry: 'RW',
    },
    areaServed: { '@type': 'Country', name: 'Rwanda' },
    sameAs: [CONTACT.instagram],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT.phone,
        contactType: 'sales',
        availableLanguage: ['en', 'rw', 'fr'],
      },
    ],
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
