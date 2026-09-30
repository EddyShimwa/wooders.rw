'use client'

import { useEffect, useRef } from 'react'

type Star = {
  x: number
  y: number
  r: number
  /** Base alpha; drift and twinkle modulate around it. */
  a: number
  /** Parallax depth, 0 = far, 1 = near. */
  z: number
  phase: number
}

/**
 * The void's fixed cosmic layer.
 *
 * Procedural, so it costs a few hundred bytes of code instead of a multi-megabyte
 * video — the site's primary visitor is on Kigali mobile data. The canvas only
 * runs where it is affordable: `interactive` is false on small screens, on
 * reduced-motion, and on low-core devices, and the layer falls back to a static
 * painted field. The loop stops entirely when the tab is hidden.
 */
export function StarField({ interactive }: { interactive: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const frame = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    // Cap DPR: a 3x retina phone does not need 9x the fill cost.
    const dpr = Math.min(window.devicePixelRatio || 1, interactive ? 2 : 1.5)
    let stars: Star[] = []
    let w = 0
    let h = 0
    let running = true

    const build = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Density by area, capped, so an ultrawide does not quadruple the work.
      const count = Math.min(Math.round((w * h) / 9000), interactive ? 420 : 240)
      stars = Array.from({ length: count }, () => {
        const z = Math.random()
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.35 + z * 1.15,
          a: 0.18 + z * 0.55,
          z,
          phase: Math.random() * Math.PI * 2,
        }
      })
    }

    const paint = (t: number) => {
      ctx.clearRect(0, 0, w, h)

      for (const s of stars) {
        // Nearer stars twinkle faster and drift further.
        const twinkle = interactive ? 0.72 + 0.28 * Math.sin(t * 0.0006 * (0.4 + s.z) + s.phase) : 1
        const drift = interactive ? Math.sin(t * 0.00006 + s.phase) * (2 + s.z * 6) : 0
        const x = s.x + drift
        const y = s.y + (interactive ? Math.cos(t * 0.00004 + s.phase) * s.z * 2 : 0)

        ctx.beginPath()
        ctx.arc(x, y, s.r, 0, Math.PI * 2)
        // Far motes read amber; near motes read almost white.
        ctx.fillStyle =
          s.z > 0.72
            ? `rgba(255, 244, 228, ${s.a * twinkle})`
            : `rgba(214, 170, 120, ${s.a * twinkle * 0.85})`
        ctx.fill()
      }
    }

    const loop = (t: number) => {
      if (!running) return
      paint(t)
      frame.current = requestAnimationFrame(loop)
    }

    const onResize = () => {
      build()
      paint(performance.now())
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        if (frame.current) cancelAnimationFrame(frame.current)
      } else if (interactive) {
        running = true
        frame.current = requestAnimationFrame(loop)
      }
    }

    build()

    if (interactive) {
      frame.current = requestAnimationFrame(loop)
    } else {
      // One paint, no loop.
      paint(0)
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      if (frame.current) cancelAnimationFrame(frame.current)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [interactive])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  )
}
