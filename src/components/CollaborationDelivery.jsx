import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/*
  All illustrations share viewBox="0 0 200 124".
  Grid illustrations use two non-overlapping zones:
    Popover y=6–48  |  gap y=48–54  |  Grid y=54–118
  clipPath used everywhere to respect rounded corners.
*/

/* ── Speech-bubble icon ───────────────────────────────────────────────────── */
// Native unit bounding box: 16 wide × 14 tall (body 16×10, tail tip at y=14).
// Use transform translate+scale to place it; vectorEffect keeps stroke at 1px.
function BubbleIcon({ x = 0, y = 0, scale = 1, color }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path
        d="M3 0H13Q16 0 16 3V7Q16 10 13 10H8L3 14L6 10H3Q0 10 0 7V3Q0 0 3 0Z"
        fill={color} fillOpacity="0.14"
        stroke={color} strokeWidth="1" strokeOpacity="0.6"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Two text-line placeholders inside bubble body */}
      <rect x="3"  y="3.5" width="10" height="1.5" rx="0.75" fill={color} fillOpacity="0.75" />
      <rect x="3"  y="6.5" width="7"  height="1.5" rx="0.75" fill={color} fillOpacity="0.5"  />
    </g>
  )
}

/* ── 1. Card commenting ───────────────────────────────────────────────────── */
// Card: x=20, y=8, w=160, h=108   right=180 bottom=116
// Header: y=8–32  Body: y=32–116
// Bubble: x=140, y=56, scale=1 → body x=140–156 y=56–66, tail y=70
//   content rows max right: 32+84=116 → gap to bubble: 24px  ✓
//   bubble right 156 < card right 180 ✓  bottom 70 < thread divider 91 ✓
function CardCommenting({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      <defs>
        <clipPath id="cd-card">
          <rect x="20" y="8" width="160" height="108" rx="8" />
        </clipPath>
      </defs>

      <rect x="20" y="8" width="160" height="108" rx="8"
        fill="#1c1d28" stroke="#252636" strokeWidth="1" />

      <g clipPath="url(#cd-card)">
        {/* Header */}
        <rect x="20" y="8" width="160" height="24" fill="#20212e" />
        <rect x="32" y="17.5" width="56" height="5" rx="2" fill="#353648" />
        {/* Three small action dots right of header */}
        <circle cx="158" cy="20" r="2.5" fill="#2a2b3a" />
        <circle cx="165" cy="20" r="2.5" fill="#2a2b3a" />
        <circle cx="172" cy="20" r="2.5" fill="#2a2b3a" />

        {/* Body content rows */}
        <rect x="32" y="44" width="84" height="4" rx="2" fill="#2a2b3a" />
        <rect x="32" y="55" width="62" height="4" rx="2" fill="#2a2b3a" />
        <rect x="32" y="66" width="72" height="4" rx="2" fill="#2a2b3a" />
        <rect x="32" y="77" width="50" height="4" rx="2" fill="#2a2b3a" />

        {/* Comment speech bubble — right side of card body, clear of content rows */}
        <BubbleIcon x={140} y={56} scale={1} color={color} />

        {/* Thread section */}
        <line x1="20" y1="91" x2="180" y2="91" stroke="#1e1f2c" strokeWidth="1" />
        <circle cx="36" cy="102" r="6"
          fill={color} fillOpacity="0.15" stroke={color} strokeWidth="0.75" strokeOpacity="0.45" />
        <circle cx="48" cy="102" r="6"
          fill="#1e1f2c" stroke="#252636" strokeWidth="0.75" />
        <rect x="60" y="98.5" width="64" height="3.5" rx="1.5" fill="#2a2b3a" />
        <rect x="60" y="104"  width="44" height="3"   rx="1.5" fill="#22232f" />
      </g>
    </svg>
  )
}

