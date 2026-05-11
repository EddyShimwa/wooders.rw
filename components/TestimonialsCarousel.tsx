'use client'

import { Testimonial } from '@/types/testimonial'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import Image from 'next/image'
import { Star, Quote } from 'lucide-react'

interface TestimonialsCarouselProps {
  testimonials: Testimonial[]
  isLoading?: boolean
}

export function TestimonialsCarousel({ testimonials, isLoading = false }: TestimonialsCarouselProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto py-16 px-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-wood-light/10 h-64 animate-pulse" />
        ))}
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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {testimonials.map((testimonial) => (
        <div 
          key={testimonial._id || testimonial.id}
          className="flex flex-col h-full bg-white p-8 rounded-[2rem] border border-wood-light/10 shadow-sm hover:shadow-xl hover:shadow-wood-dark/5 transition-all duration-300"
        >
          <div className="flex gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  (testimonial.rating || 5) > i
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-wood-dark/10'
                }`}
              />
            ))}
          </div>

          <p className="flex-grow font-sans text-base text-wood-dark/80 leading-relaxed mb-8 italic">
            &ldquo;{testimonial.feedback}&rdquo;
          </p>

          <div className="flex items-center gap-4 pt-6 border-t border-wood-light/5">
            <Avatar className="h-12 w-12 border-2 border-wood-light/20">
              {testimonial.photo ? (
                <div className="relative w-full h-full">
                  <Image 
                    src={testimonial.photo} 
                    alt={testimonial.name} 
                    fill 
                    className="object-cover" 
                    sizes="48px"
                  />
                </div>
              ) : (
                <AvatarFallback className="bg-wood-light/10 text-wood-dark font-serif">
                  {testimonial.name.charAt(0)}
                </AvatarFallback>
              )}
            </Avatar>
            <div>
              <span className="block font-sans font-bold tracking-widest uppercase text-[10px] text-wood-dark">
                {testimonial.name}
              </span>
              {testimonial.product && (
                <span className="block text-[11px] text-wood-medium mt-0.5">
                  Verified Buyer
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
