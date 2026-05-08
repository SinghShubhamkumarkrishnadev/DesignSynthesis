'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Building2, Home, TreePine, Building, Store, Hospital, GraduationCap, Hotel, Trophy } from 'lucide-react'

const services = [
  {
    title: 'Architecture',
    description: 'Complete architectural design from concept to construction, crafting spaces that inspire and endure.',
    icon: Building2,
  },
  {
    title: 'Interior Architecture',
    description: 'Transforming interiors into immersive experiences that balance aesthetics with functionality.',
    icon: Home,
  },
  {
    title: 'Landscape Design',
    description: 'Creating harmonious outdoor environments that extend living spaces into nature.',
    icon: TreePine,
  },
]

const sectors = [
  { title: 'Residential', icon: Home, description: 'Luxury homes and private residences' },
  { title: 'Commercial & Corporate', icon: Building, description: 'Office spaces and business centers' },
  { title: 'Retail', icon: Store, description: 'Showrooms and retail environments' },
  { title: 'Healthcare', icon: Hospital, description: 'Hospitals and wellness centers' },
  { title: 'Institutional', icon: GraduationCap, description: 'Educational and civic buildings' },
  { title: 'Hospitality', icon: Hotel, description: 'Hotels, restaurants, and resorts' },
  { title: 'Sports & Entertainment', icon: Trophy, description: 'Recreation and leisure facilities' },
]

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [hoveredSector, setHoveredSector] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section 
      ref={containerRef}
      id="services" 
      className="relative min-h-screen bg-charcoal py-32 overflow-hidden"
    >
      {/* Animated Background with Chandelier Effect */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        {/* Marble texture simulation */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <filter id="marble">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
              <feDiffuseLighting in="noise" lightingColor="white" surfaceScale="2">
                <feDistantLight azimuth="45" elevation="60" />
              </feDiffuseLighting>
            </filter>
            <rect width="100%" height="100%" filter="url(#marble)" />
          </svg>
        </div>

        {/* Chandelier glow effect */}
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px]"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full bg-gradient-radial from-champagne/20 via-champagne/5 to-transparent rounded-full blur-3xl" />
        </motion.div>

        {/* Ambient particles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-champagne/30 rounded-full"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="inline-block text-xs tracking-[0.4em] text-stone uppercase mb-6">
            Our Expertise
          </span>
          
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream tracking-[0.05em] mb-8 text-balance">
            Services &
            <span className="block text-champagne">Specializations</span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-[1px] bg-champagne mx-auto"
          />
        </motion.div>

        {/* Main Services - Glass Panels */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              onHoverStart={() => setHoveredService(index)}
              onHoverEnd={() => setHoveredService(null)}
              className="group relative"
            >
              <motion.div
                animate={{
                  y: hoveredService === index ? -8 : 0,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative h-full p-8 md:p-10 bg-cream/5 backdrop-blur-sm border border-cream/10 hover:border-champagne/30 transition-all duration-500"
              >
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-champagne/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative z-10">
                  <motion.div
                    animate={{
                      scale: hoveredService === index ? 1.1 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="w-16 h-16 mb-6 flex items-center justify-center border border-champagne/30 text-champagne"
                  >
                    <service.icon className="w-7 h-7" />
                  </motion.div>

                  <h3 className="font-serif text-2xl text-cream mb-4 tracking-wide">
                    {service.title}
                  </h3>

                  <p className="text-stone leading-relaxed">
                    {service.description}
                  </p>

                  {/* Decorative corner */}
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-champagne/20 group-hover:border-champagne/40 transition-colors duration-500" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Sectors Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h3 className="text-center font-serif text-2xl text-cream mb-12 tracking-wide">
            Sectors We Serve
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {sectors.map((sector, index) => (
              <motion.div
                key={sector.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onHoverStart={() => setHoveredSector(index)}
                onHoverEnd={() => setHoveredSector(null)}
                className="group relative"
              >
                <motion.div
                  animate={{
                    scale: hoveredSector === index ? 1.05 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="relative p-6 text-center bg-cream/5 backdrop-blur-sm border border-cream/5 hover:border-champagne/30 transition-all duration-300 cursor-pointer"
                >
                  <sector.icon className="w-6 h-6 mx-auto mb-3 text-champagne/70 group-hover:text-champagne transition-colors duration-300" />
                  <span className="block text-xs tracking-[0.1em] text-cream/80 group-hover:text-cream transition-colors duration-300">
                    {sector.title}
                  </span>
                  
                  {/* Tooltip on hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: hoveredSector === index ? 1 : 0,
                      y: hoveredSector === index ? 0 : 10,
                    }}
                    className="absolute left-1/2 -translate-x-1/2 -bottom-12 w-40 p-2 bg-charcoal border border-champagne/20 text-[10px] text-stone z-20 pointer-events-none"
                  >
                    {sector.description}
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex justify-center"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-[1px] bg-champagne/30" />
            <div className="w-2 h-2 border border-champagne/50 rotate-45" />
            <div className="w-16 h-[1px] bg-champagne/30" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
