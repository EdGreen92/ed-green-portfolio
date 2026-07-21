import { useState } from 'react'
import { motion } from 'framer-motion'

export default function WorkItem({ project, index, listInView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.a
      href={project.href || '#'}
      initial={{ opacity: 0, y: 28 }}
      animate={listInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="block border-b"
      style={{
        borderColor: '#252636',
        cursor: 'pointer',
      }}
      aria-label={`${project.title} — ${project.category}`}
    >
      {/* Row wrapper */}
      <div
        className="flex flex-col md:flex-row gap-8 md:gap-12 py-10 md:py-12 px-0 rounded-sm"
        style={{
          backgroundColor: hovered ? 'rgba(17, 18, 25, 0.55)' : 'transparent',
          transition: 'background-color 0.25s ease',
        }}
      >
        {/* Left: content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-5 mb-4">
            {/* Project number */}
            <span
              className="text-xs flex-shrink-0 mt-1"
              style={{ color: project.swatch.color, opacity: 0.6, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}
            >
              {project.number}
            </span>

            {/* Title + arrow */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-3 mb-2.5 flex-wrap">
                <h3
                  className="font-semibold text-2xl md:text-3xl"
                  style={{
                    color: hovered ? '#f8f9fd' : '#ecedf4',
                    letterSpacing: '-0.028em',
                    lineHeight: 1.15,
                    transition: 'color 0.2s ease',
                  }}
                >
                  {project.title}
                </h3>
                <motion.span
                  animate={{
                    x: hovered ? 6 : 0,
                    opacity: hovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="text-primary text-lg flex-shrink-0"
                  aria-hidden
                >
                  ↗
                </motion.span>
              </div>

              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: '#8c8ea6', maxWidth: '55ch' }}
              >
                {project.brief}
              </p>

              {/* Tags */}
              <div className="flex items-center gap-2 flex-wrap">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{
                      border: '1px solid #252636',
                      color: '#8c8ea6',
                      letterSpacing: '0.02em',
                      transition: 'border-color 0.2s ease',
                      borderColor: hovered ? '#353648' : '#252636',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: meta + swatch */}
        <div className="md:w-56 lg:w-72 flex-shrink-0 flex flex-col gap-3">
          {/* Meta row */}
          <div
            className="flex items-center justify-between text-sm"
            style={{ color: '#8c8ea6' }}
          >
            <span>{project.category}</span>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>{project.year}</span>
          </div>

          {/* Visual swatch */}
          <motion.div
            animate={{ scale: hovered ? 1.015 : 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden"
            style={{
              aspectRatio: '3 / 2',
              borderRadius: '10px',
              background: project.swatch.bg,
              border: `1px solid ${project.swatch.accent}`,
            }}
          >
            {/* Glow overlay */}
            <div
              className="absolute inset-0"
              style={{ background: project.swatch.glow }}
            />

            {/* Fine grid */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.025) 39px, rgba(255,255,255,0.025) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.025) 39px, rgba(255,255,255,0.025) 40px)',
              }}
            />

            {/* Large faded project initial */}
            <div
              aria-hidden
              className="absolute select-none"
              style={{
                bottom: '-0.15em',
                right: '0.1em',
                fontSize: 'clamp(4rem, 10vw, 5.5rem)',
                fontWeight: 900,
                lineHeight: 1,
                color: 'white',
                opacity: 0.06,
                letterSpacing: '-0.05em',
              }}
            >
              {project.title[0]}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.a>
  )
}
