import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import logo from '../imports/Logo_DataCityIvoire-1.png'

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + Math.random() * 18 + 5
      })
    }, 80)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(onDone, 600)
      return () => clearTimeout(t)
    }
  }, [progress, onDone])

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: '#030B18' }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-8"
      >
        {/* Logo */}
        <div className="relative flex flex-col items-center gap-4">
          <div className="relative">
            <img
              src={logo}
              alt="Data City Ivoire"
              style={{ height: 72, width: 'auto', mixBlendMode: 'screen' }}
            />
            <div
              className="absolute -inset-4 rounded-3xl animate-pulse-slow pointer-events-none"
              style={{ background: 'rgba(26,107,255,0.08)' }}
            />
          </div>
          <div className="text-xs tracking-widest text-center" style={{ color: '#4A6080' }}>
            L'Afrique connectée, intelligente et souveraine.
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #1A6BFF, #00C8B4)', width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
