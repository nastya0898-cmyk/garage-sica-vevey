import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

import { services } from '@/data/services'
import ScrollReveal from '@/components/animations/ScrollReveal'
import CTASection from '@/components/sections/CTASection'


export default function ServicesPage() {
  useEffect(() => {
    document.title = 'Services | Garage Sica Vevey'
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="pt-48 pb-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
        <div className="container-custom relative">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Ce que nous proposons</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h1 className="section-title mt-4 mb-6 max-w-2xl">
              Tous nos <span className="text-accent">Services</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.2}>
            <p className="section-subtitle max-w-xl">
              Une gamme complète de services automobiles pour prendre soin de votre véhicule, quelle que soit sa marque ou son modèle.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services list */}
      <section className="py-20 bg-black">
        <div className="container-custom">
          <div className="space-y-5">
            {services.map((service, i) => {
              const isEven = i % 2 === 0

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className="bg-black border border-orange hover:shadow-glow-orange transition-shadow grid grid-cols-1 lg:grid-cols-2"
                >
                  {/* Photo panel */}
                  <div
                    className={`relative overflow-hidden min-h-64 lg:min-h-0 ${
                      isEven ? 'order-1' : 'order-1 lg:order-2'
                    }`}
                  >
                    <img
                      src={`/images/${service.slug}.jpg`}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Dark overlay for contrast */}
                    <div className="absolute inset-0 bg-black/30" />
                    {/* Number badge */}
                    <span className="absolute bottom-4 right-6 font-display font-bold text-white/20 text-8xl leading-none select-none">
                      0{service.id}
                    </span>
                  </div>

                  {/* Content panel */}
                  <div
                    className={`p-10 lg:p-14 flex flex-col justify-center ${
                      isEven ? 'order-2' : 'order-2 lg:order-1'
                    }`}
                  >
                    <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-3">
                      {service.title}
                    </h2>
                    <p className="text-gray-400 font-body leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-3 text-sm font-body text-gray-300"
                        >
                          <div className="w-5 h-5 bg-accent/8 border border-accent/20 flex items-center justify-center shrink-0">
                            <Check size={12} className="text-accent" />
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact" className="btn-primary self-start">
                      Demander ce service
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
