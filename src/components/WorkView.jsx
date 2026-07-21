import { useState, useEffect, useCallback, useRef } from 'react'
import { projects } from '../data/projects'
import Hero from './Hero'
import ProjectSideNav from './ProjectSideNav'
import ProjectDetail from './ProjectDetail'

// Flat list of all scroll targets: projects + any sub-projects, in document order
const scrollTargets = projects.flatMap(p => [
  { id: p.id },
  ...(p.subProjects ?? []).map(sp => ({ id: sp.id })),
])

export default function WorkView({ onContactTab, onAboutTab, scrollTrigger = 0 }) {
  const [activeId, setActiveId] = useState(projects[0].id)
  const hasMountedRef = useRef(false)
  const programmaticScrollRef = useRef(false)
  const programmaticTargetRef = useRef(null)

  // Scrollspy: track which project/sub-project is in the active viewport band
  useEffect(() => {
    let rafId

    const runScrollspy = () => {
      if (programmaticScrollRef.current) return
      const scrollOffset = window.scrollY + 96
      let active = scrollTargets[0].id
      for (const { id } of scrollTargets) {
        const header = document.getElementById(`project-header-${id}`)
        if (!header) continue
        const headerTop = header.getBoundingClientRect().top + window.scrollY
        if (headerTop <= scrollOffset) active = id
      }
      setActiveId(active)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(runScrollspy)
    }

    const onScrollEnd = () => {
      if (programmaticTargetRef.current !== null) {
        setActiveId(programmaticTargetRef.current)
        programmaticTargetRef.current = null
      }
      programmaticScrollRef.current = false
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScrollEnd, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScrollEnd)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const scrollToProject = useCallback((id, behavior = 'smooth') => {
    programmaticScrollRef.current = true
    programmaticTargetRef.current = id
    setActiveId(id)
    const el = document.getElementById(`project-header-${id}`) ?? document.getElementById(`project-${id}`)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 96
    window.scrollTo({ top, behavior })
  }, [])

  // Scroll to the projects container so the pt-12 padding stays visible above the first project
  const scrollToFirstProject = useCallback((behavior = 'smooth') => {
    const el = document.getElementById('projects')
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 64
    window.scrollTo({ top, behavior })
  }, [])

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      // Tab switch: jump instantly so user lands directly on first project
      if (scrollTrigger > 0) scrollToFirstProject('instant')
      return
    }
    // Re-clicking Work while already on it: smooth scroll back up
    if (scrollTrigger > 0) scrollToFirstProject('smooth')
  }, [scrollTrigger, scrollToFirstProject])

  return (
    <div>
      <Hero onViewWork={scrollToFirstProject} onContact={onContactTab} onAbout={onAboutTab} />

      {/* Projects layout: side nav + details */}
      <div
        id="projects"
        className="mx-auto px-6 md:px-10 pt-12 pb-28 flex gap-10 lg:gap-14"
        style={{ maxWidth: '1200px' }}
      >
        <ProjectSideNav
          projects={projects}
          activeId={activeId}
          onSelect={scrollToProject}
        />

        <main className="flex-1 min-w-0">
          {projects.map((project, i) => (
            <ProjectDetail key={project.id} project={project} index={i} />
          ))}
        </main>
      </div>
    </div>
  )
}
