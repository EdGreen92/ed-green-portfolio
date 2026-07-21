import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

const socials = [
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/edward-green-161955a6' },
]

export default function Contact({ standalone = false }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay, ease },
  })

  return (
    <section
      id="contact"
      className="px-6 md:px-10"
      style={{
        paddingTop: standalone ? 'clamp(2.5rem, 5vw, 5rem)' : 'clamp(5rem, 10vw, 9rem)',
        paddingBottom: 'clamp(5rem, 10vw, 9rem)',
        borderTop: standalone ? 'none' : '1px solid #252636',
      }}
    >
      <div className="mx-auto" ref={ref} style={{ maxWidth: '1200px' }}>
        {/* Section label */}
        <motion.p
          {...reveal(0)}
          className="text-xs font-medium uppercase text-muted mb-10"
          style={{ letterSpacing: '0.08em' }}
        >
          Contact
        </motion.p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          {/* Heading + body */}
          <div>
            <motion.h2
              {...reveal(0.06)}
              className="text-primary mb-5"
              style={{
                fontFamily: "'Fraunces', serif",
                fontOpticalSizing: 'auto',
                fontWeight: 500,
                fontStyle: 'normal',
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                letterSpacing: '-0.01em',
                lineHeight: 1.05,
                maxWidth: '14ch',
              }}
            >
              Let's work together.
            </motion.h2>

            <motion.p
              {...reveal(0.12)}
              className="text-base"
              style={{ color: '#8c8ea6', maxWidth: '42ch', lineHeight: 1.65 }}
            >
              Open to full-time opportunities. I like getting close to
              customers, understanding real problems, and designing solutions
              that hold up. Keeping a close eye on how AI is shaping the
              way we work and design.
            </motion.p>

            {/* Email */}
            <motion.div
              {...reveal(0.18)}
              className="mt-8"
            >
              <a
                href="mailto:edward.w.l_green@hotmail.com"
                className="group inline-flex items-center gap-2 font-medium"
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                  color: '#ecedf4',
                  letterSpacing: '-0.015em',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#f8f9fd' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#ecedf4' }}
              >
                edward.w.l_green@hotmail.com
                <span
                  style={{
                    display: 'inline-block',
                    transition: 'transform 0.2s ease',
                  }}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>
            </motion.div>
          </div>

          {/* Socials */}
          <motion.div
            {...reveal(0.22)}
            className="flex flex-row lg:flex-col items-start lg:items-end gap-4 lg:gap-3 pb-1"
          >
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-secondary hover:text-primary transition-colors duration-200"
                style={{ letterSpacing: '-0.01em' }}
              >
                {s.label} ↗
              </a>
            ))}
            <a
              href="tel:+447533976830"
              className="text-sm text-secondary hover:text-primary transition-colors duration-200"
              style={{ letterSpacing: '-0.01em' }}
            >
              (+44) 07533 976830
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
