'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'
import { Testimonial } from '@/types/testimonial'

interface TestimonialsCarouselProps {
  testimonials: Testimonial[]
  isLoading?: boolean
}

export function TestimonialsCarousel({
  testimonials,
  isLoading = false,
}: TestimonialsCarouselProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-56 animate-pulse border border-border bg-void-raised"
          />
        ))}
      </div>
    )
  }

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="flex min-h-[14rem] max-w-xl flex-col justify-end border border-dashed border-border/70 p-8">
        <p className="text-base font-medium text-ink">No reviews published yet</p>
        <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-soft">
          Reviews appear here once a customer sends one and we approve it. If you
          have bought from us, yours can be the first.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t) => {
        const rating = t.rating || 5
        return (
          <figure
            key={t._id || t.id}
            className="vitrine flex h-full flex-col p-7"
          >
            <div className="flex gap-1" aria-label={`${rating} out of 5`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 ${
                    rating > i ? 'fill-nebula text-nebula' : 'text-border'
                  }`}
                />
              ))}
            </div>

            <blockquote className="mt-6 flex-grow text-[15px] leading-relaxed text-ink-soft">
              {t.feedback}
            </blockquote>

            <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
              {t.photo ? (
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-border">
                  <Image src={t.photo} alt="" fill sizes="36px" className="object-cover" />
                </span>
              ) : (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-[11px] font-medium text-ink-soft">
                  {t.name?.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="text-sm font-medium text-ink">{t.name}</span>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
