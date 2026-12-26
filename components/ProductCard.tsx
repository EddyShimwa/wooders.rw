'use client'

import { memo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
  isInWishlist: boolean
  onToggleWishlist: (productId: string) => void
  onProductClick: (product: Product) => void
  /** The grid deliberately mismatches scales; the card takes whatever frame it is given. */
  aspect?: string
}

/**
 * A specimen in the unlit gallery: the piece is lit, the frame is not.
 * All warmth on the card comes from the photograph — never from UI chrome.
 */
export const ProductCard = memo(
  ({
    product,
    isInWishlist,
    onToggleWishlist,
    onProductClick,
    aspect = 'aspect-[4/5]',
  }: ProductCardProps) => {
    return (
      <div className="group relative flex h-full flex-col">
        <button
          onClick={() => onProductClick(product)}
          className="relative block w-full text-left"
          aria-label={`View ${product.name}`}
        >
          <div
            className={`relative ${aspect} w-full overflow-hidden bg-void-raised shadow-lift-1 transition-shadow duration-700 ease-settle group-hover:shadow-lift-2`}
          >
            {product.image ? (
              <>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover brightness-[0.82] contrast-[1.06] saturate-[0.94] transition-all duration-1000 ease-settle group-hover:scale-[1.04] group-hover:brightness-100"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 28vw"
                />
                {/* Edge falloff into the ground: the gallery has no horizon, so
                    a photograph must not end in a hard bright edge. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(125% 105% at 50% 38%, transparent 28%, hsl(24 22% 5% / 0.5) 76%, hsl(24 22% 5% / 0.92) 100%)',
                  }}
                />
              </>
            ) : (
              /* No photograph yet. An unfilled frame is honest; the stock
                 light-gray placeholder would glare against the void. */
              <span className="absolute inset-0 flex items-end border border-dashed border-border/70 p-3">
                <span className="font-instrument text-[10px] text-ink-faint">
                  Photograph pending
                </span>
              </span>
            )}

            {/* Cold rim on the lit edge. */}
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-settle group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-nebula/20 via-transparent to-transparent mix-blend-screen" />
              <div className="absolute inset-0 ring-1 ring-inset ring-nebula/30" />
            </div>
          </div>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleWishlist(product.id)
          }}
          aria-label={
            isInWishlist
              ? `Remove ${product.name} from your list`
              : `Save ${product.name} to your list`
          }
          aria-pressed={isInWishlist}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-border bg-void/70 backdrop-blur-md transition-colors duration-500 hover:border-nebula focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors duration-500 ${
              isInWishlist ? 'fill-nebula text-nebula' : 'text-ink-soft'
            }`}
          />
        </button>

        <div className="card-meta mt-3 flex items-baseline justify-between gap-3 border-t border-border pt-3">
          <h3 className="truncate text-sm font-medium text-ink transition-colors duration-500 group-hover:text-nebula">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <span className="font-instrument tabular shrink-0 text-[11px] text-ink-soft">
            {typeof product.price === 'number'
              ? `RWF ${product.price.toLocaleString()}`
              : 'On request'}
          </span>
        </div>
        {product.category ? (
          <p className="card-meta mt-1 truncate text-[12px] text-ink-faint">{product.category}</p>
        ) : null}
      </div>
    )
  }
)

ProductCard.displayName = 'ProductCard'
