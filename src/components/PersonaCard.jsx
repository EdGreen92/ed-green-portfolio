import { useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export default function PersonaCard({ persona, swatch }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  return (
    <div
      style={{
        background: '#17181f',
        border: '1px solid #252636',
        borderRadius: '12px',
        padding: 'clamp(1.25rem, 3vw, 1.75rem)',
      }}
    >
      {/* Section label */}
      <p
        className="text-xs font-medium uppercase text-muted mb-5"
        style={{ letterSpacing: '0.07em' }}
      >
        Protagonist persona
      </p>

      {/* Identity */}
      <div className="flex items-start gap-4 mb-6">
        {/* Avatar */}
        <div
          aria-hidden
          style={{
            width: '72px',
            height: '72px',
            flexShrink: 0,
            borderRadius: '10px',
            background: swatch.bg,
            border: `1px solid ${swatch.accent}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {persona.image ? (
            <motion.img
              src={persona.image}
              alt={persona.name}
              onLoad={() => setImgLoaded(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: imgLoaded ? 1 : 0 }}
              transition={{ duration: 0.6, ease }}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <>
              <div style={{ position: 'absolute', inset: 0, background: swatch.glow }} />
              <svg
                viewBox="0 0 72 72"
                fill="none"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              >
                <circle cx="36" cy="27" r="13" fill="white" fillOpacity="0.28" />
                <path d="M2 80C2 57 17.222 38 36 38C54.778 38 70 57 70 80Z" fill="white" fillOpacity="0.18" />
              </svg>
            </>
          )}
        </div>

        {/* Name + job */}
        <div style={{ paddingTop: '6px' }}>
          <p
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              color: '#ecedf4',
              letterSpacing: '-0.015em',
              lineHeight: 1.3,
              marginBottom: '5px',
            }}
          >
            {persona.name}
          </p>
          <p style={{ fontSize: '0.8125rem', color: '#8c8ea6', letterSpacing: '-0.005em' }}>
            {persona.job}
          </p>
        </div>
      </div>

      {/* Goals + Frustrations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-0">
        <div className="sm:pr-6">
          <p
            className="text-xs font-medium uppercase text-muted mb-3"
            style={{ letterSpacing: '0.07em' }}
          >
            Goals
          </p>
          <div className="flex flex-col gap-2.5">
            {persona.goals.map((g, i) => (
              <p key={i} className="text-sm text-secondary" style={{ lineHeight: 1.55, letterSpacing: '-0.005em' }}>
                <span style={{ color: '#8c8ea6', marginRight: '7px' }}>•</span>{g}
              </p>
            ))}
          </div>
        </div>

        <div className="sm:pl-6 sm:border-l sm:border-border">
          <p
            className="text-xs font-medium uppercase text-muted mb-3"
            style={{ letterSpacing: '0.07em' }}
          >
            Frustrations
          </p>
          <div className="flex flex-col gap-2.5">
            {persona.frustrations.map((f, i) => (
              <p key={i} className="text-sm text-secondary" style={{ lineHeight: 1.55, letterSpacing: '-0.005em' }}>
                <span style={{ color: '#8c8ea6', marginRight: '7px' }}>•</span>{f}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Usage scales */}
      {persona.scales && persona.scales.length > 0 && (
        <div
          className="grid gap-4 mt-6 pt-6"
          style={{
            borderTop: '1px solid #252636',
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
          }}
        >
          {persona.scales.map((scale, i) => (
            <div key={i}>
              <p
                className="text-xs font-medium uppercase text-muted mb-2.5"
                style={{ letterSpacing: '0.07em' }}
              >
                {scale.label}
              </p>
              <div className="flex gap-1">
                {Array.from({ length: scale.max }).map((_, j) => (
                  <span
                    key={j}
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: j < scale.value ? '#ecedf4' : '#252636',
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
