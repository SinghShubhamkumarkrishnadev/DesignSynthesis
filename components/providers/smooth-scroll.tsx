'use client'

import { useEffect, useRef, ReactNode, createContext, useContext, useCallback } from 'react'
import Lenis from '@studio-freight/lenis'

interface SmoothScrollContextType {
  lenis: Lenis | null
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({ lenis: null })

export const useSmoothScroll = () => useContext(SmoothScrollContext)

interface SmoothScrollProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const rafIdRef = useRef<number | null>(null)

  const raf = useCallback((time: number) => {
    lenisRef.current?.raf(time)
    rafIdRef.current = requestAnimationFrame(raf)
  }, [])

  useEffect(() => {
    // Detect if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    // Detect mobile/low-power devices
    const isMobile = window.innerWidth < 768
    const isLowPowerDevice = navigator.hardwareConcurrency <= 4

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0 : isMobile ? 0.8 : 1.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: isMobile ? 1.5 : 2,
      // Reduce lerp for better performance on slower devices
      lerp: isLowPowerDevice ? 0.15 : 0.1,
    })

    lenisRef.current = lenis

    // Single RAF loop - sync with browser refresh rate
    rafIdRef.current = requestAnimationFrame(raf)

    // Cleanup
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
      }
      lenis.destroy()
    }
  }, [raf])

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisRef.current }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
