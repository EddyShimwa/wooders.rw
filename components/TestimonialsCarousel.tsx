'use client'

import { useEffect, useState } from 'react'
import { Testimonial } from '@/types/testimonial'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import Image from 'next/image'
import { Star, Quote, ChevronRight, ChevronLeft, Image as ImageIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

interface TestimonialsCarouselProps {
  testimonials: Testimonial[]
  isLoading?: boolean
}

export function TestimonialsCarousel({ testimonials, isLoading = false }: TestimonialsCarouselProps) {
  const [mounted, setMounted] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [showMobilePhoto, setShowMobilePhoto] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setShowMobilePhoto(false)
  }, [activeIndex])

  useEffect(() => {
    if (!testimonials || testimonials.length <= 1) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [testimonials])

  if (!mounted) return null

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto py-16 px-4 md:px-8 animate-pulse flex flex-col-reverse md:flex-row gap-12 lg:gap-20 items-center">
        <div className="w-full md:w-1/3 xl:w-1/4 flex flex-row md:flex-col gap-6 overflow-hidden">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-muted shrink-0" />
              <div className="space-y-2 hidden md:block w-full">
                <div className="h-4 w-24 bg-muted rounded" />
                <div className="h-3 w-16 bg-muted rounded" />
              </div>
            </div>
          ))}
        </div>
        <div className="w-full md:w-2/3 xl:w-3/4">
          <div className="h-[400px] bg-muted/50 rounded-[2.5rem] w-full" />
        </div>
      </div>
    )
  }

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center max-w-2xl mx-auto py-24 px-6 text-center space-y-6">
        <div className="bg-wood-light/10 p-6 rounded-full">
          <Quote className="h-10 w-10 text-wood-light/40" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-serif text-wood-dark">No reviews yet</h3>
          <p className="text-muted-foreground text-sm">We are actively gathering beautiful feedback from our customers. Check back soon!</p>
        </div>
      </div>
    )
  }

  const activeTestimonial = testimonials[activeIndex]

  const n = testimonials.length;
  let visibleIndices: number[] = [];
  if (n <= 4) {
    visibleIndices = Array.from({ length: n }, (_, i) => i);
  } else {
    visibleIndices = [
      (activeIndex - 1 + n) % n,
      activeIndex,
      (activeIndex + 1) % n,
      (activeIndex + 2) % n
    ];
  }

  const nextTestimonial = () => setActiveIndex((prev) => (prev + 1) % testimonials.length)
  const prevTestimonial = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <div className="w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row gap-10 lg:gap-20 items-center md:items-stretch">
      {/* Timeline: Horizontal on Mobile, Vertical on Desktop */}
      <div className="w-full md:w-1/3 xl:w-1/4 relative flex md:py-8">
        <div className="hidden md:block absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-wood-medium/20 to-transparent -z-10" />
        
        <div className="w-full flex flex-row md:flex-col gap-4 md:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 hide-scrollbar snap-x snap-mandatory px-4 md:px-0">
          {visibleIndices.map((actualIdx) => {
            const testimonial = testimonials[actualIdx]
            const isActive = actualIdx === activeIndex

            return (
              <button
                key={testimonial._id || testimonial.id || actualIdx}
                onClick={() => setActiveIndex(actualIdx)}
                className={`snap-center shrink-0 flex items-center gap-5 text-left group transition-all duration-500 ease-out outline-none ${
                  isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-40 hover:opacity-80 hover:scale-100'
                }`}
              >
                <div className="relative shrink-0 flex items-center justify-center">
                  <Avatar className={`h-14 w-14 md:h-16 md:w-16 border-[3px] transition-all duration-500 shadow-sm z-10 ${
                    isActive ? 'border-wood-medium shadow-xl shadow-wood-dark/20' : 'border-transparent'
                  }`}>
                    {testimonial.photo && (
                      <Image 
                        src={testimonial.photo} 
                        alt={testimonial.name} 
                        fill 
                        className="object-cover" 
                        sizes="64px"
                      />
                    )}
                    <AvatarFallback className="bg-wood-light/20 text-wood-dark font-serif text-lg">
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  {isActive && (
                    <motion.div
                      layoutId="active-avatar-ring"
                      className="absolute -inset-2 rounded-full border border-wood-medium/30 z-0 hidden md:block"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
                
                <div className={`hidden md:block transition-transform duration-500 ${isActive ? 'translate-x-2' : ''}`}>
                  <span className="block font-serif font-medium text-wood-dark text-lg whitespace-nowrap">
                    {testimonial.name}
                  </span>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    <span className="text-xs font-medium text-amber-600">{(testimonial.rating || 5).toFixed(1)}</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Featured Testimonial Card */}
      <div className="w-full md:w-2/3 xl:w-3/4 relative flex flex-col justify-center">
        <div className="absolute -top-6 -left-4 md:-top-10 md:-left-10 opacity-5 -z-10 transform -rotate-6">
          <Quote className="w-32 h-32 md:w-48 md:h-48 text-wood-dark" />
        </div>
        
        <div className="relative bg-white/70 backdrop-blur-3xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-[2.5rem] p-8 md:p-12 lg:p-16 overflow-hidden group">
          {/* Decorative background glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-wood-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none transition-transform duration-1000 group-hover:translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-100/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col lg:flex-row gap-10 items-center lg:items-start"
            >
              <div className="flex-1 flex flex-col h-full w-full">
                <div className="flex gap-1.5 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 + 0.2, type: "spring", stiffness: 300 }}
                    >
                      <Star
                        className={`h-5 w-5 md:h-6 md:w-6 ${
                          (activeTestimonial.rating || 5) > i
                            ? 'fill-amber-400 text-amber-400 drop-shadow-sm'
                            : 'text-wood-dark/10'
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="flex-grow">
                  <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-wood-dark leading-snug md:leading-snug text-balance">
                    &ldquo;{activeTestimonial.feedback}&rdquo;
                  </p>
                </div>
                
                <div className="pt-8 mt-8 border-t border-wood-medium/10">
                  <span className="block font-sans font-bold tracking-widest uppercase text-xs md:text-sm text-wood-dark">
                    {activeTestimonial.name}
                  </span>
                  {activeTestimonial.product && (
                    <span className="block text-sm text-wood-medium mt-1">
                      Purchased <span className="font-medium text-wood-dark">{activeTestimonial.product}</span>
                    </span>
                  )}
                  <span className="block text-xs font-medium text-muted-foreground/60 mt-3">
                    {new Date(activeTestimonial.createdAt || Date.now()).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>

              {activeTestimonial.photo && (
                <div className="w-full lg:w-[40%] xl:w-1/3 shrink-0 mt-4 lg:mt-0 flex flex-col gap-4">
                  {/* Mobile toggle button */}
                  <div className="lg:hidden w-full z-20">
                    <button 
                      onClick={() => setShowMobilePhoto(!showMobilePhoto)}
                      className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-2xl border border-wood-medium/20 text-wood-dark bg-white/50 backdrop-blur-md font-semibold text-sm hover:bg-white hover:shadow-md transition-all active:scale-[0.98]"
                    >
                      <ImageIcon className="h-4 w-4" />
                      {showMobilePhoto ? 'Hide Customer Photo' : 'View Customer Photo'}
                    </button>
                  </div>

                  {/* Photo Container */}
                  <div className={`w-full ${!showMobilePhoto ? 'hidden lg:block' : 'block'}`}>
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ duration: 0.7, delay: 0.1, type: "spring", bounce: 0.3 }}
                      className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-wood-dark/15 ring-8 ring-white/50"
                    >
                      <Image
                        src={activeTestimonial.photo}
                        alt={`Product from ${activeTestimonial.name}`}
                        fill
                        className="object-cover transition-transform duration-1000 hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </motion.div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute top-8 right-8 md:bottom-10 md:top-auto md:right-10 flex gap-2 z-20">
            <button 
              onClick={prevTestimonial}
              className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/50 hover:bg-white backdrop-blur-md border border-white/80 flex items-center justify-center text-wood-dark hover:text-wood-dark transition-all shadow-sm hover:shadow-md active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/50 hover:bg-white backdrop-blur-md border border-white/80 flex items-center justify-center text-wood-dark hover:text-wood-dark transition-all shadow-sm hover:shadow-md active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

