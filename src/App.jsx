import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import WorkView from './components/WorkView'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } },
}

export default function App() {
  const [activeTab, setActiveTab] = useState('work')
  const [workScrollTrigger, setWorkScrollTrigger] = useState(0)

  const handleTabChange = (id) => {
    setActiveTab(id)
    if (id === 'work') setWorkScrollTrigger(n => n + 1)
  }

  const handleLogoClick = () => {
    setWorkScrollTrigger(0)
    if (activeTab === 'work') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setActiveTab('work')
    }
  }

  return (
    <div className="min-h-screen bg-base text-primary">
      <Nav activeTab={activeTab} onTabChange={handleTabChange} onLogoClick={handleLogoClick} />

      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.div
          key={activeTab}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {activeTab === 'work'    && <WorkView onContactTab={() => setActiveTab('contact')} onAboutTab={() => setActiveTab('about')} scrollTrigger={workScrollTrigger} />}
          {activeTab === 'about'   && <About />}
          {activeTab === 'contact' && <Contact standalone />}
        </motion.div>
      </AnimatePresence>

      <Footer />
    </div>
  )
}
