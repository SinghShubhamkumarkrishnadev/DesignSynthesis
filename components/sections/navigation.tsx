'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useCallback, memo } from 'react'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Publications', href: '#publications' },
  { label: 'Contact', href: '#contact' },
]

// Memoized nav link component
const NavLink = memo(function NavLink({ 
  item, 
  isScrolled, 
  index 
}: { 
  item: typeof navItems[0]; 
  isScrolled: boolean; 
  index: number 
}) {
  return (
    <motion.a
      href={item.href}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.2 + index * 0.1 }}
      className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 hover:text-champagne ${
        isScrolled ? 'text-foreground' : 'text-cream/80'
      }`}
    >
      {item.label}
    </motion.a>
  )
})

// Memoized mobile nav link
const MobileNavLink = memo(function MobileNavLink({ 
  item, 
  index, 
  isOpen,
  onClick 
}: { 
  item: typeof navItems[0]; 
  index: number; 
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <motion.a
      href={item.href}
      initial={{ opacity: 0, x: 20 }}
      animate={{ 
        opacity: isOpen ? 1 : 0, 
        x: isOpen ? 0 : 20 
      }}
      transition={{ delay: 0.1 + index * 0.05 }}
      onClick={onClick}
      className="font-serif text-2xl text-cream tracking-[0.1em] hover:text-champagne transition-colors"
    >
      {item.label}
    </motion.a>
  )
})

export const Navigation = memo(function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Throttled scroll handler for better performance
  useEffect(() => {
    let ticking = false
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 100)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-background/90 backdrop-blur-md border-b border-border' 
            : 'bg-transparent'
        }`}
        style={{ willChange: 'transform' }}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col">
            <span className={`font-serif text-lg tracking-[0.2em] transition-colors duration-500 ${
              isScrolled ? 'text-foreground' : 'text-cream'
            }`}>
              DESIGN
            </span>
            <span className={`font-serif text-xs tracking-[0.3em] transition-colors duration-500 ${
              isScrolled ? 'text-accent' : 'text-champagne'
            }`}>
              SYNTHESIS
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item, index) => (
              <NavLink key={item.label} item={item} isScrolled={isScrolled} index={index} />
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className={`md:hidden p-2 transition-colors duration-500 ${
              isScrolled ? 'text-foreground' : 'text-cream'
            }`}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 md:hidden"
          >
            <div 
              className="absolute inset-0 bg-charcoal/95 backdrop-blur-md"
              onClick={closeMobileMenu}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-charcoal border-l border-champagne/10 p-8 flex flex-col"
              style={{ willChange: 'transform' }}
            >
              <button
                onClick={closeMobileMenu}
                className="self-end p-2 text-cream mb-12"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col gap-6">
                {navItems.map((item, index) => (
                  <MobileNavLink 
                    key={item.label} 
                    item={item} 
                    index={index} 
                    isOpen={isMobileMenuOpen}
                    onClick={closeMobileMenu}
                  />
                ))}
              </div>

              <div className="mt-auto pt-12 border-t border-champagne/10">
                <p className="text-xs tracking-[0.2em] text-stone uppercase mb-4">Contact</p>
                <a href="tel:+919924774664" className="text-cream hover:text-champagne transition-colors">
                  +91 9924774664
                </a>
                <br />
                <a href="mailto:studio@designsynthesis.in" className="text-cream/70 text-sm hover:text-champagne transition-colors">
                  studio@designsynthesis.in
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
})
