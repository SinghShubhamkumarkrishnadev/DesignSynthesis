'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useCallback, memo } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { toast } from 'sonner'

const publications = [
  {
    name: 'ELLE DECOR',
    type: 'International Magazine',
    description: 'Featured for innovative residential design approach',
  },
  {
    name: 'Amazing Architecture',
    type: 'Digital Platform',
    description: 'Highlighted contemporary design philosophy',
  },
  {
    name: 'Architect and Interiors India',
    type: 'Industry Publication',
    description: 'Cover story on sustainable design practices',
  },
  {
    name: 'FOAID',
    type: 'Design Festival',
    description: 'Award recipient for outstanding interior design',
  },
  {
    name: 'Mono Architecture',
    type: 'Architecture Journal',
    description: 'In-depth project case study feature',
  },
  {
    name: "The Architect's Diary",
    type: 'Online Publication',
    description: 'Interview on research-driven design methodology',
  },
  {
    name: 'Volume Zero',
    type: 'Design Magazine',
    description: 'Featured in emerging architects spotlight',
  },
]

const GridPattern = memo(function GridPattern() {
  return (
    <div className="absolute inset-0 opacity-[0.03]">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="editorial-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#editorial-grid)" />
      </svg>
    </div>
  )
})

const PublicationCard = memo(function PublicationCard({
  pub,
}: {
  pub: typeof publications[0]
}) {
  return (
    <div className="group relative w-[320px] md:w-[420px] max-w-[90vw]">
      <div className="relative p-8 md:p-10 bg-background border border-border hover:border-accent/50 transition-colors duration-500 h-full">
        <div className="mb-8 h-16 flex items-center">
          <span className="font-serif text-2xl md:text-3xl text-foreground tracking-wide group-hover:text-accent transition-colors duration-500">
            {pub.name}
          </span>
        </div>

        <span className="inline-block px-3 py-1 bg-muted text-muted-foreground text-xs tracking-[0.1em] uppercase mb-4">
          {pub.type}
        </span>

        <p className="text-muted-foreground leading-relaxed mb-6">
          {pub.description}
        </p>

        <button 
          onClick={() => toast.info(`${pub.name} Feature - Coming Soon!`, {
            description: 'We\'re preparing detailed publication features and case studies. Check back soon for exclusive content.',
          })}
          className="flex items-center gap-2 text-accent text-sm group/link"
        >
          <span className="tracking-[0.1em] uppercase">Read Feature</span>
          <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
        </button>

        <div className="absolute top-0 right-0 w-16 h-16 border-r border-t border-accent/10 group-hover:border-accent/30 transition-colors duration-500" />
      </div>
    </div>
  )
})

const NavigationDots = memo(function NavigationDots({
  count,
  currentIndex,
  onSelect,
}: {
  count: number
  currentIndex: number
  onSelect: (index: number) => void
}) {
  return (
    <div className="flex gap-2">
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          className={`h-2 transition-all duration-300 ${
            index === currentIndex
              ? 'bg-champagne w-8'
              : 'bg-cream/30 hover:bg-cream/50 w-2'
          }`}
          aria-label={`Go to publication ${index + 1}`}
        />
      ))}
    </div>
  )
})

function getWrappedDiff(index: number, currentIndex: number, itemCount: number) {
  const rawDiff = index - currentIndex
  if (rawDiff > itemCount / 2) return rawDiff - itemCount
  if (rawDiff < -itemCount / 2) return rawDiff + itemCount
  return rawDiff
}