/* ── 2. Page comment summary ──────────────────────────────────────────────── */
// Frame: x=10, y=6, w=180, h=112   right=190  bottom=118
// Chip: x=142–184, y=10–26
//   Bubble inside: x=146, y=12, scale=0.7 → body x=146–157.2 y=12–19, tail y=21.8
//   Count dot: cx=171, cy=18, r=5.5   left=165.5 > bubble right 157.2  gap 8.3px ✓
// Content rows max right: 22+118=140. Markers cx=176. Gap: 36px ✓
function PageSummary({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      <defs>
        <clipPath id="cd-page">
          <rect x="10" y="6" width="180" height="112" rx="8" />
        </clipPath>
      </defs>

      <rect x="10" y="6" width="180" height="112" rx="8"
        fill="#1c1d28" stroke="#252636" strokeWidth="1" />

      <g clipPath="url(#cd-page)">
        {/* Nav bar */}
        <rect x="10" y="6" width="180" height="24" fill="#20212e" />
        <rect x="22" y="15.5" width="54" height="5" rx="2" fill="#353648" />

        {/* Comment count chip */}
        <rect x="142" y="10" width="42" height="16" rx="5"
          fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1" strokeOpacity="0.4" />
        {/* Speech bubble icon left of chip, scale=0.7: body 11.2×7, tail→9.8 total */}
        <BubbleIcon x={146} y={12} scale={0.7} color={color} />
        {/* Count badge: cx=171, cy=18. Left=165.5, right=176.5, chip right=184 ✓ */}
        <circle cx="171" cy="18" r="5.5" fill={color} fillOpacity="0.65" />

        {/* Content rows */}
        <rect x="22" y="42" width="118" height="4" rx="2" fill="#22232f" />
        <rect x="22" y="53" width="88"  height="4" rx="2" fill="#22232f" />
        <rect x="22" y="64" width="102" height="4" rx="2" fill="#22232f" />
        <rect x="22" y="75" width="66"  height="4" rx="2" fill="#22232f" />
        <rect x="22" y="86" width="80"  height="4" rx="2" fill="#22232f" />

        {/* Comment markers — aligned with first, second, fifth row centres */}
        <circle cx="176" cy="44" r="4"
          fill={color} fillOpacity="0.22" stroke={color} strokeWidth="0.75" strokeOpacity="0.55" />
        <circle cx="176" cy="55" r="4"
          fill={color} fillOpacity="0.22" stroke={color} strokeWidth="0.75" strokeOpacity="0.55" />
        <circle cx="176" cy="88" r="4"
          fill={color} fillOpacity="0.1"  stroke={color} strokeWidth="0.75" strokeOpacity="0.3"  />
      </g>
    </svg>
  )
}

/* ── Shared comment popover ───────────────────────────────────────────────── */
// Popover: x=26, y=6, w=148, h=42, rx=6   right=174  bottom=48
// Avatar: cx=44, cy=23, r=7.5   right=51.5
// Name:   x=58, y=17,  w=42 → right=100      gap from avatar: 6.5px ✓
// Time:   x=58, y=24.5 w=28
// Context tag (when shown): x=108, y=14, w=54 → right=162   gap from name: 8px ✓
//   tag left 108 > name right 100 ✓
// Bubble (when shown, !contextTag): x=152, y=8, scale=0.65 → body x=152–162.4 y=8–14.5
//   bubble left 152 > name right 100 ✓   bubble right 162.4 < popover right 174 ✓
// Comment lines: x=38, y=34 w=114 right=152  — below all header content ✓
function CommentPopover({ color, contextTag = false }) {
  return (
    <>
      {/* Popover body */}
      <rect x="26" y="6" width="148" height="42" rx="6"
        fill="#1c1d28" stroke={color} strokeWidth="1" strokeOpacity="0.4" />

      {/* Avatar */}
      <circle cx="44" cy="23" r="7.5"
        fill={color} fillOpacity="0.12" stroke={color} strokeWidth="0.75" strokeOpacity="0.45" />

      {/* Name + timestamp */}
      <rect x="58" y="17"   width="42" height="4.5" rx="2"   fill="#353648" />
      <rect x="58" y="24.5" width="28" height="3.5" rx="1.5" fill="#2a2b3a" />

      {/* Context tag — only in DataPointContext */}
      {contextTag && (
        <g>
          <rect x="108" y="14" width="54" height="18" rx="4"
            fill={color} fillOpacity="0.08" stroke={color} strokeWidth="0.75" strokeOpacity="0.35" />
          <rect x="114" y="19"   width="34" height="3"   rx="1.5" fill={color} fillOpacity="0.4" />
          <rect x="114" y="24"   width="22" height="2.5" rx="1"   fill={color} fillOpacity="0.25" />
        </g>
      )}

      {/* Speech bubble icon top-right — only when no context tag occupying that space */}
      {!contextTag && (
        <BubbleIcon x={152} y={8} scale={0.65} color={color} />
      )}

      {/* Comment text lines */}
      <rect x="38" y="34"   width="114" height="3.5" rx="1.5" fill="#2a2b3a" />
      <rect x="38" y="39.5" width="82"  height="3.5" rx="1.5" fill="#22232f" />
    </>
  )
}

