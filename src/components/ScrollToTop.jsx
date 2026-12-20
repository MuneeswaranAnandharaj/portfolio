import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'

const RADIUS = 18
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const circleRef = useRef(null)
  const visibleRef = useRef(false)

  useEffect(() => {
    let ticking = false

    const updateProgress = () => {
      ticking = false
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const scrollY = window.scrollY

      const shouldShow = scrollY > 300
      if (shouldShow !== visibleRef.current) {
        visibleRef.current = shouldShow
        setVisible(shouldShow)
      }

      if (circleRef.current && totalScroll > 0) {
        const progress = Math.min(100, Math.max(0, (scrollY / totalScroll) * 100))
        circleRef.current.style.strokeDashoffset = String(
          CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE
        )
      }
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          <svg className="progress-ring" width="46" height="46">
            <circle
              className="progress-ring-bg"
              cx="23"
              cy="23"
              r={RADIUS}
              strokeWidth="3"
            />
            <circle
              ref={circleRef}
              className="progress-ring-fill"
              cx="23"
              cy="23"
              r={RADIUS}
              strokeWidth="3"
              style={{
                strokeDasharray: CIRCUMFERENCE,
                strokeDashoffset: CIRCUMFERENCE,
              }}
            />
          </svg>
          <FiArrowUp className="arrow-icon" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
