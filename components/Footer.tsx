'use client'

import { Instagram, ArrowUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

/**
 * The gallery's closing plate. Act V on the home page already carries the
 * handoff, so the footer stays a quiet index rather than a second pitch.
 */
export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-border bg-void"
    >
      <div className="container mx-auto px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link href="/" onClick={scrollToTop} className="inline-block">
              <Image
                src="/images/logo.png"
                alt="Wooders"
                width={140}
                height={80}
                className="h-10 w-auto opacity-80 transition-opacity duration-500 hover:opacity-100"
              />
            </Link>
            <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-ink-soft">
              Handcrafted wooden furniture and decor, made in Kigali for homes
              and businesses across Rwanda.
            </p>
            <a
              href="https://www.instagram.com/wooders_rw?igsh=MTN5Zmo5YTk4bXJvdQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-10 w-10 items-center justify-center border border-border text-ink-soft transition-colors duration-500 hover:border-nebula hover:text-ink"
              aria-label="Wooders on Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>

          <nav className="lg:col-span-3 lg:col-start-7" aria-label="Footer">
            <ul className="space-y-4">
              {[
                { href: '/collection', label: 'Collection' },
                { href: '/#about', label: 'Studio' },
                { href: '/#testimonials', label: 'Reviews' },
                { href: '/delivery', label: 'Delivery' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink-soft transition-colors duration-500 hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:woodersrwanda@gmail.com"
                  className="break-all text-sm text-ink-soft transition-colors duration-500 hover:text-ink"
                >
                  woodersrwanda@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+250780609878"
                  className="font-instrument tabular text-sm text-ink-soft transition-colors duration-500 hover:text-ink"
                >
                  +250 780 609 878
                </a>
              </li>
              <li className="text-sm text-ink-faint">Kigali, Rwanda</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="font-instrument tabular text-[11px] text-ink-faint">
            &copy; {new Date().getFullYear()} Wooders Rwanda
          </p>
          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-[12px] font-medium text-ink-soft transition-colors duration-500 hover:text-ink"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-500 ease-settle group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
