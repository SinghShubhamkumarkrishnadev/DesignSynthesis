'use client'

import { useState, useCallback, lazy, Suspense } from 'react'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll'
import { LoadingScreen } from '@/components/sections/loading-screen'
import { Navigation } from '@/components/sections/navigation'
import { HeroSection } from '@/components/sections/hero-section'
import { ScrollTopButton } from '@/components/ui/scroll-top-button'

// Lazy load below-the-fold sections for better initial performance
const PhilosophySection = lazy(() => import('@/components/sections/philosophy-section').then(mod => ({ default: mod.PhilosophySection })))
const ServicesSection = lazy(() => import('@/components/sections/services-section').then(mod => ({ default: mod.ServicesSection })))
const ProjectsSection = lazy(() => import('@/components/sections/projects-section').then(mod => ({ default: mod.ProjectsSection })))
const PublicationsSection = lazy(() => import('@/components/sections/publications-section').then(mod => ({ default: mod.PublicationsSection })))
const SustainabilitySection = lazy(() => import('@/components/sections/sustainability-section').then(mod => ({ default: mod.SustainabilitySection })))
const TestimonialsSection = lazy(() => import('@/components/sections/testimonials-section').then(mod => ({ default: mod.TestimonialsSection })))
const ContactSection = lazy(() => import('@/components/sections/contact-section').then(mod => ({ default: mod.ContactSection })))
const FooterSection = lazy(() => import('@/components/sections/footer-section').then(mod => ({ default: mod.FooterSection })))

// Minimal fallback for lazy-loaded sections
function SectionFallback() {
  return <div className="min-h-[50vh]" />
}

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  const handleLoadingComplete = useCallback(() => {
    setIsLoaded(true)
  }, [])

  return (
    <SmoothScrollProvider>
      {/* Loading Screen */}
      <LoadingScreen onLoadingComplete={handleLoadingComplete} />

      {/* Main Content */}
      <main 
        className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ willChange: isLoaded ? 'auto' : 'opacity' }}
      >
        {/* Navigation */}
        <Navigation />
        <ScrollTopButton />

        {/* Hero Section - Exterior Entrance (loaded immediately) */}
        <HeroSection />

        {/* Lazy-loaded sections */}
        <Suspense fallback={<SectionFallback />}>
          {/* Philosophy Section - Design Thinking */}
          <PhilosophySection />

          {/* Services Section - Grand Hall */}
          <ServicesSection />

          {/* Projects Section - Living Spaces */}
          <ProjectsSection />

          {/* Publications Section - Editorial */}
          <PublicationsSection />

          {/* Sustainability Section - Nature Integration */}
          <SustainabilitySection />

          {/* Testimonials Section - Luxury Lounge */}
          <TestimonialsSection />

          {/* Contact Section - Consultation Room */}
          <ContactSection />

          {/* Footer */}
          <FooterSection />
        </Suspense>
      </main>
    </SmoothScrollProvider>
  )
}
