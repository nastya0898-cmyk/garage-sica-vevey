import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, Phone, Calendar, ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import ParticleCanvas from '@/components/animations/ParticleCanvas'
import { heroTextVariants } from '@/animations/variants'

const HERO_VIDEO = '/videos/head%20video.mp4'

export default function HeroSection() {
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)
  const redLineRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMobile] = useState(() => window.innerWidth < 768)

  useEffect(() => {
    if (scrollIndicatorRef.current) {
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: 'power2.inOut',
      })
    }
    if (redLineRef.current) {
      gsap.fromTo(
        redLineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, delay: 1.5, ease: 'power3.out', transformOrigin: 'left' }
      )
    }

    const video = videoRef.current
    if (!video) return

    const tryPlay = () => video.play().catch(() => {})
    tryPlay()

    // Fallback: play on first user interaction (iOS Low Power Mode)
    const onTouch = () => { tryPlay(); document.removeEventListener('touchstart', onTouch) }
    document.addEventListener('touchstart', onTouch, { once: true })
    return () => document.removeEventListener('touchstart', onTouch)
  }, [])

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* ── Video background ── */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          loop
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          style={{ transform: 'translateZ(0)' }}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        {/* Layered dark overlay for premium readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10" />
      </div>

      {/* Particles — desktop only (on mobile they appear as distracting spots) */}
      {!isMobile && (
        <div className="absolute inset-0 opacity-60 pointer-events-none">
          <ParticleCanvas
            count={55}
            speed={0.2}
            color="rgba(255, 255, 255, {alpha})"
            connectionColor="rgba(220, 38, 38, {alpha})"
          />
        </div>
      )}

      {/* Dark grid lines */}
      <div className="absolute inset-0 grid-lines-dark opacity-30 pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 container-custom flex flex-col items-center text-center pt-32 pb-24">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-8 h-px bg-accent" />
          <span className="eyebrow text-white/80 tracking-widest">Vevey, Suisse — Depuis 1987</span>
          <div className="w-8 h-px bg-accent" />
        </motion.div>

        {/* Title line 1 */}
        <div className="overflow-hidden mb-1">
          <motion.h1
            custom={0}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="font-display font-bold text-white leading-none"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
          >
            GARAGE
          </motion.h1>
        </div>

        {/* Title line 2 */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            custom={1}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="font-display font-bold leading-none text-gradient-red"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
          >
            SICA VEVEY
          </motion.h1>
        </div>

        {/* Red accent line */}
        <div
          ref={redLineRef}
          className="w-32 h-0.5 bg-accent mx-auto mb-8"
          style={{ transform: 'scaleX(0)', transformOrigin: 'left' }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-white/70 text-lg md:text-xl font-body font-light max-w-xl leading-relaxed mb-12"
        >
          Votre partenaire automobile de confiance. Expertise, précision et passion pour chaque véhicule.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link to="/contact" className="btn-primary group">
            <Calendar size={16} />
            Prendre rendez-vous
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/services" className="btn-outline-light">
            Nos services
          </Link>
        </motion.div>

        {/* Quick contact */}
        <motion.a
          href="tel:+41219216521"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-8 flex items-center gap-2 text-white/50 text-sm font-body hover:text-white/80 transition-colors"
        >
          <Phone size={14} />
          <span>021 921 65 21</span>
        </motion.a>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="relative z-10 w-full bg-black/40 backdrop-blur-sm border-t border-white/10"
      >
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {[
              { value: '38+', label: "Ans d'expérience" },
              { value: '5000+', label: 'Véhicules' },
              { value: '98%', label: 'Satisfaction' },
              { value: '15+', label: 'Experts' },
            ].map((stat) => (
              <div key={stat.label} className="py-6 px-4 md:px-6 text-center">
                <p className="font-display font-bold text-white text-2xl md:text-3xl">{stat.value}</p>
                <p className="text-white/50 text-xs font-body mt-1 tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/40 cursor-pointer hover:text-white/70 transition-colors"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-xs font-body tracking-widest uppercase">Défiler</span>
        <ChevronDown size={16} />
      </div>
    </section>
  )
}
