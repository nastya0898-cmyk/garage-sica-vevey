import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ZoomIn } from 'lucide-react'
import { galleryItems } from '@/data/gallery'
import Lightbox from '@/components/ui/Lightbox'
import ScrollReveal from '@/components/animations/ScrollReveal'
import { staggerContainer, cardVariants } from '@/animations/variants'

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const displayItems = galleryItems.slice(0, 6)

  const handlePrev = () =>
    setLightboxIndex((p) => (p === null ? null : (p - 1 + displayItems.length) % displayItems.length))
  const handleNext = () =>
    setLightboxIndex((p) => (p === null ? null : (p + 1) % displayItems.length))

  return (
    <section className="section-padding bg-secondary relative overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <ScrollReveal variant="slide-up">
              <span className="eyebrow">Notre atelier en images</span>
            </ScrollReveal>
            <ScrollReveal variant="slide-up" delay={0.1}>
              <h2 className="section-title text-gray-900 mt-4">
                La <span className="text-accent">Galerie</span>
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal variant="slide-left" delay={0.2}>
            <Link to="/gallery" className="btn-outline shrink-0">
              Voir tout
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>

        {/* Gallery Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
        >
          {displayItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className={`relative group cursor-pointer overflow-hidden shadow-card hover:shadow-card-hover transition-shadow bg-white ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              style={{ aspectRatio: index === 0 ? '16/9' : '4/3' }}
              onClick={() => setLightboxIndex(index)}
            >
              {/* Placeholder visual */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 transition-transform duration-700 group-hover:scale-105 flex items-center justify-center">
                <div className="text-center opacity-50 group-hover:opacity-70 transition-opacity">
                  <div className="w-12 h-12 mx-auto mb-3 bg-gray-200 flex items-center justify-center">
                    <span className="font-display font-bold text-gray-500 text-xl">{item.title[0]}</span>
                  </div>
                  <p className="text-gray-400 text-xs uppercase tracking-widest font-body">{item.category}</p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gray-900/70 opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <div className="w-12 h-12 border border-white mx-auto mb-3 flex items-center justify-center">
                    <ZoomIn size={20} className="text-white" />
                  </div>
                  <p className="text-white font-display font-bold text-lg">{item.title}</p>
                  {item.description && (
                    <p className="text-white/70 text-xs mt-1 font-body">{item.description}</p>
                  )}
                </div>
              </div>

              {/* Category badge */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-accent text-white text-xs font-body font-semibold tracking-wider uppercase px-2 py-1">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Lightbox
        items={displayItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  )
}
