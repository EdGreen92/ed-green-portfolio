import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

function RuleBasedIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="2.4" r="1.3" stroke={color} strokeWidth="1.1" />
      <circle cx="2.4" cy="11.6" r="1.3" stroke={color} strokeWidth="1.1" />
      <circle cx="11.6" cy="11.6" r="1.3" stroke={color} strokeWidth="1.1" />
      <path d="M6.2 3.6L3.1 10.3M7.8 3.6l3.1 6.7" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

function LLMIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M5 4.2c0 2.59 1 3.6 3.6 3.6-2.59 0-3.6 1-3.6 3.6 0-2.59-1-3.6-3.6-3.6 2.59 0 3.6-1 3.6-3.6z"
        fill={color} opacity="0.9"
      />
      <path
        d="M8.5 2.6c0 1.37.53 1.9 1.9 1.9-1.37 0-1.9.53-1.9 1.9 0-1.37-.53-1.9-1.9-1.9 1.37 0 1.9-.53 1.9-1.9z"
        fill={color} opacity="0.55"
      />
    </svg>
  )
}

function ChatIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M2 3.2h10v6.2H6.4L3.6 11.6V9.4H2V3.2z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  )
}

function CoModelerIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M7 2L12 4.5L7 7L2 4.5Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M12 4.5V9.5L7 12V7Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M2 4.5V9.5L7 12V7Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  )
}

