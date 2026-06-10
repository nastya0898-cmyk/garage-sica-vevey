import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import ContactForm from '@/components/forms/ContactForm'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Adresse',
    value: 'Avenue de Gilamont 24\n1800 Vevey, Suisse',
    href: 'https://maps.google.com/?q=Avenue+de+Gilamont+24+Vevey+Switzerland',
    isExternal: true,
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '021 921 65 21',
    href: 'tel:+41219216521',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@garagesica.ch',
    href: 'mailto:contact@garagesica.ch',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lu–Je: 07:30–12:00 / 13:30–17:30\nVe: 07:30–12:00 / 13:30–17:00\nSa–Di: Fermé',
    href: null,
  },
]

export default function ContactSection() {
  return (
    <section className="section-padding bg-black relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none" />

      <div className="container-custom relative">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Parlons de votre véhicule</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h2 className="section-title mt-4">
              Nous <span className="text-accent">Contacter</span>
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactInfo.map((item, i) => {
              const Icon = item.icon
              const content = (
                <div className="flex items-start gap-4 p-5 bg-black border border-orange hover:shadow-glow-orange transition-all duration-300 group">
                  <div className="w-10 h-10 bg-accent/8 border border-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                    <Icon size={16} className="text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-body uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-gray-200 font-body text-sm whitespace-pre-line leading-relaxed">{item.value}</p>
                  </div>
                </div>
              )

              return (
                <FadeIn key={item.label} delay={i * 0.1}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.isExternal ? '_blank' : undefined}
                      rel={item.isExternal ? 'noopener noreferrer' : undefined}
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </FadeIn>
              )
            })}

            <FadeIn delay={0.4}>
              <a
                href="https://maps.google.com/?q=Avenue+de+Gilamont+24+Vevey+Switzerland"
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-orange hover:shadow-glow-orange transition-shadow overflow-hidden group"
              >
                <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center relative">
                  <div className="text-center">
                    <MapPin size={28} className="text-accent mx-auto mb-2" />
                    <p className="text-white font-display font-bold text-sm">Voir sur Google Maps</p>
                    <p className="text-gray-400 text-xs mt-1 font-body">Avenue de Gilamont 24, 1800 Vevey</p>
                  </div>
                </div>
              </a>
            </FadeIn>
          </div>

          <div className="lg:col-span-3">
            <ScrollReveal variant="slide-left">
              <div className="bg-black border border-orange p-8 md:p-10">
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
