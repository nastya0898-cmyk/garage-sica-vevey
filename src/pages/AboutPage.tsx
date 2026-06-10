import { useEffect } from 'react'
import { team } from '@/data/team'
import { stats } from '@/data/stats'
import AnimatedCounter from '@/components/animations/AnimatedCounter'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import CTASection from '@/components/sections/CTASection'
import { MapPin, Award, Heart } from 'lucide-react'

const values = [
  { icon: Award, title: 'Excellence', description: 'Nous ne nous satisfaisons que du meilleur. Chaque intervention est réalisée avec le plus grand soin.' },
  { icon: Heart, title: 'Passion', description: 'L\'automobile est notre passion depuis plus de 20 ans. Cette passion se reflète dans chaque travail réalisé.' },
  { icon: MapPin, title: 'Ancrage Local', description: 'Fiers de servir la région de Vevey, nous sommes un acteur économique local engagé dans notre communauté.' },
]

export default function AboutPage() {
  useEffect(() => { document.title = 'À Propos | Garage Sica Vevey' }, [])

  return (
    <>
      <section className="pt-48 pb-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <ScrollReveal variant="slide-up">
                <span className="eyebrow">Notre histoire</span>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={0.1}>
                <h1 className="font-display font-bold text-white leading-none mt-4 mb-6"
                  style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
                  À PROPOS<br /><span className="text-accent">DE NOUS</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={0.2}>
                <p className="section-subtitle mb-5">
                  Fondé en 2005 par Alessandro Sica, notre garage est né d'une passion profonde pour l'automobile.
                </p>
                <p className="text-gray-400 font-body leading-relaxed">
                  Chaque véhicule qui nous est confié reçoit la même attention minutieuse, qu'il s'agisse d'une simple vidange ou d'une réfection moteur complète.
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <FadeIn key={stat.id}
                  className="bg-black border border-orange p-8 text-center group hover:shadow-glow-orange transition-all">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix}
                    className="font-display font-bold text-5xl text-accent block" />
                  <p className="font-display font-bold text-gray-300 text-sm uppercase tracking-wide mt-2">{stat.label}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal variant="slide-up" className="text-center mb-16">
              <span className="eyebrow">Notre parcours</span>
              <h2 className="section-title mt-4">
                20 ans de <span className="text-accent">confiance</span>
              </h2>
            </ScrollReveal>
            <div className="space-y-10">
              {[
                { year: '2005', title: 'Fondation', desc: 'Alessandro Sica ouvre le Garage Sica avec 2 mécaniciens et une vision claire : offrir un service honnête et de qualité.' },
                { year: '2010', title: 'Expansion', desc: 'Agrandissement de l\'atelier et recrutement de 5 nouveaux techniciens spécialisés.' },
                { year: '2015', title: 'Modernisation', desc: 'Investissement dans les dernières technologies de diagnostic pour rester à la pointe de l\'innovation.' },
                { year: '2020', title: 'Excellence reconnue', desc: 'Obtention de certifications professionnelles et reconnaissance comme référence automobile dans la région.' },
                { year: '2025', title: 'Aujourd\'hui', desc: 'Plus de 5000 clients fidèles, une équipe de 15 experts et un engagement inébranlable vers l\'excellence.' },
              ].map((item, i) => (
                <FadeIn key={item.year} delay={i * 0.1} className="flex gap-8">
                  <div className="flex flex-col items-center">
                    <span className="font-display font-bold text-accent text-xl shrink-0">{item.year}</span>
                    <div className="w-px flex-1 bg-gray-800 mt-3" />
                  </div>
                  <div className="pb-8">
                    <h3 className="font-display font-bold text-white text-xl mb-2">{item.title}</h3>
                    <p className="text-gray-400 font-body text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" className="text-center mb-16">
            <span className="eyebrow">Ce qui nous guide</span>
            <h2 className="section-title mt-4">Nos <span className="text-accent">valeurs</span></h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <FadeIn key={v.title} delay={i * 0.15}
                  className="bg-black border border-orange p-8 group hover:shadow-glow-orange transition-all">
                  <div className="w-14 h-14 bg-accent/8 border border-accent/15 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:border-accent transition-all">
                    <Icon size={24} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-white text-2xl mb-4 uppercase">{v.title}</h3>
                  <p className="text-gray-400 font-body text-sm leading-relaxed">{v.description}</p>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" className="text-center mb-16">
            <span className="eyebrow">Les gens derrière le garage</span>
            <h2 className="section-title mt-4">Notre <span className="text-accent">équipe</span></h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <FadeIn key={member.id} delay={i * 0.1}
                className="bg-black border border-orange p-8 group hover:shadow-glow-orange transition-all text-center">
                <div className="w-20 h-20 mx-auto mb-5 bg-accent/8 border border-accent/15 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all">
                  <span className="font-display font-bold text-accent group-hover:text-white text-2xl transition-colors">{member.initials}</span>
                </div>
                <h3 className="font-display font-bold text-white text-lg">{member.name}</h3>
                <p className="text-accent text-xs font-body font-semibold uppercase tracking-wider mt-1 mb-3">{member.role}</p>
                <p className="text-gray-400 text-xs font-body">{member.speciality}</p>
                <div className="flex items-center justify-center gap-1 mt-3">
                  <span className="text-gray-500 text-xs font-body">{member.experience}</span>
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
