'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, memo } from 'react'
import { ExternalLink } from 'lucide-react'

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

// Memoized background pattern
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

// Memoized publication card
const PublicationCard = memo(function PublicationCard({ 
  pub, 
  index 
}: { 
  pub: typeof publications[0]; 
  index: number 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex-shrink-0 w-[300px] md:w-[400px]"
    >
      <div className="relative p-8 md:p-10 bg-background border border-border hover:border-accent/50 transition-colors duration-500 h-full">
        {/* Publication Logo Placeholder */}
        <div className="mb-8 h-16 flex items-center">
          <span className="font-serif text-2xl md:text-3xl text-foreground tracking-wide group-hover:text-accent transition-colors duration-500">
            {pub.name}
          </span>
        </div>

        {/* Publication Type */}
        <span className="inline-block px-3 py-1 bg-muted text-muted-foreground text-xs tracking-[0.1em] uppercase mb-4">
          {pub.type}
        </span>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed mb-6">
          {pub.description}
        </p>

        {/* Link */}
        <button className="flex items-center gap-2 text-accent text-sm group/link">
          <span className="tracking-[0.1em] uppercase">Read Feature</span>
          <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
        </button>

        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 border-r border-t border-accent/10 group-hover:border-accent/30 transition-colors duration-500" />
      </div>
    </motion.div>
  )
})

export const PublicationsSection = memo(function PublicationsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const x = useTransform(scrollYProgress, [0, 1], ['5%', '-15%'])

  return (
    <section 
      ref={containerRef}
      id="publications" 
      className="relative bg-secondary py-32 overflow-hidden contain-layout"
    >
      {/* Background Pattern - memoized */}
      <GridPattern />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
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
      </div>

      {/* Horizontal Scrolling Publications */}
      <div className="relative">
        <motion.div
          style={{ x, willChange: 'transform' }}
          className="flex gap-6 px-6"
        >
          {publications.map((pub, index) => (
            <PublicationCard key={pub.name} pub={pub} index={index} />
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 text-muted-foreground"
        >
          <div className="w-8 h-[1px] bg-border" />
          <span className="text-xs tracking-[0.2em] uppercase">Scroll to explore</span>
          <div className="w-8 h-[1px] bg-border" />
        </motion.div>
      </div>
    </section>
  )
})
