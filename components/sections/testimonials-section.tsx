'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useCallback, memo } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    quote: "Design Synthesis transformed our vision into a space that truly feels like home. Their attention to detail and understanding of our lifestyle exceeded all expectations.",
    author: "Priya & Rahul Mehta",
    role: "Homeowners, Serenity Villa",
    location: "Ahmedabad",
  },
  {
    id: 2,
    quote: "Working with Design Synthesis was a revelation. They brought a research-driven approach that we had never experienced before, resulting in a workspace that genuinely enhances productivity.",
    author: "Vikram Patel",
    role: "CEO, Horizon Enterprises",
    location: "Surat",
  },
  {
    id: 3,
    quote: "The team's commitment to sustainability without compromising on luxury is remarkable. Our retreat has become a benchmark for eco-conscious hospitality design in Rajasthan.",
    author: "Anjali Singh",
    role: "Director, Lotus Wellness",
    location: "Udaipur",
  },
  {
    id: 4,
    quote: "From concept to completion, Design Synthesis demonstrated unwavering professionalism. They listened, adapted, and delivered beyond our imagination.",
    author: "Dr. Suresh Kumar",
    role: "Founder, Mindful Learning Center",
    location: "Vadodara",
  },
]

const stats = [
  { value: '150+', label: 'Projects Completed' },
  { value: '12+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '25+', label: 'Design Awards' },
]

// Memoized stat card
const StatCard = memo(function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="text-center p-6 bg-cream/5 border border-cream/10"
    >
      <span className="block font-serif text-4xl md:text-5xl text-champagne mb-2">
        {stat.value}
      </span>
      <span className="text-xs tracking-[0.2em] text-stone uppercase">
        {stat.label}
      </span>
    </motion.div>
  )
})

// Memoized testimonial content
const TestimonialContent = memo(function TestimonialContent({ 
  testimonial 
}: { 
  testimonial: typeof testimonials[0] 
}) {
  return (
    <div className="w-full text-center px-8 md:px-16">
      <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl text-cream leading-relaxed mb-8 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="flex flex-col items-center gap-2">
        <span className="font-serif text-lg text-champagne">
          {testimonial.author}
        </span>
        <span className="text-sm text-stone">
          {testimonial.role}
        </span>
        <span className="text-xs tracking-[0.2em] text-stone/60 uppercase">
          {testimonial.location}
        </span>
      </div>
    </div>
  )
})

// Memoized navigation dots
const NavigationDots = memo(function NavigationDots({ 
  count, 
  currentIndex, 
  onSelect 
}: { 
  count: number; 
  currentIndex: number; 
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
          aria-label={`Go to testimonial ${index + 1}`}
        />
      ))}
    </div>
  )
})

export const TestimonialsSection = memo(function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const navigate = useCallback((newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % testimonials.length
      }
      return prev === 0 ? testimonials.length - 1 : prev - 1
    })
  }, [])

  const handleDotSelect = useCallback((index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }, [currentIndex])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  }

  return (
    <section className="relative bg-charcoal py-32 overflow-hidden contain-layout">
      {/* Luxury Lounge Background - simplified */}
      <div className="absolute inset-0">
        {/* Ambient lighting effect - static gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px]">
          <div className="w-full h-full bg-gradient-radial from-champagne/5 via-transparent to-transparent rounded-full blur-2xl" />
        </div>

        {/* Subtle grid pattern - static */}
        <div className="absolute inset-0 opacity-[0.02]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="lounge-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#lounge-grid)" />
          </svg>
        </div>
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
          <span className="inline-block text-xs tracking-[0.4em] text-stone uppercase mb-6">
            Client Stories
          </span>
          
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream tracking-[0.05em] mb-8 text-balance">
            Voices of
            <span className="block text-champagne">Trust</span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-[1px] bg-champagne mx-auto origin-center"
          />
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="relative min-h-[300px] flex items-center">
            {/* Quote Icon */}
            <Quote className="absolute top-0 left-0 w-16 h-16 text-champagne/10" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                style={{ willChange: 'transform, opacity' }}
              >
                <TestimonialContent testimonial={testimonials[currentIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => navigate(-1)}
              className="p-3 border border-cream/20 text-cream/60 hover:text-cream hover:border-champagne/50 transition-colors duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <NavigationDots 
              count={testimonials.length}
              currentIndex={currentIndex}
              onSelect={handleDotSelect}
            />

            <button
              onClick={() => navigate(1)}
              className="p-3 border border-cream/20 text-cream/60 hover:text-cream hover:border-champagne/50 transition-colors duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
})
