'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const gateLeft = useTransform(scrollYProgress, [0.1, 0.5], ['0%', '-100%'])
  const gateRight = useTransform(scrollYProgress, [0.1, 0.5], ['0%', '100%'])

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div 
          style={{ y, scale }}
          className="absolute inset-0"
        >
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/60 z-10" />
          
          {/* Architectural Background - Simulated luxury exterior */}
          <div className="absolute inset-0 bg-charcoal">
            {/* Atmospheric particles */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-champagne/20 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
            
            {/* Luxury Villa Silhouette */}
            <svg
              className="absolute bottom-0 left-0 right-0 w-full h-[70%]"
              viewBox="0 0 1920 800"
              preserveAspectRatio="xMidYMax slice"
              fill="none"
            >
              {/* Building silhouette */}
              <motion.path
                d="M0 800 L0 400 L200 400 L200 300 L400 300 L400 200 L500 200 L500 150 L700 150 L700 200 L800 200 L800 250 L960 100 L1120 250 L1120 200 L1220 200 L1220 150 L1420 150 L1420 200 L1520 200 L1520 300 L1720 300 L1720 400 L1920 400 L1920 800 Z"
                fill="rgba(20, 18, 16, 0.9)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
              />
              
              {/* Windows with warm glow */}
              <motion.rect x="300" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.15)" rx="2" />
              <motion.rect x="420" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.1)" rx="2" />
              <motion.rect x="620" y="200" width="50" height="70" fill="rgba(212, 195, 158, 0.2)" rx="2" />
              <motion.rect x="1250" y="200" width="50" height="70" fill="rgba(212, 195, 158, 0.15)" rx="2" />
              <motion.rect x="1440" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.1)" rx="2" />
              <motion.rect x="1560" y="350" width="60" height="80" fill="rgba(212, 195, 158, 0.18)" rx="2" />
              
              {/* Central entrance with gate */}
              <rect x="880" y="500" width="160" height="300" fill="rgba(30, 28, 26, 1)" />
              <motion.rect 
                x="885" y="505" width="70" height="290" 
                fill="rgba(212, 195, 158, 0.08)" 
                style={{ x: gateLeft }}
              />
              <motion.rect 
                x="965" y="505" width="70" height="290" 
                fill="rgba(212, 195, 158, 0.08)"
                style={{ x: gateRight }}
              />
              
              {/* Warm light from entrance */}
              <motion.ellipse
                cx="960"
                cy="700"
                rx="200"
                ry="100"
                fill="url(#warmGlow)"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              
              <defs>
                <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(212, 195, 158, 0.3)" />
                  <stop offset="100%" stopColor="rgba(212, 195, 158, 0)" />
                </radialGradient>
              </defs>
            </svg>
            
            {/* Stars / ambient light */}
            <div className="absolute top-10 left-0 right-0 h-40">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-0.5 h-0.5 bg-cream/40 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    opacity: [0.2, 0.6, 0.2],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content Overlay */}
        <motion.div 
          style={{ opacity }}
          className="relative z-20 h-full flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-center max-w-4xl"
          >
            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.8 }}
              className="w-24 h-[1px] bg-champagne/50 mx-auto mb-8"
            />
            
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream tracking-[0.1em] mb-6 text-balance">
              <span className="block">DESIGN</span>
              <span className="block text-champagne">SYNTHESIS</span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="font-sans text-sm md:text-base tracking-[0.3em] text-stone uppercase mb-12"
            >
              Research Driven Architecture & Interior Design
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="font-sans text-base md:text-lg text-cream/80 max-w-2xl mx-auto leading-relaxed mb-12"
            >
              Where thoughtful research meets architectural artistry. 
              We craft spaces that resonate with human emotion and environmental harmony.
            </motion.p>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-10 py-4 border border-champagne/40 text-cream font-sans text-sm tracking-[0.2em] uppercase overflow-hidden transition-colors duration-500 hover:border-champagne"
            >
              <span className="relative z-10 group-hover:text-charcoal transition-colors duration-500">
                Explore Spaces
              </span>
              <motion.div
                className="absolute inset-0 bg-champagne"
                initial={{ y: '100%' }}
                whileHover={{ y: '0%' }}
                transition={{ duration: 0.4 }}
              />
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          >
            <span className="text-xs tracking-[0.3em] text-stone uppercase">Scroll to Enter</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown className="w-4 h-4 text-champagne" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Ambient corner decorations */}
        <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-champagne/20 z-20" />
        <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-champagne/20 z-20" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-champagne/20 z-20" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-champagne/20 z-20" />
      </div>
    </section>
  )
}
