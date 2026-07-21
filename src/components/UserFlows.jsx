import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]
const EXPANDED_SCALE = 1.5

// ─── Sizing constants ─────────────────────────────────────────────────────────
const STEP_W  = 132
const STEP_H  = 72
const TRIG_W  = 88   // trigger node total width
const OUT_W   = 162
const ARR_W   = 28

// ─── Arrow SVGs ───────────────────────────────────────────────────────────────
const ARROW_C = '#353648'

function ArrowRight({ scale = 1 }) {
  return (
    <div style={{ flexShrink: 0, width: ARR_W * scale, display: 'flex', alignItems: 'center', paddingBottom: 2 * scale }}>
      <svg width={ARR_W * scale} height={10 * scale} viewBox={`0 0 ${ARR_W} 10`} fill="none">
        <line x1="1" y1="5" x2="23" y2="5" stroke={ARROW_C} strokeWidth="1.25" strokeLinecap="round" />
        <polyline points="19,2 24,5 19,8" stroke={ARROW_C} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function ArrowLeft({ scale = 1 }) {
  return (
    <div style={{ flexShrink: 0, width: ARR_W * scale, display: 'flex', alignItems: 'center', paddingBottom: 2 * scale }}>
      <svg width={ARR_W * scale} height={10 * scale} viewBox={`0 0 ${ARR_W} 10`} fill="none">
        <line x1={ARR_W - 1} y1="5" x2="5" y2="5" stroke={ARROW_C} strokeWidth="1.25" strokeLinecap="round" />
        <polyline points="9,2 4,5 9,8" stroke={ARROW_C} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function ArrowDown({ scale = 1 }) {
  return (
    <svg width={10 * scale} height={20 * scale} viewBox="0 0 10 20" fill="none">
      <line x1="5" y1="1" x2="5" y2="16" stroke={ARROW_C} strokeWidth="1.25" strokeLinecap="round" />
      <polyline points="2,13 5,17 8,13" stroke={ARROW_C} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ─── Nodes ────────────────────────────────────────────────────────────────────

// Diamond trigger: icon above, text below
function TriggerNode({ text, scale = 1 }) {
  const DIA = 44 * scale  // diamond container size
  return (
    <div style={{
      flexShrink: 0,
      width: TRIG_W * scale,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 7 * scale,
    }}>
      {/* Diamond icon via clip-path — no overflow possible */}
      <div style={{ position: 'relative', width: DIA, height: DIA, flexShrink: 0 }}>
        {/* border layer */}
        <div style={{
          position: 'absolute', inset: 0,
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          background: 'rgba(96,165,250,0.28)',
        }} />
        {/* fill layer */}
        <div style={{
          position: 'absolute',
          top: '8%', left: '8%', right: '8%', bottom: '8%',
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          background: 'rgba(96,165,250,0.09)',
        }} />
      </div>
      {/* Label text — no risk of overlapping the shape */}
      <p style={{
        fontSize: `${0.6 * scale}rem`,
        color: 'rgba(96,165,250,0.8)',
        textAlign: 'center',
        lineHeight: 1.5,
        letterSpacing: '-0.01em',
        maxWidth: TRIG_W * scale - 4,
        margin: 0,
      }}>
        {text}
      </p>
    </div>
  )
}

function StepNode({ text, scale = 1 }) {
  return (
    <div style={{
      flexShrink: 0,
      width: STEP_W * scale,
      minHeight: STEP_H * scale,
      background: 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.025) 0%, transparent 70%), #1c1d28',
      border: '1px solid #252636',
      borderTop: '1px solid #2e2f3e',
      borderRadius: 8 * scale,
      padding: `${10 * scale}px ${12 * scale}px`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <p style={{
        fontSize: `${0.625 * scale}rem`,
        color: '#7c7e97',
        lineHeight: 1.55,
        textAlign: 'center',
        letterSpacing: '-0.01em',
        margin: 0,
      }}>
        {text}
      </p>
    </div>
  )
}

function OutputNode({ label, text, isPositive, scale = 1 }) {
  const accent   = isPositive ? '#34d399' : '#f87171'
  const bg       = isPositive ? 'rgba(52,211,153,0.07)'  : 'rgba(239,68,68,0.07)'
  const glow     = isPositive ? 'rgba(52,211,153,0.12)'  : 'rgba(239,68,68,0.12)'
  const border   = isPositive ? 'rgba(52,211,153,0.18)'  : 'rgba(239,68,68,0.18)'
  const topBdr   = isPositive ? 'rgba(52,211,153,0.3)'   : 'rgba(239,68,68,0.3)'
  const textClr  = isPositive ? 'rgba(52,211,153,0.6)'   : 'rgba(248,113,113,0.55)'

  return (
    <div style={{
      flexShrink: 0,
      width: OUT_W * scale,
      minHeight: STEP_H * scale,
      background: `radial-gradient(ellipse at 20% 20%, ${glow} 0%, transparent 70%), ${bg}`,
      border: `1px solid ${border}`,
      borderTop: `1px solid ${topBdr}`,
      borderRadius: 8 * scale,
      padding: `${10 * scale}px ${12 * scale}px`,
    }}>
      <p style={{
        fontSize: `${0.55 * scale}rem`,
        fontWeight: 600,
        color: accent,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: 5 * scale,
      }}>
        {label}
      </p>
      <p style={{
        fontSize: `${0.6 * scale}rem`,
        color: textClr,
        lineHeight: 1.55,
        letterSpacing: '-0.01em',
        margin: 0,
      }}>
        {text}
      </p>
    </div>
  )
}

// ─── Single flow diagram ──────────────────────────────────────────────────────

// Row 2 nodes are stored in left-to-right visual order: [output, …steps…]
// justifyContent: flex-end aligns row2's rightmost node under row1's last node.
// Math:
//   row1 width = TRIG_W + 4*(ARR_W+STEP_W) = 88 + 4*160 = 728px
//   row2 (current, 4 nodes) = OUT_W + 3*(ARR_W+STEP_W) + extra overlap...
//   Turn arrow paddingRight = STEP_W/2 - 5 = 61px (center under last step)

function FlowDiagram({ flow, isPositive, onExpand, expanded = false }) {
  const scale = expanded ? EXPANDED_SCALE : 1
  const TURN_PR = Math.round((STEP_W * scale) / 2 - 5 * scale)
  const labelColor = isPositive ? '#60a5fa' : '#50516a'

  return (
    <div>
      {/* Flow label row */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
        <p style={{
          fontSize: '0.65rem',
          fontWeight: 600,
          color: labelColor,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          margin: 0,
        }}>
          {flow.label}
        </p>
        {flow.note && (
          <p style={{ fontSize: '0.7rem', color: '#6b6d85', letterSpacing: '-0.01em', margin: 0 }}>
            — {flow.note}
          </p>
        )}
      </div>

      {/* Diagram scroll container */}
      <div
        onClick={!expanded ? onExpand : undefined}
        style={{ overflowX: expanded ? 'visible' : 'auto', cursor: expanded ? 'default' : 'zoom-in' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: 'max-content', minWidth: expanded ? 'auto' : '100%' }}>

          {/* Row 1 — left to right */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {flow.row1.map((node, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                {i > 0 && <ArrowRight scale={scale} />}
                {node.type === 'trigger' && <TriggerNode text={node.text} scale={scale} />}
                {node.type === 'step'    && <StepNode text={node.text} scale={scale} />}
              </div>
            ))}
          </div>

          {/* Turn arrow — centred above the last step column */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: TURN_PR, height: 20 * scale }}>
            <ArrowDown scale={scale} />
          </div>

          {/* Row 2 — stored left→right visually (output first), right-aligned */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            {flow.row2.map((node, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                {i > 0 && <ArrowLeft scale={scale} />}
                {node.type === 'output' && <OutputNode label={node.label} text={node.text} isPositive={isPositive} scale={scale} />}
                {node.type === 'step'   && <StepNode text={node.text} scale={scale} />}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function UserFlows({ flows }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.08 })
  const [lightbox, setLightbox] = useState(null)

  // Close on Escape
  const onKey = (e) => { if (e.key === 'Escape') setLightbox(null) }

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease }}
        style={{
          background: '#17181f',
          border: '1px solid #252636',
          borderRadius: '12px',
          padding: 'clamp(1.5rem, 3vw, 2rem)',
          marginTop: '12px',
        }}
      >
        <p
          className="text-xs font-medium uppercase text-muted"
          style={{ letterSpacing: '0.07em', marginBottom: '1.25rem' }}
        >
          User flows
        </p>

        <FlowDiagram
          flow={flows.current}
          isPositive={false}
          onExpand={() => { setLightbox('current'); window.addEventListener('keydown', onKey, { once: true }) }}
        />

        <div style={{ borderTop: '1px solid #1e1f2c', margin: '28px 0 28px' }} />

        <FlowDiagram
          flow={flows.tobe}
          isPositive={true}
          onExpand={() => { setLightbox('tobe'); window.addEventListener('keydown', onKey, { once: true }) }}
        />
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(8, 9, 13, 0.92)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 'clamp(1rem, 4vw, 3rem)',
              cursor: 'zoom-out',
              overflowY: 'auto',
            }}
          >
            <button
              className="lightbox-close"
              onClick={(e) => { e.stopPropagation(); setLightbox(null) }}
              style={{
                position: 'fixed',
                top: 'clamp(1rem, 3vw, 1.75rem)',
                right: 'clamp(1rem, 3vw, 1.75rem)',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                color: 'rgba(255,255,255,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1" y1="1" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="13" y1="1" x2="1" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: '#17181f',
                border: '1px solid #252636',
                borderRadius: '12px',
                padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                maxWidth: '95vw',
                maxHeight: '90vh',
                overflow: 'auto',
                cursor: 'default',
                width: 'max-content',
              }}
            >
              <FlowDiagram
                flow={lightbox === 'current' ? flows.current : flows.tobe}
                isPositive={lightbox === 'tobe'}
                expanded
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
