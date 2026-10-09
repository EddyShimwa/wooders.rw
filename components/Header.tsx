'use client'

import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { getGeneralInquiryLink } from '@/lib/whatsapp'

const NAV_ITEMS = [
  { label: 'Collection', href: '/collection' },
  { label: 'Studio', href: '/#about' },
  { label: 'Reviews', href: '/#testimonials' },
  { label: 'Contact', href: '/#contact' },
]

export const Header = () => {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
      if (pathname !== '/') {
        setActiveSection('')
        return
      }
      const sections = NAV_ITEMS.filter((i) => i.href.startsWith('/#')).map((i) =>
        i.href.replace('/#', '')
      )
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(sections[i])
          return
        }
      }
      setActiveSection('')
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  // The drawer owns the scroll while it is open.
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleNavClick = useCallback(
    (e: React.MouseEvent, href: string) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      if (href.startsWith('/#') && pathname === '/') {
        e.preventDefault()
        const el = document.getElementById(href.replace('/#', ''))
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 80
          window.scrollTo({ top: y, behavior: 'smooth' })
        }
      }
      setIsMobileMenuOpen(false)
    },
    [pathname]
  )

  const isItemActive = useCallback(
    (href: string) => {
      if (href === '/collection') return pathname === '/collection'
      if (pathname !== '/' || !href.startsWith('/#')) return false
      return activeSection === href.replace('/#', '')
    },
    [activeSection, pathname]
  )

  const handleLogoClick = useCallback(
    (e: React.MouseEvent) => {
      if (pathname !== '/') return
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [pathname]
  )

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ease-settle ${
          isScrolled || !isHomePage
            ? 'border-b border-border bg-void/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-10">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <Link
              href="/"
              onClick={handleLogoClick}
              className="flex items-center"
              aria-label="Wooders, back to top"
            >
              <Image
                src="/images/logo.png"
                alt="Wooders"
                width={120}
                height={80}
                quality={90}
                priority
                className="h-9 w-auto lg:h-11"
              />
            </Link>

            <nav className="hidden items-center gap-8 md:flex">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isItemActive(item.href) ? 'page' : undefined}
                  className={`relative py-1 text-[13px] font-medium transition-colors duration-500 ${
                    isItemActive(item.href)
                      ? 'text-ink'
                      : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-nebula transition-all duration-500 ease-settle ${
                      isItemActive(item.href) ? 'w-full' : 'w-0'
                    }`}
                  />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={getGeneralInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-10 items-center bg-ink px-5 text-[12px] font-semibold tracking-tight text-void transition-colors duration-500 hover:bg-nebula sm:inline-flex"
              >
                Chat on WhatsApp
              </a>

              <button
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center border border-border text-ink transition-colors duration-500 hover:border-nebula md:hidden"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-void/80 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-[82%] max-w-sm flex-col border-l border-border bg-void-raised px-7 pb-10 pt-24 md:hidden"
            >
              <nav className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="border-b border-border py-5 text-left text-lg font-medium text-ink-soft transition-colors duration-300 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <a
                href={getGeneralInquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex h-12 items-center justify-center bg-ink text-[13px] font-semibold text-void transition-colors duration-500 hover:bg-nebula"
              >
                Chat on WhatsApp
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
