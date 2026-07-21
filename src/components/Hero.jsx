import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import FadeImage from './FadeImage'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.3 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
}

// Heading-specific: blur resolves as the type rises, giving display text weight
const headingReveal = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.8, ease } },
}

// Path waypoints as fractions of canvas dimensions
const MAIN_PATH = [
  { x: 0,    y: 0.27 },
  { x: 0.37, y: 0.27 },
  { x: 0.37, y: 0.53 },
  { x: 0.51, y: 0.53 },
]

const UPPER_PATH = [
  { x: 0.70, y: 0 },
  { x: 0.70, y: 0.19 },
  { x: 1.0,  y: 0.19 },
]

function computeSegLengths(path, W, H) {
  return path.slice(0, -1).map((p, i) => {
    const n = path[i + 1]
    const dx = (n.x - p.x) * W
    const dy = (n.y - p.y) * H
    return Math.sqrt(dx * dx + dy * dy)
  })
}


function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

// ── Canvas component ────────────────────────────────────────────────────────

function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let raf
    let epoch = null
    let W = 0, H = 0
    let cachedW = -1, cachedH = -1
    let mainSegs = [], mainTotal = 0
    let upperSegs = [], upperTotal = 0

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function measure() {
      const rect = canvas.getBoundingClientRect()
      W = rect.width
      H = rect.height
      const dpr = window.devicePixelRatio || 1
      canvas.width  = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      cachedW = -1
    }

    function refreshCache() {
      if (W === cachedW && H === cachedH) return
      mainSegs  = computeSegLengths(MAIN_PATH,  W, H)
      mainTotal = mainSegs.reduce((a, b) => a + b, 0)
      upperSegs  = computeSegLengths(UPPER_PATH, W, H)
      upperTotal = upperSegs.reduce((a, b) => a + b, 0)
      cachedW = W; cachedH = H
    }

    function drawPolyline(path, segs, total, progress, color, lw) {
      if (progress <= 0 || total < 1) return
      const target = progress * total
      ctx.beginPath()
      ctx.strokeStyle = color
      ctx.lineWidth = lw
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.moveTo(path[0].x * W, path[0].y * H)
      let walked = 0
      for (let i = 0; i < segs.length; i++) {
        const rem = target - walked
        if (rem <= 0.001) break
        if (rem >= segs[i]) {
          ctx.lineTo(path[i + 1].x * W, path[i + 1].y * H)
          walked += segs[i]
        } else {
          const st = rem / segs[i]
          ctx.lineTo(
            (path[i].x + st * (path[i + 1].x - path[i].x)) * W,
            (path[i].y + st * (path[i + 1].y - path[i].y)) * H,
          )
          break
        }
      }
      ctx.stroke()
    }

    function drawCrosshair(x, y, arm, color) {
      ctx.beginPath()
      ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y)
      ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm)
      ctx.strokeStyle = color
      ctx.lineWidth = 0.75
      ctx.lineCap = 'butt'
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(x, y, 1.5, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
    }

    function drawPulseRing(x, y, t, rgb) {
      const phase = (t % 4.5) / 4.5
      if (phase > 0.55) return
      const ex = easeInOutCubic(phase / 0.55)
      ctx.beginPath()
      ctx.arc(x, y, 4 + ex * 20, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(${rgb}, ${(1 - ex) * 0.15})`
      ctx.lineWidth = 0.75
      ctx.stroke()
    }


    function frame(ts) {
      if (!epoch) epoch = ts
      const t = (ts - epoch) / 1000

      const dpr = window.devicePixelRatio || 1
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      refreshCache()
      if (!mainTotal) { raf = requestAnimationFrame(frame); return }

      if (reduced) {
        // No motion — just draw static lines
        drawPolyline(MAIN_PATH,  mainSegs,  mainTotal,  1, '#252636', 1)
        drawPolyline(UPPER_PATH, upperSegs, upperTotal, 1, 'rgba(255,255,255,0.14)', 0.75)
        drawCrosshair(0.37*W, 0.27*H, 9, '#353648')
        drawCrosshair(0.37*W, 0.53*H, 7, '#353648')
        drawCrosshair(0.70*W, 0.19*H, 7, 'rgba(255,255,255,0.22)')
        return
      }

      // Lines draw in
      const mainProg  = easeInOutCubic(Math.min(1, Math.max(0, (t - 0.5) / 2.0)))
      const upperProg = easeInOutCubic(Math.min(1, Math.max(0, (t - 0.6) / 1.4)))
      drawPolyline(MAIN_PATH,  mainSegs,  mainTotal,  mainProg,  '#252636', 1)
      drawPolyline(UPPER_PATH, upperSegs, upperTotal, upperProg, 'rgba(255,255,255,0.14)', 0.75)

      // Crosshairs fade in at their nodes
      const ch1 = Math.min(1, Math.max(0, (t - 1.9) / 0.4))
      const ch2 = Math.min(1, Math.max(0, (t - 3.0) / 0.4))
      const ch3 = Math.min(1, Math.max(0, (t - 1.5) / 0.4))
      if (ch1 > 0) { ctx.globalAlpha = ch1;        drawCrosshair(0.37*W, 0.27*H, 9, '#353648') }
      if (ch2 > 0) { ctx.globalAlpha = ch2 * 0.70; drawCrosshair(0.37*W, 0.53*H, 7, '#353648') }
      if (ch3 > 0) { ctx.globalAlpha = ch3 * 0.60; drawCrosshair(0.70*W, 0.19*H, 7, 'rgba(255,255,255,0.22)') }
      ctx.globalAlpha = 1

      // Sonar pulse rings at nodes
      if (t > 2.5) drawPulseRing(0.37*W, 0.27*H, t - 2.5, '120, 130, 255')
      if (t > 3.2) drawPulseRing(0.37*W, 0.53*H, t - 3.2, '120, 130, 255')
      if (t > 2.0) drawPulseRing(0.70*W, 0.19*H, t - 2.0, '180, 185, 255')


      raf = requestAnimationFrame(frame)
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(canvas)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  )
}

// ── Hero component ──────────────────────────────────────────────────────────

export default function Hero({ onViewWork, onContact, onAbout }) {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-end overflow-hidden px-6 md:px-10"
      style={{ paddingTop: '80px', paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}
      aria-label="Introduction"
    >

      {/* ── Hero photo ─────────────────────────────────────────── */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 'clamp(520px, 72vw, 1040px)',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
          transformOrigin: 'right center',
        }}
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 8%, rgba(0,0,0,0.38) 17%, rgba(0,0,0,0.75) 26%, black 40%)',
          maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 8%, rgba(0,0,0,0.38) 17%, rgba(0,0,0,0.75) 26%, black 40%)',
        }}>
          <FadeImage
            src="/ed-hero.jpg"
            alt=""
            style={{
              width: '100%',
              height: '142%',
              objectFit: 'cover',
              objectPosition: '50% 0%',
              display: 'block',
              filter: 'brightness(0.85) saturate(0.78)',
            }}
          />
        </div>

        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, #0b0c13 0%, #0b0c13 4%, oklch(0.075 0.006 265 / 0.3) 20%, transparent 42%)',
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, #0b0c13 0%, oklch(0.075 0.006 265 / 0.5) 8%, transparent 22%)',
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to left, #0b0c13 0%, oklch(0.075 0.006 265 / 0.55) 7%, oklch(0.075 0.006 265 / 0.18) 18%, transparent 28%)',
        }} />
      </motion.div>

      {/* ── Background decorations ────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none select-none overflow-hidden" style={{ zIndex: 2 }}>

        {/* Canvas — draws lines, crosshairs, pulse rings, and traveling particles */}
        <HeroCanvas />

        {/* Dot grid — full-coverage, uniform */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(236,237,244,0.10) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            pointerEvents: 'none',
          }}
        />

        {/* Text glow — centred on the content block, bottom-left */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 3.0, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 48% 40% at 17% 78%, oklch(0.17 0.013 265 / 0.58) 0%, oklch(0.17 0.013 265 / 0) 100%)',
          }}
        />

        {/* Corner bracket — upper left (below nav) */}
        <motion.div
          initial={{ opacity: 0, x: -5, y: -5 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease }}
          className="absolute"
          style={{
            top: 'clamp(5.5rem, 10vw, 8.5rem)',
            left: 'clamp(1.5rem, 2.5vw, 2.5rem)',
            width: '26px',
            height: '26px',
            borderTop: '1px solid #252636',
            borderLeft: '1px solid #252636',
          }}
        />

        {/* Corner bracket — lower left */}
        <motion.div
          initial={{ opacity: 0, x: -5, y: 5 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease }}
          className="absolute"
          style={{
            bottom: 'clamp(4.5rem, 7vw, 6.5rem)',
            left: 'clamp(1.5rem, 2.5vw, 2.5rem)',
            width: '18px',
            height: '18px',
            borderBottom: '1px solid #252636',
            borderLeft: '1px solid #252636',
          }}
        />

      </div>

      {/* ── Main content ──────────────────────────────────────── */}
      <div className="relative mx-auto w-full" style={{ maxWidth: '1200px', zIndex: 10 }}>
        <motion.div variants={container} initial="hidden" animate="show">

          <motion.h1
            variants={headingReveal}
            className="text-primary"
            style={{
              fontFamily: "'Fraunces', serif",
              fontOpticalSizing: 'auto',
              fontVariationSettings: "'opsz' 120",
              fontWeight: 500,
              fontStyle: 'normal',
              fontSize: 'clamp(3.75rem, 13vw, 10rem)',
              letterSpacing: '-0.01em',
              lineHeight: 0.95,
              marginBottom: 'clamp(1.25rem, 2.5vw, 2rem)',
            }}
          >
            Ed Green
          </motion.h1>

          <motion.div
            variants={{
              hidden: { scaleX: 0 },
              show:   { scaleX: 1, transition: { duration: 0.8, ease } },
            }}
            style={{
              height: '1px',
              background: 'linear-gradient(to right, #252636 88%, transparent)',
              transformOrigin: 'left',
              marginBottom: 'clamp(1rem, 2vw, 1.75rem)',
            }}
          />

          <motion.div
            variants={fadeUp}
            className="flex items-baseline flex-wrap justify-between gap-x-6 gap-y-2"
            style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            <span
              className="text-secondary font-medium"
              style={{ fontSize: 'clamp(1rem, 2.2vw, 1.375rem)', letterSpacing: '-0.02em' }}
            >
              Senior Product Designer
            </span>
            <span className="text-xs font-medium uppercase text-secondary" style={{ letterSpacing: '0.07em' }}>
              York, UK
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-secondary"
            style={{
              fontSize: 'clamp(1rem, 1.7vw, 1.2rem)',
              lineHeight: 1.7,
              letterSpacing: '-0.01em',
              maxWidth: '42ch',
              marginBottom: 'clamp(2rem, 4vw, 3rem)',
            }}
          >
            I turn complex problems into products people actually want to use.
            A decade of experience across research, strategy, and delivery,
            building stakeholder alignment and applying AI tooling to sharpen
            the craft.
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center gap-5">
            <motion.button
              onClick={() => onViewWork()}
              className="btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '0.625rem 1.25rem',
                borderRadius: '9999px',
                color: '#0b0c13',
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '-0.01em',
                cursor: 'pointer',
                border: 'none',
              }}
            >
              View work
            </motion.button>
            <motion.button
              onClick={onAbout}
              className="btn-ghost"
              whileHover={{ x: 4 }}
              whileTap={{ x: 2 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontSize: '0.875rem',
                letterSpacing: '-0.01em',
                cursor: 'pointer',
              }}
            >
              Find out more →
            </motion.button>
            <motion.button
              onClick={onContact}
              className="btn-ghost"
              whileHover={{ x: 4 }}
              whileTap={{ x: 2 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontSize: '0.875rem',
                letterSpacing: '-0.01em',
                cursor: 'pointer',
              }}
            >
              Get in touch →
            </motion.button>
          </motion.div>

        </motion.div>
      </div>


      {/* Bottom separator */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: '1px',
          background: 'linear-gradient(to right, #252636 65%, transparent)',
          zIndex: 11,
        }}
      />
    </section>
  )
}
