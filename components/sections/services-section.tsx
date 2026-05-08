"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, memo, useCallback, useEffect } from "react";
import {
  Building2,
  Home,
  TreePine,
  Building,
  Store,
  Hospital,
  GraduationCap,
  Hotel,
  Trophy,
} from "lucide-react";

const services = [
  {
    title: "Architecture",
    description:
      "Complete architectural design from concept to construction, crafting spaces that inspire and endure.",
    icon: Building2,
  },
  {
    title: "Interior Architecture",
    description:
      "Transforming interiors into immersive experiences that balance aesthetics with functionality.",
    icon: Home,
  },
  {
    title: "Landscape Design",
    description:
      "Creating harmonious outdoor environments that extend living spaces into nature.",
    icon: TreePine,
  },
];

const sectors = [
  {
    title: "Residential",
    icon: Home,
    description: "Luxury homes and private residences",
  },
  {
    title: "Corporate",
    icon: Building,
    description: "Office spaces and business centers",
  },
  {
    title: "Retail",
    icon: Store,
    description: "Showrooms and retail environments",
  },
  {
    title: "Commercial ",
    icon: Building,
    description: "Office spaces and business centers",
  },
  {
    title: "Sports",
    icon: Trophy,
    description: "Recreation and leisure facilities",
  },

  {
    title: "Healthcare",
    icon: Hospital,
    description: "Hospitals and wellness centers",
  },
  {
    title: "Institutional",
    icon: GraduationCap,
    description: "Educational and civic buildings",
  },
  {
    title: "Hospitality",
    icon: Hotel,
    description: "Hotels, restaurants, and resorts",
  },
  {
    title: "entertainment",
    icon: Trophy,
    description: "Recreation and leisure facilities",
  },
];

// Memoized service card
const ServiceCard = memo(function ServiceCard({
  service,
  index,
  isHovered,
  onHover,
  onLeave,
}: {
  service: (typeof services)[0];
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group relative"
    >
      <div
        className={`relative h-full p-8 md:p-10 bg-cream/5 border border-cream/10 transition-all duration-500 ${
          isHovered ? "border-champagne/30 -translate-y-2" : ""
        }`}
        style={{ willChange: isHovered ? "transform" : "auto" }}
      >
        {/* Glow effect on hover - using opacity transition instead of backdrop-filter */}
        <div
          className={`absolute inset-0 bg-gradient-to-b from-champagne/10 to-transparent transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="relative z-10">
          <div
            className={`w-16 h-16 mb-6 flex items-center justify-center border border-champagne/30 text-champagne transition-transform duration-300 ${
              isHovered ? "scale-110" : ""
            }`}
          >
            <Icon className="w-7 h-7" />
          </div>

          <h3 className="font-serif text-2xl text-cream mb-4 tracking-wide">
            {service.title}
          </h3>

          <p className="text-stone leading-relaxed">{service.description}</p>

          {/* Decorative corner */}
          <div
            className={`absolute bottom-4 right-4 w-8 h-8 border-r border-b border-champagne/20 transition-colors duration-500 ${
              isHovered ? "border-champagne/40" : ""
            }`}
          />
        </div>
      </div>
    </motion.div>
  );
});

// Memoized sector card
const SectorCard = memo(function SectorCard({
  sector,
  index,
  isHovered,
  onHover,
  onLeave,
}: {
  sector: (typeof sectors)[0];
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const Icon = sector.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group relative"
    >
      <div
        className={`relative p-6 text-center bg-cream/5 border border-cream/5 transition-all duration-300 cursor-pointer ${
          isHovered ? "border-champagne/30 scale-105" : ""
        }`}
      >
        <Icon
          className={`w-6 h-6 mx-auto mb-3 transition-colors duration-300 ${
            isHovered ? "text-champagne" : "text-champagne/70"
          }`}
        />
        <span
          className={`block text-xs tracking-[0.1em] transition-colors duration-300 ${
            isHovered ? "text-cream" : "text-cream/80"
          }`}
        >
          {sector.title}
        </span>

        {/* Tooltip on hover - simplified without backdrop-filter */}
        {isHovered && (
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-12 w-40 p-2 bg-charcoal border border-champagne/20 text-[10px] text-stone z-20">
            {sector.description}
          </div>
        )}
      </div>
    </motion.div>
  );
});

// Memoized particles - reduced count
const AmbientParticles = memo(function AmbientParticles() {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: `${10 + Math.random() * 80}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${4 + Math.random() * 3}s`,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute w-1 h-1 bg-champagne/30 rounded-full animate-float-particle"
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.animationDelay,
            animationDuration: p.animationDuration,
          }}
        />
      ))}
    </div>
  );
});

export const ServicesSection = memo(function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [hoveredSector, setHoveredSector] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const handleServiceHover = useCallback(
    (index: number) => () => setHoveredService(index),
    [],
  );
  const handleServiceLeave = useCallback(() => setHoveredService(null), []);
  const handleSectorHover = useCallback(
    (index: number) => () => setHoveredSector(index),
    [],
  );
  const handleSectorLeave = useCallback(() => setHoveredSector(null), []);

  return (
    <section
      ref={containerRef}
      id="services"
      className="relative min-h-screen bg-charcoal py-32 overflow-hidden contain-layout"
    >
      {/* Animated Background with Chandelier Effect */}
      <motion.div
        style={{ y: backgroundY, willChange: "transform" }}
        className="absolute inset-0"
      >
        {/* Chandelier glow effect - simplified, using CSS animation */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px]">
          <div className="w-full h-full bg-gradient-radial from-champagne/20 via-champagne/5 to-transparent rounded-full blur-2xl animate-glow-pulse" />
        </div>

        {/* Ambient particles - memoized and reduced */}
        <AmbientParticles />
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
            className="w-24 h-[1px] bg-champagne mx-auto origin-center"
          />
        </motion.div>

        {/* Main Services - Glass Panels */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
              isHovered={hoveredService === index}
              onHover={handleServiceHover(index)}
              onLeave={handleServiceLeave}
            />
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
              <SectorCard
                key={sector.title}
                sector={sector}
                index={index}
                isHovered={hoveredSector === index}
                onHover={handleSectorHover(index)}
                onLeave={handleSectorLeave}
              />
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
  );
});
