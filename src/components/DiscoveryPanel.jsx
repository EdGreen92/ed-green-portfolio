import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]
const CSUITE_COLOR  = '#a78bfa'
const DIRECTOR_COLOR = '#60a5fa'

export default function DiscoveryPanel({ research, insights }) {
  const { total = 8, cSuite = 3, director = 5, cSuiteLabel = 'C-Suite', directorLabel = 'Director', logo, logoAlt } = research || {}

  return (
    <div
      style={{
        background: '#17181f',
        border: '1px solid #252636',
        borderRadius: '12px',
        marginTop: '12px',
        overflow: 'hidden',
      }}
    >
      <div className="flex flex-col md:flex-row">

        {/* ── Left: Research overview ── */}
        <div
          style={{
            padding: 'clamp(1.25rem, 3vw, 1.75rem)',
            flexShrink: 0,
          }}
          className="md:w-72"
        >
          <div className="flex items-center justify-between mb-5">
            <p
              className="text-xs font-medium uppercase text-muted"
              style={{ letterSpacing: '0.07em' }}
            >
              Research overview
            </p>
            {logo && (
              <img
                src={logo}
                alt={logoAlt ?? ''}
                style={{ height: '22px', width: 'auto', flexShrink: 0, opacity: 0.9 }}
              />
            )}
          </div>

          {/* Stat + dot strip */}
          <div className="flex items-end gap-3 mb-5">
            <div>
              <p
                style={{
                  fontSize: 'clamp(2rem, 6vw, 2.75rem)',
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
                discovery sessions
              </p>
            </div>

            <div
              className="flex items-center flex-wrap justify-end ml-auto pb-0.5"
              style={{ gap: '6px', maxWidth: '88px' }}
            >
              {Array.from({ length: total }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.05 * i, ease }}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    flexShrink: 0,
                    display: 'inline-block',
                    background: i < cSuite ? CSUITE_COLOR : DIRECTOR_COLOR,
                    boxShadow: `0 0 7px ${i < cSuite ? 'rgba(167,139,250,0.35)' : 'rgba(96,165,250,0.3)'}`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Stacked bar */}
          <div
            style={{
              height: '5px',
              borderRadius: '999px',
              background: '#252636',
              overflow: 'hidden',
              marginBottom: '14px',
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.9, ease }}
              style={{ height: '100%', display: 'flex', borderRadius: '999px', overflow: 'hidden' }}
            >
              <div style={{ width: `${(cSuite / total) * 100}%`, background: `linear-gradient(90deg, ${CSUITE_COLOR}, #c4b5fd)` }} />
              <div style={{ width: `${(director / total) * 100}%`, background: `linear-gradient(90deg, #3b82f6, ${DIRECTOR_COLOR})` }} />
            </motion.div>
          </div>

          {/* Breakdown cards */}
          {(() => {
            const cards = [
              { label: cSuiteLabel,   count: cSuite,   color: CSUITE_COLOR,   shadow: 'rgba(167,139,250,0.12)' },
              { label: directorLabel, count: director, color: DIRECTOR_COLOR, shadow: 'rgba(96,165,250,0.1)'   },
            ].filter(c => c.count > 0)
            return (
          <div className={cards.length > 1 ? 'grid grid-cols-2 gap-2.5' : 'grid grid-cols-1 gap-2.5'}>
            {cards.map(({ label, count, color, shadow }) => (
              <div
                key={label}
                style={{
                  background: `radial-gradient(ellipse at 20% 20%, ${shadow} 0%, transparent 70%), #1c1d28`,
                  border: '1px solid #252636',
                  borderTop: `1px solid ${color}28`,
                  borderRadius: '10px',
                  padding: '0.875rem',
                }}
              >
                <div
                  style={{
                    width: '7px', height: '7px', borderRadius: '50%',
                    background: color, boxShadow: `0 0 5px ${color}80`,
                    marginBottom: '8px',
                  }}
                />
                <p style={{ fontSize: 'clamp(1.5rem, 4vw, 1.875rem)', fontWeight: 700, color: '#ecedf4', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '3px' }}>
                  {count}
                </p>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color, letterSpacing: '-0.005em' }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
            )
          })()}
        </div>

        {/* Dividers */}
        <div className="hidden md:block" style={{ width: '1px', background: '#1e1f2c', flexShrink: 0 }} />
        <div className="md:hidden"      style={{ height: '1px', background: '#1e1f2c' }} />

        {/* ── Right: Key discovery insights ── */}
        <div
          style={{
            flex: '1 1 0',
            minWidth: 0,
            padding: 'clamp(1.25rem, 3vw, 1.75rem)',
          }}
        >
          <p
            className="text-xs font-medium uppercase text-muted mb-5"
            style={{ letterSpacing: '0.07em' }}
          >
            Key discovery insights
          </p>

          <div className="flex flex-col">
            {insights.map((text, i, all) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.06 * i, ease }}
                style={{
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                  padding: '12px 0',
                  borderBottom: i < all.length - 1 ? '1px solid #1e1f2c' : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    color: '#353648',
                    lineHeight: 1,
                    paddingTop: '3px',
                    flexShrink: 0,
                    fontVariantNumeric: 'tabular-nums',
                    minWidth: '20px',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: '#9496af',
                    lineHeight: 1.6,
                    letterSpacing: '-0.008em',
                    margin: 0,
                  }}
                >
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
