import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import CTASection from '@/components/sections/CTASection'

const packages = [
  {
    name: 'Entretien Standard',
    price: 'Dès CHF 129',
    description: 'Entretien de base pour maintenir votre véhicule en bon état.',
    includes: [
      'Vidange huile moteur',
      'Remplacement filtre à huile',
      'Contrôle des niveaux',
      'Contrôle des pneumatiques',
      'Vérification visuelle générale',
      'Réinitialisation voyant entretien',
    ],
  },
  {
    name: 'Révision Complète',
    price: 'Dès CHF 259',
    description: 'Révision complète suivant les préconisations du constructeur.',
    includes: [
      'Tout l\'Entretien Standard',
      'Remplacement filtre à air',
      'Remplacement filtre d\'habitacle',
      'Contrôle et nettoyage freins',
      'Vérification batterie',
      'Contrôle éclairage complet',
      'Tampon carnet d\'entretien',
    ],
    featured: true,
  },
  {
    name: 'Grand Service',
    price: 'Sur devis',
    description: 'Service approfondi incluant tous les composants d\'usure.',
    includes: [
      'Tout la Révision Complète',
      'Remplacement bougies',
      'Contrôle courroie de distribution',
      'Purge liquide de frein',
      'Vérification amortisseurs',
      'Diagnostic électronique complet',
    ],
  },
]

export default function MaintenancePage() {
  useEffect(() => { document.title = 'Entretien & Révision | Garage Sica Vevey' }, [])

  return (
    <>
      <section className="pt-48 pb-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
        <div className="container-custom relative">
          <div className="max-w-3xl">
            <ScrollReveal variant="slide-up">
              <span className="eyebrow">Nos services / Entretien</span>
            </ScrollReveal>
            <ScrollReveal variant="slide-up" delay={0.1}>
              <h1 className="font-display font-bold text-white leading-none mt-4 mb-6"
                style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
                ENTRETIEN<br /><span className="text-accent">& RÉVISION</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="slide-up" delay={0.2}>
              <p className="section-subtitle max-w-lg mb-10">
                Maintenance préventive rigoureuse pour prolonger la durée de vie de votre véhicule.
              </p>
            </ScrollReveal>
            <FadeIn delay={0.3} className="flex gap-4 flex-wrap">
              <Link to="/contact" className="btn-primary">Prendre rendez-vous<ArrowRight size={16} /></Link>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" className="text-center mb-16">
            <h2 className="section-title">Nos <span className="text-accent">formules</span></h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.name} delay={i * 0.1}
                className={`bg-black border flex flex-col relative p-8 ${pkg.featured ? 'border-accent shadow-glow-red-sm' : 'border-orange'}`}>
                {pkg.featured && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent" />
                )}
                {pkg.featured && (
                  <span className="absolute top-4 right-4 bg-accent text-white text-xs font-body font-bold px-2 py-1 uppercase tracking-wider">
                    Recommandé
                  </span>
                )}
                <h3 className="font-display font-bold text-white text-2xl mb-2">{pkg.name}</h3>
                <p className="text-accent font-display font-bold text-xl mb-4">{pkg.price}</p>
                <p className="text-gray-400 text-sm font-body mb-6">{pkg.description}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-body text-gray-300">
                      <div className="w-5 h-5 bg-accent/8 border border-accent/20 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-accent" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={pkg.featured ? 'btn-primary justify-center' : 'btn-outline justify-center'}>
                  Choisir cette formule
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
