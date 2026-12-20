import { lazy, Suspense, useEffect, useState } from 'react'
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

const Scene3DBackground = lazy(() => import('./components/Scene3DBackground'))

function App() {
  const [mount3DScene, setMount3DScene] = useState(false)

  useEffect(() => {
    const loader = document.getElementById('boot-loader')
    let holdTimer
    let removeTimer
    let raf1

    if (loader) {
      // Ensure at least ~300ms smooth boot pulse on fast cached loads before soft dissolve
      const elapsed = typeof performance !== 'undefined' ? performance.now() : 300
      const minWait = Math.max(0, 300 - elapsed)

      holdTimer = setTimeout(() => {
        raf1 = requestAnimationFrame(() => {
          loader.classList.add('boot-exit')
        })
        removeTimer = setTimeout(() => {
          loader.remove()
          document.getElementById('boot-loader-styles')?.remove()
        }, 580)
      }, minWait)
    }

    const scheduleScene = () => setMount3DScene(true)
    const sceneTimer = setTimeout(() => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(scheduleScene, { timeout: 600 })
      } else {
        scheduleScene()
      }
    }, 1150)

    return () => {
      if (holdTimer) clearTimeout(holdTimer)
      if (raf1) cancelAnimationFrame(raf1)
      if (removeTimer) clearTimeout(removeTimer)
      clearTimeout(sceneTimer)
    }
  }, [])

  return (
    <div className="portfolio-app">
      <Cursor />
      {mount3DScene && (
        <Suspense fallback={null}>
          <Scene3DBackground />
        </Suspense>
      )}
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
