import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import FadeImage from './FadeImage'

const ease = [0.22, 1, 0.36, 1]


const experience = [
  {
    role: 'Senior UX Designer',
    company: 'Anaplan',
    period: 'Nov 2020 — Present',
    description:
      'Lead designer for AI and Analytics, implementing Anaplan\'s connected conversational AI experience. Pillar lead on key projects including Management Reporting, Collaboration and Workflow. Advocate for the design thinking process, conducting usability testing with customers, and mentoring junior colleagues.',
  },
  {
    role: 'UX Designer',
    company: 'Anaplan',
    period: 'Dec 2018 — Nov 2020',
    description:
      'Lead designer on frontend initiatives for Anaplan\'s financial planning platform. Integrated across multiple sprint teams, delivering to tight deadlines through agile working with engineers and product managers.',
  },
  {
    role: 'Product Designer',
    company: 'Spica Technologies Ltd',
    period: 'Jan 2018 — Dec 2018',
    description:
      'Lead designer responsible for requirements ownership, user research, and supporting junior team members. Presented platform updates in client meetings, including the Workplace mobile application.',
  },
  {
    role: 'Junior Product Designer',
    company: 'Spica Technologies Ltd',
    period: 'Oct 2016 — Jan 2018',
    description:
      'Gathered and analysed requirements for new platform features and enhancements. Collaborated with designers and engineers in agile teams across mobile and desktop, developing knowledge of HTML and CSS.',
  },
  {
    role: 'Development Designer',
    company: 'DCI Artform',
    period: 'Aug 2015 — Sep 2016',
    description:
      'Designed and developed point of sale solutions for high-end clients in the cosmetic industry. Attended client meetings and gained experience in Solidworks CAD and polymer manufacturing techniques.',
  },
  {
    role: 'Product Design Engineer',
    company: 'DS Smith',
    period: 'Mar 2014 — Aug 2014',
    description:
      'Produced packaging specifications for Jaguar Land Rover car parts, collaborating with colleagues to meet client expectations and develop knowledge of industrial packaging methods.',
  },
  {
    role: 'Junior Graphic Designer',
    company: 'WSI Ltd',
    period: 'Jul 2013 — Jan 2014',
    description:
      'Used Adobe Illustrator and InDesign to produce signage visuals, specifications and brand guidelines for a wide client base.',
  },
]

const education = [
  {
    qualification: 'BA (Hons) Industrial Design & Technology',
    institution: 'Loughborough University',
    period: '2011 — 2015',
    detail: 'Diploma in Professional Studies · 2:1',
  },
  {
    qualification: 'A Levels · Design & Technology, ICT, Geography',
    institution: 'Pocklington School',
    period: '2004 — 2011',
    detail: null,
  },
]

const skills = [
  'UX / UI design',
  'Web & native design',
  'Figma / Sketch / Invision',
  'Adobe Creative Suite',
  'Leadership & mentorship',
  'Project management',
  'Running workshops',
  'User research',
  'Agile working',
  'Engineering collaboration',
  'HTML / CSS',
]

const interests = [
  { category: 'Sport', items: ['Rugby', 'Swimming', 'Tennis', 'Golf', 'Football'] },
  { category: 'Fitness', items: ['Gym'] },
]

const photos = [
  { src: '/about-portrait.webp', alt: 'Ed Green' },
  { src: '/about-iceland.webp', alt: 'Iceland' },
  { src: '/about-taj.webp', alt: 'Taj Mahal, India' },
  { src: '/about-outdoors.webp', alt: 'Outdoors' },
  { src: '/about-expo.webp', alt: 'AI & Big Data Expo' },
  { src: '/about-expo-2.webp', alt: 'AI & Big Data Expo' },
  { src: '/about-img1.webp', alt: '' },
  { src: '/about-img2.webp', alt: '' },
]

// ── Chevron icons ────────────────────────────────────────────────────────────

const ChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// ── Photo Carousel ───────────────────────────────────────────────────────────

