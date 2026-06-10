import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Cpu, Wifi, Zap, Shield, ArrowRight } from 'lucide-react'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import CTASection from '@/components/sections/CTASection'

const features = [
  { icon: Cpu, title: 'Diagnostic OBD Avancé', description: 'Lecture complète de tous les codes défauts de votre véhicule via interface OBD professionnelle.' },
  { icon: Wifi, title: 'Connexion Multi-Systèmes', description: 'Accès à tous les systèmes : moteur, boîte, ABS, ESP, climatisation, airbags et plus.' },
  { icon: Zap, title: 'Analyse Temps Réel', description: 'Surveillance des paramètres en temps réel pour identifier les anomalies fugitives.' },
  { icon: Shield, title: 'Rapport Détaillé', description: 'Un rapport complet vous est remis avec toutes les anomalies détectées et les préconisations.' },
]

const process = [
  { step: '01', title: 'Branchement', description: 'Connexion de notre interface de diagnostic à votre véhicule.' },
  { step: '02', title: 'Scan complet', description: 'Lecture de tous les modules électroniques du véhicule.' },
  { step: '03', title: 'Analyse', description: 'Interprétation des données par nos techniciens certifiés.' },
  { step: '04', title: 'Rapport', description: 'Remise d\'un rapport et devis pour les réparations nécessaires.' },
]

export default function DiagnosticsPage() {
  useEffect(() => { document.title = 'Diagnostic Électronique | Garage Sica Vevey' }, [])

  return (
    <>
      <section className="pt-48 pb-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
        <div className="container-custom relative">
          <div className="max-w-3xl">
            <ScrollReveal variant="slide-up">
              <span className="eyebrow">Nos services / Diagnostic</span>
            </ScrollReveal>
            <ScrollReveal variant="slide-up" delay={0.1}>
              <h1 className="font-display font-bold text-white leading-none mt-4 mb-6"
                style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
                DIAGNOSTIC<br /><span className="text-accent">ÉLECTRONIQUE</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal variant="slide-up" delay={0.2}>
              <p className="section-subtitle max-w-lg mb-10">
                Technologie de pointe pour identifier avec précision chaque défaut de votre véhicule.
              </p>
            </ScrollReveal>
            <FadeIn delay={0.3} className="flex gap-4 flex-wrap">
              <Link to="/contact" className="btn-primary">Prendre rendez-vous<ArrowRight size={16} /></Link>
              <a href="tel:+41219216521" className="btn-outline">Appeler maintenant</a>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" className="text-center mb-16">
            <h2 className="section-title">
              Ce que comprend le <span className="text-accent">diagnostic</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <FadeIn key={f.title} delay={i * 0.1}
                  className="bg-black border border-orange p-8 group hover:shadow-glow-orange hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 bg-accent/8 border border-accent/15 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:border-accent transition-all">
                    <Icon size={20} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg mb-3">{f.title}</h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed">{f.description}</p>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="container-custom">
          <ScrollReveal variant="slide-up" className="text-center mb-16">
            <span className="eyebrow">Notre méthode</span>
            <h2 className="section-title mt-4">
              Le <span className="text-accent">processus</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <FadeIn key={p.step} delay={i * 0.1} className="relative">
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-gray-800 z-0" />
                )}
                <div className="relative">
                  <span className="font-display font-bold text-accent text-5xl">{p.step}</span>
                  <h3 className="font-display font-bold text-white text-xl mt-3 mb-2">{p.title}</h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed">{p.description}</p>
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
