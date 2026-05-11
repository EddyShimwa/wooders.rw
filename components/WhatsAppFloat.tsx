'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getGeneralInquiryLink } from '@/lib/whatsapp'

export function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={getGeneralInquiryLink()}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 20 }}
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-wood-dark text-white pl-2 pr-6 py-2 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-white/10 backdrop-blur-md hover:bg-wood-light hover:text-wood-dark transition-all duration-500 group"
          aria-label="Chat with Wooders on WhatsApp"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-wood-light text-wood-dark group-hover:bg-white transition-colors duration-500">
            <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current">
              <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.9 15.9 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.31 22.606c-.39 1.1-1.932 2.012-3.182 2.278-.856.18-1.974.324-5.736-1.232-4.812-1.99-7.912-6.876-8.152-7.194-.23-.318-1.932-2.57-1.932-4.9s1.222-3.476 1.656-3.952c.434-.476.948-.596 1.264-.596.316 0 .632.002.908.016.292.014.682-.11 1.068.814.39.94 1.328 3.238 1.444 3.472.116.234.194.508.038.814-.156.318-.234.508-.468.786-.234.278-.49.62-.702.832-.234.234-.478.488-.206.956.272.468 1.212 2 2.602 3.238 1.784 1.59 3.288 2.082 3.756 2.316.468.234.742.196 1.014-.118.272-.316 1.168-1.36 1.48-1.828.312-.468.624-.39 1.054-.234.434.156 2.726 1.286 3.194 1.52.468.234.78.352.896.546.116.194.116 1.128-.274 2.228z"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-[0.1em] uppercase opacity-50 leading-none mb-1">Contact Us</span>
            <span className="text-sm font-bold tracking-tight leading-none">WhatsApp</span>
          </div>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