function PhotoCarousel({ isInView }) {
  const trackRef = useRef(null)
  const firstSetRef = useRef(null)
  const singlePassRef = useRef(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const isPausedRef = useRef(false)
  const rafRef = useRef(null)

  const updateState = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    if (firstSetRef.current) {
      singlePassRef.current = firstSetRef.current.offsetWidth + 16
    }
    const sp = singlePassRef.current
    const max = el.scrollWidth - el.clientWidth
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft < max - 4)
    setScrollProgress(sp > 0 ? (el.scrollLeft % sp) / sp : 0)
  }, [])

  const tick = useCallback(() => {
    const el = trackRef.current
    if (el && !isPausedRef.current) {
      const sp = singlePassRef.current
      if (sp > 0) {
        if (el.scrollLeft >= sp) {
          el.scrollLeft -= sp
        } else {
          el.scrollLeft += 0.7
        }
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateState()
    el.addEventListener('scroll', updateState, { passive: true })
    const ro = new ResizeObserver(updateState)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', updateState)
      ro.disconnect()
    }
  }, [updateState])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [tick])

  const scroll = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  const btnStyle = {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#252636',
    backgroundColor: 'rgba(17,18,31,0.9)',
    color: '#8c8ea6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  }

  return (
    <div
      className="flex-shrink-0"
      onMouseEnter={() => { isPausedRef.current = true }}
      onMouseLeave={() => { isPausedRef.current = false }}
    >
      {/* Scrollable track */}
      <div
        ref={trackRef}
        className="photo-strip"
        style={{
          overflowX: 'auto',
          marginLeft: 'calc(-1 * var(--page-px, 2rem))',
          marginRight: 'calc(-1 * var(--page-px, 2rem))',
          paddingLeft: 'var(--page-px, 2rem)',
          paddingRight: 'var(--page-px, 2rem)',
          paddingBottom: '10px',
        }}
      >
        <div style={{ display: 'flex', gap: '16px', height: 'clamp(220px, 35vh, 420px)' }}>
          {/* First set — measured to find single-pass width */}
          <div ref={firstSetRef} style={{ display: 'flex', gap: '16px', height: '100%', flexShrink: 0 }}>
            {photos.map((photo, i) => (
              <FadeImage
                key={`a-${i}`}
                src={photo.src}
                alt={photo.alt}
                onLoad={updateState}
                isInView={isInView}
                delay={i * 0.05 + 0.05}
                style={{ height: '100%', width: 'auto', display: 'block', borderRadius: '10px', flexShrink: 0 }}
              />
            ))}
          </div>
          {/* Second set — duplicate for seamless loop */}
          {photos.map((photo, i) => (
            <FadeImage
              key={`b-${i}`}
              src={photo.src}
              alt={photo.alt}
              isInView={isInView}
              delay={i * 0.05 + 0.05}
              style={{ height: '100%', width: 'auto', display: 'block', borderRadius: '10px', flexShrink: 0 }}
            />
          ))}
        </div>
      </div>

      {/* Controls: progress bar + arrows */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
        <div style={{ flex: 1, height: '2px', background: '#252636', borderRadius: '1px', overflow: 'hidden' }}>
          <motion.div
            style={{ height: '100%', background: '#50516a', borderRadius: '1px', originX: 0 }}
            animate={{ scaleX: scrollProgress }}
            initial={{ scaleX: 0 }}
            transition={{ duration: 0.12, ease: 'linear' }}
          />
        </div>
        <motion.button
          onClick={() => scroll(-1)}
          animate={{ opacity: canScrollLeft ? 1 : 0.3 }}
          whileHover={canScrollLeft ? { borderColor: '#50516a', backgroundColor: 'rgba(37,38,54,0.95)', color: '#ecedf4', scale: 1.1 } : {}}
          whileTap={canScrollLeft ? { scale: 0.95 } : {}}
          transition={{ duration: 0.15 }}
          disabled={!canScrollLeft}
          style={btnStyle}
          aria-label="Scroll left"
        >
          <ChevronLeft />
        </motion.button>
        <motion.button
          onClick={() => scroll(1)}
          animate={{ opacity: canScrollRight ? 1 : 0.3 }}
          whileHover={canScrollRight ? { borderColor: '#50516a', backgroundColor: 'rgba(37,38,54,0.95)', color: '#ecedf4', scale: 1.1 } : {}}
          whileTap={canScrollRight ? { scale: 0.95 } : {}}
          transition={{ duration: 0.15 }}
          disabled={!canScrollRight}
          style={btnStyle}
          aria-label="Scroll right"
        >
          <ChevronRight />
        </motion.button>
      </div>
    </div>
  )
}

// ── Section: About ──────────────────────────────────────────────────────────

function AboutSection({ onScrollToCV }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay, ease },
  })

  return (
    <section
      ref={ref}
      id="about-section"
      className="flex flex-col"
      style={{ height: '100dvh', paddingTop: '80px', overflowY: 'clip', width: '100%' }}
    >
      {/* Label */}
      <motion.p {...reveal(0)} className="text-xs font-medium uppercase text-muted mb-5 flex-shrink-0" style={{ letterSpacing: '0.08em' }}>
        About
      </motion.p>

      {/* Header */}
      <motion.h2
        {...reveal(0.06)}
        className="text-primary flex-shrink-0"
        style={{
          fontFamily: "'Fraunces', serif",
          fontOpticalSizing: 'auto',
          fontWeight: 560,
          fontStyle: 'normal',
          fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
          letterSpacing: '-0.01em',
          lineHeight: 1.15,
          marginBottom: '1rem',
        }}
      >
        Passionate product designer who thrives on collaboration, delivering innovative solutions that meet real customer needs.
      </motion.h2>

      {/* Bio — scrolls if needed */}
      <motion.div
        {...reveal(0.18)}
        className="flex flex-col gap-4 text-base leading-relaxed"
        style={{ color: '#8c8ea6', overflowY: 'auto', flex: 1, minHeight: 0 }}
      >
        <p>
          From a young age I have had an interest in Information Technology and Product Design. This led me to studying Industrial Design & Technology at Loughborough University. In my final year I studied User Experience Design and I found my passion.
        </p>
        <p>
          After studying Industrial Design at Loughborough University, I started my design career at DCI Artform, designing point of sale stands for global cosmetic brands. Following this, I stepped into the world of innovation with Spica Technologies, a startup pushing the boundaries of IoT. There, I thrived in environments where collaboration with stakeholders was essential, shaping solutions that blended creativity with technical insight. For more than seven years now, I've brought that same energy to Anaplan, contributing to an enterprise known for transforming how organisations approach connected planning. Here I have lead the UX strategy for AI, looking at how we can enhance the user experience with new technologies. I have had the opportunity to work closely with customers and travelled to places such as Stockholm, Oslo and London. Recently, I attended AI & Big Data Expo in London, learning about how companies are implementing AI effectively and the impact this has had on their users.
        </p>
        <p>
          My life is shaped by curiosity, connection, and a love of the outdoors. I married my wife Helen in April 2025, and together we share our home in York, with Teddy, our dog who determines the pace of long walks. Sport has always been a big part of my life having grown up playing rugby at county level. Recently, I enjoy getting out for a round of golf from time to time or playing a game of tennis.
        </p>
        <p>
          Travel is another passion of mine. I've interrailed across Europe, explored the United States and more recently travelled around India. Through work I've travelled and collaborated with international teams, spending time in Denmark and Israel, each trip deepening my interest in new places and cultures. Whether I'm discovering somewhere new or enjoying daily life, I always bring enthusiasm and openness to everything I do.
        </p>
      </motion.div>

      {/* Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.24, ease }}
        className="flex-shrink-0"
        style={{ marginTop: '1.25rem' }}
      >
        <PhotoCarousel isInView={isInView} />
      </motion.div>

      {/* View CV */}
      <motion.div {...reveal(0.3)} style={{ flexShrink: 0, paddingTop: '1.25rem', paddingBottom: '1.5rem' }}>
        <motion.button
          onClick={onScrollToCV}
          className="btn-primary"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{
            padding: '0.625rem 1.25rem',
            borderRadius: '9999px',
            color: '#0b0c13',
            fontSize: '0.875rem',
            fontWeight: 500,
            letterSpacing: '-0.01em',
            cursor: 'pointer',
            border: 'none',
          }}
        >
          View CV
        </motion.button>
      </motion.div>
    </section>
  )
}

