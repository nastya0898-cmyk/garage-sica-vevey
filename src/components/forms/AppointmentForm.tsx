import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { CalendarDays, CheckCircle, Car, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AppointmentData {
  name: string
  email: string
  phone: string
  vehicleBrand: string
  vehicleModel: string
  vehicleYear: string
  service: string
  preferredDate: string
  preferredTime: string
  notes: string
}

const services = [
  'Diagnostic Électronique', 'Entretien & Révision', 'Service Pneus',
  'Réparation Mécanique', 'Carrosserie & Peinture', 'Contrôle Technique', 'Autre',
]

const timeSlots = [
  '07:30','08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30',
  '13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30',
]

const inputClass = cn(
  'w-full bg-black border border-orange text-gray-300 font-body text-sm px-4 py-3.5',
  'placeholder:text-gray-600',
  'focus:border-orange focus:outline-none focus:ring-0',
  'transition-colors duration-200'
)

const labelClass = 'block text-gray-400 text-xs font-body uppercase tracking-widest mb-2'

const SectionTitle = ({ icon: Icon, title }: { icon: LucideIcon, title: string }) => (
  <h3 className="font-display font-bold text-white text-lg uppercase tracking-wide mb-4 flex items-center gap-3">
    <Icon size={16} className="text-accent" />
    {title}
  </h3>
)

export default function AppointmentForm() {
  const [form, setForm] = useState<AppointmentData>({
    name: '', email: '', phone: '', vehicleBrand: '', vehicleModel: '',
    vehicleYear: '', service: '', preferredDate: '', preferredTime: '', notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Partial<AppointmentData>>({})

  const validate = () => {
    const e: Partial<AppointmentData> = {}
    if (!form.name.trim()) e.name = 'Requis'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide'
    if (!form.phone.trim()) e.phone = 'Requis'
    if (!form.service) e.service = 'Requis'
    if (!form.preferredDate) e.preferredDate = 'Requis'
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
          subject: `Demande de rendez-vous – ${form.name} (${form.service})`,
          from_name: form.name,
          ...form,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const set = (field: keyof AppointmentData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((p) => ({ ...p, [field]: e.target.value }))
      if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }))
    }

  if (status === 'error') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-red-500/20 bg-red-500/5 p-12 text-center"
      >
        <AlertCircle size={56} className="text-red-400 mx-auto mb-6" />
        <h3 className="font-display font-bold text-white text-3xl mb-4">Erreur d'envoi</h3>
        <p className="text-gray-400 font-body mb-6">
          Une erreur est survenue. Veuillez réessayer ou nous appeler directement.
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
        className="border border-accent/20 bg-accent/5 p-12 text-center"
      >
        <CheckCircle size={56} className="text-accent mx-auto mb-6" />
        <h3 className="font-display font-bold text-white text-3xl mb-4">Rendez-vous demandé !</h3>
        <p className="text-gray-400 font-body">
          Nous vous confirmerons votre rendez-vous par email ou téléphone très prochainement.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Personal info */}
      <div>
        <SectionTitle icon={CalendarDays} title="Vos coordonnées" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Nom *</label>
            <input type="text" value={form.name} onChange={set('name')}
              placeholder="Nom complet" className={cn(inputClass, errors.name && 'border-red-400')} />
          </div>
          <div>
            <label className={labelClass}>Email *</label>
            <input type="email" value={form.email} onChange={set('email')}
              placeholder="Email" className={cn(inputClass, errors.email && 'border-red-400')} />
          </div>
          <div>
            <label className={labelClass}>Téléphone *</label>
            <input type="tel" value={form.phone} onChange={set('phone')}
              placeholder="+41 79 ..." className={cn(inputClass, errors.phone && 'border-red-400')} />
          </div>
        </div>
      </div>

      {/* Vehicle info */}
      <div>
        <SectionTitle icon={Car} title="Votre véhicule" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Marque</label>
            <input type="text" value={form.vehicleBrand} onChange={set('vehicleBrand')}
              placeholder="ex: Volkswagen" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Modèle</label>
            <input type="text" value={form.vehicleModel} onChange={set('vehicleModel')}
              placeholder="ex: Golf" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Année</label>
            <input type="number" value={form.vehicleYear} onChange={set('vehicleYear')}
              placeholder="ex: 2020" min="1990" max="2025" className={inputClass} />
          </div>
        </div>
      </div>

      {/* Date & service */}
      <div>
        <SectionTitle icon={CalendarDays} title="Rendez-vous" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Service *</label>
            <select value={form.service} onChange={set('service')}
              className={cn(inputClass, 'appearance-none cursor-pointer bg-black', errors.service && 'border-red-400')}>
              <option value="">Choisir...</option>
              {services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass}>Date souhaitée *</label>
            <input type="date" value={form.preferredDate} onChange={set('preferredDate')}
              min={new Date().toISOString().split('T')[0]}
              className={cn(inputClass, errors.preferredDate && 'border-red-400')} />
          </div>
          <div>
            <label className={labelClass}>Heure préférée</label>
            <select value={form.preferredTime} onChange={set('preferredTime')}
              className={cn(inputClass, 'appearance-none cursor-pointer bg-black')}>
              <option value="">Indifférent</option>
              {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className={labelClass}>Informations complémentaires</label>
        <textarea value={form.notes} onChange={set('notes')} rows={4}
          placeholder="Décrivez le problème ou toute information utile..."
          className={cn(inputClass, 'resize-none')} />
      </div>

      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center">
        {status === 'loading' ? (
          <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>Envoi...</>
        ) : (
          <><CalendarDays size={16} />Demander un rendez-vous</>
        )}
      </button>
    </form>
  )
}
