'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Instagram, Linkedin } from 'lucide-react'

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formState)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact" className="relative bg-card py-32 overflow-hidden">
      {/* Warm ambient lighting */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-accent/5 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-radial from-walnut/5 via-transparent to-transparent rounded-full blur-3xl" />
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
            Start a Conversation
          </span>
          
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground tracking-[0.05em] mb-8 text-balance">
            Private
            <span className="block text-accent">Consultation</span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-[1px] bg-accent mx-auto mb-8"
          />

          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Ready to transform your vision into reality? Let&apos;s discuss how we can create 
            a space that reflects your unique story and aspirations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border focus:border-accent text-foreground placeholder-transparent peer transition-colors duration-300 focus:outline-none"
                  placeholder="Your Name"
                />
                <label className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                  focusedField === 'name' || formState.name 
                    ? '-top-2 text-xs text-accent' 
                    : 'top-4 text-muted-foreground'
                }`}>
                  Your Name
                </label>
              </div>

              {/* Email Field */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border focus:border-accent text-foreground placeholder-transparent peer transition-colors duration-300 focus:outline-none"
                  placeholder="Email Address"
                />
                <label className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                  focusedField === 'email' || formState.email 
                    ? '-top-2 text-xs text-accent' 
                    : 'top-4 text-muted-foreground'
                }`}>
                  Email Address
                </label>
              </div>

              {/* Phone Field */}
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border focus:border-accent text-foreground placeholder-transparent peer transition-colors duration-300 focus:outline-none"
                  placeholder="Phone Number"
                />
                <label className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                  focusedField === 'phone' || formState.phone 
                    ? '-top-2 text-xs text-accent' 
                    : 'top-4 text-muted-foreground'
                }`}>
                  Phone Number (Optional)
                </label>
              </div>

              {/* Project Type */}
              <div className="relative">
                <select
                  name="projectType"
                  value={formState.projectType}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('projectType')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border focus:border-accent text-foreground transition-colors duration-300 focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="" className="bg-card text-foreground">Select Project Type</option>
                  <option value="residential" className="bg-card text-foreground">Residential</option>
                  <option value="commercial" className="bg-card text-foreground">Commercial & Corporate</option>
                  <option value="hospitality" className="bg-card text-foreground">Hospitality</option>
                  <option value="retail" className="bg-card text-foreground">Retail</option>
                  <option value="healthcare" className="bg-card text-foreground">Healthcare</option>
                  <option value="other" className="bg-card text-foreground">Other</option>
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Message Field */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  className="w-full px-0 py-4 bg-transparent border-0 border-b border-border focus:border-accent text-foreground placeholder-transparent peer transition-colors duration-300 focus:outline-none resize-none"
                  placeholder="Tell us about your project"
                />
                <label className={`absolute left-0 transition-all duration-300 pointer-events-none ${
                  focusedField === 'message' || formState.message 
                    ? '-top-2 text-xs text-accent' 
                    : 'top-4 text-muted-foreground'
                }`}>
                  Tell us about your project
                </label>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative w-full md:w-auto px-12 py-4 bg-foreground text-background font-sans text-sm tracking-[0.2em] uppercase overflow-hidden transition-all duration-500"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Office Info Card */}
            <div className="p-8 bg-background border border-border">
              <h3 className="font-serif text-2xl text-foreground mb-6 tracking-wide">
                Head Office
              </h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-foreground leading-relaxed">
                      A-302, SNS ATRIA<br />
                      Maharana Pratap Road<br />
                      Opp. Jolly Party Plot<br />
                      Vesu, Surat – 395007<br />
                      Gujarat, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                  <a href="tel:+919924774664" className="text-foreground hover:text-accent transition-colors">
                    +91 9924774664
                  </a>
                </div>

                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                  <a href="mailto:studio@designsynthesis.in" className="text-foreground hover:text-accent transition-colors">
                    studio@designsynthesis.in
                  </a>
                </div>

                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-foreground">Monday to Saturday</p>
                    <p className="text-muted-foreground">10:00 AM – 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="p-8 bg-background border border-border">
              <h3 className="font-serif text-xl text-foreground mb-6 tracking-wide">
                Connect With Us
              </h3>

              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: 'Instagram', href: '#' },
                  { icon: Linkedin, label: 'LinkedIn', href: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 flex items-center justify-center border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
                {/* Pinterest */}
                <a
                  href="#"
                  className="w-12 h-12 flex items-center justify-center border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all duration-300"
                  aria-label="Pinterest"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.97s-.35-.71-.35-1.77c0-1.66.96-2.9 2.16-2.9 1.02 0 1.51.77 1.51 1.7 0 1.03-.66 2.57-.99 4-.28 1.2.6 2.16 1.78 2.16 2.13 0 3.77-2.25 3.77-5.5 0-2.87-2.06-4.88-5-4.88-3.4 0-5.4 2.55-5.4 5.19 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34l-.33 1.36c-.05.22-.17.27-.4.16-1.5-.7-2.44-2.89-2.44-4.65 0-3.78 2.75-7.26 7.92-7.26 4.16 0 7.4 2.97 7.4 6.93 0 4.14-2.6 7.46-6.22 7.46-1.22 0-2.36-.63-2.75-1.38l-.75 2.86c-.27 1.04-1 2.35-1.49 3.15A12 12 0 1 0 12 0z"/>
                  </svg>
                </a>
                {/* Behance */}
                <a
                  href="#"
                  className="w-12 h-12 flex items-center justify-center border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all duration-300"
                  aria-label="Behance"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.94 5A3.75 3.75 0 0 1 10 8.63a3.4 3.4 0 0 1-3 3.37 3.75 3.75 0 0 1 3.56 4 3.94 3.94 0 0 1-4 4H1V5h5.94zm-.44 6a1.75 1.75 0 0 0 1.75-1.63A1.75 1.75 0 0 0 6.5 7.63H3.75V11h2.75zm.25 2.63H3.75v3.75h3a1.88 1.88 0 0 0 0-3.75zm10.5-6a5.25 5.25 0 0 1 5.25 5.25v.88h-8a2.63 2.63 0 0 0 4.88 1.12h3a5.25 5.25 0 1 1-5.13-7.25zm2.63 4.5a2.63 2.63 0 0 0-5.25 0h5.25zM14.25 5h5.25v1.5h-5.25V5z"/>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
