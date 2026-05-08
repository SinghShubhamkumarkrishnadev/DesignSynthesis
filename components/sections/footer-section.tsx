'use client'

import { motion } from 'framer-motion'
import { ArrowUp, Instagram, Linkedin } from 'lucide-react'

const footerLinks = {
  navigation: [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Publications', href: '#publications' },
    { label: 'Contact', href: '#contact' },
  ],
  services: [
    { label: 'Architecture', href: '#services' },
    { label: 'Interior Design', href: '#services' },
    { label: 'Landscape Design', href: '#services' },
  ],
  sectors: [
    { label: 'Residential', href: '#services' },
    { label: 'Commercial', href: '#services' },
    { label: 'Hospitality', href: '#services' },
    { label: 'Healthcare', href: '#services' },
  ],
}

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-charcoal pt-24 pb-8 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]">
        <div className="w-full h-full bg-gradient-radial from-champagne/5 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-serif text-2xl text-cream tracking-[0.15em] mb-2">
                DESIGN
              </h3>
              <h3 className="font-serif text-lg text-champagne tracking-[0.2em] mb-6">
                SYNTHESIS
              </h3>
              
              <p className="text-stone text-sm leading-relaxed mb-6">
                Research Driven Architecture & Interior Design based in Surat, Gujarat, India.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  { icon: Instagram, label: 'Instagram', href: '#' },
                  { icon: Linkedin, label: 'LinkedIn', href: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 flex items-center justify-center border border-cream/10 text-stone hover:text-champagne hover:border-champagne/30 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
                {/* Pinterest */}
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center border border-cream/10 text-stone hover:text-champagne hover:border-champagne/30 transition-all duration-300"
                  aria-label="Pinterest"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.97s-.35-.71-.35-1.77c0-1.66.96-2.9 2.16-2.9 1.02 0 1.51.77 1.51 1.7 0 1.03-.66 2.57-.99 4-.28 1.2.6 2.16 1.78 2.16 2.13 0 3.77-2.25 3.77-5.5 0-2.87-2.06-4.88-5-4.88-3.4 0-5.4 2.55-5.4 5.19 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34l-.33 1.36c-.05.22-.17.27-.4.16-1.5-.7-2.44-2.89-2.44-4.65 0-3.78 2.75-7.26 7.92-7.26 4.16 0 7.4 2.97 7.4 6.93 0 4.14-2.6 7.46-6.22 7.46-1.22 0-2.36-.63-2.75-1.38l-.75 2.86c-.27 1.04-1 2.35-1.49 3.15A12 12 0 1 0 12 0z"/>
                  </svg>
                </a>
                {/* Behance */}
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center border border-cream/10 text-stone hover:text-champagne hover:border-champagne/30 transition-all duration-300"
                  aria-label="Behance"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.94 5A3.75 3.75 0 0 1 10 8.63a3.4 3.4 0 0 1-3 3.37 3.75 3.75 0 0 1 3.56 4 3.94 3.94 0 0 1-4 4H1V5h5.94zm-.44 6a1.75 1.75 0 0 0 1.75-1.63A1.75 1.75 0 0 0 6.5 7.63H3.75V11h2.75zm.25 2.63H3.75v3.75h3a1.88 1.88 0 0 0 0-3.75zm10.5-6a5.25 5.25 0 0 1 5.25 5.25v.88h-8a2.63 2.63 0 0 0 4.88 1.12h3a5.25 5.25 0 1 1-5.13-7.25zm2.63 4.5a2.63 2.63 0 0 0-5.25 0h5.25zM14.25 5h5.25v1.5h-5.25V5z"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Navigation Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xs tracking-[0.3em] text-champagne uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-stone text-sm hover:text-cream transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xs tracking-[0.3em] text-champagne uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-stone text-sm hover:text-cream transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="text-xs tracking-[0.3em] text-champagne uppercase mt-8 mb-6">
              Sectors
            </h4>
            <ul className="space-y-3">
              {footerLinks.sectors.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-stone text-sm hover:text-cream transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-xs tracking-[0.3em] text-champagne uppercase mb-6">
              Contact
            </h4>
            <address className="not-italic text-stone text-sm leading-relaxed mb-6">
              A-302, SNS ATRIA<br />
              Maharana Pratap Road<br />
              Vesu, Surat – 395007<br />
              Gujarat, India
            </address>
            <p className="text-stone text-sm mb-2">
              <a href="tel:+919924774664" className="hover:text-cream transition-colors">
                +91 9924774664
              </a>
            </p>
            <p className="text-stone text-sm">
              <a href="mailto:studio@designsynthesis.in" className="hover:text-cream transition-colors">
                studio@designsynthesis.in
              </a>
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <p className="text-stone text-xs tracking-wide text-center md:text-left">
              © {new Date().getFullYear()} Design Synthesis. All rights reserved.
            </p>

            {/* Philosophy Statement */}
            <p className="text-stone/60 text-xs tracking-wide text-center max-w-md italic">
              &ldquo;Designing spaces that balance research, emotion, functionality, and nature.&rdquo;
            </p>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-stone text-xs tracking-[0.2em] uppercase hover:text-cream transition-colors"
            >
              Back to Top
              <span className="w-8 h-8 flex items-center justify-center border border-cream/10 group-hover:border-champagne/30 transition-colors">
                <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
