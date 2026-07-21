import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/* ── 1. Card commenting ─────────────────────────────────────────────────────── */
function CardCommenting({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      {/* Card */}
      <rect x="20" y="12" width="160" height="100" rx="8"
        fill="#1c1d28" stroke="#252636" strokeWidth="1" />

      {/* Content stubs */}
      <rect x="34" y="30" width="70" height="3.5" rx="1.5" fill="#2a2b3a" />
      <rect x="34" y="40" width="54" height="3.5" rx="1.5" fill="#2a2b3a" />
      <rect x="34" y="50" width="62" height="3.5" rx="1.5" fill="#2a2b3a" />
      <rect x="34" y="60" width="42" height="3.5" rx="1.5" fill="#2a2b3a" />

      {/* Comment bubble + tail — single path so there's no stroke seam at the junction */}
      <path
        d="M114 58 L164 58 A6 6 0 0 1 170 64 L170 94 A6 6 0 0 1 164 100 L132 100 L122 110 L118 100 L114 100 A6 6 0 0 1 108 94 L108 64 A6 6 0 0 1 114 58 Z"
        fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1" strokeOpacity="0.5"
        strokeLinejoin="round"
      />

      {/* Avatar */}
      <circle cx="120" cy="70" r="5"
        fill={color} fillOpacity="0.2" stroke={color} strokeWidth="0.75" strokeOpacity="0.5" />

      {/* Name + timestamp */}
      <rect x="130" y="67" width="32" height="3.5" rx="1.5" fill={color} fillOpacity="0.45" />
      <rect x="130" y="73" width="22" height="3"   rx="1.5" fill="#353648" />

      {/* Comment text lines */}
      <rect x="112" y="85" width="52" height="3" rx="1.5" fill="#353648" />
      <rect x="112" y="91" width="38" height="3" rx="1.5" fill="#2a2b3a" />
    </svg>
  )
}

/* ── 2. Page comment summary ────────────────────────────────────────────────── */
function PageSummary({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      <defs>
        <clipPath id="scd-page">
          <rect x="16" y="8" width="168" height="108" rx="8" />
        </clipPath>
      </defs>

      <rect x="16" y="8" width="168" height="108" rx="8"
        fill="#1c1d28" stroke="#252636" strokeWidth="1" />

      <g clipPath="url(#scd-page)">
        {/* Top bar */}
        <rect x="16" y="8" width="168" height="22" fill="#20212e" />
        <rect x="28" y="15.5" width="48" height="4" rx="1.5" fill="#353648" />

        {/* Comment count chip */}
        <rect x="142" y="11" width="30" height="14" rx="7"
          fill={color} fillOpacity="0.12" stroke={color} strokeWidth="0.75" strokeOpacity="0.5" />
        <circle cx="152" cy="18" r="3.5" fill={color} fillOpacity="0.55" />
        <rect x="158" y="16.5" width="8" height="3" rx="1" fill={color} fillOpacity="0.45" />

        {/* Content lines */}
        <rect x="28" y="38" width="108" height="3.5" rx="1.5" fill="#22232f" />
        <rect x="28" y="48" width="84"  height="3.5" rx="1.5" fill="#22232f" />
        <rect x="28" y="58" width="96"  height="3.5" rx="1.5" fill="#22232f" />
        <rect x="28" y="68" width="68"  height="3.5" rx="1.5" fill="#22232f" />
        <rect x="28" y="78" width="80"  height="3.5" rx="1.5" fill="#22232f" />

        {/* Thread connecting the markers */}
        <line x1="163" y1="39.75" x2="163" y2="79.75"
          stroke={color} strokeWidth="0.75" strokeOpacity="0.15" />

        {/* Comment markers — lines 1, 3, 5 → 20 px equal spacing */}
        {[39.75, 59.75, 79.75].map((cy, i) => (
          <g key={cy}>
            <circle cx="163" cy={cy} r="6"
              fill={color} fillOpacity={i < 2 ? 0.2 : 0.08}
              stroke={color} strokeWidth="0.75" strokeOpacity={i < 2 ? 0.55 : 0.25} />
            {/* Inner text stubs suggest comment content */}
            <rect x="159" y={cy - 1.25} width="8" height="1.5" rx="0.75"
              fill={color} fillOpacity={i < 2 ? 0.6 : 0.25} />
            <rect x="160.5" y={cy + 1.25} width="5" height="1.5" rx="0.75"
              fill={color} fillOpacity={i < 2 ? 0.4 : 0.15} />
          </g>
        ))}
      </g>
    </svg>
  )
}

