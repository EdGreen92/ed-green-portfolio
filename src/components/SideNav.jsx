import { useState } from 'react'

/**
 * items: [{ id, label, number?, subItems?: [{ id, label }] }]
 * heading: string — section label above the nav
 * ariaLabel: string — accessible name for the <nav>
 * activeId: string
 * onSelect: (id: string) => void
 */
export default function SideNav({ items, heading, ariaLabel, activeId, onSelect }) {
  const [hoveredId, setHoveredId] = useState(null)

  const navItems = items.map(({ id, label, number, subItems }) => {
    const hasActiveChild = subItems?.some(si => si.id === activeId) ?? false
    const isActive  = activeId === id && !hasActiveChild
    const isHovered = hoveredId === id

    return (
      <div key={id}>
        <button
          onClick={() => onSelect(id)}
          onMouseEnter={() => setHoveredId(id)}
          onMouseLeave={() => setHoveredId(null)}
          className="flex items-center gap-3 w-full text-left rounded-md"
          style={{
            padding: '7px 10px',
            backgroundColor: isActive ? '#1d1e27' : isHovered ? '#17181f' : 'transparent',
            border: isActive ? '1px solid #353648' : '1px solid transparent',
            cursor: 'pointer',
            transition: 'color 0.18s ease, background-color 0.18s ease',
          }}
        >
          {number && (
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 500,
                color: isActive ? '#50516a' : '#353648',
                fontVariantNumeric: 'tabular-nums',
                flexShrink: 0,
                lineHeight: 1,
              }}
            >
              {number}
            </span>
          )}
          <span
            style={{
              fontSize: '0.875rem',
              letterSpacing: '-0.01em',
              fontWeight: isActive ? 500 : 400,
              color: isActive || isHovered ? '#ecedf4' : '#8c8ea6',
            }}
          >
            {label}
          </span>
        </button>

        {subItems?.length > 0 && (
          <div
            className="flex flex-col gap-0.5 mt-0.5"
            style={{ paddingLeft: '28px' }}
          >
            {subItems.map(si => {
              const isSubActive  = activeId === si.id
              const isSubHovered = hoveredId === si.id
              return (
                <button
                  key={si.id}
                  onClick={() => onSelect(si.id)}
                  onMouseEnter={() => setHoveredId(si.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="flex items-center w-full text-left rounded-md"
                  style={{
                    padding: '5px 10px',
                    backgroundColor: isSubActive ? '#1d1e27' : isSubHovered ? '#17181f' : 'transparent',
                    border: isSubActive ? '1px solid #353648' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'color 0.18s ease, background-color 0.18s ease',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      letterSpacing: '-0.01em',
                      fontWeight: isSubActive ? 500 : 400,
                      color: isSubActive || isSubHovered ? '#ecedf4' : '#6b6d85',
                    }}
                  >
                    {si.label}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    )
  })

  const mobileItems = items.flatMap(({ id, label, number, subItems }) => {
    const parentBtn = (
      <button
        key={id}
        onClick={() => onSelect(id)}
        onMouseEnter={() => setHoveredId(id)}
        onMouseLeave={() => setHoveredId(null)}
        className="flex items-center gap-2 rounded-md"
        style={{
          padding: '5px 10px',
          backgroundColor: activeId === id ? '#1d1e27' : hoveredId === id ? '#17181f' : 'transparent',
          border: activeId === id ? '1px solid #353648' : '1px solid transparent',
          color: activeId === id || hoveredId === id ? '#ecedf4' : '#8c8ea6',
          fontSize: '0.8125rem',
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
          cursor: 'pointer',
          transition: 'color 0.18s ease, background-color 0.18s ease',
        }}
      >
        {number && (
          <span style={{ color: '#353648', fontSize: '0.65rem', fontVariantNumeric: 'tabular-nums' }}>
            {number}
          </span>
        )}
        {label}
      </button>
    )

    if (!subItems?.length) return [parentBtn]

    return [
      parentBtn,
      ...subItems.map(si => (
        <button
          key={si.id}
          onClick={() => onSelect(si.id)}
          onMouseEnter={() => setHoveredId(si.id)}
          onMouseLeave={() => setHoveredId(null)}
          className="flex items-center gap-1.5 rounded-md"
          style={{
            padding: '5px 10px',
            backgroundColor: activeId === si.id ? '#1d1e27' : hoveredId === si.id ? '#17181f' : 'transparent',
            border: activeId === si.id ? '1px solid #353648' : '1px solid transparent',
            color: activeId === si.id || hoveredId === si.id ? '#ecedf4' : '#6b6d85',
            fontSize: '0.75rem',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            transition: 'color 0.18s ease, background-color 0.18s ease',
          }}
        >
          <span style={{ color: '#353648', fontSize: '0.55rem' }}>└</span>
          {si.label}
        </button>
      )),
    ]
  })

  return (
    <>
      {/* Desktop: sticky left column */}
      <aside
        className="hidden lg:flex flex-col flex-shrink-0"
        style={{
          width: '200px',
          position: 'sticky',
          top: '88px',
          height: 'fit-content',
          alignSelf: 'flex-start',
        }}
      >
        <p
          className="text-xs font-medium uppercase text-muted mb-5"
          style={{ letterSpacing: '0.08em' }}
        >
          {heading}
        </p>
        <nav className="flex flex-col gap-1" aria-label={ariaLabel}>
          {navItems}
        </nav>
      </aside>

      {/* Mobile: fixed horizontal strip below global nav */}
      <div
        className="lg:hidden fixed left-0 right-0 z-40 overflow-x-auto"
        style={{
          top: '64px',
          background: 'rgba(11, 12, 19, 0.94)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid #252636',
        }}
      >
        <nav
          className="flex items-center gap-2 px-6 py-3"
          style={{ minWidth: 'max-content' }}
          aria-label={ariaLabel}
        >
          {mobileItems}
        </nav>
      </div>
    </>
  )
}
