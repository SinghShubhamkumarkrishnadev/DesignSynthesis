'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, memo, useCallback } from 'react'
import { ArrowRight, Maximize2 } from 'lucide-react'
import { toast } from 'sonner'

const projects = [
  {
    id: 1,
    title: 'Serenity Villa',
    category: 'Residential',
    location: 'Ahmedabad, Gujarat',
    year: '2024',
    description: 'A contemporary residence that seamlessly blends indoor and outdoor living spaces, featuring natural materials and sustainable design principles.',
    materials: ['Exposed Concrete', 'Walnut Wood', 'Natural Stone'],
    color: 'from-amber-900/80',
  },
  {
    id: 2,
    title: 'Horizon Corporate Tower',
    category: 'Commercial',
    location: 'Surat, Gujarat',
    year: '2023',
    description: 'A 12-story corporate headquarters designed to maximize natural light and promote employee wellbeing through biophilic design elements.',
    materials: ['Glass Facade', 'Steel Structure', 'Green Walls'],
    color: 'from-slate-800/80',
  },
  {
    id: 3,
    title: 'Lotus Wellness Retreat',
    category: 'Hospitality',
    location: 'Udaipur, Rajasthan',
    year: '2024',
    description: 'A boutique wellness resort integrating traditional Rajasthani architecture with modern luxury amenities and sustainable practices.',
    materials: ['Local Sandstone', 'Reclaimed Teak', 'Handmade Tiles'],
    color: 'from-rose-900/80',
  },
  {
    id: 4,
    title: 'Urban Garden Residences',
    category: 'Residential',
    location: 'Mumbai, Maharashtra',
    year: '2023',
    description: 'A multi-family residential complex featuring extensive rooftop gardens, rainwater harvesting, and community spaces that foster connection.',
    materials: ['Recycled Brick', 'Bamboo Screens', 'Green Terraces'],
    color: 'from-emerald-900/80',
  },
  {
    id: 5,
    title: 'Artisan Market Hall',
    category: 'Retail',
    location: 'Surat, Gujarat',
    year: '2022',
    description: 'A vibrant market space celebrating local artisans, designed with flexible vendor stalls and dynamic lighting that changes throughout the day.',
    materials: ['Exposed Brick', 'Industrial Steel', 'Terracotta'],
    color: 'from-orange-900/80',
  },
  {
    id: 6,
    title: 'Mindful Learning Center',
    category: 'Institutional',
    location: 'Vadodara, Gujarat',
    year: '2024',
    description: 'An educational facility designed around the principles of mindful learning, with quiet study spaces, collaborative zones, and nature immersion areas.',
    materials: ['White Concrete', 'Timber Louvers', 'Courtyard Gardens'],
    color: 'from-blue-900/80',
  },
]

// Memoized project card
const ProjectCard = memo(function ProjectCard({ 
  project, 
  index,
  isActive,
  onHover,
  onLeave
}: { 
  project: typeof projects[0]; 
  index: number;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const handleViewProject = useCallback(() => {
    toast.info(`${project.title} - Coming Soon!`, {
      description: "We're currently building detailed project pages. Stay tuned for updates.",
    })
  }, [project.title])

  const handleExpandView = useCallback(() => {
    toast.info('Full-Screen Gallery View - Coming Soon!', {
      description: 'We\'re developing an immersive full-screen gallery experience for detailed project exploration.',
    })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`group relative cursor-pointer ${
        index === 0 ? 'md:col-span-2 md:row-span-2' : ''
      } ${index === 3 ? 'lg:col-span-2' : ''}`}
    >
      <div className={`relative overflow-hidden bg-muted ${
        index === 0 ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[4/3]'
      }`}>
        {/* Project Image Placeholder with Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.color} to-charcoal transition-transform duration-600 ${
            isActive ? 'scale-105' : 'scale-100'
          }`}
          style={{ willChange: isActive ? 'transform' : 'auto' }}
        >
          {/* Architectural pattern overlay - static */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
              <line x1="0" y1="0" x2="100" y2="100" stroke="white" strokeWidth="0.2" />
              <line x1="100" y1="0" x2="0" y2="100" stroke="white" strokeWidth="0.2" />
              <rect x="20" y="20" width="60" height="60" stroke="white" strokeWidth="0.3" fill="none" />
              <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.2" fill="none" />
            </svg>
          </div>
          
          {/* Simulated room interior shapes */}
          <div className="absolute inset-0 flex items-end justify-center p-8 opacity-30">
            <div className="w-full max-w-[200px] h-32 bg-white/10" />
          </div>
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
          {/* Top: Category & Year */}
          <div className="flex justify-between items-start">
            <span className="px-3 py-1 bg-white/10 text-white text-xs tracking-[0.1em] uppercase">
              {project.category}
            </span>
            <span className="text-white/60 text-sm">{project.year}</span>
          </div>

          {/* Bottom: Project Info */}
          <div>
            <div className={`transition-all duration-300 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-90'}`}>
              <h3 className={`font-serif text-white mb-2 tracking-wide ${
                index === 0 ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
              }`}>
                {project.title}
              </h3>
              <p className="text-white/70 text-sm mb-4">{project.location}</p>
            </div>

            {/* Expanded content on hover */}
            <div className={`overflow-hidden transition-all duration-400 ${
              isActive ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <p className="text-white/80 text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.materials.map((material) => (
                  <span 
                    key={material}
                    className="px-2 py-1 bg-white/10 text-white/70 text-xs"
                  >
                    {material}
                  </span>
                ))}
              </div>
              <button 
                onClick={handleViewProject}
                className="flex items-center gap-2 text-champagne text-sm group/btn"
              >
                <span className="tracking-[0.1em] uppercase">View Project</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Expand icon */}
        <button 
          onClick={handleExpandView}
          className={`absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-white/10 text-white transition-all duration-300 hover:bg-white/20 ${
            isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-80'
          }`}
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  )
})

export const ProjectsSection = memo(function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeProject, setActiveProject] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const headerY = useTransform(scrollYProgress, [0, 0.3], ['50px', '0px'])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])

  const handleProjectHover = useCallback((id: number) => () => setActiveProject(id), [])
  const handleProjectLeave = useCallback(() => setActiveProject(null), [])
  const handleViewAllProjects = useCallback(() => {
    toast.info('Projects Gallery - Coming Soon!', {
      description: 'We\'re building a comprehensive projects gallery with detailed case studies and interactive experiences.',
    })
  }, [])

  return (
    <section 
      ref={containerRef}
      id="projects" 
      className="relative bg-background py-32 overflow-hidden contain-layout"
    >
      {/* Background texture - simplified */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity, willChange: 'transform, opacity' }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs tracking-[0.4em] text-muted-foreground uppercase mb-6">
            Selected Works
          </span>
          
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground tracking-[0.05em] mb-8 text-balance">
            Living Spaces
            <span className="block text-accent">Experience</span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-[1px] bg-accent mx-auto mb-8 origin-center"
          />

          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Each project tells a unique story of collaboration, research, and design excellence. 
            Explore spaces that transcend the ordinary.
          </p>
        </motion.div>

        {/* Projects Grid - Asymmetric Masonry Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id}
              project={project}
              index={index}
              isActive={activeProject === project.id}
              onHover={handleProjectHover(project.id)}
              onLeave={handleProjectLeave}
            />
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <button 
            onClick={handleViewAllProjects}
            className="group inline-flex items-center gap-4 px-8 py-4 border border-border hover:border-accent text-foreground font-sans text-sm tracking-[0.2em] uppercase transition-all duration-500"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>
    </section>
  )
})