/* ── 3. Grid cell commenting ────────────────────────────────────────────────── */
function GridCellCommenting({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      <defs>
        <clipPath id="scd-grid">
          <rect x="10" y="12" width="180" height="100" rx="6" />
        </clipPath>
      </defs>

      <rect x="10" y="12" width="180" height="100" rx="6"
        fill="#1c1d28" stroke="#252636" strokeWidth="1" />

      <g clipPath="url(#scd-grid)">
        {/* Header row */}
        <rect x="10" y="12" width="180" height="20" fill="#20212e" />
        <rect x="18"  y="19.5" width="34" height="3.5" rx="1.5" fill="#2e2f40" />
        <rect x="80"  y="19.5" width="28" height="3.5" rx="1.5" fill="#2e2f40" />
        <rect x="140" y="19.5" width="26" height="3.5" rx="1.5" fill="#2e2f40" />

        {/* Vertical dividers — cols at x=70 and x=130 */}
        <line x1="70"  y1="12" x2="70"  y2="112" stroke="#252636" strokeWidth="1" />
        <line x1="130" y1="12" x2="130" y2="112" stroke="#252636" strokeWidth="1" />

        {/* Horizontal dividers */}
        <line x1="10" y1="32" x2="190" y2="32" stroke="#252636" strokeWidth="1" />
        <line x1="10" y1="72" x2="190" y2="72" stroke="#252636" strokeWidth="1" />

        {/* Highlighted cell: Col 2, Row 1 */}
        <rect x="70" y="32" width="60" height="40"
          fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1" strokeOpacity="0.45" />

        {/* Row 1 data stubs (non-highlighted cells) */}
        <rect x="18"  y="50.5" width="34" height="3.5" rx="1.5" fill="#2a2b3a" />
        <rect x="138" y="50.5" width="34" height="3.5" rx="1.5" fill="#2a2b3a" />

        {/* Comment bubble inside highlighted cell */}
        <rect x="77" y="39" width="46" height="24" rx="4"
          fill={color} fillOpacity="0.18" stroke={color} strokeWidth="0.75" strokeOpacity="0.65" />
        <circle cx="85" cy="49" r="4"
          fill={color} fillOpacity="0.3" stroke={color} strokeWidth="0.75" strokeOpacity="0.5" />
        <rect x="93" y="46.5" width="24" height="3"   rx="1.5" fill={color} fillOpacity="0.55" />
        <rect x="80" y="54"   width="36" height="3"   rx="1.5" fill={color} fillOpacity="0.35" />

        {/* Row 2 data stubs */}
        <rect x="18"  y="90" width="30" height="3.5" rx="1.5" fill="#2a2b3a" />
        <rect x="78"  y="90" width="22" height="3.5" rx="1.5" fill="#2a2b3a" />
        <rect x="138" y="90" width="32" height="3.5" rx="1.5" fill="#2a2b3a" />
      </g>
    </svg>
  )
}

