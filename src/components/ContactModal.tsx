import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  open: boolean
  onClose: () => void
}

const subjects = [
  'Data & Analytics',
  'Intelligence Artificielle',
  'Business Intelligence',
  'Application Web',
  'Application Mobile',
  'Cloud & Infrastructure',
  'Automatisation',
  'Transformation numérique',
  'Conseil technologique',
  'Autre',
]

export default function ContactModal({ open, onClose }: Props) {
  const [form, setForm] = useState({ name: '', email: '', org: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => setSent(false), 400)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90]"
            style={{ background: 'rgba(3, 11, 24, 0.85)', backdropFilter: 'blur(8px)' }}
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 lg:inset-0 z-[91] flex items-end lg:items-center justify-center p-0 lg:p-6 pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full lg:max-w-5xl max-h-[92vh] lg:max-h-[88vh] overflow-y-auto rounded-t-3xl lg:rounded-3xl"
              style={{
                background: '#060F1E',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 -20px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(26,107,255,0.08)',
              }}
            >
              {/* Header */}
              <div
                className="sticky top-0 z-10 flex items-center justify-between px-8 pt-8 pb-6"
                style={{ background: '#060F1E', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div>
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-1"
                    style={{ color: '#F5A623' }}
                  >
                    Contact
                  </div>
                  <h2
                    className="text-2xl lg:text-3xl font-bold text-white"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    Discutons de votre projet
                  </h2>
                </div>
                <button
                  onClick={handleClose}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors hover:bg-white/5"
                  style={{ color: '#4A6080', border: '1px solid rgba(255,255,255,0.08)' }}
                  aria-label="Fermer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <div className="px-8 pb-8 pt-6">
                <p className="text-sm mb-8 max-w-xl" style={{ color: '#5A7898' }}>
                  Décrivez-nous votre besoin : notre équipe reviendra vers vous rapidement
                  avec une première recommandation.
                </p>

                <div className="grid lg:grid-cols-[1fr_280px] gap-8">
                  {/* Form */}
                  {!sent ? (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field
                          label="Nom complet"
                          placeholder="Votre nom"
                          value={form.name}
                          onChange={(v) => setForm({ ...form, name: v })}
                          required
                        />
                        <Field
                          label="Email professionnel"
                          placeholder="vous@entreprise.com"
                          type="email"
                          value={form.email}
                          onChange={(v) => setForm({ ...form, email: v })}
                          required
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field
                          label="Organisation"
                          placeholder="Nom de votre structure"
                          value={form.org}
                          onChange={(v) => setForm({ ...form, org: v })}
                        />
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-medium" style={{ color: '#8FA8C8' }}>
                            Sujet
                          </label>
                          <select
                            value={form.subject}
                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 appearance-none"
                            style={{
                              background: 'rgba(13, 27, 46, 0.7)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              color: form.subject ? '#F0F6FF' : '#4A6080',
                            }}
                            onFocus={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(26,107,255,0.5)' }}
                            onBlur={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)' }}
                          >
                            <option value="" disabled style={{ background: '#060F1E' }}>
                              Sélectionnez un sujet
                            </option>
                            {subjects.map((s) => (
                              <option key={s} value={s} style={{ background: '#060F1E', color: '#F0F6FF' }}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium" style={{ color: '#8FA8C8' }}>
                          Message
                        </label>
                        <textarea
                          rows={5}
                          placeholder="Décrivez votre besoin ou votre projet..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          required
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                          style={{
                            background: 'rgba(13, 27, 46, 0.7)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            color: '#F0F6FF',
                          }}
                          onFocus={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(26,107,255,0.5)' }}
                          onBlur={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)' }}
                        />
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          type="submit"
                          className="px-8 py-3.5 text-sm font-semibold text-white rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                          style={{ background: 'linear-gradient(135deg, #F5A623, #E09010)' }}
                        >
                          Envoyer le message
                        </button>
                        <span className="text-xs" style={{ color: '#3A5070' }}>
                          Réponse sous 24h ouvrées
                        </span>
                      </div>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center gap-5 py-12 text-center rounded-2xl"
                      style={{ background: 'rgba(13, 27, 46, 0.4)', border: '1px solid rgba(0,200,180,0.15)' }}
                    >
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center"
                        style={{ background: 'rgba(0,200,180,0.12)' }}
                      >
                        <svg className="w-7 h-7" fill="none" stroke="#00C8B4" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                          Message envoyé !
                        </h3>
                        <p className="text-sm" style={{ color: '#5A7898' }}>
                          Notre équipe reviendra vers vous sous 24h ouvrées.
                        </p>
                      </div>
                      <button
                        onClick={handleClose}
                        className="px-6 py-2.5 text-sm font-medium rounded-xl border transition-colors hover:bg-white/5"
                        style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#8FA8C8' }}
                      >
                        Fermer
                      </button>
                    </motion.div>
                  )}

                  {/* Info cards */}
                  <div className="flex flex-col gap-3">
                    {[
                      {
                        label: 'Adresse',
                        value: "Abidjan, Côte d'Ivoire",
                        icon: (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ),
                      },
                      {
                        label: 'Téléphone',
                        value: '+225 00 00 00 00',
                        href: 'tel:+2250000000000',
                        icon: (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path d="M2.25 6.338c0 6.469 5.243 11.712 11.712 11.712.85 0 1.679-.091 2.478-.265a.75.75 0 00.53-.978l-1.548-4.193a.75.75 0 00-.866-.456l-2.637.659a11.234 11.234 0 01-4.98-4.98l.659-2.637a.75.75 0 00-.456-.866L3.948 2.755a.75.75 0 00-.978.53A12.08 12.08 0 002.25 6.338z" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ),
                      },
                      {
                        label: 'Email',
                        value: 'contact@datacityivoire.com',
                        href: 'mailto:contact@datacityivoire.com',
                        icon: (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ),
                      },
                    ].map((info) => (
                      <div
                        key={info.label}
                        className="p-5 rounded-2xl flex gap-4 items-start"
                        style={{
                          background: 'rgba(13, 27, 46, 0.6)',
                          border: '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        <div
                          className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                          style={{ background: 'rgba(26,107,255,0.1)', color: '#1A6BFF' }}
                        >
                          {info.icon}
                        </div>
                        <div>
                          <div
                            className="text-xs font-bold tracking-widest uppercase mb-1"
                            style={{ color: '#4A6080' }}
                          >
                            {info.label}
                          </div>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-sm font-medium text-white hover:text-blue-400 transition-colors"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <span className="text-sm font-medium text-white">{info.value}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function Field({
  label, placeholder, value, onChange, type = 'text', required = false,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium" style={{ color: '#8FA8C8' }}>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
        style={{
          background: 'rgba(13, 27, 46, 0.7)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#F0F6FF',
        }}
        onFocus={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(26,107,255,0.5)' }}
        onBlur={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)' }}
      />
    </div>
  )
}
