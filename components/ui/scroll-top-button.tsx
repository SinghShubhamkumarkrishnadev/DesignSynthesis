'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useSmoothScroll } from '@/components/providers/smooth-scroll'

const SCROLL_THRESHOLD = 320

export function ScrollTopButton() {
  const [isVisible, setIsVisible] = useState(false)
  const rafRef = useRef<number | null>(null)
  const visibleRef = useRef(false)
  const { lenis } = useSmoothScroll()

  useEffect(() => {
    const updateVisibility = () => {
      const currentY = window.scrollY || window.pageYOffset
      const shouldShow = currentY > SCROLL_THRESHOLD

      if (visibleRef.current !== shouldShow) {
        visibleRef.current = shouldShow
        setIsVisible(shouldShow)
      }
    }

    const handleScroll = () => {
      if (rafRef.current !== null) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null
        updateVisibility()
      })
    }

    updateVisibility()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const scrollToTop = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })
      return
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [lenis])

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-cream/15 bg-[#121212d9] text-cream shadow-[0_24px_60px_rgba(255,230,170,0.16)] backdrop-blur-xl transition-all duration-500 ease-out focus:outline-none focus:ring-2 focus:ring-champagne/40 focus:ring-offset-2 focus:ring-offset-transparent hover:-translate-y-1 hover:shadow-[0_28px_72px_rgba(255,230,170,0.22)] ${isVisible ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-6'}`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
