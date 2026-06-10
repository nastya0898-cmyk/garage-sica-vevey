import { useEffect } from 'react'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'

const sections = [
  { title: 'Informations légales', content: `Garage Sica Vevey\nAvenue de Gilamont 24\n1800 Vevey\nSuisse\n\nTéléphone: 021 921 65 21\nSite web: https://garage-sica-vevey.ch` },
  { title: 'Forme juridique', content: 'Raison individuelle inscrite au Registre du Commerce du Canton de Vaud.' },
  { title: 'Responsabilité du contenu', content: 'Nous mettons tout en œuvre pour maintenir les informations de ce site à jour et exactes. Cependant, nous ne pouvons garantir l\'exactitude, l\'exhaustivité ou l\'actualité des informations fournies.' },
  { title: 'Propriété intellectuelle', content: 'L\'ensemble du contenu de ce site est protégé par le droit d\'auteur. Toute reproduction, même partielle, est interdite sans autorisation préalable écrite.' },
  { title: 'Protection des données', content: 'Nous traitons vos données personnelles conformément à la Loi fédérale sur la protection des données (LPD). Les données collectées via nos formulaires de contact sont utilisées uniquement pour répondre à vos demandes et ne sont pas transmises à des tiers.' },
  { title: 'Cookies', content: 'Ce site utilise uniquement des cookies techniques nécessaires au bon fonctionnement du site. Aucun cookie de tracking publicitaire n\'est utilisé sans consentement.' },
  { title: 'Liens externes', content: 'Notre site peut contenir des liens vers des sites externes. Nous déclinons toute responsabilité quant au contenu de ces sites tiers.' },
  { title: 'Droit applicable', content: 'Le présent site et les présentes mentions légales sont soumis au droit suisse. Tout litige sera soumis à la compétence exclusive des tribunaux du Canton de Vaud.' },
]

export default function LegalNoticePage() {
  useEffect(() => { document.title = 'Mentions Légales | Garage Sica Vevey' }, [])

  return (
    <>
      <section className="pt-48 pb-16 bg-black relative overflow-hidden">
        <div className="container-custom">
          <ScrollReveal variant="slide-up">
            <h1 className="section-title">
              Mentions <span className="text-accent">Légales</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <p className="text-gray-500 font-body mt-3 text-sm">Dernière mise à jour : Janvier 2025</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="container-custom">
          <div className="max-w-3xl space-y-10">
            {sections.map((section, i) => (
              <FadeIn key={section.title} delay={i * 0.05}>
                <div className="border-l-2 border-accent pl-8">
                  <h2 className="font-display font-bold text-white text-2xl mb-4">{section.title}</h2>
                  <p className="text-gray-400 font-body text-sm leading-relaxed whitespace-pre-line">
                    {section.content}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
