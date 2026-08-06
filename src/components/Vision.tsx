import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Vision() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="vision" className="py-32 relative overflow-hidden" style={{ background: '#060F1E' }}>
      {/* Background orbs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(26,107,255,0.04) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,200,180,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-6"
              style={{ background: 'rgba(26,107,255,0.08)', color: '#1A6BFF', border: '1px solid rgba(26,107,255,0.2)' }}
            >
              Notre Vision
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Construire les infrastructures numériques de{' '}
              <span className="gradient-text-gold">demain</span>{' '}
              pour l'Afrique.
            </h2>
            <div className="space-y-5 text-base leading-relaxed" style={{ color: '#6A88AA' }}>
              <p>
                Nous croyons profondément que l'Afrique dispose de tous les atouts pour devenir un acteur majeur
                de l'économie numérique mondiale. Notre mission est d'accélérer cette transition en dotant
                les organisations africaines d'infrastructures technologiques souveraines et durables.
              </p>
              <p>
                L'<strong className="text-white">intelligence artificielle</strong>, la{' '}
                <strong className="text-white">donnée</strong> et les{' '}
                <strong className="text-white">technologies cloud</strong> représentent les leviers
                les plus puissants de la transformation économique. Nous mettons ces outils au service
                d'un développement africain endogène et souverain.
              </p>
              <p>
                Chaque projet que nous réalisons contribue à renforcer la{' '}
                <strong className="text-white">souveraineté technologique</strong> du continent et à
                créer un impact économique mesurable pour nos partenaires et leurs communautés.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {['Souveraineté', 'Innovation', 'Impact', 'Excellence'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-xs font-medium border"
                  style={{ borderColor: 'rgba(26,107,255,0.2)', color: '#8FA8C8', background: 'rgba(26,107,255,0.06)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main card */}
            <div
              className="relative rounded-3xl p-8 border overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(13,27,46,0.8) 0%, rgba(6,15,30,0.9) 100%)',
                borderColor: 'rgba(26,107,255,0.15)',
              }}
            >
              {/* Corner glow */}
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.12) 0%, transparent 70%)' }}
              />

              {/* Globe visualization */}
              <div className="relative flex items-center justify-center h-48 mb-8">
                {/* Concentric rings */}
                {[120, 90, 60, 36].map((size, i) => (
                  <div
                    key={i}
                    className="absolute rounded-full border"
                    style={{
                      width: size * 2,
                      height: size * 2,
                      borderColor: i === 0 ? 'rgba(26,107,255,0.12)' : `rgba(26,107,255,${0.06 + i * 0.02})`,
                      animation: `rotate-slow ${8 + i * 4}s linear infinite ${i % 2 === 0 ? '' : 'reverse'}`,
                      borderStyle: i % 2 === 0 ? 'solid' : 'dashed',
                    }}
                  />
                ))}
                {/* Center dot */}
                <div
                  className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(26,107,255,0.2)', border: '1px solid rgba(26,107,255,0.4)' }}
                >
                  <div className="w-3 h-3 rounded-full animate-pulse-slow" style={{ background: '#1A6BFF' }} />
                </div>

                {/* Orbital dots */}
                {[
                  { angle: 0, r: 90, color: '#1A6BFF', label: 'IA' },
                  { angle: 72, r: 90, color: '#00C8B4', label: 'Data' },
                  { angle: 144, r: 90, color: '#F5A623', label: 'Cloud' },
                  { angle: 216, r: 90, color: '#7C3AED', label: 'BI' },
                  { angle: 288, r: 90, color: '#EC4899', label: 'Dev' },
                ].map((dot) => {
                  const x = Math.cos((dot.angle * Math.PI) / 180) * dot.r
                  const y = Math.sin((dot.angle * Math.PI) / 180) * dot.r
                  return (
                    <div
                      key={dot.label}
                      className="absolute flex items-center justify-center"
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white"
                        style={{ background: dot.color, fontSize: 8, fontWeight: 700 }}
                      >
                        {dot.label.slice(0, 2)}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Pillar metrics */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { val: 'IA', label: 'Intelligence artificielle', color: '#1A6BFF' },
                  { val: 'DATA', label: 'Souveraineté des données', color: '#00C8B4' },
                  { val: 'CLOUD', label: 'Infrastructure cloud', color: '#F5A623' },
                ].map((p) => (
                  <div key={p.val} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-sm font-extrabold mb-1" style={{ color: p.color, fontFamily: 'Plus Jakarta Sans' }}>
                      {p.val}
                    </div>
                    <div className="text-xs" style={{ color: '#4A6080', lineHeight: 1.3 }}>{p.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
