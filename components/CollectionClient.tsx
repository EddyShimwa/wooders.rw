'use client'

import { useMemo, useState, useCallback, useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Header } from '@/components/Header'
import { ProductCard } from '@/components/ProductCard'
import { Product, PaginatedResponse } from '@/types/product'
import { Search, X } from 'lucide-react'
import { LoadingLogo } from '@/components/ui/LoadingLogo'
import { ProductCardSkeleton } from '@/components/ui/ProductCardSkeleton'
import { HandSawIcon } from '@/components/icons/WoodworkingIcons'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const ProductLightbox = dynamic(
  () => import('@/components/ProductLightbox').then((mod) => mod.ProductLightbox),
  { ssr: false }
)

const fetchProducts = async ({ 
  page = 1, 
  categoryId, 
  query = '',
  limit = 12 
}: { 
  page?: number, 
  categoryId?: string, 
  query?: string,
  limit?: number 
}): Promise<PaginatedResponse<Product>> => {
  const skip = (page - 1) * limit
  const categoryQuery = categoryId && categoryId !== 'All' ? `&categoryId=${categoryId}` : ''
  const searchParam = query ? `&query=${encodeURIComponent(query)}` : ''
  const response = await fetch(`/api/products?limit=${limit}&skip=${skip}${categoryQuery}${searchParam}`)
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.error || 'Failed to load products')
  }
  return data as PaginatedResponse<Product>
}

