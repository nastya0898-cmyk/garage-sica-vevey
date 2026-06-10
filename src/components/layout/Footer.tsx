import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, ChevronRight } from 'lucide-react'
import ScrollReveal from '@/components/animations/ScrollReveal'

const footerServices = [
  { label: 'Diagnostic Électronique', href: '/diagnostic' },
  { label: 'Entretien & Révision', href: '/maintenance' },
  { label: 'Service Pneus', href: '/tires' },
  { label: 'Réparation Mécanique', href: '/services' },
  { label: 'Carrosserie & Peinture', href: '/services' },
  { label: 'Contrôle Technique', href: '/services' },
]

const footerLinks = [
  { label: 'À Propos', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Mentions Légales', href: '/legal' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-gray-800">
      {/* Top accent line */}
      <div className="h-0.5 bg-accent" />

      <div className="container-custom py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Column */}
          <ScrollReveal variant="slide-up" delay={0} className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img
                src="/logo1.png"
                alt="Garage Sica Vevey"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-gray-400 text-sm font-body leading-relaxed mb-6">
              Votre expert automobile de confiance à Vevey depuis plus de 20 ans.
              Qualité, transparence et passion pour l'automobile.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse-slow" />
              <span className="text-accent text-xs font-body font-semibold tracking-wider uppercase">
                Lu–Je 07:30–17:30 · Ve 07:30–17:00
              </span>
            </div>
          </ScrollReveal>

          {/* Services */}
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h3 className="font-display font-bold text-white text-lg mb-6 uppercase tracking-wide">
              Nos Services
            </h3>
            <ul className="space-y-3">
              {footerServices.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.href}
                    className="flex items-center gap-2 text-gray-400 text-sm font-body hover:text-white transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={12}
                      className="text-accent opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                    />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Links */}
          <ScrollReveal variant="slide-up" delay={0.2}>
            <h3 className="font-display font-bold text-white text-lg mb-6 uppercase tracking-wide">
              Informations
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-2 text-gray-400 text-sm font-body hover:text-white transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={12}
                      className="text-accent opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal variant="slide-up" delay={0.3}>
            <h3 className="font-display font-bold text-white text-lg mb-6 uppercase tracking-wide">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=Avenue+de+Gilamont+24+Vevey+Switzerland"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 text-sm font-body hover:text-white transition-colors group"
                >
                  <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                  <span>Avenue de Gilamont 24<br />1800 Vevey, Suisse</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+41219216521"
                  className="flex items-center gap-3 text-gray-400 text-sm font-body hover:text-white transition-colors"
                >
                  <Phone size={16} className="text-accent shrink-0" />
                  021 921 65 21
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@garagesica.ch"
                  className="flex items-center gap-3 text-gray-400 text-sm font-body hover:text-white transition-colors"
                >
                  <Mail size={16} className="text-accent shrink-0" />
                  contact@garagesica.ch
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm font-body">
                  <Clock size={16} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <p>Lu–Je: 07h30–12h00 / 13h30–17h30</p>
                    <p>Ve: 07h30–12h00 / 13h30–17h00</p>
                    <p>Sa–Di: Fermé</p>
                  </div>
                </div>
              </li>
            </ul>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs font-body">
            © {year} Garage Sica Vevey. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/legal"
              className="text-gray-500 text-xs font-body hover:text-white transition-colors"
            >
              Mentions Légales
            </Link>
            <span className="text-gray-700">|</span>
            <span className="text-gray-500 text-xs font-body">
              Site créé par{' '}
              <a
                href="https://boldlinesmm.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-white transition-colors duration-200"
              >
                Boldline
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
