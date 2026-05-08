'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, memo, useCallback } from 'react'

interface LoadingScreenProps {
  onLoadingComplete: () => void
}

// Memoized grid pattern - static, no re-renders needed
const GridPattern = memo(function GridPattern() {
  return (
    <div className="absolute inset-0 opacity-10">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-champagne" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  )
})

// Memoized blueprint SVG - uses CSS animation instead of Framer Motion for better performance
const BlueprintAnimation = memo(function BlueprintAnimation() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg
        viewBox="0 0 400 300"
        className="w-[80vw] max-w-[600px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* House outline - using CSS animations for GPU acceleration */}
        <path
          d="M50 150 L200 50 L350 150"
          stroke="rgba(212, 195, 158, 0.3)"
          strokeWidth="1"
          className="animate-draw-line"
          style={{ animationDelay: '0s' }}
        />
        <path
          d="M70 150 L70 250 L330 250 L330 150"
          stroke="rgba(212, 195, 158, 0.3)"
          strokeWidth="1"
          className="animate-draw-line"
          style={{ animationDelay: '0.3s' }}
        />
        <path
          d="M150 250 L150 180 L250 180 L250 250"
          stroke="rgba(212, 195, 158, 0.3)"
          strokeWidth="1"
          className="animate-draw-line"
          style={{ animationDelay: '0.6s' }}
        />
        {/* Window details */}
        <rect
          x="90" y="170" width="40" height="40"
          stroke="rgba(212, 195, 158, 0.3)"
          strokeWidth="1"
          fill="none"
          className="animate-fade-in"
          style={{ animationDelay: '0.9s' }}
        />
        <rect
          x="270" y="170" width="40" height="40"
          stroke="rgba(212, 195, 158, 0.3)"
          strokeWidth="1"
          fill="none"
          className="animate-fade-in"
          style={{ animationDelay: '1s' }}
        />
      </svg>
    </div>
  )
})

export const LoadingScreen = memo(function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false)
    setTimeout(onLoadingComplete, 800)
  }, [onLoadingComplete])

  useEffect(() => {
    let animationFrame: number
    let startTime: number | null = null
    const duration = 2500 // 2.5 seconds total

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const elapsed = currentTime - startTime
      const newProgress = Math.min((elapsed / duration) * 100, 100)
      
      setProgress(newProgress)

      if (newProgress >= 100) {
        setTimeout(handleLoadingComplete, 500)
      } else {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [handleLoadingComplete])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal"
          style={{ willChange: 'opacity' }}
        >
          {/* Blueprint Grid Background - memoized */}
          <GridPattern />

          {/* Animated Blueprint Lines - memoized with CSS animations */}
          <BlueprintAnimation />

          {/* Logo and Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative z-10 text-center"
            style={{ willChange: 'transform, opacity' }}
          >
            <h1 className="font-serif text-4xl md:text-6xl tracking-[0.3em] text-cream mb-4 animate-text-appear" style={{ animationDelay: '1s' }}>
              DESIGN
            </h1>
            <h1 className="font-serif text-4xl md:text-6xl tracking-[0.3em] text-champagne animate-text-appear" style={{ animationDelay: '1.2s' }}>
              SYNTHESIS
            </h1>
            
            <p className="mt-8 font-sans text-xs md:text-sm tracking-[0.4em] text-stone uppercase animate-fade-in" style={{ animationDelay: '1.8s' }}>
              Research Driven Architecture & Interior Design
            </p>
          </motion.div>

          {/* Progress Bar - using transform for GPU acceleration */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48">
            <div className="h-[1px] bg-stone/30 w-full overflow-hidden">
              <div
                className="h-full bg-champagne transition-transform duration-100 ease-out origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <p className="mt-4 text-center text-xs tracking-[0.2em] text-stone">
              {Math.round(progress)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
})
