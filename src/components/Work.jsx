import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { projects } from '../data/projects'
import WorkItem from './WorkItem'

export default function Work() {
  const headerRef = useRef(null)
  const sectionRef = useRef(null)
  const isInView = useInView(headerRef, { once: true, amount: 0.5 })
  const listInView = useInView(sectionRef, { once: true, amount: 0.05 })

  return (
    <section
      id="work"
      className="px-6 md:px-10"
      style={{
        paddingTop: 'clamp(5rem, 10vw, 9rem)',
        paddingBottom: 'clamp(5rem, 10vw, 9rem)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between pb-8 mb-0"
          style={{ borderBottom: '1px solid #252636' }}
        >
          <div>
            <p
              className="text-xs font-medium uppercase text-muted mb-2"
              style={{ letterSpacing: '0.08em' }}
            >
              Selected Work
            </p>
            <h2
              className="text-primary font-bold"
              style={{
                fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Projects
            </h2>
          </div>
          <span
            className="text-sm text-muted pb-1"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            2023 — 2024
          </span>
        </motion.div>

        {/* Project rows */}
        <div ref={sectionRef}>
          {projects.map((project, i) => (
            <WorkItem key={project.id} project={project} index={i} listInView={listInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
