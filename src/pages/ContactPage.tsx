import { useEffect } from 'react'
import { Phone, Mail, MapPin, Clock, Calendar } from 'lucide-react'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import AppointmentForm from '@/components/forms/AppointmentForm'

const info = [
  { icon: MapPin, label: 'Adresse', value: 'Avenue de Gilamont 24, 1800 Vevey', href: 'https://maps.google.com/?q=Avenue+de+Gilamont+24+Vevey+Switzerland', ext: true },
  { icon: Phone, label: 'Téléphone', value: '021 921 65 21', href: 'tel:+41219216521' },
  { icon: Mail, label: 'Email', value: 'contact@garagesica.ch', href: 'mailto:contact@garagesica.ch' },
]

const hours = [
  { day: 'Lundi', time: '07:30–12:00 / 13:30–17:30' },
  { day: 'Mardi', time: '07:30–12:00 / 13:30–17:30' },
  { day: 'Mercredi', time: '07:30–12:00 / 13:30–17:30' },
  { day: 'Jeudi', time: '07:30–12:00 / 13:30–17:30' },
  { day: 'Vendredi', time: '07:30–12:00 / 13:30–17:00' },
  { day: 'Samedi', time: 'Fermé' },
  { day: 'Dimanche', time: 'Fermé' },
]

export default function ContactPage() {
  useEffect(() => { document.title = 'Contact | Garage Sica Vevey' }, [])

  return (
    <>
      <section className="pt-48 pb-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
        <div className="container-custom relative">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Parlons de votre véhicule</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h1 className="section-title mt-4">
              <span className="text-accent">Contact</span> &<br />Rendez-vous
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            <div className="space-y-5">
              <FadeIn>
                <div className="bg-black border border-orange p-6">
                  <h2 className="font-display font-bold text-white text-lg uppercase tracking-wide mb-5">
                    Coordonnées
                  </h2>
                  <div className="space-y-4">
                    {info.map((item) => {
                      const Icon = item.icon
                      return (
                        <a key={item.label} href={item.href}
                          target={item.ext ? '_blank' : undefined}
                          rel={item.ext ? 'noopener noreferrer' : undefined}
                          className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                        >
                          <div className="w-8 h-8 bg-accent/8 border border-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all">
                            <Icon size={14} className="text-accent group-hover:text-white transition-colors" />
                          </div>
                          <span className="font-body text-sm">{item.value}</span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="bg-black border border-orange p-6">
                  <h2 className="font-display font-bold text-white text-lg uppercase tracking-wide mb-5 flex items-center gap-2">
                    <Clock size={16} className="text-accent" />
                    Horaires
                  </h2>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                        <span className="font-body text-sm text-gray-500">{h.day}</span>
                        <span className={`font-body text-sm font-medium ${h.time === 'Fermé' ? 'text-gray-600' : 'text-white'}`}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <a href="https://maps.google.com/?q=Avenue+de+Gilamont+24+Vevey+Switzerland"
                  target="_blank" rel="noopener noreferrer"
                  className="block border border-orange hover:shadow-glow-orange transition-shadow overflow-hidden"
                >
                  <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin size={28} className="text-accent mx-auto mb-2" />
                      <p className="text-white font-display font-bold text-sm">Voir sur Google Maps</p>
                      <p className="text-gray-400 text-xs mt-1 font-body">Avenue de Gilamont 24</p>
                    </div>
                  </div>
                </a>
              </FadeIn>
            </div>

            <div className="lg:col-span-2">
              <ScrollReveal variant="slide-left">
                <div className="bg-black border border-orange p-8 md:p-12">
                  <div className="flex items-center gap-3 mb-8">
                    <Calendar size={20} className="text-accent" />
                    <h2 className="font-display font-bold text-white text-2xl uppercase tracking-wide">
                      Demande de Rendez-vous
                    </h2>
                  </div>
                  <AppointmentForm />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