export default function CollectionClient({
  initialProducts,
  categories,
  activeCategory,
}: {
  initialProducts?: PaginatedResponse<Product>
  categories: { id: string; name: string; slug: string }[]
  activeCategory?: { id: string; heading: string; intro: string }
}) {
  const selectedCategoryId = activeCategory?.id
  const queryClient = useQueryClient()
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [searchInput, setSearchInput] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [wishlist, setWishlist] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const ITEMS_PER_PAGE = 24

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput)
      setPage(1) // Reset to first page on new search
    }, 500)
    return () => clearTimeout(timer)
  }, [searchInput])

  const {
    data: productsResponse,
    isLoading,
    isPlaceholderData
  } = useQuery({
    queryKey: ['products', selectedCategoryId, page, debouncedQuery],
    queryFn: () => fetchProducts({ 
      page, 
      categoryId: selectedCategoryId, 
      query: debouncedQuery,
      limit: ITEMS_PER_PAGE 
    }),
    staleTime: 1000 * 60 * 5, // 5 minutes
    initialData:
      initialProducts && page === 1 && !debouncedQuery
        ? initialProducts
        : undefined,
    placeholderData: (previousData) => previousData, // Keep old data while fetching new page
  })

  const products = productsResponse?.items || []
  const totalItems = productsResponse?.total || 0
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE)

  const prefetchPage = (pageToPrefetch: number) => {
    if (pageToPrefetch < 1 || pageToPrefetch > totalPages) return
    queryClient.prefetchQuery({
      queryKey: ['products', selectedCategoryId, pageToPrefetch, debouncedQuery],
      queryFn: () => fetchProducts({ 
        page: pageToPrefetch, 
        categoryId: selectedCategoryId, 
        query: debouncedQuery,
        limit: ITEMS_PER_PAGE 
      }),
      staleTime: 1000 * 60 * 5, // 5 minutes
    })
  }

  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist])

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    )
  }, [])

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Generate page numbers for pagination
  const renderPageNumbers = () => {
    const pages: React.ReactNode[] = []
    const maxVisiblePages = 5
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <PaginationItem key={i}>
            <PaginationLink 
              onClick={() => handlePageChange(i)} 
              isActive={page === i}
              className="cursor-pointer"
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        )
      }
    } else {
      // Logic for ellipsis
      pages.push(
        <PaginationItem key={1}>
          <PaginationLink onClick={() => handlePageChange(1)} isActive={page === 1} className="cursor-pointer">1</PaginationLink>
        </PaginationItem>
      )

      if (page > 3) {
        pages.push(<PaginationItem key="ellipsis-start"><PaginationEllipsis /></PaginationItem>)
      }

      const start = Math.max(2, page - 1)
      const end = Math.min(totalPages - 1, page + 1)

      for (let i = start; i <= end; i++) {
        if (i === 1 || i === totalPages) continue
        pages.push(
          <PaginationItem key={i}>
            <PaginationLink 
              onClick={() => handlePageChange(i)} 
              isActive={page === i}
              className="cursor-pointer"
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        )
      }

      if (page < totalPages - 2) {
        pages.push(<PaginationItem key="ellipsis-end"><PaginationEllipsis /></PaginationItem>)
      }

      pages.push(
        <PaginationItem key={totalPages}>
          <PaginationLink onClick={() => handlePageChange(totalPages)} isActive={page === totalPages} className="cursor-pointer">{totalPages}</PaginationLink>
        </PaginationItem>
      )
    }
    return pages
  }

  return (
    <div className="legacy-light min-h-screen bg-background">
      <Header />

      <section className="pt-40 pb-20 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            {/* No entrance animation: it hid the heading until JS loaded. */}
            <div className="max-w-2xl">
              <p className="text-wood-light font-semibold tracking-[0.2em] uppercase text-[10px] mb-6">Artisan Catalog</p>
              <h1 className="text-4xl md:text-6xl font-serif font-medium tracking-tight leading-tight mb-8 text-wood-dark">
                {activeCategory?.heading ?? (
                  <>The <span className="italic font-normal text-wood-dark/40">Collection</span></>
                )}
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed font-light font-sans">
                {activeCategory?.intro ??
                  'Browse our full range of handcrafted wood products, where Rwandan tradition meets modern living.'}
              </p>
            </div>

            <div className="flex flex-col gap-8 w-full md:w-auto items-end">
              <div className="relative group w-full md:w-80 border-b-2 border-wood-light/30 focus-within:border-wood-dark transition-colors pb-2">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 text-wood-dark/40 group-focus-within:text-wood-dark transition-colors" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-8 pr-8 py-2 bg-transparent focus:outline-none font-sans font-medium text-wood-dark text-sm placeholder:text-wood-dark/30"
                />
                {searchInput && (
                  <button
                    onClick={() => setSearchInput('')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-wood-dark/40 hover:text-wood-dark transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Links, not buttons: each category is its own indexable page. */}
              <nav
                aria-label="Categories"
                className="flex gap-8 overflow-x-auto pb-2 scrollbar-hide no-scrollbar w-full"
              >
                {[{ id: undefined, name: 'All', slug: '' }, ...categories].map((cat) => {
                  const isActive = cat.id === selectedCategoryId
                  return (
                    <Link
                      key={cat.slug}
                      href={cat.slug ? `/collection/${cat.slug}` : '/collection'}
                      aria-current={isActive ? 'page' : undefined}
                      className={`whitespace-nowrap text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-300 py-1 border-b-2 ${
                        isActive
                          ? 'text-wood-dark border-wood-light'
                          : 'text-wood-dark/70 border-transparent hover:text-wood-dark'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Product grid */}
          <div className={cn(
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10 pt-12 transition-opacity duration-300",
            (isLoading && products.length === 0) || isPlaceholderData ? "opacity-50" : "opacity-100"
          )}>
            {isLoading && products.length === 0 ? (
              Array.from({ length: 12 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            ) : (
              products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isInWishlist={wishlistSet.has(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onProductClick={setSelectedProduct}
                />
              ))
            )}
          </div>

          {/* Proper Pagination UI */}
          {totalPages > 1 && !isLoading && (
            <div className="mt-20">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      onClick={() => handlePageChange(page - 1)}
                      onMouseEnter={() => prefetchPage(page - 1)}
                      className={cn(
                        "cursor-pointer",
                        page === 1 && "pointer-events-none opacity-50"
                      )}
                    />
                  </PaginationItem>
                  
                  {renderPageNumbers()}

                  <PaginationItem>
                    <PaginationNext 
                      onClick={() => handlePageChange(page + 1)}
                      onMouseEnter={() => prefetchPage(page + 1)}
                      className={cn(
                        "cursor-pointer",
                        page === totalPages && "pointer-events-none opacity-50"
                      )}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}

          {isLoading && products.length === 0 && (
            <div className="flex justify-center py-20">
              <LoadingLogo text="Gathering our collection..." />
            </div>
          )}

          {!isLoading && products.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-40"
            >
              <HandSawIcon className="h-12 w-12 mx-auto mb-6 text-wood-dark/20" />
              <h3 className="text-3xl font-normal tracking-tighter mb-4 text-wood-dark">No Products Found</h3>
              <p className="text-wood-dark/50 mb-10 max-w-sm mx-auto font-normal">We couldn&apos;t find products matching your filters. Try a different keyword or category.</p>
              <button
                onClick={() => setSearchInput('')}
                className="text-[10px] font-normal tracking-[0.2em] uppercase border-b border-wood-dark pb-1 hover:text-wood-light hover:border-wood-light transition-colors"
              >
                Clear search
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ===== PRODUCT LIGHTBOX ===== */}
      <ProductLightbox
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        allProducts={products}
        onNavigate={setSelectedProduct}
      />
    </div>
  )
}
