import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const phases = [
  { num: '1', title: 'Discovery', icon: '🔍', color: '#1A6BFF', desc: 'Analyse des besoins, cartographie des processus, définition des objectifs.' },
  { num: '2', title: 'Analyse', icon: '📋', color: '#3D84FF', desc: 'Audit technique, étude de faisabilité, définition du scope et du ROI.' },
  { num: '3', title: 'Architecture', icon: '🏛️', color: '#00C8B4', desc: "Conception de l'architecture solution, choix technologiques, plan de sécurité." },
  { num: '4', title: 'Design', icon: '🎨', color: '#06B6D4', desc: 'UX Research, prototypage, design system, validation avec les utilisateurs.' },
  { num: '5', title: 'Développement', icon: '⚙️', color: '#F5A623', desc: 'Sprints agiles, code review, tests automatisés, intégration continue.' },
  { num: '6', title: 'Déploiement', icon: '🚀', color: '#EF4444', desc: 'Mise en production, formation, tests de charge, monitoring temps réel.' },
  { num: '7', title: 'Support', icon: '🛡️', color: '#7C3AED', desc: 'SLA garanti, support N1/N2/N3, évolutions, mises à jour de sécurité.' },
]

export default function Methodology() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="methodologie" className="py-32 relative overflow-hidden" style={{ background: '#030B18' }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-6"
            style={{ background: 'rgba(0,200,180,0.08)', color: '#00C8B4', border: '1px solid rgba(0,200,180,0.2)' }}
          >
            Cadre de Travail
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Notre <span className="gradient-text">Méthodologie</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#6A88AA' }}>
            Un processus en 7 phases éprouvé, alliant agilité et rigueur pour
            garantir le succès de chaque projet.
          </p>
        </motion.div>

        {/* Infographic */}
        <div className="relative">
          {/* Vertical connector */}
          <div
            className="absolute left-[calc(50%-1px)] top-0 bottom-0 w-px lg:hidden"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(26,107,255,0.3), transparent)' }}
          />

          <div className="space-y-4">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.num}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`flex gap-6 items-start ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                {/* Content card */}
                <div
                  className="flex-1 p-6 rounded-2xl border group transition-all duration-400 hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(13, 27, 46, 0.4)',
                    borderColor: 'rgba(255,255,255,0.06)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderColor = `${phase.color}30`
                    el.style.boxShadow = `0 20px 40px -12px ${phase.color}10`
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderColor = 'rgba(255,255,255,0.06)'
                    el.style.boxShadow = 'none'
                  }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl">{phase.icon}</span>
                    <div>
                      <div className="text-xs font-bold tracking-widest" style={{ color: phase.color }}>
                        PHASE {phase.num}
                      </div>
                      <div className="font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                        {phase.title}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#5A7898' }}>
                    {phase.desc}
                  </p>
                </div>

                {/* Center node */}
                <div
                  className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-extrabold shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${phase.color}, ${phase.color}88)`,
                    fontFamily: 'Plus Jakarta Sans',
                    boxShadow: `0 0 20px ${phase.color}30`,
                  }}
                >
                  {phase.num}
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
