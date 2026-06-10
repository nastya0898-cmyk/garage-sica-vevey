import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '@/data/testimonials'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import { staggerContainer, cardVariants } from '@/animations/variants'
import CTASection from '@/components/sections/CTASection'

export default function TestimonialsPage() {
  useEffect(() => { document.title = 'Témoignages | Garage Sica Vevey' }, [])

  return (
    <>
      {/* Hero */}
      <section className="pt-48 pb-24 bg-black relative overflow-hidden">
        <div className="absolute top-20 right-12 opacity-[0.05]">
          <Quote size={200} className="text-white" />
        </div>
        <div className="container-custom relative">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Avis de nos clients</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h1 className="section-title mt-4">
              Témoignages <span className="text-accent">Clients</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.2}>
            <p className="section-subtitle max-w-xl mt-4">
              La satisfaction de nos clients est notre plus grande récompense.
            </p>
          </ScrollReveal>

          <FadeIn delay={0.3} className="mt-10 flex items-center gap-6">
            <div>
              <p className="font-display font-bold text-white text-5xl">4.9</p>
              <div className="flex gap-1 mt-2">
                {[1,2,3,4,5].map((i) => <Star key={i} size={16} className="text-accent fill-accent" />)}
              </div>
              <p className="text-gray-500 text-xs font-body mt-1">Sur 200+ avis</p>
            </div>
            <div className="w-px h-14 bg-gray-800" />
            <div>
              <p className="text-gray-300 font-body text-sm">Avis vérifiés Google & clients</p>
              <span className="text-gray-500 text-xs font-body">⭐ Google: 4.9/5</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-black">
        <div className="container-custom">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={cardVariants}
                className="relative bg-gray-950 border border-gray-800 shadow-card p-8 flex flex-col group hover:shadow-card-hover transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-accent opacity-0 group-hover:opacity-100 group-hover:w-full transition-all duration-500" />
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-accent fill-accent" />
                  ))}
                </div>
                <Quote size={20} className="text-accent/20 mb-3" />
                <blockquote className="text-gray-300 text-sm font-body leading-relaxed italic flex-1 mb-6">
                  "{t.content}"
                </blockquote>
                <div className="flex items-center gap-3 pt-5 border-t border-gray-800">
                  <div className="w-10 h-10 bg-accent/8 border border-accent/20 flex items-center justify-center shrink-0">
                    <span className="font-display font-bold text-accent">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-white font-body font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs font-body">{t.role}</p>
                    {t.vehicule && <p className="text-accent text-xs font-body mt-0.5">{t.vehicule}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