/* ── 4. Data point context ──────────────────────────────────────────────────── */
function DataPointContext({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      {/* Featured value panel */}
      <rect x="52" y="8" width="96" height="54" rx="8"
        fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1" strokeOpacity="0.45" />

      {/* Context label tag */}
      <rect x="68" y="16" width="64" height="14" rx="3"
        fill={color} fillOpacity="0.15" stroke={color} strokeWidth="0.75" strokeOpacity="0.3" />
      <rect x="74" y="20.5" width="40" height="3" rx="1.5" fill={color} fillOpacity="0.45" />

      {/* Data value */}
      <text
        x="100" y="47"
        textAnchor="middle" dominantBaseline="middle"
        fontSize="16" fontWeight="700"
        fill={color} fillOpacity="0.9"
      >–14%</text>

      {/* Connector */}
      <line x1="100" y1="62" x2="100" y2="70" stroke="#252636" strokeWidth="1" />

      {/* Comment panel */}
      <rect x="14" y="70" width="172" height="48" rx="6"
        fill="#1c1d28" stroke="#252636" strokeWidth="1" />

      {/* Avatar */}
      <circle cx="32" cy="88" r="7"
        fill={color} fillOpacity="0.15" stroke={color} strokeWidth="0.75" strokeOpacity="0.45" />

      {/* Name + timestamp */}
      <rect x="46" y="83"  width="46" height="4"   rx="2"   fill="#353648" />
      <rect x="46" y="90"  width="28" height="3"   rx="1.5" fill="#2a2b3a" />

      {/* Context tag in comment panel */}
      <rect x="110" y="80" width="62" height="18" rx="4"
        fill={color} fillOpacity="0.1" stroke={color} strokeWidth="0.75" strokeOpacity="0.3" />
      <rect x="116" y="85"   width="40" height="3"   rx="1.5" fill={color} fillOpacity="0.4" />
      <rect x="116" y="90.5" width="26" height="2.5" rx="1"   fill={color} fillOpacity="0.25" />

      {/* Comment text lines */}
      <rect x="24" y="104" width="140" height="3" rx="1.5" fill="#353648" />
      <rect x="24" y="110" width="100" height="3" rx="1.5" fill="#2a2b3a" />
    </svg>
  )
}

/* ── Phase data ─────────────────────────────────────────────────────────────── */
const PHASE_1 = [
  {
    label: 'Card commenting',
    desc: 'Users comment directly on cards, keeping discussions attached to the relevant planning object.',
    Illustration: CardCommenting,
  },
  {
    label: 'Page comment summary',
    desc: 'A summary count surfaces all comments on a page, giving planners an at-a-glance view of activity.',
    Illustration: PageSummary,
  },
]

const PHASE_2 = [
  {
    label: 'Grid cell commenting',
    desc: 'Comments attach to individual cells within the planning grid, enabling precise, in-context discussion.',
    Illustration: GridCellCommenting,
  },
  {
    label: 'Data point context',
    desc: 'Comments are anchored to a specific value with full context — who said what, about which data point, and why.',
    Illustration: DataPointContext,
  },
]

function PhaseBlock({ phase, label, items, color, delay = 0 }) {
  const accentBg  = 'rgba(167,139,250,0.06)'
  const accentBdr = 'rgba(167,139,250,0.18)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease, delay }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          background: accentBg, border: `1px solid ${accentBdr}`,
          borderRadius: '6px', padding: '3px 10px',
        }}>
          <span style={{ fontSize: '0.6rem', fontWeight: 700, color, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {phase}
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#ecedf4', letterSpacing: '-0.01em' }}>
          {label}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map(({ label: title, desc, Illustration }, i) => (
          <div
            key={i}
            style={{
              background: '#1a1b26',
              border: '1px solid #252636',
              borderRadius: '10px',
              overflow: 'hidden',
            }}
          >
            <div style={{
              background: `radial-gradient(ellipse at 50% 0%, ${accentBg} 0%, transparent 70%), #17181f`,
              borderBottom: '1px solid #1e1f2c',
            }}>
              <Illustration color={color} />
            </div>
            <div style={{ padding: '12px 14px 14px' }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#ecedf4', letterSpacing: '-0.01em', marginBottom: '5px' }}>
                {title}
              </p>
              <p style={{ fontSize: '0.7rem', color: '#585a70', lineHeight: 1.6, letterSpacing: '-0.005em' }}>
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function CollaborationDelivery({ swatch }) {
  const color = swatch?.color ?? '#a78bfa'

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
      <PhaseBlock phase="Phase 1" label="Initial delivery" items={PHASE_1} color={color} delay={0} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '2px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
          <div style={{ width: '1px', height: '12px', background: '#252636' }} />
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1.5 7L6 11.5 10.5 7" stroke="#353648" strokeWidth="1.25"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span style={{ fontSize: '0.675rem', color: '#585a70', letterSpacing: '-0.005em' }}>
          Future phase · richer, more contextual experience
        </span>
      </div>

      <PhaseBlock phase="Phase 2" label="Future vision" items={PHASE_2} color={color} delay={0.1} />
    </motion.div>
  )
}
