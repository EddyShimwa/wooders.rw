import CollectionClient from '@/components/CollectionClient'
import { JsonLd } from '@/components/JsonLd'
import { getCollectionCategories, getPaginatedProducts } from '@/lib/contentful'
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from '@/lib/seo'

export const revalidate = 21600

export const metadata = pageMetadata({
  title: 'Collection - Handcrafted Wooden Furniture & Decor',
  description:
    'Browse the full Wooders collection: handcrafted wooden furniture, shelves, mirrors, clocks and decor made by hand in Kigali, Rwanda. Prices in RWF, delivery across Rwanda.',
  path: '/collection',
})

export default async function CollectionPage() {
  const [initialProducts, categories] = await Promise.all([
    getPaginatedProducts({ limit: 24 }).catch(() => undefined),
    getCollectionCategories().catch(() => []),
  ])

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Collection', path: '/collection' },
          ]),
          ...(initialProducts ? [itemListJsonLd(initialProducts.items)] : []),
        ]}
      />
      <CollectionClient
        initialProducts={initialProducts}
        categories={categories.map(({ id, name, slug }) => ({ id, name, slug }))}
      />
    </>
  )
}
