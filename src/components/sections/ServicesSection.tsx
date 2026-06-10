import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Cpu, Settings, Circle, Wrench, Paintbrush, ClipboardCheck, ArrowRight } from 'lucide-react'
import { services } from '@/data/services'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import { staggerContainer, cardVariants } from '@/animations/variants'

const iconMap = {
  cpu: Cpu,
  settings: Settings,
  circle: Circle,
  wrench: Wrench,
  paintbrush: Paintbrush,
  'clipboard-check': ClipboardCheck,
}

export default function ServicesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section className="section-padding bg-secondary relative overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Ce que nous faisons</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h2 className="section-title text-gray-900 mt-4 mb-6">
              Nos <span className="text-accent">Services</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.2}>
            <p className="section-subtitle">
              De la réparation mécanique au diagnostic électronique, nous prenons soin de votre véhicule avec expertise et précision.
            </p>
          </ScrollReveal>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || Settings
            const isHovered = hoveredId === service.id

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative bg-white border border-gray-100 shadow-card hover:shadow-card-hover group cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                {/* Red top accent on hover */}
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-accent transition-all duration-500 group-hover:w-full" />

                <div className="p-8 h-full flex flex-col">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-accent/8 border border-accent/15 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-accent group-hover:border-accent">
                    <Icon size={20} className="text-accent group-hover:text-white transition-colors" />
                  </div>

                  <span className="text-gray-300 text-sm font-body font-light mb-3 block">0{service.id}</span>

                  <h3 className="font-display font-bold text-gray-900 text-2xl mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 text-sm font-body leading-relaxed mb-5 flex-1">
                    {service.description}
                  </p>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-2 mb-5"
                      >
                        {service.features.map((feature, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                            className="flex items-center gap-2 text-gray-500 text-sm font-body"
                          >
                            <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                            {feature}
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  <Link
                    to={`/${service.slug}`}
                    className="flex items-center gap-2 text-accent text-sm font-body font-semibold tracking-wider uppercase mt-auto group/link"
                  >
                    <span>En savoir plus</span>
                    <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <FadeIn className="mt-12 text-center" delay={0.3}>
          <Link to="/services" className="btn-outline inline-flex">
            Voir tous les services
            <ArrowRight size={16} />
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
