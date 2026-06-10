import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Shield, Award, Users, ArrowRight, CheckCircle } from 'lucide-react'
import AnimatedCounter from '@/components/animations/AnimatedCounter'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import { staggerContainer, cardVariants } from '@/animations/variants'

const highlights = [
  { icon: Shield, text: 'Techniciens certifiés toutes marques' },
  { icon: Award, text: 'Garantie sur tous nos travaux' },
  { icon: Users, text: 'Service client personnalisé' },
  { icon: CheckCircle, text: 'Devis transparent avant intervention' },
]

const milestones = [
  { year: '2005', label: 'Fondation à Vevey' },
  { year: '2012', label: 'Agrandissement atelier' },
  { year: '2018', label: 'Certification multi-marques' },
  { year: '2025', label: '5000+ clients fidèles' },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="section-padding bg-black relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          <div>
            <ScrollReveal variant="slide-right">
              <span className="eyebrow">Notre histoire</span>
              <h2 className="section-title mt-4 mb-6">
                Votre garage de<br />
                <span className="text-accent">confiance</span> depuis 2005
              </h2>
              <p className="text-gray-300 font-body leading-relaxed mb-5">
                Fondé par Alessandro Sica au cœur de Vevey, notre garage est né d'une conviction simple : chaque véhicule mérite le meilleur soin, et chaque client mérite la totale transparence.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-8">
                Avec plus de 20 ans d'expérience et une équipe de 15 techniciens certifiés, nous offrons un service automobile premium alliant précision technique et passion pour l'automobile suisse.
              </p>
            </ScrollReveal>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="space-y-3 mb-10"
            >
              {highlights.map((item) => {
                const Icon = item.icon
                return (
                  <motion.li
                    key={item.text}
                    variants={cardVariants}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 bg-accent/8 border border-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors">
                      <Icon size={16} className="text-accent" />
                    </div>
                    <span className="text-gray-300 font-body text-sm">{item.text}</span>
                  </motion.li>
                )
              })}
            </motion.ul>

            <FadeIn delay={0.4}>
              <Link to="/about" className="btn-primary">
                Découvrir notre histoire
                <ArrowRight size={16} />
              </Link>
            </FadeIn>
          </div>

          <div className="space-y-6">
            <ScrollReveal variant="slide-left" className="grid grid-cols-2 gap-4">
              {[
                { value: 20, suffix: '+', label: "Années d'expérience" },
                { value: 5000, suffix: '+', label: 'Véhicules entretenus' },
                { value: 98, suffix: '%', label: 'Clients satisfaits' },
                { value: 15, suffix: '+', label: 'Experts certifiés' },
              ].map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 0.1}
                  className="bg-black border border-orange p-6 group hover:shadow-glow-orange hover:-translate-y-0.5 transition-all duration-300">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    className="font-display font-bold text-4xl text-white block"
                  />
                  <p className="text-gray-500 text-xs font-body uppercase tracking-wider mt-2">
                    {stat.label}
                  </p>
                  <div className="w-8 h-0.5 bg-accent mt-3 group-hover:w-14 transition-all duration-300" />
                </FadeIn>
              ))}
            </ScrollReveal>

            <FadeIn delay={0.3} className="bg-black border border-orange p-6">
              <p className="font-display font-bold text-white text-sm uppercase tracking-wide mb-5">
                Jalons importants
              </p>
              <div className="space-y-4">
                {milestones.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <span className="font-display font-bold text-accent text-lg w-12 shrink-0">
                      {m.year}
                    </span>
                    <div className="flex-1 h-px bg-gray-800" />
                    <span className="text-gray-400 text-sm font-body text-right">{m.label}</span>
                  </motion.div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="bg-accent text-white p-6 flex items-center gap-5">
                <div className="w-12 h-12 bg-white/15 flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-white text-xl">CH</span>
                </div>
                <div>
                  <p className="font-display font-bold text-white text-base uppercase tracking-wide">
                    Qualité Suisse
                  </p>
                  <p className="text-white/70 text-xs font-body mt-0.5">
                    Standards Swiss Premium Automotive
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
