import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import ScrollToTop from './components/ScrollToTop'
import Zoom3DEntrance from './components/Zoom3DEntrance'

const Scene3DBackground = lazy(() => import('./components/Scene3DBackground'))

function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [mount3DScene, setMount3DScene] = useState(false)

  useEffect(() => {
    const loader = document.getElementById('boot-loader')
    let removeTimer

    if (loader) {
      requestAnimationFrame(() => {
        loader.classList.add('boot-exit')
      })
      removeTimer = setTimeout(() => {
        loader.remove()
        document.getElementById('boot-loader-styles')?.remove()
      }, 540)
    }

    const sceneTimer = setTimeout(() => {
      setMount3DScene(true)
    }, 220)

    return () => {
      if (removeTimer) clearTimeout(removeTimer)
      clearTimeout(sceneTimer)
    }
  }, [])

  return (
    <div className="portfolio-app">
      <Cursor />
      <Zoom3DEntrance />
      {mount3DScene && (
        <Suspense fallback={null}>
          <Scene3DBackground />
        </Suspense>
      )}
      <Navbar />
      <motion.main
        id="main-content"
        initial={{ opacity: 0, scale: 0.82, rotateX: 8, z: -180 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, z: 0 }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => setIntroComplete(true)}
        style={
          introComplete
            ? undefined
            : { transformPerspective: 1400, transformOrigin: '50% 22%' }
        }
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </motion.main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