function IconTile({ Icon, color, accentBg, accentBdr }) {
  return (
    <div style={{
      width: '34px', height: '34px', flexShrink: 0,
      borderRadius: '8px',
      background: accentBg,
      border: `1px solid ${accentBdr}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon color={color} />
    </div>
  )
}

const MODELS = [
  {
    phase: 'Phase 01',
    label: 'Deprecated',
    name: 'Rule-Based Engine',
    desc: 'Logic trees and keyword matching routed planning queries.',
    sub: 'Decision trees · Keyword matching · Fixed logic',
    Icon: RuleBasedIcon,
    muted: true,
  },
  {
    phase: 'Phase 02',
    label: 'Current',
    name: 'Large Language Model',
    desc: 'Context-aware understanding for richer planning answers.',
    sub: 'Natural language · Context-aware · Generative',
    Icon: LLMIcon,
    muted: false,
  },
]

const AGENTS = [
  {
    name: 'CoPlanner',
    desc: 'Conversational agent for planning queries.',
    sub: 'Natural language · Forecasting',
    Icon: ChatIcon,
  },
  {
    name: 'CoModeler',
    desc: 'Builds and configures Anaplan models.',
    sub: 'Model structure · Auto-config',
    Icon: CoModelerIcon,
  },
]

export default function AIModelEvolution({ swatch }) {
  const accentBg  = `${swatch.color}12`
  const accentBdr = `${swatch.color}33`
  const mutedBg   = 'rgba(255,255,255,0.03)'
  const mutedBdr  = '#252636'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease }}
      style={{
        background: '#17181f',
        border: '1px solid #252636',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
    >
      <div className="flex flex-col md:flex-row">

        {/* ── AI Model Evolution ── */}
        <div
          style={{ flex: '1 1 0', minWidth: 0, padding: 'clamp(1.25rem, 3vw, 1.75rem)' }}
          className="border-b border-[#1e1f2c] md:border-b-0 md:border-r md:border-r-[#1e1f2c]"
        >
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            background: accentBg, border: `1px solid ${accentBdr}`,
            borderRadius: '6px', padding: '3px 9px', marginBottom: '14px',
          }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 600, color: swatch.color, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              AI Model Evolution
            </span>
          </div>

          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ecedf4', marginBottom: '6px', letterSpacing: '-0.01em' }}>
            Architecture evaluation
          </p>
          <p style={{ fontSize: '0.75rem', color: '#8c8ea6', lineHeight: 1.65, letterSpacing: '-0.005em', marginBottom: '20px' }}>
            I worked with engineering to evaluate two model architectures before committing to an LLM for natural-language planning queries.
          </p>

          {/* Spectrum bar */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.65rem', color: '#50516a', letterSpacing: '0.04em' }}>Fixed rules</span>
              <span style={{ fontSize: '0.65rem', color: swatch.color, letterSpacing: '0.04em', opacity: 0.85 }}>Adaptive reasoning</span>
            </div>
            <div style={{ height: '4px', borderRadius: '999px', background: '#1d1e27', overflow: 'hidden' }}>
              <div style={{ height: '100%', background: `linear-gradient(90deg, #353648 0%, ${swatch.color} 100%)`, opacity: 0.55 }} />
            </div>
          </div>

          {/* Model tiles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {MODELS.map(({ phase, label, name, desc, sub, Icon, muted }) => (
              <div
                key={name}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: '14px',
                  background: muted
                    ? `radial-gradient(ellipse at 15% 50%, ${mutedBg} 0%, transparent 70%), #1c1d28`
                    : `radial-gradient(ellipse at 15% 50%, ${accentBg} 0%, transparent 70%), #1c1d28`,
                  border: `1px solid ${muted ? mutedBdr : accentBdr}`,
                  borderLeft: `1px solid ${muted ? '#353648' : swatch.color + '55'}`,
                  borderRadius: '8px',
                  padding: '12px 14px',
                  opacity: muted ? 0.65 : 1,
                }}
              >
                <IconTile
                  Icon={Icon}
                  color={muted ? '#50516a' : swatch.color}
                  accentBg={muted ? mutedBg : accentBg}
                  accentBdr={muted ? '#252636' : accentBdr}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '3px' }}>
                    <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: muted ? '#7c7e97' : '#ecedf4', letterSpacing: '-0.01em' }}>
                      {name}
                    </p>
                    <span style={{
                      fontSize: '0.6rem', fontWeight: 500, flexShrink: 0,
                      padding: '2px 7px', borderRadius: '999px',
                      background: muted ? '#1d1e27' : accentBg,
                      color: muted ? '#50516a' : swatch.color,
                      border: `1px solid ${muted ? '#252636' : accentBdr}`,
                      letterSpacing: '0.03em',
                    }}>
                      {label}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.65rem', color: muted ? '#585a70' : '#8c8ea6', letterSpacing: '-0.005em', lineHeight: 1.55, marginBottom: '6px' }}>
                    {desc}
                  </p>
                  <p style={{ fontSize: '0.625rem', color: muted ? '#3d3f52' : '#585a70', letterSpacing: '-0.005em' }}>
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Anaplan AI Platform ── */}
        <div style={{ flex: '1 1 0', minWidth: 0, padding: 'clamp(1.25rem, 3vw, 1.75rem)' }}>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            background: accentBg, border: `1px solid ${accentBdr}`,
            borderRadius: '6px', padding: '3px 9px', marginBottom: '14px',
          }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 600, color: swatch.color, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              Anaplan AI
            </span>
          </div>

          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ecedf4', marginBottom: '6px', letterSpacing: '-0.01em' }}>
            Two agents, distinct workflows
          </p>
          <p style={{ fontSize: '0.75rem', color: '#8c8ea6', lineHeight: 1.65, letterSpacing: '-0.005em', marginBottom: '20px' }}>
            Two agents built on the Anaplan AI platform, each targeting a distinct planning workflow.
          </p>

          {/* Agent tiles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {AGENTS.map(({ name, desc, sub, Icon }) => (
              <div
                key={name}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: '14px',
                  background: `radial-gradient(ellipse at 15% 50%, ${accentBg} 0%, transparent 70%), #1c1d28`,
                  border: `1px solid ${accentBdr}`,
                  borderLeft: `1px solid ${swatch.color}55`,
                  borderRadius: '8px',
                  padding: '12px 14px',
                }}
              >
                <IconTile Icon={Icon} color={swatch.color} accentBg={accentBg} accentBdr={accentBdr} />
                <div>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#ecedf4', letterSpacing: '-0.01em', marginBottom: '3px' }}>
                    {name}
                  </p>
                  <p style={{ fontSize: '0.65rem', color: '#8c8ea6', letterSpacing: '-0.005em', lineHeight: 1.55, marginBottom: '4px' }}>
                    {desc}
                  </p>
                  <p style={{ fontSize: '0.625rem', color: '#585a70', letterSpacing: '-0.005em' }}>
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  )
}
