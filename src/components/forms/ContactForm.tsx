import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

const services = [
  'Diagnostic Électronique',
  'Entretien & Révision',
  'Service Pneus',
  'Réparation Mécanique',
  'Carrosserie & Peinture',
  'Contrôle Technique',
  'Autre',
]

const inputClass = cn(
  'w-full bg-black border border-orange text-gray-300 font-body text-sm px-4 py-3.5',
  'placeholder:text-gray-600',
  'focus:border-orange focus:outline-none focus:ring-0 focus:ring-orange/20',
  'transition-colors duration-200'
)

const labelClass = 'block text-gray-400 text-xs font-body uppercase tracking-widest mb-2'

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const e: Partial<FormData> = {}
    if (!form.name.trim()) e.name = 'Le nom est requis'
    if (!form.email.trim()) e.email = "L'email est requis"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide'
    if (!form.message.trim()) e.message = 'Le message est requis'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('loading')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '5a7d59af-444d-4f85-801d-4eb25c0f4861',
          subject: `Nouveau message de contact – ${form.name}`,
          from_name: form.name,
          ...form,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', service: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    if (errors[name as keyof FormData]) setErrors((p) => ({ ...p, [name]: undefined }))
  }

  if (status === 'error') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-red-500/20 bg-red-500/5 p-12 flex flex-col items-center text-center"
      >
        <AlertCircle size={48} className="text-red-400 mb-4" />
        <h3 className="font-display font-bold text-white text-2xl mb-3">Erreur d'envoi</h3>
        <p className="text-gray-400 font-body text-sm mb-6">
          Une erreur est survenue. Veuillez réessayer ou nous contacter directement.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-primary">
          Réessayer
        </button>
      </motion.div>
    )
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-accent/20 bg-accent/5 p-12 flex flex-col items-center text-center"
      >
        <CheckCircle size={48} className="text-accent mb-4" />
        <h3 className="font-display font-bold text-white text-2xl mb-3">Message envoyé !</h3>
        <p className="text-gray-400 font-body text-sm">
          Nous vous répondrons dans les plus brefs délais. Merci de nous avoir contactés.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Nom complet *</label>
          <input type="text" name="name" value={form.name} onChange={handleChange}
            placeholder="Jean Dupont" className={cn(inputClass, errors.name && 'border-red-400')} />
          {errors.name && (
            <p className="mt-1.5 text-red-500 text-xs font-body flex items-center gap-1">
              <AlertCircle size={12} /> {errors.name}
            </p>
          )}
        </div>
        <div>
          <label className={labelClass}>Email *</label>
          <input type="email" name="email" value={form.email} onChange={handleChange}
            placeholder="jean@exemple.ch" className={cn(inputClass, errors.email && 'border-red-400')} />
          {errors.email && (
            <p className="mt-1.5 text-red-500 text-xs font-body flex items-center gap-1">
              <AlertCircle size={12} /> {errors.email}
            </p>
          )}
        </div>
        <div>
          <label className={labelClass}>Téléphone</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange}
            placeholder="+41 79 000 00 00" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Service souhaité</label>
          <select name="service" value={form.service} onChange={handleChange}
            className={cn(inputClass, 'appearance-none cursor-pointer bg-black')}>
            <option value="">Sélectionner un service</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Message *</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={5}
          placeholder="Décrivez votre demande, le problème avec votre véhicule..."
          className={cn(inputClass, 'resize-none', errors.message && 'border-red-400')} />
        {errors.message && (
          <p className="mt-1.5 text-red-500 text-xs font-body flex items-center gap-1">
            <AlertCircle size={12} /> {errors.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={status === 'loading'}
        className="btn-primary w-full justify-center disabled:opacity-60">
        {status === 'loading' ? (
          <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>Envoi...</>
        ) : (
          <><Send size={16} />Envoyer le message</>
        )}
      </button>

      <p className="text-gray-600 text-xs font-body text-center">
        * Champs obligatoires. Réponse sous 24h ouvrables.
      </p>
    </form>
  )
}
