import { useState } from 'react'
import { motion } from 'framer-motion'
import Logo from './Logo'

const tabs = [
  { label: 'Work',    id: 'work' },
  { label: 'About',   id: 'about' },
  { label: 'Contact', id: 'contact' },
]

export default function Nav({ activeTab, onTabChange, onLogoClick }) {
  const [hoveredTab, setHoveredTab] = useState(null)
  const [linkedInHovered, setLinkedInHovered] = useState(false)
  const [logoHovered, setLogoHovered] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: 'rgba(11, 12, 19, 0.72)',
        backdropFilter: 'blur(14px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.4)',
        borderBottom: '1px solid #252636',
      }}
    >
      <div
        className="mx-auto px-6 md:px-10 h-16 flex items-center justify-between"
        style={{ maxWidth: '1200px' }}
      >
        {/* Logo + title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onLogoClick}
            onMouseEnter={() => setLogoHovered(true)}
            onMouseLeave={() => setLogoHovered(false)}
            aria-label="Ed Green — home"
            style={{
              color: logoHovered ? '#7dd4ac' : '#52b88c',
              transition: 'color 0.2s ease',
            }}
          >
            <Logo height={22} variant="brand" />
          </button>
          <div aria-hidden className="divider-v" />
          <span style={{ fontSize: '0.8rem', color: '#6b6d85', letterSpacing: '-0.01em', fontWeight: 400 }}>
            Senior Product Designer
          </span>
        </div>

        {/* Tabs + LinkedIn */}
        <nav className="flex items-center gap-1" aria-label="Primary">
          {tabs.map(({ label, id }) => {
            const isActive  = activeTab === id
            const isHovered = hoveredTab === id

            return (
              <button
                key={id}
                onClick={() => onTabChange(id)}
                onMouseEnter={() => setHoveredTab(id)}
                onMouseLeave={() => setHoveredTab(null)}
                style={{
                  fontSize: '0.875rem',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  letterSpacing: '-0.01em',
                  cursor: 'pointer',
                  color: isActive || isHovered ? '#ecedf4' : '#8c8ea6',
                  backgroundColor: isActive
                    ? '#1d1e27'
                    : isHovered
                    ? '#17181f'
                    : 'transparent',
                  border: isActive
                    ? '1px solid #353648'
                    : '1px solid transparent',
                  transition: 'color 0.18s ease, background-color 0.18s ease, border-color 0.18s ease',
                }}
              >
                {label}
              </button>
            )
          })}
          <div aria-hidden className="divider-v" style={{ margin: '0 6px' }} />
          <a
            href="https://www.linkedin.com/in/edward-green-161955a6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            onMouseEnter={() => setLinkedInHovered(true)}
            onMouseLeave={() => setLinkedInHovered(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              color: linkedInHovered ? '#ecedf4' : '#8c8ea6',
              backgroundColor: linkedInHovered ? '#17181f' : 'transparent',
              border: '1px solid transparent',
              transition: 'color 0.18s ease, background-color 0.18s ease, border-color 0.18s ease',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M19 0H5C2.239 0 0 2.239 0 5V19C0 21.761 2.239 24 5 24H19C21.762 24 24 21.761 24 19V5C24 2.239 21.762 0 19 0ZM8 19H5V8H8V19ZM6.5 6.732C5.534 6.732 4.75 5.942 4.75 4.968C4.75 3.994 5.534 3.204 6.5 3.204C7.466 3.204 8.25 3.994 8.25 4.968C8.25 5.942 7.467 6.732 6.5 6.732ZM20 19H17V13.396C17 10.028 13 10.283 13 13.396V19H10V8H13V9.765C14.396 7.179 20 6.988 20 12.241V19Z" fill="currentColor"/>
            </svg>
          </a>
        </nav>
      </div>
    </motion.header>
  )
}
