'use client'

import { useState } from 'react'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll'
import { LoadingScreen } from '@/components/sections/loading-screen'
import { Navigation } from '@/components/sections/navigation'
import { HeroSection } from '@/components/sections/hero-section'
import { PhilosophySection } from '@/components/sections/philosophy-section'
import { ServicesSection } from '@/components/sections/services-section'
import { ProjectsSection } from '@/components/sections/projects-section'
import { PublicationsSection } from '@/components/sections/publications-section'
import { SustainabilitySection } from '@/components/sections/sustainability-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { ContactSection } from '@/components/sections/contact-section'
import { FooterSection } from '@/components/sections/footer-section'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <SmoothScrollProvider>
      {/* Loading Screen */}
      <LoadingScreen onLoadingComplete={() => setIsLoaded(true)} />

      {/* Main Content */}
      <main className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Navigation */}
        <Navigation />

        {/* Hero Section - Exterior Entrance */}
        <HeroSection />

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
      </main>
    </SmoothScrollProvider>
  )
}
