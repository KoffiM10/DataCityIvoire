import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import heroBg from '../imports/hero-bg.jpg'

function AfricaConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Preload the map image
    const mapImg = new Image()
    mapImg.src = heroBg

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener('resize', resize)

    // Data nodes scattered around
    const nodes: { x: number; y: number; r: number; pulse: number; speed: number; color: string }[] = []
    const colors = ['#1A6BFF', '#00C8B4', '#F5A623', '#3D84FF', '#1A6BFF']

    for (let i = 0; i < 40; i++) {
      nodes.push({
        x: Math.random(),
        y: Math.random() * 0.92 + 0.04,
        r: Math.random() * 3 + 1.5,
        pulse: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    // Connections between nodes
    const connections: [number, number][] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        if (Math.sqrt(dx * dx + dy * dy) < 0.18) {
          connections.push([i, j])
        }
      }
    }

    let frame = 0
    let raf: number

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      frame++

      // Fill with site background color so canvas bg matches page
      ctx.fillStyle = '#030B18'
      ctx.fillRect(0, 0, w, h)

      // Draw Africa map image
      if (mapImg.complete && mapImg.naturalWidth > 0) {
        const imgAspect = mapImg.naturalWidth / mapImg.naturalHeight
        const canvasAspect = w / h
        let drawW: number, drawH: number, drawX: number, drawY: number
        if (canvasAspect > imgAspect) {
          drawW = w
          drawH = w / imgAspect
          drawX = 0
          drawY = (h - drawH) / 2
        } else {
          drawH = h
          drawW = h * imgAspect
          drawX = (w - drawW) / 2
          drawY = 0
        }
        // Blend the image: use 'screen' so the dark navy in the image merges with our background
        ctx.globalCompositeOperation = 'screen'
        ctx.globalAlpha = 0.9
        ctx.drawImage(mapImg, drawX, drawY, drawW, drawH)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
      }

      // Draw connections
      connections.forEach(([a, b]) => {
        const na = nodes[a], nb = nodes[b]
        const alpha = (Math.sin(frame * 0.01 + na.pulse) + 1) * 0.5 * 0.15
        ctx.beginPath()
        ctx.moveTo(na.x * w, na.y * h)
        ctx.lineTo(nb.x * w, nb.y * h)
        ctx.strokeStyle = `rgba(26, 107, 255, ${alpha})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      })

      // Draw animated data packets on connections
      const t = (frame * 0.008) % 1
      connections.slice(0, 15).forEach(([a, b], i) => {
        const na = nodes[a], nb = nodes[b]
        const offset = (t + i * 0.07) % 1
        const px = na.x * w + (nb.x * w - na.x * w) * offset
        const py = na.y * h + (nb.y * h - na.y * h) * offset
        ctx.beginPath()
        ctx.arc(px, py, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(245, 166, 35, 0.7)'
        ctx.fill()
      })

      // Draw nodes
      nodes.forEach((node) => {
        node.pulse += node.speed
        const pulse = (Math.sin(node.pulse) + 1) * 0.5
        const x = node.x * w
        const y = node.y * h

        // Outer glow ring
        ctx.beginPath()
        ctx.arc(x, y, node.r + 4 + pulse * 4, 0, Math.PI * 2)
        ctx.fillStyle = node.color.replace(')', ', 0.06)').replace('rgb', 'rgba')
        if (node.color.startsWith('#')) {
          ctx.fillStyle = `rgba(26, 107, 255, ${0.04 + pulse * 0.04})`
        }
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(x, y, node.r, 0, Math.PI * 2)
        ctx.fillStyle = node.color
        ctx.globalAlpha = 0.5 + pulse * 0.5
        ctx.fill()
        ctx.globalAlpha = 1
      })

      // Floating data labels
      if (frame % 120 < 60) {
        ctx.font = '10px Inter, monospace'
        ctx.fillStyle = 'rgba(0, 200, 180, 0.5)'
        ctx.fillText('AI', w * 0.7, h * 0.25)
        ctx.fillText('DATA', w * 0.25, h * 0.55)
        ctx.fillText('CLOUD', w * 0.6, h * 0.7)
      } else {
        ctx.font = '10px Inter, monospace'
        ctx.fillStyle = 'rgba(26, 107, 255, 0.5)'
        ctx.fillText('ML', w * 0.35, h * 0.2)
        ctx.fillText('API', w * 0.72, h * 0.5)
        ctx.fillText('BI', w * 0.4, h * 0.75)
      }

      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: 'block' }}
    />
  )
}

export default function Hero({ onContact }: { onContact: () => void }) {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(150deg, #030B18 0%, #060F1E 50%, #030B18 100%)' }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(26,107,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(26,107,255,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(26, 107, 255, 0.07) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 40% 40% at 20% 70%, rgba(0, 200, 180, 0.04) 0%, transparent 60%)',
        }}
      />

      {/* Top-left orb */}
      <div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full animate-pulse-slow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.12) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 w-full grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div className="flex flex-col gap-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full border text-xs font-medium tracking-wider"
            style={{ borderColor: 'rgba(26, 107, 255, 0.3)', color: '#8FA8C8', background: 'rgba(26, 107, 255, 0.06)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Entreprise Technologique Africaine
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1
              className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Data City{' '}
              <span className="gradient-text-gold">Ivoire</span>
            </h1>
            <p
              className="mt-4 text-xl lg:text-2xl font-light italic"
              style={{ color: '#8FA8C8', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              L'Afrique connectée, intelligente et souveraine.
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-base lg:text-lg leading-relaxed max-w-xl"
            style={{ color: '#6A88AA' }}
          >
            Nous aidons les organisations africaines à accélérer leur transformation numérique
            grâce à la donnée, l'intelligence artificielle et des solutions technologiques sur mesure.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={onContact}
              className="group relative px-8 py-4 text-sm font-semibold text-white rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #1A6BFF 0%, #0A4FD4 100%)',
                boxShadow: '0 0 0 0 rgba(26, 107, 255, 0)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(26, 107, 255, 0.4)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 0 rgba(26, 107, 255, 0)'
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Commencer un projet
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <button
              onClick={onContact}
              className="px-8 py-4 text-sm font-semibold rounded-xl border transition-all duration-300 hover:bg-white/5"
              style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#F0F6FF' }}
            >
              Nous contacter
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center gap-6 pt-2"
          >
            {[
              { val: '50+', label: 'Projets livrés' },
              { val: '10+', label: 'Experts' },
              { val: '5+', label: "Années d'expérience" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <span className="text-xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {stat.val}
                </span>
                <span className="text-xs" style={{ color: '#4A6080' }}>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[520px] lg:h-[600px]"
        >
          {/* Canvas with radial fade mask to blend edges into page background */}
          <div
            className="absolute inset-0"
            style={{
              maskImage: 'radial-gradient(ellipse 85% 80% at 55% 48%, black 40%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 55% 48%, black 40%, transparent 80%)',
            }}
          >
            <AfricaConstellation />
          </div>

          {/* Floating data cards */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-12 -left-4 glass rounded-xl p-3 text-xs"
            style={{ minWidth: 140 }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span style={{ color: '#8FA8C8' }}>Analytics Live</span>
            </div>
            <div className="text-white font-semibold text-base" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              +38.4%
            </div>
            <div style={{ color: '#4A6080', fontSize: 10 }}>Performance IA</div>
          </motion.div>

          <motion.div
            animate={{ y: [8, -8, 8] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-20 -right-4 glass rounded-xl p-3 text-xs"
            style={{ minWidth: 160 }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#F5A623' }} />
              <span style={{ color: '#8FA8C8' }}>Transformation</span>
            </div>
            <div className="text-white font-semibold" style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 13 }}>
              Numérique Active
            </div>
            <div className="mt-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
              <div className="h-full rounded-full w-3/4 transition-all" style={{ background: '#1A6BFF' }} />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [-5, 10, -5] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute top-1/2 -right-6 glass rounded-xl p-3 text-xs"
            style={{ minWidth: 120 }}
          >
            <div style={{ color: '#00C8B4', fontWeight: 600, marginBottom: 4 }}>IA</div>
            <div className="text-white font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans' }}>99.2%</div>
            <div style={{ color: '#4A6080', fontSize: 10 }}>Précision modèle</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: '#4A6080' }}>Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 rounded-full"
          style={{ background: 'linear-gradient(to bottom, rgba(26,107,255,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
