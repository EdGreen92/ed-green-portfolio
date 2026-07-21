import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import FadeImage from './FadeImage'
import PersonaCard from './PersonaCard'
import DiscoveryPanel from './DiscoveryPanel'
import UserFlows from './UserFlows'
import AIModelEvolution from './AIModelEvolution'
import CollaborationDesign from './CollaborationDesign'
import CollaborationDelivery from './CollaborationDeliverySimple'
import AgentFrameworkInfographic from './AgentFrameworkInfographic'

const ease = [0.22, 1, 0.36, 1]

export default function ProjectDetail({ project, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.08 })
  const [lightbox, setLightbox] = useState(null)
  const [lightboxQueue, setLightboxQueue] = useState(null)
  const [lightboxIdx, setLightboxIdx] = useState(0)
  const [heroLoaded, setHeroLoaded] = useState(false)

  const closeLightbox = () => { setLightbox(null); setLightboxQueue(null); setLightboxIdx(0) }
  const openLightbox = (src, queue = null, idx = 0) => { setLightbox(src); setLightboxQueue(queue); setLightboxIdx(idx) }
  const lightboxPrev = () => {
    if (!lightboxQueue) return
    const i = (lightboxIdx - 1 + lightboxQueue.length) % lightboxQueue.length
    setLightboxIdx(i); setLightbox(lightboxQueue[i])
  }
  const lightboxNext = () => {
    if (!lightboxQueue) return
    const i = (lightboxIdx + 1) % lightboxQueue.length
    setLightboxIdx(i); setLightbox(lightboxQueue[i])
  }

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') lightboxPrev()
      if (e.key === 'ArrowRight') lightboxNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, lightboxQueue, lightboxIdx])

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay, ease },
  })

  return (
    <section
      ref={ref}
      id={`project-${project.id}`}
      style={{
        paddingTop: index === 0 ? 0 : 'clamp(5rem, 9vw, 7rem)',
        paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
        borderTop: index > 0 ? '1px solid #252636' : 'none',
        scrollMarginTop: '96px',
      }}
    >
      {/* Alias anchor: places first sub-project id at the project header position so scrollspy reports it as active */}
      {project.subProjects?.length > 0 && (
        <div id={`project-header-${project.subProjects[0].id}`} style={{ scrollMarginTop: '96px' }} />
      )}

      {/* Header */}
      <motion.div {...reveal(0)} className="mb-7" id={`project-header-${project.id}`}>
        <div className="flex items-start justify-between gap-6 mb-4">
          <div>
            <div className="flex items-baseline gap-3 mb-3">
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: project.swatch.color,
                  opacity: 0.7,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {project.number}
              </span>
              <h2
                className="text-primary font-bold"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.08,
                }}
              >
                {project.title}
              </h2>
            </div>

            {/* Meta row */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-sm" style={{ color: project.swatch.color, opacity: 0.8 }}>{project.category}</span>
              <span style={{ color: '#353648', fontSize: '0.7rem' }}>·</span>
              <span className="text-sm text-secondary" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {project.year}
              </span>
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ border: '1px solid #252636', color: '#8c8ea6', letterSpacing: '0.01em' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>
      </motion.div>

      {/* Hero banner */}
      {project.id !== 'slate' && <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7, delay: 0.05, ease }}
        className="relative overflow-hidden mb-10"
        style={{
          aspectRatio: project.heroImage ? '16 / 10' : undefined,
          height: project.heroImage ? undefined : 'clamp(200px, 26vw, 360px)',
          borderRadius: '12px',
          background: project.heroImage ? 'transparent' : project.swatch.bg,
          border: project.heroImage ? 'none' : `1px solid ${project.swatch.accent}`,
        }}
      >
        {/* Hero image */}
        {project.heroImage && (
          <motion.img
            src={project.heroImage}
            alt={`${project.title} hero`}
            onClick={() => setLightbox(project.heroImage)}
            onLoad={() => setHeroLoaded(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: heroLoaded ? 1 : 0 }}
            transition={{ duration: 0.6, ease }}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              cursor: 'zoom-in',
            }}
          />
        )}

        {/* Watermark title */}
        {!project.heroImage && (
          <div
            aria-hidden
            className="absolute select-none"
            style={{
              bottom: '-0.08em',
              left: '0.1em',
              fontSize: 'clamp(5rem, 16vw, 11rem)',
              fontWeight: 900,
              lineHeight: 1,
              color: 'white',
              opacity: 0.04,
              letterSpacing: '-0.06em',
            }}
          >
            {project.title}
          </div>
        )}

      </motion.div>}

      {/* Overview + details two-col */}
      {project.id !== 'slate' && <motion.div
        {...reveal(0.1)}
        className="flex flex-col md:flex-row gap-10 md:gap-14 mb-12"
      >
        {/* Overview */}
        <div style={{ flex: '1 1 0', minWidth: 0 }}>
          <p
            className="text-xs font-medium uppercase text-muted mb-4"
            style={{ letterSpacing: '0.08em' }}
          >
            Overview
          </p>
          <div className="flex flex-col gap-3.5 text-base" style={{ color: '#8c8ea6', lineHeight: '1.7' }}>
            {project.overview.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Details sidebar */}
        <div className="flex-shrink-0" style={{ width: 'clamp(150px, 22%, 200px)' }}>
          <div className="flex flex-col gap-7">
            <div>
              <p
                className="text-xs font-medium uppercase text-muted mb-2"
                style={{ letterSpacing: '0.08em' }}
              >
                Role
              </p>
              <p className="text-sm text-secondary">{project.role}</p>
            </div>

            <div>
              <p
                className="text-xs font-medium uppercase text-muted mb-2"
                style={{ letterSpacing: '0.08em' }}
              >
                Timeline
              </p>
              <p className="text-sm text-secondary">{project.timeline}</p>
            </div>

            <div>
              <p
                className="text-xs font-medium uppercase text-muted mb-3"
                style={{ letterSpacing: '0.08em' }}
              >
                Deliverables
              </p>
              <div className="flex flex-col gap-2">
                {project.deliverables.map(d => (
                  <span key={d} className="text-sm text-secondary" style={{ lineHeight: 1.5 }}>
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>}

      {/* Sub-project sections */}
      {project.subProjects?.length > 0 && project.subProjects.map((sp, i) => (
        <motion.div
          key={sp.id}
          {...reveal(0.12 + i * 0.04)}
          style={{
            scrollMarginTop: '96px',
            paddingTop: i === 0 ? 0 : 'clamp(5rem, 9vw, 7rem)',
            paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
            borderTop: i > 0 ? '1px solid #1d1e27' : 'none',
          }}
        >
          {/* Sub-project header */}
          <div className="mb-7" id={i > 0 ? `project-header-${sp.id}` : undefined} style={{ scrollMarginTop: '96px' }}>
            <div className="flex items-baseline gap-3 mb-3">
              <span
                className="text-xs font-medium"
                style={{ color: project.swatch.color, opacity: 0.7, fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3
                className="text-primary font-bold"
                style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)', letterSpacing: '-0.03em', lineHeight: 1.08 }}
              >
                {sp.label}
              </h3>
              {sp.sample && (
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ border: '1px solid #252636', color: '#8c8ea6', letterSpacing: '0.01em', alignSelf: 'center' }}
                >
                  Sample
                </span>
              )}
            </div>
          </div>

          {/* Hero */}
          <div
            className="relative overflow-hidden mb-10"
            style={{
              aspectRatio: sp.heroImage ? '16 / 10' : undefined,
              height: sp.heroImage ? undefined : 'clamp(200px, 26vw, 360px)',
              borderRadius: '12px',
              background: sp.heroImage ? 'transparent' : project.swatch.bg,
              border: sp.heroImage ? 'none' : `1px solid ${project.swatch.accent}`,
            }}
          >
            {sp.heroImage ? (
              <img
                src={sp.heroImage}
                alt={`${sp.label} hero`}
                onClick={() => setLightbox(sp.heroImage)}
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  cursor: 'zoom-in',
                  borderRadius: '12px',
                }}
              />
            ) : (
              <>
                <div className="absolute inset-0" style={{ background: project.swatch.glow }} />
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px)',
                  }}
                />
                <div
                  aria-hidden
                  className="absolute select-none"
                  style={{
                    bottom: '-0.08em',
                    left: '0.1em',
                    fontSize: 'clamp(5rem, 16vw, 11rem)',
                    fontWeight: 900,
                    lineHeight: 1,
                    color: 'white',
                    opacity: 0.04,
                    letterSpacing: '-0.06em',
                  }}
                >
                  {sp.label}
                </div>
              </>
            )}
          </div>

          {/* Overview + details placeholder */}
          <div className="flex flex-col md:flex-row gap-10 md:gap-14 mb-12">
            <div style={{ flex: '1 1 0', minWidth: 0 }}>
              <p className="text-xs font-medium uppercase text-muted mb-4" style={{ letterSpacing: '0.08em' }}>Overview</p>
              {sp.overview ? (
                <div className="flex flex-col gap-3.5 text-base" style={{ color: '#8c8ea6', lineHeight: '1.7' }}>
                  {sp.overview.map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {[100, 88, 94, 72].map((w, j) => (
                    <div key={j} style={{ height: '0.75rem', width: `${w}%`, borderRadius: '4px', background: '#1a1b23' }} />
                  ))}
                </div>
              )}
            </div>
            <div className="flex-shrink-0" style={{ width: 'clamp(150px, 22%, 200px)' }}>
              <div className="flex flex-col gap-7">
                <div>
                  <p className="text-xs font-medium uppercase text-muted mb-2" style={{ letterSpacing: '0.08em' }}>Role</p>
                  {sp.role
                    ? <p className="text-sm text-secondary">{sp.role}</p>
                    : <div style={{ height: '0.65rem', width: '65%', borderRadius: '4px', background: '#1a1b23' }} />}
                </div>
                <div>
                  <p className="text-xs font-medium uppercase text-muted mb-2" style={{ letterSpacing: '0.08em' }}>Timeline</p>
                  {sp.timeline
                    ? <p className="text-sm text-secondary">{sp.timeline}</p>
                    : <div style={{ height: '0.65rem', width: '65%', borderRadius: '4px', background: '#1a1b23' }} />}
                </div>
                <div>
                  <p className="text-xs font-medium uppercase text-muted mb-3" style={{ letterSpacing: '0.08em' }}>Deliverables</p>
                  {sp.deliverables
                    ? <div className="flex flex-col gap-2">{sp.deliverables.map(d => (
                        <span key={d} className="text-sm text-secondary" style={{ lineHeight: 1.5 }}>{d}</span>
                      ))}</div>
                    : <div style={{ height: '0.65rem', width: '65%', borderRadius: '4px', background: '#1a1b23' }} />}
                </div>
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="mb-12">
            <p className="text-xs font-medium uppercase text-muted mb-6" style={{ letterSpacing: '0.08em' }}>Process</p>

            {/* 01 Discovery */}
            <div className="mb-8">
              <p className="text-xs font-medium uppercase mb-4" style={{ letterSpacing: '0.07em', color: '#353648' }}>01 Discovery</p>
              {sp.persona ? (
                <>
                  <PersonaCard persona={sp.persona} swatch={project.swatch} />
                  {(sp.research || sp.discoveryInsights?.length > 0) && (
                    <DiscoveryPanel research={sp.research} insights={sp.discoveryInsights ?? []} />
                  )}
                </>
              ) : (
                <div
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: '16 / 7',
                    borderRadius: '10px',
                    background: project.swatch.bg,
                    border: `1px solid ${project.swatch.accent}`,
                  }}
                >
                  <div className="absolute inset-0" style={{ background: project.swatch.glow, opacity: 0.5 }} />
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px)',
                    }}
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-medium uppercase" style={{ color: '#353648', letterSpacing: '0.07em' }}>01 Discovery</span>
                  </div>
                </div>
              )}
            </div>

            {/* 02 Design + 03 Delivery */}
            {sp.id === 'workflow-agent' && (
              <div>
                <p className="text-xs font-medium uppercase mb-4" style={{ letterSpacing: '0.07em', color: '#353648' }}>02 Design</p>
                <AgentFrameworkInfographic swatch={project.swatch} />
              </div>
            )}
          </div>

          {/* Product shots */}
          <div className="mb-12">
            <p className="text-xs font-medium uppercase text-muted mb-4" style={{ letterSpacing: '0.08em' }}>Product shots</p>
            <div className="grid grid-cols-2 gap-3">
              {sp.productShots ? (() => {
                const shotImages = sp.productShots.filter(s => s.image).map(s => s.image)
                return sp.productShots.map((shot, j) => (
                  <div
                    key={j}
                    className="relative overflow-hidden"
                    onClick={shot.image ? () => openLightbox(shot.image, shotImages, shotImages.indexOf(shot.image)) : undefined}
                    style={{
                      aspectRatio: sp.id === 'batch-approval' ? '2400 / 1500' : '2400 / 1463',
                      borderRadius: '10px',
                      background: project.swatch.bg,
                      border: `1px solid ${project.swatch.accent}`,
                      cursor: shot.image ? 'zoom-in' : 'default',
                    }}
                  >
                    {shot.image ? (
                      <img src={shot.image} alt={shot.label} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <>
                        <div className="absolute inset-0" style={{ background: project.swatch.glow }} />
                        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px)' }} />
                      </>
                    )}
                  </div>
                ))
              })() : [0, 1, 2, 3, 4, 5].map(j => (
                <div
                  key={j}
                  className="relative overflow-hidden"
                  style={{
                    aspectRatio: '2500 / 1621',
                    borderRadius: '10px',
                    background: project.swatch.bg,
                    border: `1px solid ${project.swatch.accent}`,
                  }}
                >
                  <div className="absolute inset-0" style={{ background: project.swatch.glow }} />
                  <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px)' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Learnings */}
          <div className="mt-10 mb-10">
            <p className="text-xs font-medium uppercase text-muted mb-6" style={{ letterSpacing: '0.08em' }}>Learnings</p>
            {sp.learnings ? (
              <div className="flex flex-col gap-4">
                {sp.learnings.map((item, j) => (
                  <div key={j} className="flex gap-3">
                    <span
                      className="mt-1 shrink-0 w-1 h-1 rounded-full"
                      style={{ background: 'rgba(140,142,166,0.4)', marginTop: '0.55rem' }}
                    />
                    <p className="text-sm text-secondary" style={{ lineHeight: 1.6, letterSpacing: '-0.005em' }}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {[100, 82, 90].map((w, j) => (
                  <div key={j} className="flex gap-3">
                    <span
                      className="shrink-0 w-1 h-1 rounded-full"
                      style={{ background: 'rgba(140,142,166,0.2)', marginTop: '0.55rem' }}
                    />
                    <div style={{ height: '0.7rem', width: `${w}%`, borderRadius: '4px', background: '#1a1b23', marginTop: '0.35rem' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Outcomes */}
          <div className="mt-10">
            <p className="text-xs font-medium uppercase text-muted mb-6" style={{ letterSpacing: '0.08em' }}>Outcomes</p>
            <div className="grid grid-cols-3" style={{ borderTop: '1px solid #252636' }}>
              {(sp.outcomes ?? [null, null, null]).map((outcome, j) => (
                <div key={j} className="pt-5 pr-6" style={j > 0 ? { borderLeft: '1px solid #252636', paddingLeft: '1.5rem' } : {}}>
                  {outcome ? (
                    <>
                      <p
                        className="font-bold text-primary"
                        style={{ fontSize: '2rem', letterSpacing: '-0.02em', lineHeight: 1, marginBottom: '0.5rem' }}
                      >
                        {outcome.value}
                      </p>
                      <p className="text-sm text-secondary" style={{ lineHeight: 1.4 }}>{outcome.label}</p>
                    </>
                  ) : (
                    <>
                      <div style={{ height: '2rem', width: '3.5rem', borderRadius: '6px', background: '#1a1b23', marginBottom: '0.5rem' }} />
                      <div style={{ height: '0.6rem', width: '75%', borderRadius: '4px', background: '#1a1b23' }} />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Process */}
      {project.id !== 'slate' && <motion.div {...reveal(0.15)} className="mb-12">
        <p
          className="text-xs font-medium uppercase text-muted mb-6"
          style={{ letterSpacing: '0.08em' }}
        >
          Process
        </p>

        {/* Discovery */}
        <div className="mb-8">
          <p
            className="text-xs font-medium uppercase mb-4"
            style={{ letterSpacing: '0.07em', color: '#353648' }}
          >
            01 Discovery
          </p>
          {(project.personas ?? (project.persona ? [project.persona] : [])).map((p, i) => (
            <div key={i} className={i > 0 ? 'mt-3' : ''}>
              <PersonaCard persona={p} swatch={project.swatch} />
            </div>
          ))}
          {(project.research || project.discoveryInsights?.length > 0) && (
            <DiscoveryPanel research={project.research} insights={project.discoveryInsights ?? []} />
          )}
          {project.userFlows && (
            <UserFlows flows={project.userFlows} swatch={project.swatch} />
          )}
        </div>

        {/* Design + Delivery */}
        {project.id === 'meridian' ? (
          <>
            <div className="mb-8">
              <p
                className="text-xs font-medium uppercase mb-4"
                style={{ letterSpacing: '0.07em', color: '#353648' }}
              >
                02 Design
              </p>
              <AIModelEvolution swatch={project.swatch} />
            </div>
            <div className="mb-8">
              <p
                className="text-xs font-medium uppercase mb-4"
                style={{ letterSpacing: '0.07em', color: '#353648' }}
              >
                03 Delivery
              </p>
              {/* Initial delivery */}
              <div className="flex flex-col items-center gap-1 mb-1">
                <span className="text-xs font-medium" style={{ color: '#8c8ea6', letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: '0.7rem' }}>Initial</span>
              </div>
              <div
                className="relative overflow-hidden"
                style={{
                  aspectRatio: '2500 / 1621',
                  borderRadius: '12px',
                  background: '#17181f',
                  border: '1px solid #252636',
                }}
              >
                <FadeImage
                  src="/coplanner-delivery.png"
                  alt="CoPlanner delivery"
                  onClick={() => setLightbox('/coplanner-delivery.png')}
                  style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', cursor: 'zoom-in', borderRadius: '12px' }}
                />
              </div>

              {/* Iteration arrow */}
              <div className="flex flex-col items-center gap-1.5 py-4">
                <div style={{ width: '1px', height: '20px', background: '#353648' }} />
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M8 2v12M3 10l5 5 5-5" stroke="#8c8ea6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-xs font-medium" style={{ color: '#8c8ea6', letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: '0.7rem' }}>Iteration</span>
              </div>

              {/* Following iteration */}
              <div
                className="relative overflow-hidden"
                style={{
                  aspectRatio: '2500 / 1621',
                  borderRadius: '12px',
                  background: '#17181f',
                  border: '1px solid #252636',
                }}
              >
                <FadeImage
                  src="/coplanner-delivery-vision.png"
                  alt="CoPlanner delivery vision"
                  onClick={() => setLightbox('/coplanner-delivery-vision.png')}
                  style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', cursor: 'zoom-in', borderRadius: '12px' }}
                />
              </div>
            </div>
          </>
        ) : project.id === 'verso' ? (
          <>
            <div className="mb-8">
              <p
                className="text-xs font-medium uppercase mb-4"
                style={{ letterSpacing: '0.07em', color: '#353648' }}
              >
                02 Design
              </p>
              <CollaborationDesign swatch={project.swatch} />
            </div>
            <div>
              <p
                className="text-xs font-medium uppercase mb-4"
                style={{ letterSpacing: '0.07em', color: '#353648' }}
              >
                03 Delivery
              </p>
              <CollaborationDelivery swatch={project.swatch} />
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {['Design', 'Delivery'].map((label, i) => (
              <div
                key={i}
                className="relative overflow-hidden"
                style={{
                  aspectRatio: '16 / 10',
                  borderRadius: '8px',
                  background: project.swatch.bg,
                  border: '1px solid #252636',
                }}
              >
                <div className="absolute inset-0" style={{ background: project.swatch.glow, opacity: 0.6 }} />
                <div className="absolute bottom-3 left-3">
                  <span
                    className="text-xs font-medium uppercase"
                    style={{ color: '#353648', letterSpacing: '0.07em' }}
                  >
                    {String(i + 2).padStart(2, '0')} {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>}

      {/* Product shots */}
      {project.productShots?.length > 0 && (
        <motion.div {...reveal(0.2)} className="mb-12">
          <p
            className="text-xs font-medium uppercase text-muted mb-4"
            style={{ letterSpacing: '0.08em' }}
          >
            Product shots
          </p>
          <div className="grid grid-cols-2 gap-3">
            {(() => {
              const shotImages = project.productShots.filter(s => s.image).map(s => s.image)
              return project.productShots.map((shot, i) => (
              <div
                key={i}
                className="relative overflow-hidden"
                onClick={shot.image ? () => openLightbox(shot.image, shotImages, shotImages.indexOf(shot.image)) : undefined}
                style={{
                  aspectRatio: '2500 / 1621',
                  borderRadius: '10px',
                  background: project.swatch.bg,
                  border: `1px solid ${project.swatch.accent}`,
                  cursor: shot.image ? 'zoom-in' : 'default',
                }}
              >
                <div className="absolute inset-0" style={{ background: project.swatch.glow }} />
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(255,255,255,0.015) 39px,rgba(255,255,255,0.015) 40px)',
                  }}
                />
                {shot.image ? (
                  <img
                    src={shot.image}
                    alt={shot.label}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-xs font-medium uppercase"
                      style={{ color: 'rgba(140,142,166,0.3)', letterSpacing: '0.07em' }}
                    >
                      {shot.label}
                    </span>
                  </div>
                )}
              </div>
            ))
            })()}
          </div>
        </motion.div>
      )}

      {/* Learnings */}
      {project.learnings?.length > 0 && (
        <motion.div {...reveal(0.2)} className="mt-10">
          <p
            className="text-xs font-medium uppercase text-muted mb-6"
            style={{ letterSpacing: '0.08em' }}
          >
            Learnings
          </p>
          <div className="flex flex-col gap-4">
            {project.learnings.map((item, i) => (
              <div key={i} className="flex gap-3">
                <span
                  className="mt-1 shrink-0 w-1 h-1 rounded-full"
                  style={{ background: 'rgba(140,142,166,0.4)', marginTop: '0.55rem' }}
                />
                <p className="text-sm text-secondary" style={{ lineHeight: 1.6, letterSpacing: '-0.005em' }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Outcomes */}
      {project.id !== 'slate' && project.metrics?.length > 0 && (
        <motion.div {...reveal(0.25)} className="mt-10">
          <p
            className="text-xs font-medium uppercase text-muted mb-6"
            style={{ letterSpacing: '0.08em' }}
          >
            Outcomes
          </p>
          <div
            className="grid grid-cols-3"
            style={{ borderTop: '1px solid #252636' }}
          >
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="pt-5 pr-6"
                style={i > 0 ? { borderLeft: '1px solid #252636', paddingLeft: '1.5rem' } : {}}
              >
                <p
                  className="font-bold text-primary"
                  style={{
                    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                    letterSpacing: '-0.035em',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                  }}
                >
                  {m.value}
                </p>
                <p className="text-sm text-secondary" style={{ letterSpacing: '-0.005em', lineHeight: 1.4 }}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: 'rgba(8, 9, 13, 0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(1rem, 4vw, 3rem)',
              cursor: 'zoom-out',
            }}
          >
            {/* Close */}
            <button
              className="lightbox-close"
              onClick={(e) => { e.stopPropagation(); closeLightbox() }}
              style={{
                position: 'fixed',
                top: 'clamp(1rem, 3vw, 1.75rem)',
                right: 'clamp(1rem, 3vw, 1.75rem)',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                color: 'rgba(255,255,255,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1" y1="1" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="13" y1="1" x2="1" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Prev */}
            {lightboxQueue?.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); lightboxPrev() }}
                style={{
                  position: 'fixed',
                  left: 'clamp(0.75rem, 2.5vw, 1.5rem)',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 1,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}

            {/* Next */}
            {lightboxQueue?.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); lightboxNext() }}
                style={{
                  position: 'fixed',
                  right: 'clamp(0.75rem, 2.5vw, 1.5rem)',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 1,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}

            {/* Image */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={lightbox}
                src={lightbox}
                alt={project.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.18, ease }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  maxWidth: '100%',
                  maxHeight: '90vh',
                  borderRadius: '12px',
                  border: '1px solid #252636',
                  display: 'block',
                  cursor: 'default',
                }}
              />
            </AnimatePresence>

            {/* Counter */}
            {lightboxQueue?.length > 1 && (
              <div
                style={{
                  position: 'fixed',
                  bottom: 'clamp(1rem, 3vw, 1.75rem)',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.08em',
                  color: 'rgba(255,255,255,0.35)',
                  pointerEvents: 'none',
                }}
              >
                {lightboxIdx + 1} / {lightboxQueue.length}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
