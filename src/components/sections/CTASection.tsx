import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Calendar, Phone, ArrowRight } from 'lucide-react'

const DOP_VIDEO = '/videos/dop.video.mp4'

export default function CTASection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 })

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[640px]">

        {/* ── Left: Video ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative overflow-hidden bg-gray-900 min-h-[360px] lg:min-h-0 order-2 lg:order-1"
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ willChange: 'transform' }}
          >
            <source src={DOP_VIDEO} type="video/mp4" />
          </video>
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-3"
          >
            <p className="text-white text-xs font-body font-semibold tracking-widest uppercase">
              Expertise Premium
            </p>
            <p className="text-white/70 text-xs font-body mt-0.5">
              Depuis 2005 à Vevey
            </p>
          </motion.div>
        </motion.div>

        {/* ── Right: CTA Content on red ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="bg-accent relative overflow-hidden flex items-center order-1 lg:order-2"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10 grid-lines-dark" />
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full border border-white/10" />

          <div className="relative z-10 px-10 md:px-14 py-16 md:py-20 w-full">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-8 h-px bg-white/40" />
              <span className="text-white/60 text-xs font-body font-semibold tracking-widest uppercase">
                Prenez soin de votre véhicule
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-display font-bold text-white leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              VOTRE VOITURE<br />
              MÉRITE LE<br />
              <span className="text-white/80">MEILLEUR</span>
            </motion.h2>

            {/* Desc */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-white/65 text-base font-body font-light leading-relaxed max-w-sm mb-10"
            >
              Ne différez plus l'entretien de votre véhicule. Nos experts vous accueillent du lundi au vendredi.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-accent font-body font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:bg-gray-100 active:scale-95 group"
              >
                <Calendar size={16} />
                Prendre rendez-vous
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="tel:+41219216521"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white/30 text-white font-body font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:border-white hover:bg-white/10 active:scale-95"
              >
                <Phone size={16} />
                021 921 65 21
              </a>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 gap-4 text-sm"
            >
              <div>
                <p className="text-white/45 text-xs uppercase tracking-widest mb-1">Lu – Je</p>
                <p className="text-white font-display font-bold text-base">07:30 – 17:30</p>
              </div>
              <div>
                <p className="text-white/45 text-xs uppercase tracking-widest mb-1">Vendredi</p>
                <p className="text-white font-display font-bold text-base">07:30 – 17:00</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
