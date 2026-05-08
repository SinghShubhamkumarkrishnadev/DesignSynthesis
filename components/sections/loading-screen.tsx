'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface LoadingScreenProps {
  onLoadingComplete: () => void
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsLoading(false)
            setTimeout(onLoadingComplete, 800)
          }, 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 150)

    return () => clearInterval(interval)
  }, [onLoadingComplete])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal"
        >
          {/* Blueprint Grid Background */}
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

          {/* Animated Blueprint Lines */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 400 300"
              className="w-[80vw] max-w-[600px] h-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* House outline - animating blueprint lines */}
              <motion.path
                d="M50 150 L200 50 L350 150"
                stroke="rgba(212, 195, 158, 0.3)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.path
                d="M70 150 L70 250 L330 250 L330 150"
                stroke="rgba(212, 195, 158, 0.3)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
              />
              <motion.path
                d="M150 250 L150 180 L250 180 L250 250"
                stroke="rgba(212, 195, 158, 0.3)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.6 }}
              />
              {/* Window details */}
              <motion.rect
                x="90" y="170" width="40" height="40"
                stroke="rgba(212, 195, 158, 0.3)"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 0.9 }}
              />
              <motion.rect
                x="270" y="170" width="40" height="40"
                stroke="rgba(212, 195, 158, 0.3)"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
              />
            </svg>
          </div>

          {/* Logo and Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative z-10 text-center"
          >
            <motion.h1
              className="font-serif text-4xl md:text-6xl tracking-[0.3em] text-cream mb-4"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.3em' }}
              transition={{ delay: 1, duration: 1.5 }}
            >
              DESIGN
            </motion.h1>
            <motion.h1
              className="font-serif text-4xl md:text-6xl tracking-[0.3em] text-champagne"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.3em' }}
              transition={{ delay: 1.2, duration: 1.5 }}
            >
              SYNTHESIS
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 1 }}
              className="mt-8 font-sans text-xs md:text-sm tracking-[0.4em] text-stone uppercase"
            >
              Research Driven Architecture & Interior Design
            </motion.p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48"
          >
            <div className="h-[1px] bg-stone/30 w-full overflow-hidden">
              <motion.div
                className="h-full bg-champagne"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="mt-4 text-center text-xs tracking-[0.2em] text-stone">
              {Math.min(Math.round(progress), 100)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
