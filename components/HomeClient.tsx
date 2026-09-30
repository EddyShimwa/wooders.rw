'use client'

import { useMemo, useState, useCallback, useRef, useEffect } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react'

import { Header } from '@/components/Header'
import { ProductCard } from '@/components/ProductCard'
import { StarField } from '@/components/StarField'
import { useIsMobile } from '@/hooks/use-mobile'
import { getGeneralInquiryLink } from '@/lib/whatsapp'
import { Product } from '@/types/product'
import { Category } from '@/types/category'
import { Testimonial } from '@/types/testimonial'
import { Hero } from '@/types/hero'
import {
  HandPlaneIcon,
  JointerIcon,
  WoodenLogIcon,
} from '@/components/icons/WoodworkingIcons'

const TestimonialModal = dynamic(
  () => import('@/components/TestimonialModal').then((m) => m.TestimonialModal),
  { ssr: false }
)
const TestimonialsCarousel = dynamic(
  () => import('@/components/TestimonialsCarousel').then((m) => m.TestimonialsCarousel),
  { ssr: false, loading: () => null }
)
const ProductLightbox = dynamic(
  () => import('@/components/ProductLightbox').then((m) => m.ProductLightbox),
  { ssr: false }
)

const ACTS = ['Arrival', 'Collection', 'Studio', 'Proof', 'Contact'] as const

interface HomeClientProps {
  initialCategories: Category[]
  initialHero: Hero | null
  initialTestimonials: Testimonial[]
}

