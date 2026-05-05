"use client"

import { Mail, Phone, MapPin, Instagram, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer id="contact" className="bg-wood-dark text-white overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-wood-medium/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 py-16 lg:py-24 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-12">
          
          {/* Logo + Brand */}
          <div className="flex flex-col gap-6 lg:max-w-sm">
            <Link href="/" onClick={scrollToTop} className="inline-block">
              <Image
                src="/images/logo.png"
                alt="Wooders"
                width={140}
                height={80}
                className="h-12 md:h-14 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed font-medium max-w-xs">
              Handcrafted wood products for homes and businesses across Rwanda. Bringing nature's elegance indoors.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://www.instagram.com/wooders_rw?igsh=MTN5Zmo5YTk4bXJvdQ==" target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-wood-light hover:border-wood-light transition-all duration-300 group shadow-sm" aria-label="Instagram">
                <Instagram className="h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Links & Info */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 lg:gap-16 w-full lg:w-auto">
            
            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-wood-light/90">Navigation</h4>
              <nav className="flex flex-col gap-4">
                <Link href="/collection" className="text-sm font-medium text-white/70 hover:text-white hover:translate-x-1 transition-all flex w-max">Collection</Link>
                <Link href="/#about" className="text-sm font-medium text-white/70 hover:text-white hover:translate-x-1 transition-all flex w-max">About Us</Link>
                <Link href="/#testimonials" className="text-sm font-medium text-white/70 hover:text-white hover:translate-x-1 transition-all flex w-max">Customer Reviews</Link>
              </nav>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-wood-light/90">Contact</h4>
              <div className="flex flex-col gap-5">
                <a href="mailto:woodersrwanda@gmail.com" className="group flex items-start gap-3 text-sm font-medium text-white/70 hover:text-white transition-colors">
                  <div className="h-6 w-6 rounded flex items-center justify-center shrink-0 text-white/50 group-hover:text-white transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="break-all mt-0.5">woodersrwanda@gmail.com</span>
                </a>
                <a href="tel:+250780609878" className="group flex items-center gap-3 text-sm font-medium text-white/70 hover:text-white transition-colors">
                  <div className="h-6 w-6 rounded flex items-center justify-center shrink-0 text-white/50 group-hover:text-white transition-colors">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span>+250 780 609 878</span>
                </a>
                <div className="flex items-start gap-3 text-sm font-medium text-white/70">
                  <div className="h-6 w-6 rounded flex items-center justify-center shrink-0 text-white/50">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="mt-0.5">Kigali, Rwanda</span>
                </div>
              </div>
            </div>

            {/* Newsletter / Call to Action */}
            <div className="space-y-6 col-span-2 md:col-span-1">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-wood-light/90">Need Help Choosing?</h4>
              <p className="text-sm text-white/60 font-medium leading-relaxed">
                Message us and we'll help you pick the right piece for your space.
              </p>
              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 group text-xs font-bold tracking-widest uppercase text-wood-light hover:text-white transition-colors pt-2"
              >
                Back to top
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 lg:mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <p className="text-white/40 text-xs font-medium tracking-wide">
            &copy; {new Date().getFullYear()} Wooders Rwanda.
          </p>
        </div>
      </div>
    </footer>
  )
}
