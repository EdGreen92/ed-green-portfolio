import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

const CSUITE_COLOR = '#a78bfa'   // violet for C-Suite
const DIRECTOR_COLOR = '#60a5fa' // blue for Director

export default function ResearchOverview({ research, swatch }) {
  const { total = 8, cSuite = 3, director = 5 } = research

  return (
    <div
      style={{
        background: '#17181f',
        border: '1px solid #252636',
        borderRadius: '12px',
        padding: 'clamp(1.25rem, 3vw, 1.75rem)',
        marginTop: '12px',
      }}
    >
      {/* Section label */}
      <p
        className="text-xs font-medium uppercase text-muted mb-5"
        style={{ letterSpacing: '0.07em' }}
      >
        Research overview
      </p>

      {/* Main stat + dot strip */}
      <div className="flex items-end gap-4 mb-6">
        <div>
          <p
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 3.5rem)',
              fontWeight: 700,
              color: '#ecedf4',
              letterSpacing: '-0.04em',
              lineHeight: 1,
              marginBottom: '4px',
            }}
          >
            {total}
          </p>
          <p style={{ fontSize: '0.8125rem', color: '#8c8ea6', letterSpacing: '-0.005em' }}>
            discovery sessions conducted
          </p>
        </div>

        {/* Dot row — 3 violet (C-Suite) + 5 blue (Director) */}
        <div className="flex items-center gap-1.5 pb-1 ml-auto flex-wrap justify-end" style={{ maxWidth: '180px' }}>
          {Array.from({ length: total }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.05 * i, ease }}
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                flexShrink: 0,
                background: i < cSuite ? CSUITE_COLOR : DIRECTOR_COLOR,
                boxShadow: `0 0 8px ${i < cSuite ? 'rgba(167,139,250,0.35)' : 'rgba(96,165,250,0.3)'}`,
                display: 'inline-block',
              }}
            />
          ))}
        </div>
      </div>

      {/* Stacked bar */}
      <div
        style={{
          height: '6px',
          borderRadius: '999px',
          background: '#252636',
          overflow: 'hidden',
          marginBottom: '16px',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.9, ease }}
          style={{ height: '100%', display: 'flex', borderRadius: '999px', overflow: 'hidden' }}
        >
          <div
            style={{
              width: `${(cSuite / total) * 100}%`,
              background: `linear-gradient(90deg, ${CSUITE_COLOR}, #c4b5fd)`,
            }}
          />
          <div
            style={{
              width: `${(director / total) * 100}%`,
              background: `linear-gradient(90deg, #3b82f6, ${DIRECTOR_COLOR})`,
            }}
          />
        </motion.div>
      </div>

      {/* Breakdown cards */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'C-Suite', count: cSuite, color: CSUITE_COLOR, shadow: 'rgba(167,139,250,0.12)', desc: 'CEO / CFO / COO' },
          { label: 'Director', count: director, color: DIRECTOR_COLOR, shadow: 'rgba(96,165,250,0.1)', desc: 'VP / Senior Director' },
        ].map(({ label, count, color, shadow, desc }) => (
          <div
            key={label}
            style={{
              background: `radial-gradient(ellipse at 20% 20%, ${shadow} 0%, transparent 70%), #1c1d28`,
              border: `1px solid #252636`,
              borderTop: `1px solid ${color}28`,
              borderRadius: '10px',
              padding: '1rem',
            }}
          >
            {/* Dot indicator */}
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: color,
                boxShadow: `0 0 6px ${color}80`,
                marginBottom: '10px',
              }}
            />
            <p
              style={{
                fontSize: 'clamp(1.75rem, 5vw, 2.25rem)',
                fontWeight: 700,
                color: '#ecedf4',
                letterSpacing: '-0.04em',
                lineHeight: 1,
                marginBottom: '4px',
              }}
            >
              {count}
            </p>
            <p
              style={{
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: color,
                letterSpacing: '-0.005em',
                marginBottom: '3px',
              }}
            >
              {label}
            </p>
            <p style={{ fontSize: '0.75rem', color: '#585a70' }}>
              {desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