/* ── Shared grid base ─────────────────────────────────────────────────────── */
// Grid outer: x=14, y=54, w=172, h=64, rx=6   right=186  bottom=118
// Header row: y=54–72 (h=18)
// Row 1:      y=72–95 (h=23)   row centre y=83.5
// Row 2:      y=95–118 (h=23)  row centre y=106.5
// Col 1: x=14–70   Col 2: x=70–128   Col 3: x=128–186
// Vertical dividers:   x=70, x=128
// Horizontal dividers: y=72, y=95
function GridBase({ color, highlightRow, children }) {
  const cellY = highlightRow === 1 ? 72 : 95
  return (
    <>
      <rect x="14" y="54" width="172" height="64" rx="6"
        fill="#1c1d28" stroke="#252636" strokeWidth="1" />

      <g clipPath={`url(#cd-grid-${highlightRow})`}>
        {/* Header fill */}
        <rect x="14" y="54" width="172" height="18" fill="#20212e" />

        {/* Column header stubs — centred at y=63 (54+18/2) */}
        <rect x="22"  y="61" width="34" height="4" rx="2" fill="#2e2f40" />
        <rect x="78"  y="61" width="28" height="4" rx="2" fill="#2e2f40" />
        <rect x="136" y="61" width="22" height="4" rx="2" fill="#2e2f40" />

        {/* Vertical dividers */}
        <line x1="70"  y1="54" x2="70"  y2="118" stroke="#252636" strokeWidth="1" />
        <line x1="128" y1="54" x2="128" y2="118" stroke="#252636" strokeWidth="1" />

        {/* Horizontal dividers */}
        <line x1="14" y1="72" x2="186" y2="72" stroke="#252636" strokeWidth="1" />
        <line x1="14" y1="95" x2="186" y2="95" stroke="#252636" strokeWidth="1" />

        {/* Highlighted cell */}
        <rect x="70" y={cellY} width="58" height="23"
          fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1" strokeOpacity="0.45" />

        {/* Row 1 data stubs — centre y=83.5, stubs at y=81.75 */}
        <rect x="22"  y="81.75" width="34" height="3.5" rx="1.5" fill="#2a2b3a" />
        {highlightRow !== 1 && (
          <rect x="78" y="81.75" width="26" height="3.5" rx="1.5" fill="#2a2b3a" />
        )}
        <rect x="136" y="81.75" width="24" height="3.5" rx="1.5" fill="#2a2b3a" />

        {/* Row 2 data stubs — centre y=106.5, stubs at y=104.75 */}
        <rect x="22"  y="104.75" width="30" height="3.5" rx="1.5" fill="#2a2b3a" />
        {highlightRow !== 2 && (
          <rect x="78" y="104.75" width="22" height="3.5" rx="1.5" fill="#2a2b3a" />
        )}
        <rect x="136" y="104.75" width="20" height="3.5" rx="1.5" fill="#2a2b3a" />

        {/* Caller-supplied highlighted cell content */}
        {children}
      </g>
    </>
  )
}

/* ── 3. Grid cell commenting ──────────────────────────────────────────────── */
// Highlighted cell: Col2 Row1  x=70–128 y=72–95
// Bubble: x=106, y=74, scale=0.72 → body x=106–117.5 y=74–81.2, tail y=84.1
//   cell right=128, gap from bubble right 117.5: 10.5px ✓
//   accent stub below bubble: y=83.5 (cell centre), stub y=81.75, h=3.5 → y=85.25
//   bubble tail bottom 84.1 vs stub top 81.75 → ≈ 2px gap ✓ (tail narrows to a point)
function GridCellCommenting({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      <defs>
        <clipPath id="cd-grid-1">
          <rect x="14" y="54" width="172" height="64" rx="6" />
        </clipPath>
      </defs>

      <CommentPopover color={color} contextTag={false} />

      <GridBase color={color} highlightRow={1}>
        {/* Comment speech bubble — top-right area of highlighted cell */}
        <BubbleIcon x={106} y={74} scale={0.72} color={color} />
        {/* Accent data stub below bubble, centred in cell row */}
        <rect x="78" y="83.5" width="24" height="3.5" rx="1.5"
          fill={color} fillOpacity="0.55" />
      </GridBase>
    </svg>
  )
}

/* ── 4. Data point context ────────────────────────────────────────────────── */
// Highlighted cell: Col2 Row2  x=70–128 y=95–118
// Data value "–14%" centred at cx=99 cy=106.5
// Bubble: x=112, y=97, scale=0.65 → body x=112–122.4 y=97–103.5, tail y=106.1
//   Text width at fontSize=9: ~24 units → right edge ≈ 99+12=111
//   Bubble left 112 > text right 111  gap ≈1px (different y zones: text centred lower) ✓
//   Bubble right 122.4 < cell right 128 ✓
function DataPointContext({ color }) {
  return (
    <svg width="100%" viewBox="0 0 200 124" fill="none">
      <defs>
        <clipPath id="cd-grid-2">
          <rect x="14" y="54" width="172" height="64" rx="6" />
        </clipPath>
      </defs>

      <CommentPopover color={color} contextTag={true} />

      <GridBase color={color} highlightRow={2}>
        {/* Data value — centred in highlighted cell (cx=99 = col2 centre) */}
        <text
          x="99" y="106.5"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="9"
          fontWeight="700"
          fill={color}
          fillOpacity="0.9"
        >–14%</text>
        {/* Speech bubble — top-right of cell. scale=0.6: body 9.6×6, right=123.4 < 128 ✓
            text right ≈ 99+12=111; bubble left=114 → 3px gap at body level ✓ */}
        <BubbleIcon x={114} y={97} scale={0.6} color={color} />
      </GridBase>
    </svg>
  )
}

/* ── Phase tiles ──────────────────────────────────────────────────────────── */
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