export const PublicationsSection = memo(function PublicationsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const itemCount = publications.length

  const navigate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection)
      setCurrentIndex((prev) => {
        if (newDirection === 1) {
          return (prev + 1) % itemCount
        }
        return prev === 0 ? itemCount - 1 : prev - 1
      })
    },
    [itemCount],
  )

  const handleDotSelect = useCallback(
    (index: number) => {
      setDirection(index > currentIndex ? 1 : -1)
      setCurrentIndex(index)
    },
    [currentIndex],
  )

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % itemCount)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [isPaused, itemCount])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        navigate(-1)
      } else if (event.key === 'ArrowRight') {
        navigate(1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])

  const handleCardSelect = useCallback(
    (diff: number) => {
      if (diff === 0) return
      navigate(diff > 0 ? -1 : 1)
    },
    [navigate],
  )

  const handleDragEnd = useCallback(
    (_event: unknown, info: { offset: { x: number } }) => {
      setIsDragging(false)
      if (Math.abs(info.offset.x) > 80) {
        navigate(info.offset.x < 0 ? 1 : -1)
      }
    },
    [navigate],
  )

  return (
    <section
      id="publications"
      className="relative bg-secondary py-32 overflow-hidden contain-layout"
      aria-label="Publications coverflow carousel"
    >
      <GridPattern />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs tracking-[0.4em] text-muted-foreground uppercase mb-6">
            Recognition
          </span>

          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground tracking-[0.05em] mb-8 text-balance">
            Publications &
            <span className="block text-accent">Features</span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-[1px] bg-accent mx-auto mb-8 origin-center"
          />

          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Our work has been recognized by leading architecture and design publications worldwide,
            reflecting our commitment to design excellence.
          </p>
        </motion.div>

        <div
          className="relative mx-auto max-w-[1200px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 md:flex items-center pl-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 bg-[#121212d9] text-cream shadow-[0_18px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(255,230,170,0.22)] transition-all duration-300"
              aria-label="Previous publication"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 md:flex items-center pr-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button
              type="button"
              onClick={() => navigate(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 bg-[#121212d9] text-cream shadow-[0_18px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(255,230,170,0.22)] transition-all duration-300"
              aria-label="Next publication"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            className={`relative h-[520px] touch-none select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            style={{ touchAction: 'pan-y' }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {publications.map((pub, index) => {
                const diff = getWrappedDiff(index, currentIndex, itemCount)
                const absDiff = Math.abs(diff)
                const isVisible = absDiff <= 2
                if (!isVisible) {
                  return null
                }

                const x = diff * 240
                const scale = diff === 0 ? 1 : absDiff === 1 ? 0.9 : 0.8
                const opacity = diff === 0 ? 1 : absDiff === 1 ? 0.75 : 0.45
                const zIndex = diff === 0 ? 30 : absDiff === 1 ? 20 : 10
                const rotateY = diff === 0 ? 0 : diff > 0 ? -12 : 12

                return (
                  <motion.div
                    key={pub.name}
                    initial={false}
                    animate={{ x, scale, opacity, zIndex, rotateY }}
                    transition={{ type: 'spring', stiffness: 160, damping: 24, mass: 0.85 }}
                    style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div
                      role={diff === 0 ? undefined : 'button'}
                      tabIndex={diff === 0 ? -1 : 0}
                      onClick={() => handleCardSelect(diff)}
                      onKeyDown={(event) => {
                        if (diff !== 0 && (event.key === 'Enter' || event.key === ' ')) {
                          event.preventDefault()
                          handleCardSelect(diff)
                        }
                      }}
                      className={`relative ${diff !== 0 ? 'cursor-pointer' : ''}`}
                      aria-label={diff === 0 ? pub.name : `Show ${pub.name}`}
                    >
                      <motion.div
                        className="relative"
                        initial={false}
                        animate={{
                          boxShadow:
                            diff === 0
                              ? '0 40px 120px rgba(0,0,0,0.18)'
                              : '0 18px 40px rgba(0,0,0,0.12)',
                        }}
                        transition={{ duration: 0.35 }}
                      >
                        <PublicationCard pub={pub} />
                      </motion.div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <NavigationDots count={itemCount} currentIndex={currentIndex} onSelect={handleDotSelect} />
        </div>
      </div>
    </section>
  )
})
