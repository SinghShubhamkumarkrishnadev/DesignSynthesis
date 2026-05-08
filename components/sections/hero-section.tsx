'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, memo, useMemo, useState, useEffect } from 'react'
import { ArrowDown } from 'lucide-react'
import { toast } from 'sonner'

// Memoized particle component to prevent re-renders
const Particle = memo(function Particle({ style, delay, duration }: { style: React.CSSProperties; delay: number; duration: number }) {
  return (
    <div
      className="absolute w-1 h-1 bg-champagne/20 rounded-full animate-float-particle"
      style={{ ...style, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
    />
  )
})

// Memoized star component
const Star = memo(function Star({ style, delay, duration }: { style: React.CSSProperties; delay: number; duration: number }) {
  return (
    <div
      className="absolute w-0.5 h-0.5 bg-cream/40 rounded-full animate-twinkle"
      style={{ ...style, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
    />
  )
})

// Generate particles function
const generateParticles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
  }))
}

const generateStars = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
  }))
}

// Memoized building SVG - static content
const BuildingSilhouette = memo(function BuildingSilhouette({ gateLeftX, gateRightX }: { gateLeftX: string; gateRightX: string }) {
  return (
    <svg
      className="absolute bottom-0 left-0 right-0 w-full h-[70%]"
      viewBox="0 0 1920 800"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
    >
      {/* Building silhouette */}
      <path
        d="M0 800 L0 400 L200 400 L200 300 L400 300 L400 200 L500 200 L500 150 L700 150 L700 200 L800 200 L800 250 L960 100 L1120 250 L1120 200 L1220 200 L1220 150 L1420 150 L1420 200 L1520 200 L1520 300 L1720 300 L1720 400 L1920 400 L1920 800 Z"
        fill="rgba(20, 18, 16, 0.9)"
      />
      
      {/* Windows with warm glow - static */}
      <rect x="300" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.15)" rx="2" />
      <rect x="420" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.1)" rx="2" />
      <rect x="620" y="200" width="50" height="70" fill="rgba(212, 195, 158, 0.2)" rx="2" />
      <rect x="1250" y="200" width="50" height="70" fill="rgba(212, 195, 158, 0.15)" rx="2" />
      <rect x="1440" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.1)" rx="2" />
      <rect x="1560" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.18)" rx="2" />
      
      {/* Central entrance with gate */}
      <rect x="880" y="500" width="160" height="300" fill="rgba(30, 28, 26, 1)" />
      <rect 
        x="885" y="505" width="70" height="290" 
        fill="rgba(212, 195, 158, 0.08)"
        style={{ transform: `translateX(${gateLeftX})` }}
      />
      <rect 
        x="965" y="505" width="70" height="290" 
        fill="rgba(212, 195, 158, 0.08)"
        style={{ transform: `translateX(${gateRightX})` }}
      />
      
      {/* Warm light from entrance - CSS animation instead of Framer */}
      <ellipse
        cx="960"
        cy="700"
        rx="200"
        ry="100"
        fill="url(#warmGlow)"
        className="animate-glow-pulse"
      />
      
      <defs>
        <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(212, 195, 158, 0.3)" />
          <stop offset="100%" stopColor="rgba(212, 195, 158, 0)" />
        </radialGradient>
      </defs>
    </svg>
  )
})

export const HeroSection = memo(function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // Use GPU-accelerated transforms only
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  
  // Gate animations using CSS transforms
  const gateProgress = useTransform(scrollYProgress, [0.1, 0.5], [0, 100])

  // State for particles and stars to generate on client
  const [particles, setParticles] = useState<any[]>([])
  const [stars, setStars] = useState<any[]>([])

  useEffect(() => {
    setParticles(generateParticles(12))
    setStars(generateStars(15))
  }, [])

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen overflow-hidden relative">
        {/* Background Image with Parallax - GPU accelerated */}
        <motion.div 
          style={{ y, scale, willChange: 'transform' }}
          className="absolute inset-0"
        >
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/60 z-10" />
          
          {/* Architectural Background */}
          <div className="absolute inset-0 bg-charcoal">
            {/* Atmospheric particles - reduced count, CSS animations */}
            <div className="absolute inset-0 overflow-hidden">
              {particles.map((p) => (
                <Particle
                  key={p.id}
                  style={{ left: p.left, top: p.top }}
                  delay={p.delay}
                  duration={p.duration}
                />
              ))}
            </div>
            
            {/* Luxury Villa Silhouette - memoized */}
            <motion.div style={{ willChange: 'contents' }}>
              <BuildingSilhouette 
                gateLeftX={`${-gateProgress.get()}%`}
                gateRightX={`${gateProgress.get()}%`}
              />
            </motion.div>
            
            {/* Stars / ambient light - reduced count, CSS animations */}
            <div className="absolute top-10 left-0 right-0 h-40">
              {stars.map((s) => (
                <Star
                  key={s.id}
                  style={{ left: s.left, top: s.top }}
                  delay={s.delay}
                  duration={s.duration}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content Overlay */}
        <motion.div 
          style={{ opacity, willChange: 'opacity' }}
          className="relative z-20 h-full flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-center max-w-4xl"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.8 }}
              className="w-24 h-[1px] bg-champagne/50 mx-auto mb-8 origin-center"
            />
            
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream tracking-[0.1em] mb-6 text-balance">
              <span className="block">DESIGN</span>
              <span className="block text-champagne">SYNTHESIS</span>
            </h1>
            
            <p className="font-sans text-sm md:text-base tracking-[0.3em] text-stone uppercase mb-12 animate-fade-in" style={{ animationDelay: '1.2s' }}>
              Research Driven Architecture & Interior Design
            </p>
            
            <p className="font-sans text-base md:text-lg text-cream/80 max-w-2xl mx-auto leading-relaxed mb-12 animate-fade-in" style={{ animationDelay: '1.5s' }}>
              Where thoughtful research meets architectural artistry. 
              We craft spaces that resonate with human emotion and environmental harmony.
            </p>

            {/* CTA Button - simplified hover animation */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              onClick={() => toast.info('Interactive Space Explorer - Coming Soon!', {
                description: 'We\'re developing an immersive 3D space exploration experience. Navigate through our projects virtually.',
              })}
              className="group relative px-10 py-4 border border-champagne/40 text-cream font-sans text-sm tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:border-champagne hover:bg-champagne hover:text-charcoal"
            >
              Explore Spaces
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-in" style={{ animationDelay: '2.5s' }}>
            <span className="text-xs tracking-[0.3em] text-stone uppercase">Scroll to Enter</span>
            <div className="animate-bounce-slow">
              <ArrowDown className="w-4 h-4 text-champagne" />
            </div>
          </div>
        </motion.div>

        {/* Ambient corner decorations - static, no animations */}
        <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-champagne/20 z-20" />
        <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-champagne/20 z-20" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-champagne/20 z-20" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-champagne/20 z-20" />
      </div>
    </section>
  )
})
