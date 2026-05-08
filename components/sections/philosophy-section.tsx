'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, memo, useMemo } from 'react'

const principles = [
  {
    number: '01',
    title: 'Research-Driven Design',
    description: 'Every project begins with deep research into context, climate, culture, and client needs. We believe great architecture emerges from understanding, not assumption.',
  },
  {
    number: '02',
    title: 'Human-Centered Spaces',
    description: 'Spaces should serve the people who inhabit them. We design for wellbeing, comfort, and the subtle ways architecture shapes daily life.',
  },
  {
    number: '03',
    title: 'Environmental Harmony',
    description: 'Architecture exists within nature, not apart from it. We integrate sustainable practices and natural elements into every design decision.',
  },
  {
    number: '04',
    title: 'Practical Excellence',
    description: 'Beauty without function is incomplete. We never settle for less than designs that are both aesthetically profound and practically superior.',
  },
]

// Memoized principle card
const PrincipleCard = memo(function PrincipleCard({ 
  principle, 
  index 
}: { 
  principle: typeof principles[0]; 
  index: number 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="group relative pl-20 border-l border-border hover:border-accent transition-colors duration-500"
    >
      <span className="absolute left-6 top-0 font-serif text-3xl text-accent/30 group-hover:text-accent transition-colors duration-500">
        {principle.number}
      </span>
      <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3 tracking-wide">
        {principle.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        {principle.description}
      </p>
    </motion.div>
  )
})

// Memoized blueprint pattern
const BlueprintPattern = memo(function BlueprintPattern() {
  return (
    <div className="absolute inset-0 opacity-[0.03]">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="blueprint-grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground" />
            <circle cx="0" cy="0" r="2" fill="currentColor" className="text-foreground" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
      </svg>
    </div>
  )
})

// Memoized decorative sketch
const FloatingSketch = memo(function FloatingSketch({ y }: { y: ReturnType<typeof useTransform> }) {
  return (
    <motion.div
      style={{ y, willChange: 'transform' }}
      className="absolute top-20 right-10 w-64 h-64 opacity-5 hidden lg:block"
    >
      <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className="text-walnut">
        <rect x="20" y="40" width="160" height="120" strokeWidth="0.5" />
        <line x1="20" y1="80" x2="180" y2="80" strokeWidth="0.5" />
        <line x1="100" y1="40" x2="100" y2="160" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="30" strokeWidth="0.5" />
      </svg>
    </motion.div>
  )
})

// Memoized quote card
const QuoteCard = memo(function QuoteCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1 }}
      className="lg:sticky lg:top-32"
    >
      <div className="relative bg-secondary/50 p-10 md:p-16">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-accent/30" />
        <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-accent/30" />
        
        <blockquote className="relative">
          <svg className="absolute -top-4 -left-4 w-12 h-12 text-accent/20" fill="currentColor" viewBox="0 0 32 32">
            <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z"/>
          </svg>
          
          <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed mb-8 italic">
            Client should not suffer. We never settle for less.
          </p>
          
          <footer className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-accent" />
            <cite className="not-italic text-sm tracking-[0.2em] text-muted-foreground uppercase">
              Design Synthesis Philosophy
            </cite>
          </footer>
        </blockquote>

        {/* Decorative blueprint sketch - simplified */}
        <div className="absolute -bottom-8 -right-8 w-48 h-48 opacity-10 hidden md:block">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-walnut">
            <rect x="10" y="10" width="80" height="80" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="10" y1="50" x2="90" y2="50" strokeWidth="0.5" />
            <line x1="50" y1="10" x2="50" y2="90" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="20" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
})

export const PhilosophySection = memo(function PhilosophySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ['20%', '-20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section 
      ref={containerRef}
      id="philosophy" 
      className="relative min-h-screen bg-card py-32 overflow-hidden contain-layout"
    >
      {/* Background Blueprint Pattern - memoized */}
      <BlueprintPattern />

      {/* Floating architectural sketch elements - memoized */}
      <FloatingSketch y={y} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          style={{ opacity, willChange: 'opacity' }}
          className="text-center mb-24"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-block text-xs tracking-[0.4em] text-muted-foreground uppercase mb-6"
          >
            Our Philosophy
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground tracking-[0.05em] mb-8 text-balance"
          >
            Inside Design
            <span className="block text-accent">Thinking</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-[1px] bg-accent mx-auto mb-12 origin-center"
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-3xl mx-auto text-muted-foreground leading-relaxed text-lg"
          >
            At Design Synthesis, we believe architecture is more than building structures. 
            It&apos;s about creating environments that elevate human experience through 
            thoughtful research, emotional intelligence, and unwavering commitment to excellence.
          </motion.p>
        </motion.div>

        {/* Core Principles with Quote */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Core Values */}
          <div className="space-y-12">
            {principles.map((principle, index) => (
              <PrincipleCard key={principle.number} principle={principle} index={index} />
            ))}
          </div>

          {/* Right: Featured Quote - memoized */}
          <QuoteCard />
        </div>
      </div>
    </section>
  )
})
