import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const cards = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    accent: '#1A6BFF',
    label: 'Innovation',
    title: 'Innovation Continue',
    text: 'Nous investissons dans les technologies les plus avancées pour offrir des solutions qui anticipent les besoins de demain. R&D au cœur de notre ADN.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    accent: '#00C8B4',
    label: 'Excellence',
    title: 'Excellence Opérationnelle',
    text: "Chaque projet est traité avec une rigueur et une qualité d'exécution qui reflètent notre engagement envers l'excellence à chaque étape de la chaîne de valeur.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    accent: '#F5A623',
    label: 'Fiabilité',
    title: 'Fiabilité & Sécurité',
    text: 'Nos solutions sont conçues pour une disponibilité maximale et une sécurité renforcée. Nous protégeons vos données et garantissons la continuité de vos opérations.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    accent: '#7C3AED',
    label: 'Souveraineté',
    title: 'Souveraineté Numérique',
    text: "Nous construisons une infrastructure technologique africaine indépendante, en favorisant la maîtrise locale des données et des systèmes d'information.",
  },
]

function Card({ card, index }: { card: typeof cards[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative p-8 rounded-2xl border cursor-default transition-all duration-500 hover:-translate-y-1"
      style={{
        background: 'rgba(13, 27, 46, 0.4)',
        borderColor: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = `${card.accent}30`
        el.style.background = `rgba(13, 27, 46, 0.7)`
        el.style.boxShadow = `0 0 40px ${card.accent}10`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'rgba(255,255,255,0.06)'
        el.style.background = 'rgba(13, 27, 46, 0.4)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Top line accent */}
      <div
        className="absolute top-0 left-8 right-8 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)` }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
        style={{ background: `${card.accent}15`, color: card.accent }}
      >
        {card.icon}
      </div>

      {/* Label */}
      <div className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: card.accent }}>
        {card.label}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        {card.title}
      </h3>

      {/* Text */}
      <p className="text-sm leading-relaxed" style={{ color: '#6A88AA' }}>
        {card.text}
      </p>
    </motion.div>
  )
}

export default function WhyUs() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="apropos" className="py-32 relative overflow-hidden" style={{ background: '#060F1E' }}>
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(26,107,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(26,107,255,1) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-6"
            style={{ background: 'rgba(26,107,255,0.08)', color: '#1A6BFF', border: '1px solid rgba(26,107,255,0.2)' }}
          >
            Notre Différence
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Pourquoi <span className="gradient-text">Data City Ivoire</span> ?
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#6A88AA' }}>
            Nous combinons expertise technologique globale et connaissance profonde du contexte africain
            pour créer des solutions qui transforment réellement les organisations.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <Card key={card.label} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
