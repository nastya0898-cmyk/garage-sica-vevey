import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Circle, Wind, Package, Wrench, ArrowRight, Check } from 'lucide-react'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import CTASection from '@/components/sections/CTASection'

const services = [
  { icon: Wrench, title: 'Montage & Équilibrage', description: 'Montage professionnel avec équilibrage précis pour un roulage sans vibrations.', points: ['Équipement de pointe', 'Précision millimétrique', 'Toutes dimensions'] },
  { icon: Circle, title: 'Permutation Saisonnière', description: 'Changement rapide entre pneus été et hiver avec vérification de la pression.', points: ['Service express', 'Contrôle pression TPMS', 'Resserrage dynamométrique'] },
  { icon: Package, title: 'Stockage Sécurisé', description: 'Stockage de vos pneus hors saison dans un espace propre et sécurisé.', points: ['Stockage toute l\'année', 'Marquage et traçabilité', 'Livraison possible'] },
  { icon: Wind, title: 'Géométrie & Parallélisme', description: 'Réglage précis de la géométrie pour une usure uniforme des pneus.', points: ['Mesure 3D', 'Toutes roues motrices', 'Rapport fourni'] },
]

const brands = ['Michelin', 'Bridgestone', 'Continental', 'Pirelli', 'Goodyear', 'Dunlop', 'Hankook', 'Nokian']

export default function TireServicePage() {
  useEffect(() => { document.title = 'Service Pneus | Garage Sica Vevey' }, [])

  return (
    <>
      <section className="pt-48 pb-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
        <div className="container-custom relative">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Nos services / Pneus</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h1 className="font-display font-bold text-white leading-none mt-4 mb-6"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
              SERVICE<br /><span className="text-accent">PNEUS</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.2}>
            <p className="section-subtitle max-w-lg mb-10">
              Sécurité, performance et confort — nos experts pneus vous conseillent et interviennent avec précision.
            </p>
          </ScrollReveal>
          <FadeIn delay={0.3} className="flex gap-4 flex-wrap">
            <Link to="/contact" className="btn-primary">Prendre rendez-vous<ArrowRight size={16} /></Link>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <FadeIn key={s.title} delay={i * 0.1}
                  className="bg-black border border-orange p-10 group hover:shadow-glow-orange transition-all">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-accent/8 border border-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all">
                      <Icon size={24} className="text-accent group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-2xl mb-3">{s.title}</h3>
                      <p className="text-gray-400 text-sm font-body leading-relaxed mb-4">{s.description}</p>
                      <ul className="space-y-2">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-center gap-2 text-sm font-body text-gray-300">
                            <Check size={12} className="text-accent shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black border-y border-gray-800">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" className="text-center mb-10">
            <h2 className="font-display font-bold text-white text-2xl">
              Marques disponibles en <span className="text-accent">stock</span>
            </h2>
          </ScrollReveal>
          <div className="flex flex-wrap justify-center gap-3">
            {brands.map((brand, i) => (
              <FadeIn key={brand} delay={i * 0.05}>
                <div className="px-6 py-3 bg-black border border-orange hover:shadow-glow-orange transition-all duration-300 cursor-default">
                  <span className="font-display font-bold text-gray-400 hover:text-white text-sm tracking-wide uppercase">
                    {brand}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
