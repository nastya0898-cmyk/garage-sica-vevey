import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Phone, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  useEffect(() => { document.title = '404 – Page introuvable | Garage Sica Vevey' }, [])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-lines opacity-60" />

      {/* Large watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
        <span className="font-display font-bold text-gray-900 leading-none"
          style={{ fontSize: 'clamp(8rem, 30vw, 20rem)' }}>
          404
        </span>
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="eyebrow block mb-6">Erreur 404</span>

          <h1 className="font-display font-bold text-white mb-4"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
            PAGE<br />
            <span className="text-accent">INTROUVABLE</span>
          </h1>

          <p className="text-gray-400 font-body text-lg max-w-sm mx-auto mb-12">
            La page que vous recherchez n'existe pas ou a été déplacée.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary">
              <Home size={16} />
              Retour à l'accueil
            </Link>
            <a href="tel:+41219216521" className="btn-outline">
              <Phone size={16} />
              Nous appeler
            </a>
          </div>

          <Link to="/" className="inline-flex items-center gap-2 mt-8 text-gray-500 text-sm font-body hover:text-white transition-colors">
            <ArrowLeft size={14} />
            Retour
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
