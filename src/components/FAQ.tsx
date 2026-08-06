import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const faqs = [
  {
    q: 'Pourquoi choisir Data City Ivoire ?',
    a: "Data City Ivoire combine expertise technologique internationale et ancrage africain profond. Nous comprenons les réalités du marché ivoirien et africain : contraintes d'infrastructure, enjeux réglementaires, besoins spécifiques des organisations locales. Nous proposons des solutions robustes, adaptées et pérennes, avec un accompagnement personnalisé de bout en bout.",
  },
  {
    q: 'Quels services proposez-vous ?',
    a: "Nous couvrons l'ensemble du spectre technologique : Data & Analytics, Intelligence Artificielle, Business Intelligence, développement Web et Mobile, Cloud, Automatisation, et Conseil en transformation numérique. Chaque service peut être mobilisé indépendamment ou dans le cadre d'un programme de transformation global.",
  },
  {
    q: 'Travaillez-vous avec les PME ?',
    a: "Absolument. Nous accompagnons des structures de toutes tailles, des start-ups aux grands groupes, en passant par les PME. Nos offres sont modulables pour s'adapter à votre budget et à vos ambitions. La taille de votre organisation n'est pas un critère — votre volonté de vous transformer, oui.",
  },
  {
    q: 'Travaillez-vous avec les administrations publiques ?',
    a: "Oui. Nous avons une solide expérience dans l'accompagnement des administrations et institutions publiques africaines. Nous sommes sensibles aux enjeux de souveraineté des données, de conformité réglementaire et de déploiement dans des environnements complexes. La transformation numérique du secteur public est un axe stratégique pour nous.",
  },
  {
    q: 'Comment démarrer un projet avec vous ?',
    a: "Le processus est simple : contactez-nous via notre formulaire ou directement par email. Nous organisons un premier échange (gratuit) pour comprendre votre contexte et vos objectifs. Ensuite, nous vous proposons une approche structurée avec un cadrage, un chiffrage et un planning. Aucun engagement avant validation de votre part.",
  },
  {
    q: 'Comment demander un devis ?',
    a: "Rendez-vous sur notre page Contact, remplissez le formulaire en décrivant votre projet (nature, périmètre, délais souhaités). Notre équipe vous répond sous 24-48h ouvrées avec une proposition de premier échange. Les devis sont établis après une phase de discovery initiale pour garantir leur précision.",
  },
]

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="border rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        borderColor: open ? 'rgba(26,107,255,0.25)' : 'rgba(255,255,255,0.06)',
        background: open ? 'rgba(13, 27, 46, 0.6)' : 'rgba(13, 27, 46, 0.2)',
      }}
    >
      <button
        className="w-full text-left flex items-center justify-between gap-4 px-6 py-5"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span
          className="font-semibold text-sm lg:text-base"
          style={{ color: open ? '#F0F6FF' : '#8FA8C8', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-colors duration-300"
          style={{
            borderColor: open ? 'rgba(26,107,255,0.4)' : 'rgba(255,255,255,0.1)',
            background: open ? 'rgba(26,107,255,0.1)' : 'transparent',
            color: open ? '#1A6BFF' : '#4A6080',
          }}
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M12 4.5v15m7.5-7.5h-15" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-6 pb-6">
              <div className="h-px mb-4" style={{ background: 'rgba(26,107,255,0.1)' }} />
              <p className="text-sm leading-relaxed" style={{ color: '#6A88AA' }}>
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="faq" className="py-32 relative" style={{ background: '#060F1E' }}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-6"
            style={{ background: 'rgba(245,166,35,0.08)', color: '#F5A623', border: '1px solid rgba(245,166,35,0.2)' }}
          >
            Questions Fréquentes
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            FAQ
          </h2>
          <p className="text-lg" style={{ color: '#6A88AA' }}>
            Tout ce que vous devez savoir pour démarrer avec Data City Ivoire.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
