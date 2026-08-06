import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useRef, useEffect } from 'react'

const reasons = [
  { icon: '⚡', label: 'Innovation continue', desc: 'R&D permanente sur les technologies émergentes pour garder une longueur d\'avance.' },
  { icon: '🎯', label: 'Solutions sur mesure', desc: 'Pas de template. Chaque solution est conçue spécifiquement pour vos besoins.' },
  { icon: '📊', label: 'Orienté données', desc: 'Chaque décision est guidée par la donnée, mesurée et optimisée en continu.' },
  { icon: '🤝', label: 'Accompagnement stratégique', desc: 'Nous sommes partenaires, pas seulement prestataires. Votre succès est le nôtre.' },
  { icon: '🏗️', label: 'Architecture évolutive', desc: 'Conçu pour grandir avec vous. Scalabilité et maintenabilité au cœur du design.' },
  { icon: '🛡️', label: 'Technologies modernes', desc: 'Stack technologique à l\'état de l\'art. Performance, sécurité et fiabilité garanties.' },
]

function Counter({ from, to, suffix = '', duration = 2 }: { from: number; to: number; suffix?: string; duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(nodeRef, { once: true })

  useEffect(() => {
    if (!inView || !nodeRef.current) return
    const node = nodeRef.current
    const controls = animate(from, to, {
      duration,
      ease: 'easeOut',
      onUpdate(value) {
        node.textContent = Math.round(value) + suffix
      },
    })
    return () => controls.stop()
  }, [inView, from, to, suffix, duration])

  return <span ref={nodeRef}>{from}{suffix}</span>
}

export default function Stats() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="pourquoi" className="py-32 relative overflow-hidden" style={{ background: '#030B18' }}>
      {/* Blue accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(26,107,255,0.4), rgba(0,200,180,0.4), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Stats row */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {[
            { from: 0, to: 50, suffix: '+', label: 'Projets livrés', sub: 'Avec succès' },
            { from: 0, to: 10, suffix: '+', label: 'Experts', sub: 'En technologie' },
            { from: 0, to: 5, suffix: '+', label: "Années d'exp.", sub: 'Sur le marché' },
            { from: 0, to: 98, suffix: '%', label: 'Satisfaction', sub: 'Clients satisfaits', duration: 2.5 },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative p-8 rounded-2xl border text-center group"
              style={{
                background: 'rgba(13, 27, 46, 0.3)',
                borderColor: 'rgba(255,255,255,0.06)',
              }}
            >
              <div
                className="absolute inset-x-0 top-0 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'linear-gradient(90deg, transparent, #1A6BFF, transparent)' }}
              />
              <div
                className="text-5xl font-extrabold mb-1"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#F0F6FF' }}
              >
                <Counter from={stat.from} to={stat.to} suffix={stat.suffix} duration={stat.duration ?? 2} />
              </div>
              <div className="font-semibold text-white text-sm mb-0.5" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {stat.label}
              </div>
              <div className="text-xs" style={{ color: '#4A6080' }}>{stat.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Why choose us */}
        <div className="text-center mb-16">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-6"
            style={{ background: 'rgba(124, 58, 237, 0.08)', color: '#A78BFA', border: '1px solid rgba(124, 58, 237, 0.2)' }}
          >
            Nos Atouts
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Pourquoi nous <span className="gradient-text">choisir</span> ?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.4 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex gap-4 p-6 rounded-2xl border group transition-all duration-300 hover:border-white/10"
              style={{
                background: 'rgba(13, 27, 46, 0.2)',
                borderColor: 'rgba(255,255,255,0.05)',
              }}
            >
              <span className="text-2xl shrink-0 mt-0.5">{r.icon}</span>
              <div>
                <h3 className="font-semibold text-white mb-1.5 text-sm" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                  {r.label}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: '#5A7898' }}>
                  {r.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
