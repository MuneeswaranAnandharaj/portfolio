import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Zoom3DEntrance() {
  const [active, setActive] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setActive(false), 920)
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
          transition={{ duration: 0.35, delay: 0.52, ease: 'easeOut' }}
        >
          <motion.div
            className="zoom-3d-flash"
            initial={{ opacity: 0.5, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.1 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="zoom-3d-ring ring-outer"
            initial={{ opacity: 0.9, scale: 0.22, rotateX: 58, rotateZ: -30 }}
            animate={{ opacity: 0, scale: 2.5, rotateX: 14, rotateZ: 35 }}
            transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="zoom-3d-ring ring-mid"
            initial={{ opacity: 0.85, scale: 0.14, rotateX: -50, rotateZ: 25 }}
            animate={{ opacity: 0, scale: 2.0, rotateX: -10, rotateZ: -25 }}
            transition={{ duration: 0.76, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="zoom-3d-ring ring-inner"
            initial={{ opacity: 0.95, scale: 0.1, rotateX: 32 }}
            animate={{ opacity: 0, scale: 1.7, rotateX: 0 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
