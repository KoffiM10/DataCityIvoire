import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const steps = [
  {
    num: '01',
    label: 'Comprendre',
    title: 'Écoute & Discovery',
    desc: 'Nous analysons votre contexte, vos objectifs et vos contraintes. Ateliers de co-construction, interviews stakeholders, audit de l\'existant.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#1A6BFF',
  },
  {
    num: '02',
    label: 'Concevoir',
    title: 'Architecture & Design',
    desc: 'Nous définissons la solution idéale. Architecture technique, UX/UI design, prototypage, validation avec vous avant tout développement.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#00C8B4',
  },
  {
    num: '03',
    label: 'Développer',
    title: 'Ingénierie & Build',
    desc: 'Développement agile en sprints courts. Code de qualité, tests automatisés, revues de code rigoureuses. Livraisons continues.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#F5A623',
  },
  {
    num: '04',
    label: 'Déployer',
    title: 'Mise en Production',
    desc: 'Déploiement maîtrisé, formation des équipes, tests de charge et sécurité. Passage en production sans interruption de service.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#7C3AED',
  },
  {
    num: '05',
    label: 'Accompagner',
    title: 'Support & Évolution',
    desc: 'Partenariat long terme. Maintenance proactive, support technique, évolutions fonctionnelles. Nous grandissons avec vous.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: '#EC4899',
  },
]

export default function Approach() {
  const [active, setActive] = useState(0)
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="approche" className="py-32 relative overflow-hidden" style={{ background: '#060F1E' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(26,107,255,0.05) 0%, transparent 70%)',
        }}
      />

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
            style={{ background: 'rgba(245, 166, 35, 0.08)', color: '#F5A623', border: '1px solid rgba(245, 166, 35, 0.2)' }}
          >
            Notre Processus
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Notre <span className="gradient-text">Approche</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#6A88AA' }}>
            Une méthodologie éprouvée, agile et structurée, qui garantit des livraisons de qualité
            dans les délais et le budget convenus.
          </p>
        </motion.div>

        {/* Timeline steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
          <div
            className="hidden lg:block absolute top-8 left-0 h-px transition-all duration-700"
            style={{
              background: 'linear-gradient(90deg, #1A6BFF, #00C8B4)',
              width: `${(active / (steps.length - 1)) * 100}%`,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 relative">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Step button */}
                <button
                  className="w-full text-left group"
                  onClick={() => setActive(i)}
                >
                  {/* Node */}
                  <div className="flex lg:flex-col items-start gap-4 lg:gap-3">
                    <div
                      className={`relative shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-400 ${
                        i <= active ? 'text-white' : ''
                      }`}
                      style={{
                        background: i <= active ? `${step.color}20` : 'rgba(13, 27, 46, 0.5)',
                        border: `1px solid ${i === active ? step.color + '60' : 'rgba(255,255,255,0.06)'}`,
                        color: i <= active ? step.color : '#4A6080',
                        boxShadow: i === active ? `0 0 24px ${step.color}20` : 'none',
                      }}
                    >
                      {step.icon}
                      {i <= active && (
                        <div
                          className="absolute top-0 right-0 w-3 h-3 rounded-full translate-x-1 -translate-y-1 flex items-center justify-center"
                          style={{ background: step.color }}
                        >
                          <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col flex-1">
                      <span
                        className="text-xs font-bold tracking-widest mb-0.5"
                        style={{ color: i === active ? step.color : '#4A6080' }}
                      >
                        {step.num}
                      </span>
                      <span
                        className="text-sm font-semibold transition-colors duration-300"
                        style={{
                          color: i === active ? '#F0F6FF' : '#6A88AA',
                          fontFamily: 'Plus Jakarta Sans, sans-serif',
                        }}
                      >
                        {step.label}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Active step detail */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 p-8 rounded-2xl border"
          style={{
            background: 'rgba(13, 27, 46, 0.5)',
            borderColor: `${steps[active].color}20`,
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div
              className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: `${steps[active].color}15`, color: steps[active].color }}
            >
              {steps[active].icon}
            </div>
            <div>
              <div className="text-xs font-bold tracking-widest mb-1" style={{ color: steps[active].color }}>
                ÉTAPE {steps[active].num} — {steps[active].label.toUpperCase()}
              </div>
              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {steps[active].title}
              </h3>
              <p className="text-base leading-relaxed max-w-2xl" style={{ color: '#8FA8C8' }}>
                {steps[active].desc}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-center gap-2 mt-6">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? 24 : 6,
                height: 6,
                background: i === active ? steps[active].color : 'rgba(255,255,255,0.15)',
              }}
              aria-label={`Étape ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
