import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Zoom3DEntrance() {
  const [active, setActive] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setActive(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="zoom-3d-entrance"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.45, delay: 0.72, ease: 'easeOut' }}
        >
          <motion.div
            className="zoom-3d-flash"
            initial={{ opacity: 0.55, scale: 0.2 }}
            animate={{ opacity: 0, scale: 2.2 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="zoom-3d-ring ring-outer"
            initial={{ opacity: 0.9, scale: 0.18, rotateX: 58, rotateZ: -35 }}
            animate={{ opacity: 0, scale: 2.6, rotateX: 14, rotateZ: 40 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="zoom-3d-ring ring-mid"
            initial={{ opacity: 0.85, scale: 0.12, rotateX: -50, rotateZ: 30 }}
            animate={{ opacity: 0, scale: 2.1, rotateX: -10, rotateZ: -30 }}
            transition={{ duration: 0.95, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="zoom-3d-ring ring-inner"
            initial={{ opacity: 0.95, scale: 0.08, rotateX: 35 }}
            animate={{ opacity: 0, scale: 1.75, rotateX: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
