import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import { galleryItems, galleryCategories } from '@/data/gallery'
import Lightbox from '@/components/ui/Lightbox'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'
import { staggerContainer, cardVariants } from '@/animations/variants'

export default function GalleryPage() {
  useEffect(() => { document.title = 'Galerie | Garage Sica Vevey' }, [])

  const [activeCategory, setActiveCategory] = useState('Tous')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = activeCategory === 'Tous'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory)

  const handlePrev = () => setLightboxIndex((p) => p === null ? null : (p - 1 + filtered.length) % filtered.length)
  const handleNext = () => setLightboxIndex((p) => p === null ? null : (p + 1) % filtered.length)

  return (
    <>
      {/* Hero */}
      <section className="pt-48 pb-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
        <div className="container-custom relative">
          <ScrollReveal variant="slide-up">
            <span className="eyebrow">Notre atelier en images</span>
          </ScrollReveal>
          <ScrollReveal variant="slide-up" delay={0.1}>
            <h1 className="section-title text-gray-900 mt-4">
              La <span className="text-accent">Galerie</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter bar */}
      <section className="py-5 bg-white border-y border-gray-100 sticky top-20 z-30 shadow-card-sm">
        <div className="container-custom">
          <div className="flex gap-2 flex-wrap">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setLightboxIndex(null) }}
                className={`px-5 py-2 text-xs font-body font-semibold tracking-wider uppercase transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-accent text-white'
                    : 'bg-secondary text-gray-600 border border-gray-200 hover:border-gray-400 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <motion.div
            key={activeCategory}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
          >
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="relative group cursor-pointer overflow-hidden shadow-card hover:shadow-card-hover transition-shadow bg-white aspect-square"
                onClick={() => setLightboxIndex(index)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 transition-transform duration-700 group-hover:scale-105 flex items-center justify-center">
                  <div className="text-center opacity-40">
                    <span className="font-display font-bold text-gray-500 text-4xl">{item.title[0]}</span>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mt-2">{item.category}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gray-900/70 opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 border border-white flex items-center justify-center mb-3">
                    <ZoomIn size={18} className="text-white" />
                  </div>
                  <p className="text-white font-display font-bold text-sm px-4 text-center">{item.title}</p>
                  <span className="text-accent text-xs mt-1 uppercase tracking-widest font-body">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <FadeIn className="py-24 text-center">
              <p className="text-gray-400 font-body">Aucun élément dans cette catégorie.</p>
            </FadeIn>
          )}
        </div>
      </section>

      <Lightbox
        items={filtered}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  )
}
