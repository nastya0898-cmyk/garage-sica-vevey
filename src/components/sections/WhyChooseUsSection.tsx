import { Link } from 'react-router-dom'
import { Shield, Zap, Star, Users, Award, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import { staggerContainer, cardVariants } from '@/animations/variants'

const reasons = [
  {
    icon: Award,
    title: 'Équipe Certifiée',
    description: 'Nos mécaniciens sont certifiés et formés en continu aux dernières technologies automobiles.',
  },
  {
    icon: Zap,
    title: 'Diagnostic de Pointe',
    description: 'Équipements de diagnostic dernière génération pour identifier chaque défaut avec précision.',
  },
  {
    icon: Shield,
    title: 'Garantie Travaux',
    description: 'Tous nos travaux sont garantis. Votre sécurité et satisfaction sont notre priorité absolue.',
  },
  {
    icon: Star,
    title: 'Transparence Totale',
    description: 'Devis détaillé avant toute intervention. Aucune surprise sur votre facture finale.',
  },
  {
    icon: Clock,
    title: 'Service Rapide',
    description: 'Prise en charge rapide et délais respectés. Nous valorisons votre temps autant que le nôtre.',
  },
  {
    icon: Users,
    title: 'Relation de Confiance',
    description: 'Plus de 20 ans à servir les automobilistes vaudois. Des clients qui reviennent et nous recommandent.',
  },
]

export default function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-black relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />

      <div className="container-custom relative">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Pourquoi nous choisir</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h2 className="section-title mt-4 mb-6">
              L'excellence au service<br />de votre{' '}
              <span className="text-accent">véhicule</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.2}>
            <p className="section-subtitle">
              Choisir Garage Sica Vevey, c'est opter pour un service premium alliant expertise technique, honnêteté et passion pour l'automobile.
            </p>
          </ScrollReveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                variants={cardVariants}
                whileHover="hover"
                className="group relative bg-black border border-orange p-8 hover:shadow-glow-orange transition-all duration-300 cursor-default"
              >
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-orange transition-all duration-500 group-hover:w-full" />
                <div className="w-12 h-12 bg-accent/8 border border-accent/15 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                  <Icon size={20} className="text-accent group-hover:text-white transition-colors" />
                </div>
                <span className="text-white/20 font-display font-bold text-6xl absolute top-6 right-6 select-none">
                  0{i + 1}
                </span>
                <h3 className="font-display font-bold text-white text-xl mb-4 uppercase tracking-wide">
                  {reason.title}
                </h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        <FadeIn
          className="mt-16 bg-black border border-orange text-white p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
          delay={0.4}
        >
          <div>
            <p className="font-display font-bold text-white text-2xl mb-1">
              Prêt à nous faire confiance ?
            </p>
            <p className="text-gray-400 text-sm font-body">
              Prenez rendez-vous en ligne ou appelez-nous directement.
            </p>
          </div>
          <div className="flex gap-4 shrink-0 flex-wrap">
            <a
              href="tel:+41219216521"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 text-gray-300 font-body font-semibold text-xs tracking-wider uppercase hover:border-white hover:text-white transition-all duration-300"
            >
              Appeler maintenant
            </a>
            <Link to="/contact" className="btn-primary text-xs">
              Rendez-vous en ligne
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
