import CollectionClient from '@/components/CollectionClient'
import { JsonLd } from '@/components/JsonLd'
import { getPaginatedProducts } from '@/lib/contentful'
import { absoluteUrl } from '@/lib/seo'

export const revalidate = 21600

export default async function CollectionPage() {
  const initialProducts = await getPaginatedProducts({ limit: 24 }).catch(() => undefined)

  return (
    <>
      {initialProducts && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: initialProducts.items.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(`/products/${p.id}`),
              name: p.name,
            })),
          }}
        />
      )}
      <CollectionClient initialProducts={initialProducts} />
    </>
  )
}
