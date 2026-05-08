'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Leaf, Droplets, Sun, Wind, Recycle, TreeDeciduous } from 'lucide-react'

const sustainabilityPrinciples = [
  {
    icon: Leaf,
    title: 'Biophilic Design',
    description: 'Integrating natural elements to create healthier, more inspiring spaces that connect occupants with nature.',
  },
  {
    icon: Droplets,
    title: 'Water Conservation',
    description: 'Implementing rainwater harvesting, greywater systems, and water-efficient fixtures in every project.',
  },
  {
    icon: Sun,
    title: 'Passive Solar Design',
    description: 'Maximizing natural light and thermal comfort through strategic orientation and glazing.',
  },
  {
    icon: Wind,
    title: 'Natural Ventilation',
    description: 'Designing for cross-ventilation and stack effects to reduce dependence on mechanical cooling.',
  },
  {
    icon: Recycle,
    title: 'Sustainable Materials',
    description: 'Prioritizing locally-sourced, recycled, and low-impact materials throughout construction.',
  },
  {
    icon: TreeDeciduous,
    title: 'Landscape Integration',
    description: 'Creating green spaces that support biodiversity and provide natural cooling and air purification.',
  },
]

export function SustainabilitySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const treeY = useTransform(scrollYProgress, [0, 1], ['30%', '-10%'])
  const leafOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1])

  return (
    <section 
      ref={containerRef}
      className="relative bg-card py-32 overflow-hidden"
    >
      {/* Animated Nature Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating leaves */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, 30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            <Leaf className="w-4 h-4 text-accent/30" />
          </motion.div>
        ))}

        {/* Organic shapes */}
        <motion.div
          style={{ y: treeY, opacity: leafOpacity }}
          className="absolute -right-32 top-1/4 w-[500px] h-[500px] opacity-[0.03]"
        >
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-accent">
            <path d="M100 0C120 40 180 60 180 100C180 160 140 200 100 200C60 200 20 160 20 100C20 60 80 40 100 0Z" />
          </svg>
        </motion.div>

        <motion.div
          style={{ y: treeY }}
          className="absolute -left-20 bottom-0 w-[300px] h-[400px] opacity-[0.05]"
        >
          <svg viewBox="0 0 100 150" fill="none" stroke="currentColor" className="text-accent" strokeWidth="0.5">
            <path d="M50 150V80" />
            <path d="M50 80C30 60 20 40 50 0" />
            <path d="M50 80C70 60 80 40 50 0" />
            <path d="M50 100C35 85 25 70 45 45" />
            <path d="M50 100C65 85 75 70 55 45" />
          </svg>
        </motion.div>
      </div>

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
            Environmental Harmony
          </span>
          
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground tracking-[0.05em] mb-8 text-balance">
            Sustainable
            <span className="block text-accent">Architecture</span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-[1px] bg-accent mx-auto mb-8"
          />

          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            We believe architecture must work in harmony with nature, not against it. 
            Our commitment to sustainability guides every design decision we make.
          </p>
        </motion.div>

        {/* Principles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sustainabilityPrinciples.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative p-8 bg-background border border-border hover:border-accent/30 transition-all duration-500"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="w-14 h-14 mb-6 flex items-center justify-center border border-accent/30 text-accent group-hover:bg-accent/10 transition-colors duration-500"
              >
                <principle.icon className="w-6 h-6" />
              </motion.div>

              {/* Content */}
              <h3 className="font-serif text-xl text-foreground mb-3 tracking-wide">
                {principle.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {principle.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r border-b border-accent/10 group-hover:border-accent/30 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Nature Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-8">
            <div className="w-16 h-[1px] bg-accent/30" />
            <blockquote className="font-serif text-xl md:text-2xl text-foreground/80 italic max-w-2xl">
              &ldquo;Architecture should speak of its time and place, but yearn for timelessness.&rdquo;
            </blockquote>
            <div className="w-16 h-[1px] bg-accent/30" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