export default function HomeClient({
  initialCategories,
  initialHero,
  initialTestimonials,
}: HomeClientProps) {
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [wishlist, setWishlist] = useState<string[]>([])
  const [activeAct, setActiveAct] = useState(0)

  const isMobile = useIsMobile()
  const reduceMotion = useReducedMotion()

  /**
   * The stage only pins and transforms where it is affordable and wanted.
   * On a phone, on reduced motion, or on a low-core device the acts become an
   * ordinary vertical document — same world, same palette, no scroll fight.
   */
  const [capable, setCapable] = useState(false)
  useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 4
    setCapable(cores >= 4)
  }, [])
  const stage = capable && !isMobile && !reduceMotion

  const allProducts = useMemo(
    () => initialCategories.flatMap((c) => c.products || []),
    [initialCategories]
  )
  const featured = useMemo(() => allProducts.slice(0, 12), [allProducts])
  // The opening viewport is carried by a single lit piece, so it has to be one
  // that actually has a photograph.
  const specimen = useMemo(
    () => featured.find((p) => !!p.image),
    [featured]
  )
  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist])

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }, [])

  const actRefs = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = actRefs.current.indexOf(entry.target as HTMLElement)
            if (i >= 0) setActiveAct(i)
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    actRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const setActRef = (i: number) => (el: HTMLElement | null) => {
    actRefs.current[i] = el
  }

  return (
    <div className="relative">
      {/* ── The fixed void. Never scrolls. ───────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-void" />
        <div className="absolute inset-0 opacity-90">
          <StarField interactive={stage} />
        </div>
        {/* Nebula bloom, upper-left: the raking light source for the whole gallery. */}
        <div
          className="absolute -left-[10%] -top-[15%] h-[70vh] w-[70vh] rounded-full opacity-[0.16] blur-[140px]"
          style={{ background: 'radial-gradient(circle, hsl(34 70% 58%), transparent 68%)' }}
        />
        <div
          className="absolute -bottom-[25%] right-[-5%] h-[60vh] w-[60vh] rounded-full opacity-[0.10] blur-[150px]"
          style={{ background: 'radial-gradient(circle, hsl(22 60% 40%), transparent 70%)' }}
        />
        {/* Horizonless falloff. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, transparent 18%, hsl(24 22% 5% / 0.72) 78%, hsl(24 24% 3%) 100%)',
          }}
        />
      </div>

      <Header />
      <InstrumentRail
        act={activeAct}
        pieceCount={allProducts.length}
        visible={!isMobile}
      />

      <main className="relative z-10">
        {/* ══ ACT I · ARRIVAL ═══════════════════════════════════════════ */}
        <ActArrival
          actRef={setActRef(0)}
          hero={initialHero}
          specimen={specimen}
          stage={stage}
          onOpenSpecimen={() => specimen && setSelectedProduct(specimen)}
        />

        {/* ══ ACT II · COLLECTION ═══════════════════════════════════════ */}
        <ActCollection
          actRef={setActRef(1)}
          featured={featured}
          total={allProducts.length}
          stage={stage}
          wishlistSet={wishlistSet}
          onToggleWishlist={toggleWishlist}
          onSelect={setSelectedProduct}
        />

        {/* ══ ACT III · STUDIO ══════════════════════════════════════════ */}
        <ActStudio actRef={setActRef(2)} />

        {/* ══ ACT IV · PROOF ════════════════════════════════════════════ */}
        <ActProof
          actRef={setActRef(3)}
          testimonials={initialTestimonials}
          onShare={() => setIsTestimonialModalOpen(true)}
        />

        {/* ══ ACT V · CONTACT ═══════════════════════════════════════════ */}
        <ActContact actRef={setActRef(4)} />
      </main>

      <ProductLightbox
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        allProducts={allProducts}
        onNavigate={setSelectedProduct}
      />
      <TestimonialModal
        isOpen={isTestimonialModalOpen}
        onClose={() => setIsTestimonialModalOpen(false)}
      />
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
   The instrument rail: position in the sequence and the live piece count.
   Mono is reserved for figures, which is what this rail is made of.
   ───────────────────────────────────────────────────────────────────────── */
function InstrumentRail({
  act,
  pieceCount,
  visible,
}: {
  act: number
  pieceCount: number
  visible: boolean
}) {
  if (!visible) return null
  return (
    <div
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 [@media(min-width:1620px)]:block"
      aria-hidden="true"
    >
      <div className="flex flex-col items-end gap-5">
        {ACTS.map((name, i) => (
          <div key={name} className="flex items-center gap-3">
            <span
              className={`font-instrument text-[10px] transition-colors duration-500 ${
                i === act ? 'text-nebula' : 'text-ink-faint/0'
              }`}
            >
              {name}
            </span>
            <span
              className={`block h-px transition-all duration-500 ease-settle ${
                i === act ? 'w-8 bg-nebula' : 'w-3 bg-ink-faint/40'
              }`}
            />
          </div>
        ))}
        <div className="mt-3 border-t border-border pt-3 text-right">
          <span className="font-instrument text-[10px] tabular text-ink-faint">
            {String(pieceCount).padStart(2, '0')} pieces
          </span>
        </div>
      </div>
    </div>
  )
}

/* ── ACT I ─────────────────────────────────────────────────────────────── */
function ActArrival({
  hero,
  specimen,
  stage,
  onOpenSpecimen,
  actRef,
}: {
  hero: Hero | null
  specimen?: Product
  stage: boolean
  onOpenSpecimen: () => void
  actRef: (el: HTMLElement | null) => void
}) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const typeY = useTransform(scrollYProgress, [0, 1], ['0%', '-55%'])
  const typeOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0])
  const specimenY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const specimenScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  // Pointer-driven settle on the specimen: two axes, spring-damped.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), {
    stiffness: 110,
    damping: 18,
  })
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), {
    stiffness: 110,
    damping: 18,
  })

  const onPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stage) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const resetPointer = () => {
    px.set(0)
    py.set(0)
  }

  const headline = hero?.title ?? 'Handcrafted in Rwanda, built for legacy.'
  const subtitle =
    hero?.subtitle ??
    'Wooden furniture and decor made by hand in Kigali, for homes and businesses across Rwanda.'

  return (
    <section
      ref={(el) => {
        sectionRef.current = el
        actRef(el)
      }}
      className={stage ? 'relative h-[190vh]' : 'relative'}
      aria-label="Arrival"
    >
      <div
        className={
          stage
            ? 'sticky top-0 flex h-screen items-center overflow-hidden'
            : 'flex min-h-[92vh] items-center overflow-hidden pb-16 pt-28'
        }
      >
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Type block, held off-axis left. */}
            <motion.div
              style={stage ? { y: typeY, opacity: typeOpacity } : undefined}
              className="lg:col-span-7 lg:pr-8"
            >
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[2.6rem] font-semibold text-ink sm:text-6xl lg:text-[5.2rem]"
              >
                {headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.35 }}
                className="mt-7 max-w-[54ch] text-base leading-relaxed text-ink-soft sm:text-lg"
              >
                {subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5 }}
                className="mt-10"
              >
                <div className="rule-nebula h-px w-full max-w-md" />
                <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                  <button
                    onClick={() =>
                      document
                        .getElementById('collection')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="group inline-flex h-12 w-full items-center justify-center gap-3 bg-ink px-8 text-[13px] font-semibold tracking-tight text-void transition-colors duration-500 hover:bg-nebula sm:w-auto sm:justify-start"
                  >
                    Explore the collection
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-settle group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                  <a
                    href={getGeneralInquiryLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 w-full items-center justify-center border border-border px-7 text-[13px] font-medium text-ink-soft transition-colors duration-500 hover:border-nebula hover:text-ink sm:w-auto"
                  >
                    Ask us on WhatsApp
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* The lit specimen, right of centre, standing on its reflection. */}
            <motion.div
              style={stage ? { y: specimenY, scale: specimenScale } : undefined}
              className="lg:col-span-5"
            >
              {specimen ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.3, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onPointerMove={onPointer}
                  onPointerLeave={resetPointer}
                  style={{ perspective: 1200 }}
                  className="relative mx-auto w-full max-w-md"
                >
                  <motion.button
                    onClick={onOpenSpecimen}
                    style={stage ? { rotateX: rx, rotateY: ry } : undefined}
                    className="group relative block w-full text-left"
                    aria-label={`View ${specimen.name}`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-void-raised shadow-lift-3">
                      <Image
                        src={specimen.image}
                        alt={specimen.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 90vw, 32vw"
                        className="object-cover brightness-[0.86] contrast-[1.05] saturate-[0.95]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(125% 105% at 45% 35%, transparent 26%, hsl(24 22% 5% / 0.45) 74%, hsl(24 22% 5% / 0.9) 100%)',
                        }}
                      />
                      {/* Cold rim along the lit edge. */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-nebula/25 via-transparent to-transparent mix-blend-screen" />
                      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-nebula/25" />
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-border pt-3">
                      <span className="text-sm font-medium text-ink">
                        {specimen.name}
                      </span>
                      <span className="font-instrument tabular text-xs text-nebula">
                        RWF {specimen.price?.toLocaleString() ?? '\u2014'}
                      </span>
                    </div>
                  </motion.button>

                  {/* The doubling: gives the artifact a floor instead of floating. */}
                  <div
                    className="specimen-reflection pointer-events-none absolute left-0 top-full h-40 w-full overflow-hidden"
                    aria-hidden="true"
                  >
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src={specimen.image}
                        alt=""
                        fill
                        sizes="32vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <EmptySlot
                  label="First piece"
                  fallback
                  className="mx-auto max-w-md"
                />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── ACT II ────────────────────────────────────────────────────────────── */
function ActCollection({
  featured,
  total,
  stage,
  wishlistSet,
  onToggleWishlist,
  onSelect,
  actRef,
}: {
  featured: Product[]
  total: number
  stage: boolean
  wishlistSet: Set<string>
  onToggleWishlist: (id: string) => void
  onSelect: (p: Product) => void
  actRef: (el: HTMLElement | null) => void
}) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.25'],
  })
  const depth = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.6 })

  return (
    <section
      id="collection"
      ref={(el) => {
        sectionRef.current = el
        actRef(el)
      }}
      className="relative py-28 lg:py-40"
      aria-label="Collection"
    >
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-3xl font-semibold text-ink md:text-5xl">
            Pieces currently in the collection
          </h2>
          <Link
            href="/collection"
            className="group inline-flex shrink-0 items-center gap-3 border-b border-border pb-2 text-[13px] font-medium text-ink-soft transition-colors duration-500 hover:border-nebula hover:text-ink"
          >
            View all
            <span className="font-instrument text-[11px] tabular text-nebula">
              {String(total).padStart(2, '0')}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-6 h-px w-full rule-nebula" />

        {featured.length > 0 ? (
          <div
            className="mt-14 grid grid-cols-6 gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-6"
            style={stage ? { perspective: 1400 } : undefined}
          >
            {featured.map((product, i) => (
              <AssemblingSpecimen
                key={product.id}
                index={i}
                depth={depth}
                stage={stage}
              >
                <ProductCard
                  product={product}
                  isInWishlist={wishlistSet.has(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onProductClick={onSelect}
                  aspect={SCALE_PLAN[i % SCALE_PLAN.length].aspect}
                />
              </AssemblingSpecimen>
            ))}
          </div>
        ) : (
          /* The catalogue is empty: unfilled slots awaiting their pieces,
             not an apology in the middle of a void. */
          <div className="mt-14 grid grid-cols-6 gap-4 lg:grid-cols-12 lg:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`${SCALE_PLAN[i % SCALE_PLAN.length].span}`}
              >
                <EmptySlot label={`Slot ${String(i + 1).padStart(2, '0')}`} />
              </div>
            ))}
            <div className="col-span-6 mt-4 lg:col-span-12">
              <p className="max-w-[60ch] text-sm leading-relaxed text-ink-soft">
                The catalogue is not loaded right now. Message us on WhatsApp and
                we will send photographs and prices of what is currently in the
                workshop.
              </p>
              <a
                href={getGeneralInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 items-center bg-ink px-7 text-[13px] font-semibold text-void transition-colors duration-500 hover:bg-nebula"
              >
                Ask what is available
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* Deliberately mismatched scales: the grid snaps to whole units, the pieces
   inside it do not agree on size. */
const SCALE_PLAN = [
  { span: 'col-span-6 lg:col-span-7', aspect: 'aspect-[16/11]' },
  { span: 'col-span-6 lg:col-span-5', aspect: 'aspect-[4/5]' },
  { span: 'col-span-3 lg:col-span-4', aspect: 'aspect-[3/4]' },
  { span: 'col-span-3 lg:col-span-3', aspect: 'aspect-square' },
  { span: 'col-span-6 lg:col-span-5', aspect: 'aspect-[5/4]' },
  { span: 'col-span-3 lg:col-span-4', aspect: 'aspect-[3/4]' },
  { span: 'col-span-3 lg:col-span-4', aspect: 'aspect-square' },
  { span: 'col-span-6 lg:col-span-4', aspect: 'aspect-[4/5]' },
  { span: 'col-span-3 lg:col-span-6', aspect: 'aspect-[16/10]' },
  { span: 'col-span-3 lg:col-span-6', aspect: 'aspect-[4/3]' },
  { span: 'col-span-6 lg:col-span-5', aspect: 'aspect-[5/4]' },
  { span: 'col-span-6 lg:col-span-7', aspect: 'aspect-[16/11]' },
]

function AssemblingSpecimen({
  index,
  depth,
  stage,
  children,
}: {
  index: number
  depth: MotionValue<number>
  stage: boolean
  children: React.ReactNode
}) {
  const plan = SCALE_PLAN[index % SCALE_PLAN.length]
  // Each piece arrives from its own distance, so the grid assembles rather
  // than fading in as one block.
  const lag = (index % 4) * 0.08
  const z = useTransform(depth, [0 + lag, 0.75 + lag], [-420 - index * 30, 0])
  const opacity = useTransform(depth, [0 + lag, 0.45 + lag], [0, 1])
  const y = useTransform(depth, [0 + lag, 0.8 + lag], [70, 0])

  if (!stage) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: (index % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
        className={plan.span}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      style={{ z, opacity, y, transformStyle: 'preserve-3d' }}
      className={plan.span}
    >
      {children}
    </motion.div>
  )
}

/* ── ACT III ───────────────────────────────────────────────────────────── */
const STUDIO_FACTS = [
  {
    Icon: WoodenLogIcon,
    title: 'Bespoke, to your room',
    body: 'Pieces are made to the dimensions of the space they are going into, not to a catalogue standard.',
  },
  {
    Icon: HandPlaneIcon,
    title: 'Made by hand in Kigali',
    body: 'Every piece is cut, joined and finished in our own workshop, by the people who will tell you how long it takes.',
  },
  {
    Icon: JointerIcon,
    title: 'Delivered across Rwanda',
    body: 'Standard delivery runs two to five business days. Cost and timing depend on where you are and how large the order is.',
  },
]

function ActStudio({
  actRef,
}: {
  actRef: (el: HTMLElement | null) => void
}) {
  return (
    <section
      id="about"
      ref={actRef}
      className="relative py-28 lg:py-40 content-auto-section"
      aria-label="Studio"
    >
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold text-ink md:text-5xl">
              A woodworking studio in Kigali.
            </h2>
            <p className="mt-7 max-w-[58ch] text-base leading-relaxed text-ink-soft">
              Wooders makes wooden furniture and decor for homes, offices,
              hotels and institutions across Rwanda. The work is handmade, the
              process is visible, and the person who answers your message is the
              person who can tell you what is possible.
            </p>
            <a
              href={getGeneralInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-3 border-b border-border pb-2 text-[13px] font-medium text-ink-soft transition-colors duration-500 hover:border-nebula hover:text-ink"
            >
              Talk to the workshop
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* A spec rail, not a row of matching cards. */}
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="divide-y divide-border border-y border-border">
              {STUDIO_FACTS.map(({ Icon, title, body }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex gap-6 py-8"
                >
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-nebula/70 transition-colors duration-500 group-hover:text-nebula" />
                  <div>
                    <dt className="text-base font-semibold text-ink">{title}</dt>
                    <dd className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-soft">
                      {body}
                    </dd>
                  </div>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── ACT IV ────────────────────────────────────────────────────────────── */
function ActProof({
  testimonials,
  onShare,
  actRef,
}: {
  testimonials: Testimonial[]
  onShare: () => void
  actRef: (el: HTMLElement | null) => void
}) {
  return (
    <section
      id="testimonials"
      ref={actRef}
      className="relative py-28 lg:py-40 content-auto-section"
      aria-label="Proof"
    >
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-lg font-display text-3xl font-semibold text-ink md:text-5xl">
            What customers said afterwards
          </h2>
          <button
            onClick={onShare}
            className="inline-flex h-12 shrink-0 items-center border border-border px-7 text-[13px] font-medium text-ink-soft transition-colors duration-500 hover:border-nebula hover:text-ink"
          >
            Share your experience
          </button>
        </div>

        <div className="mt-6 h-px w-full rule-nebula" />

        <div className="mt-14">
          <TestimonialsCarousel testimonials={testimonials} isLoading={false} />
        </div>
      </div>
    </section>
  )
}

/* ── ACT V ─────────────────────────────────────────────────────────────── */
function ActContact({ actRef }: { actRef: (el: HTMLElement | null) => void }) {
  return (
    <section
      ref={actRef}
      className="relative pb-32 pt-28 lg:pb-44 lg:pt-40"
      aria-label="Contact"
    >
      <div className="container mx-auto px-6 lg:px-10">
        <div className="vitrine relative overflow-hidden p-10 md:p-16 lg:p-20">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-25 blur-[100px]"
            style={{ background: 'radial-gradient(circle, hsl(34 70% 58%), transparent 70%)' }}
            aria-hidden="true"
          />
          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="max-w-[20ch] font-display text-3xl font-semibold text-ink md:text-5xl">
                Tell us what you want made.
              </h2>
              <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink-soft">
                Send the room, the measurements you have, and a photograph if
                there is one. We will come back with what is possible, what it
                costs, and how long it takes.
              </p>
              <a
                href={getGeneralInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 inline-flex h-12 items-center gap-3 bg-ink px-8 text-[13px] font-semibold tracking-tight text-void transition-colors duration-500 hover:bg-nebula"
              >
                Start on WhatsApp
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <ul className="space-y-5 border-t border-border pt-8 lg:border-t-0 lg:pt-0">
                <ContactLine
                  Icon={Phone}
                  href="tel:+250780609878"
                  label="+250 780 609 878"
                />
                <ContactLine
                  Icon={Mail}
                  href="mailto:woodersrwanda@gmail.com"
                  label="woodersrwanda@gmail.com"
                />
                <ContactLine Icon={MapPin} label="Kigali, Rwanda" />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactLine({
  Icon,
  href,
  label,
}: {
  Icon: typeof Phone
  href?: string
  label: string
}) {
  const body = (
    <span className="flex items-center gap-4">
      <Icon className="h-4 w-4 shrink-0 text-nebula/70" />
      <span className="break-all text-sm text-ink-soft transition-colors duration-500 group-hover:text-ink">
        {label}
      </span>
    </span>
  )
  return (
    <li>
      {href ? (
        <a href={href} className="group block">
          {body}
        </a>
      ) : (
        <span className="group block">{body}</span>
      )}
    </li>
  )
}

/* An unfilled slot in the grid, awaiting its piece. */
function EmptySlot({
  label,
  className = '',
  fallback = false,
}: {
  label: string
  className?: string
  fallback?: boolean
}) {
  return (
    <div
      className={`flex ${fallback ? 'aspect-[4/5]' : 'aspect-[3/4]'} w-full items-end border border-dashed border-border/70 p-4 ${className}`}
    >
      <span className="font-instrument text-[10px] text-ink-faint">{label}</span>
    </div>
  )
}