// ── Section: CV ─────────────────────────────────────────────────────────────

function CVSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay, ease },
  })

  return (
    <section
      ref={ref}
      id="cv-section"
      style={{
        paddingTop: '2.5rem',
        paddingBottom: 'clamp(4rem, 8vw, 6rem)',
        borderTop: '1px solid #252636',
        scrollMarginTop: '80px',
      }}
    >
      <motion.p {...reveal(0)} className="text-xs font-medium uppercase text-muted mb-10" style={{ letterSpacing: '0.08em' }}>
        CV
      </motion.p>

      <div className="flex flex-col gap-16" style={{ maxWidth: '52ch' }}>
        {/* Experience */}
        <motion.div {...reveal(0.06)}>
          <p className="text-xs font-medium uppercase text-muted mb-6" style={{ letterSpacing: '0.08em' }}>
            Experience
          </p>
          <div className="flex flex-col" style={{ borderTop: '1px solid #252636' }}>
            {experience.map((entry, i) => (
              <div
                key={i}
                className="flex flex-col gap-1.5 py-6"
                style={{ borderBottom: '1px solid #252636' }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className="text-primary font-medium"
                    style={{ fontSize: '0.9375rem', letterSpacing: '-0.01em' }}
                  >
                    {entry.role}
                  </span>
                  <span
                    className="text-muted flex-shrink-0"
                    style={{ fontSize: '0.75rem', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {entry.period}
                  </span>
                </div>
                <span className="text-sm text-secondary">{entry.company}</span>
                <p className="text-sm leading-relaxed mt-1" style={{ color: '#8c8ea6' }}>
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div {...reveal(0.12)}>
          <p className="text-xs font-medium uppercase text-muted mb-6" style={{ letterSpacing: '0.08em' }}>
            Education
          </p>
          <div className="flex flex-col" style={{ borderTop: '1px solid #252636' }}>
            {education.map((entry, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 py-6"
                style={{ borderBottom: '1px solid #252636' }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className="text-primary font-medium"
                    style={{ fontSize: '0.9375rem', letterSpacing: '-0.01em' }}
                  >
                    {entry.qualification}
                  </span>
                  <span
                    className="text-muted flex-shrink-0"
                    style={{ fontSize: '0.75rem', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {entry.period}
                  </span>
                </div>
                <span className="text-sm text-secondary">{entry.institution}</span>
                {entry.detail && (
                  <span className="text-sm" style={{ color: '#8c8ea6' }}>{entry.detail}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div {...reveal(0.18)}>
          <p className="text-xs font-medium uppercase text-muted mb-6" style={{ letterSpacing: '0.08em' }}>
            Skills
          </p>
          <div
            style={{
              borderTop: '1px solid #252636',
              paddingTop: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            {skills.map((skill, i) => (
              <span
                key={i}
                style={{
                  fontSize: '0.8125rem',
                  color: '#8c8ea6',
                  border: '1px solid #252636',
                  borderRadius: '9999px',
                  padding: '0.3rem 0.75rem',
                  letterSpacing: '-0.01em',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Interests */}
        <motion.div {...reveal(0.24)}>
          <p className="text-xs font-medium uppercase text-muted mb-6" style={{ letterSpacing: '0.08em' }}>
            Interests
          </p>
          <div style={{ borderTop: '1px solid #252636', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {interests.map((group, i) => (
              <div key={i} className="flex flex-col gap-2">
                <span className="text-xs text-muted" style={{ letterSpacing: '0.04em' }}>{group.category}</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {group.items.map((item, j) => (
                    <span
                      key={j}
                      style={{
                        fontSize: '0.8125rem',
                        color: '#8c8ea6',
                        border: '1px solid #252636',
                        borderRadius: '9999px',
                        padding: '0.3rem 0.75rem',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── Main component ───────────────────────────────────────────────────────────

export default function About() {
  const scrollToCV = () => {
    const el = document.getElementById('cv-section')
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div className="px-6 md:px-10">
      <div className="mx-auto" style={{ maxWidth: '1200px' }}>
        <AboutSection onScrollToCV={scrollToCV} />
        <CVSection />
      </div>
    </div>
  )
}
