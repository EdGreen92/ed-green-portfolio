import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

function AnalystIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="5.5" cy="5.5" r="3.5" stroke={color} strokeWidth="1.1" />
      <path d="M8.5 8.5L12 12" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M4 6.5V5M5.5 6.5V4M7 6.5V5" stroke={color} strokeWidth="0.85" strokeLinecap="round" />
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

function BuilderAgentIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="2" y="9" width="10" height="3.5" rx="1" stroke={color} strokeWidth="1.1" />
      <rect x="3.5" y="5.5" width="7" height="3.5" rx="1" stroke={color} strokeWidth="1.1" />
      <rect x="5" y="2" width="4" height="3.5" rx="1" stroke={color} strokeWidth="1.1" />
    </svg>
  )
}

function WorkflowAgentIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="2.5" r="1.5" stroke={color} strokeWidth="1.1" />
      <path d="M7 4V6" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M7 6L3.5 9M7 6L10.5 9" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="3.5" cy="10.5" r="1.5" stroke={color} strokeWidth="1.1" />
      <circle cx="10.5" cy="10.5" r="1.5" stroke={color} strokeWidth="1.1" />
    </svg>
  )
}

function AnaplanAIIcon({ color }) {
  return (
    <svg width="22" height="22" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M5 4.2c0 2.59 1 3.6 3.6 3.6-2.59 0-3.6 1-3.6 3.6 0-2.59-1-3.6-3.6-3.6 2.59 0 3.6-1 3.6-3.6z"
        fill={color} opacity="0.9"
      />
      <path
        d="M8.5 2.5c0 1.37.53 1.9 1.9 1.9-1.37 0-1.9.53-1.9 1.9 0-1.37-.53-1.9-1.9-1.9 1.37 0 1.9-.53 1.9-1.9z"
        fill={color} opacity="0.55"
      />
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

const AGENTS = [
  {
    name: 'Analyst',
    role: 'Data & Insights',
    desc: 'Surfaces patterns, variances, and trends from live planning data.',
    Icon: AnalystIcon,
  },
  {
    name: 'CoModeler',
    role: 'Model Design',
    desc: 'Builds and refines Anaplan model structures through natural conversation.',
    Icon: CoModelerIcon,
  },
  {
    name: 'Builder Agent',
    role: 'Construction',
    desc: 'Construct templates, pages and frontend assets.',
    Icon: BuilderAgentIcon,
  },
  {
    name: 'Workflow Agent',
    role: 'Orchestration',
    desc: 'Creates tasks, routes approvals, and coordinates team action.',
    Icon: WorkflowAgentIcon,
  },
]

export default function AgentFrameworkInfographic({ swatch }) {
  const color    = swatch?.color ?? '#34d399'
  const accentBg  = `${color}12`
  const accentBdr = `${color}33`

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease }}
      style={{
        background: '#17181f',
        border: '1px solid #252636',
        borderRadius: '12px',
        padding: 'clamp(1.25rem, 3vw, 1.75rem)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
      }}
    >
      {/* Badge + heading */}
      <div>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          background: accentBg, border: `1px solid ${accentBdr}`,
          borderRadius: '6px', padding: '3px 9px', marginBottom: '12px',
        }}>
          <span style={{ fontSize: '0.65rem', fontWeight: 600, color, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Agentic Framework
          </span>
        </div>
        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ecedf4', marginBottom: '5px', letterSpacing: '-0.01em' }}>
          Context-aware agent routing
        </p>
        <p style={{ fontSize: '0.75rem', color: '#8c8ea6', lineHeight: 1.65, letterSpacing: '-0.005em' }}>
          Anaplan AI understands the context you're in and routes questions to the most appropriate specialist agent.
        </p>
      </div>

      {/* Anaplan AI hub */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '14px',
        background: `radial-gradient(ellipse at 25% 50%, ${accentBg} 0%, transparent 65%), #1c1d28`,
        border: `1px solid ${accentBdr}`,
        borderRadius: '10px',
        padding: '14px 16px',
      }}>
        <div style={{
          width: '40px', height: '40px', flexShrink: 0,
          borderRadius: '10px',
          background: accentBg,
          border: `1px solid ${accentBdr}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <AnaplanAIIcon color={color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
            <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#ecedf4', letterSpacing: '-0.01em' }}>
              Anaplan AI
            </p>
            <span style={{
              fontSize: '0.6rem', fontWeight: 500,
              padding: '2px 7px', borderRadius: '999px',
              background: accentBg, color, border: `1px solid ${accentBdr}`,
              letterSpacing: '0.03em',
            }}>
              Context router
            </span>
          </div>
          <p style={{ fontSize: '0.65rem', color: '#8c8ea6', letterSpacing: '-0.005em', lineHeight: 1.5 }}>
            Interprets your intent · Selects the right agent · Maintains planning context
          </p>
        </div>
      </div>

      {/* Routing tree SVG — 2 branches matching 2-column card grid */}
      <div style={{ margin: '-8px 0 -8px' }}>
        <svg
          viewBox="0 0 400 40"
          fill="none"
          preserveAspectRatio="none"
          style={{ width: '100%', height: '40px', display: 'block' }}
        >
          {/* Trunk from hub */}
          <line x1="200" y1="0" x2="200" y2="14"
            stroke={color} strokeOpacity="0.3" strokeWidth="1" />
          {/* Horizontal distribution bar */}
          <line x1="100" y1="14" x2="300" y2="14"
            stroke={color} strokeOpacity="0.2" strokeWidth="1" />
          {/* Left branch — aligns with col 1 centre at 25% */}
          <line x1="100" y1="14" x2="100" y2="30"
            stroke={color} strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
          {/* Right branch — aligns with col 2 centre at 75% */}
          <line x1="300" y1="14" x2="300" y2="30"
            stroke={color} strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
          {/* Endpoint arrowheads */}
          <path d="M97 30L100 37L103 30" stroke={color} strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M297 30L300 37L303 30" stroke={color} strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>

      {/* Agent cards — 2×2 grid */}
      <div className="grid grid-cols-2 gap-3">
        {AGENTS.map(({ name, role, desc, Icon }) => (
          <div
            key={name}
            style={{
              background: `radial-gradient(ellipse at 50% 0%, ${accentBg} 0%, transparent 55%), #1c1d28`,
              border: `1px solid #252636`,
              borderTop: `1px solid ${accentBdr}`,
              borderRadius: '8px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <IconTile Icon={Icon} color={color} accentBg={accentBg} accentBdr={accentBdr} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#ecedf4', letterSpacing: '-0.01em', marginBottom: '4px' }}>
                {name}
              </p>
              <p style={{ fontSize: '0.65rem', color: '#8c8ea6', letterSpacing: '-0.005em', lineHeight: 1.55 }}>
                {desc}
              </p>
            </div>
            <span style={{
              display: 'inline-flex', alignItems: 'center',
              padding: '2px 8px', borderRadius: '4px',
              background: '#1a1b23', border: '1px solid #252636',
              fontSize: '0.6rem', color: '#585a70', letterSpacing: '-0.005em',
              alignSelf: 'flex-start',
            }}>
              {role}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
