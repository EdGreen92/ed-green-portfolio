import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export default function DiscoveryInsights({ insights }) {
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
      <p
        className="text-xs font-medium uppercase text-muted mb-5"
        style={{ letterSpacing: '0.07em' }}
      >
        Key discovery insights
      </p>

      <div className="flex flex-col" style={{ gap: '0' }}>
        {insights.map((text, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.06 * i, ease }}
            style={{
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
              padding: '14px 0',
              borderBottom: i < insights.length - 1 ? '1px solid #1e1f2c' : 'none',
            }}
          >
            {/* Number */}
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

            {/* Insight text */}
            <p
              style={{
                fontSize: '0.875rem',
                color: '#9496af',
                lineHeight: 1.6,
                letterSpacing: '-0.008em',
              }}
            >
              {text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
