import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

const CHANNELS = ['In-app', 'Email', 'Slack', 'Teams']

function IconComment({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M2 3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6l-4 3V3Z"
        stroke={color} strokeWidth="1.25" strokeLinejoin="round" />
      <line x1="5" y1="6.5" x2="13" y2="6.5" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
      <line x1="5" y1="9.5" x2="10" y2="9.5" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

function IconBell({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 2a5 5 0 0 1 5 5v3l1.5 2H2.5L4 10V7a5 5 0 0 1 5-5Z"
        stroke={color} strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M7 14.5a2 2 0 0 0 4 0" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

function IconArrowDown() {
  return (
    <svg width="10" height="24" viewBox="0 0 10 24" fill="none">
      <line x1="5" y1="0" x2="5" y2="18" stroke="#353648" strokeWidth="1" strokeLinecap="round" />
      <polyline points="2,15 5,19 8,15" stroke="#353648" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const DS_COMPONENTS = [
  {
    name: 'Commenting',
    sub: 'Thread · Reply · Mention · Resolve',
    Icon: IconComment,
  },
  {
    name: 'Notifications',
    sub: 'Centre · Badge · Toast · Preferences',
    Icon: IconBell,
  },
]

export default function CollaborationDesign({ swatch }) {
  const accentBg   = 'rgba(167,139,250,0.07)'
  const accentBdr  = 'rgba(167,139,250,0.2)'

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

        {/* ── Kentico ── */}
        <div
          style={{
            flex: '1 1 0',
            minWidth: 0,
            padding: 'clamp(1.25rem, 3vw, 1.75rem)',
            borderBottom: '1px solid #1e1f2c',
          }}
          className="md:border-b-0 md:border-r md:border-r-[#1e1f2c]"
        >
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            background: accentBg, border: `1px solid ${accentBdr}`,
            borderRadius: '6px', padding: '3px 9px', marginBottom: '14px',
          }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 600, color: swatch.color, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              Kentico CMS
            </span>
          </div>

          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ecedf4', marginBottom: '6px', letterSpacing: '-0.01em' }}>
            Consistent notification content
          </p>
          <p style={{ fontSize: '0.75rem', color: '#8c8ea6', lineHeight: 1.65, letterSpacing: '-0.005em', marginBottom: '24px' }}>
            Kentico CMS was used to manage all notification message content, ensuring brand-consistent copy across every channel and touchpoint.
          </p>

          {/* Flow: source → channels */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}>
            {/* Source node */}
            <div style={{
              background: `radial-gradient(ellipse at 50% 0%, ${accentBg} 0%, transparent 70%), #1c1d28`,
              border: `1px solid ${accentBdr}`,
              borderTop: `1px solid rgba(167,139,250,0.35)`,
              borderRadius: '8px',
              padding: '8px 20px',
              textAlign: 'center',
            }}>
              <p style={{ fontSize: '0.7rem', fontWeight: 600, color: swatch.color, letterSpacing: '-0.005em' }}>Content source</p>
              <p style={{ fontSize: '0.625rem', color: '#585a70', marginTop: '2px' }}>Kentico CMS</p>
            </div>

            <IconArrowDown />

            {/* Channel pills */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {CHANNELS.map(ch => (
                <div
                  key={ch}
                  style={{
                    background: '#1c1d28',
                    border: '1px solid #252636',
                    borderRadius: '6px',
                    padding: '5px 10px',
                  }}
                >
                  <p style={{ fontSize: '0.625rem', fontWeight: 500, color: '#7c7e97', letterSpacing: '-0.005em' }}>{ch}</p>
                </div>
              ))}
            </div>

            {/* Consistency callout */}
            <div style={{
              marginTop: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: accentBg,
              border: `1px solid ${accentBdr}`,
              borderRadius: '6px',
              padding: '6px 12px',
            }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <circle cx="5" cy="5" r="4" stroke={swatch.color} strokeWidth="1" opacity="0.6" />
                <path d="M3 5l1.5 1.5L7 3.5" stroke={swatch.color} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
              </svg>
              <p style={{ fontSize: '0.65rem', color: swatch.color, opacity: 0.75, letterSpacing: '-0.005em' }}>
                Single source of truth for all copy
              </p>
            </div>
          </div>
        </div>

        {/* ── Palette DS ── */}
        <div
          style={{
            flex: '1 1 0',
            minWidth: 0,
            padding: 'clamp(1.25rem, 3vw, 1.75rem)',
          }}
        >
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            background: accentBg, border: `1px solid ${accentBdr}`,
            borderRadius: '6px', padding: '3px 9px', marginBottom: '14px',
          }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 600, color: swatch.color, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              Palette DS
            </span>
          </div>

          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ecedf4', marginBottom: '6px', letterSpacing: '-0.01em' }}>
            Design system contributions
          </p>
          <p style={{ fontSize: '0.75rem', color: '#8c8ea6', lineHeight: 1.65, letterSpacing: '-0.005em', marginBottom: '24px' }}>
            New components for commenting and notifications were contributed back to the Palette design system, extending it for future teams.
          </p>

          {/* Component tiles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {DS_COMPONENTS.map(({ name, sub, Icon }) => (
              <div
                key={name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  background: `radial-gradient(ellipse at 15% 50%, ${accentBg} 0%, transparent 70%), #1c1d28`,
                  border: '1px solid #252636',
                  borderLeft: `1px solid rgba(167,139,250,0.25)`,
                  borderRadius: '8px',
                  padding: '12px 14px',
                }}
              >
                <div style={{
                  width: '34px', height: '34px', flexShrink: 0,
                  borderRadius: '8px',
                  background: accentBg,
                  border: `1px solid ${accentBdr}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon color={swatch.color} />
                </div>
                <div>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#ecedf4', letterSpacing: '-0.01em', marginBottom: '3px' }}>
                    {name}
                  </p>
                  <p style={{ fontSize: '0.65rem', color: '#585a70', letterSpacing: '-0.005em' }}>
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
