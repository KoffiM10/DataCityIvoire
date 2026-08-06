import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function CTA({ onContact }: { onContact: () => void }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-32 relative overflow-hidden" style={{ background: '#030B18' }}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(26,107,255,0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(26,107,255,0.3), transparent)' }}
      />

      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative p-12 lg:p-20 rounded-3xl border overflow-hidden"
          style={{
            background: 'rgba(13, 27, 46, 0.5)',
            borderColor: 'rgba(26,107,255,0.15)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Corner glows */}
          <div
            className="absolute -top-20 -left-20 w-60 h-60 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.1) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(0,200,180,0.08) 0%, transparent 70%)' }}
          />

          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-8"
            style={{ background: 'rgba(245,166,35,0.1)', color: '#F5A623', border: '1px solid rgba(245,166,35,0.2)' }}
          >
            Passez à l'action
          </div>

          <h2
            className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Prêt à accélérer votre{' '}
            <span className="gradient-text-gold">transformation numérique</span> ?
          </h2>

          <p className="text-xl max-w-2xl mx-auto mb-12" style={{ color: '#6A88AA' }}>
            Échangeons sur votre projet. Notre équipe d'experts vous proposera une approche
            sur mesure adaptée à vos objectifs et votre contexte.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onContact}
              className="group px-10 py-5 text-base font-semibold text-white rounded-2xl transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, #1A6BFF, #0A4FD4)',
                boxShadow: '0 0 0 0 rgba(26, 107, 255, 0)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 50px rgba(26, 107, 255, 0.4)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 0 rgba(26, 107, 255, 0)'
              }}
            >
              <span className="flex items-center gap-3">
                Discutons de votre projet
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <a
              href="tel:+2250000000000"
              className="px-10 py-5 text-base font-semibold rounded-2xl border transition-all duration-300 hover:bg-white/5"
              style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#F0F6FF' }}
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M2.25 6.338c0 6.469 5.243 11.712 11.712 11.712.85 0 1.679-.091 2.478-.265a.75.75 0 00.53-.978l-1.548-4.193a.75.75 0 00-.866-.456l-2.637.659a11.234 11.234 0 01-4.98-4.98l.659-2.637a.75.75 0 00-.456-.866L3.948 2.755a.75.75 0 00-.978.53A12.08 12.08 0 002.25 6.338z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Appelez-nous
              </span>
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8" style={{ color: '#4A6080' }}>
            {['Réponse sous 24h', 'Premier échange gratuit', 'Sans engagement'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm">
                <svg className="w-4 h-4 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                </svg>
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
