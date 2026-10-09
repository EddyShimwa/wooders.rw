import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Collection - Handcrafted Wooden Furniture & Decor',
  description:
    'Browse the full Wooders collection: handcrafted wooden furniture, shelves, mirrors, clocks and decor made by hand in Kigali, Rwanda. Prices in RWF, delivery across Rwanda.',
  alternates: { canonical: '/collection' },
  openGraph: { url: '/collection', title: 'The Wooders Collection', type: 'website' },
}

export default function CollectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Collection', path: '/collection' },
        ])}
      />
      {children}
    </>
  )
}
