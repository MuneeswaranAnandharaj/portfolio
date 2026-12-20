import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Zoom3DEntrance() {
  const [active, setActive] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setActive(false), 820)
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
          transition={{ duration: 0.32, delay: 0.44, ease: 'easeOut' }}
        >
          <motion.div
            className="zoom-3d-ring ring-outer"
            initial={{ opacity: 0.72, scale: 0.52, rotateX: 54, rotateZ: -20 }}
            animate={{ opacity: 0, scale: 1.65, rotateX: 18, rotateZ: 24 }}
            transition={{ duration: 0.74, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="zoom-3d-ring ring-inner"
            initial={{ opacity: 0.8, scale: 0.42, rotateX: -36 }}
            animate={{ opacity: 0, scale: 1.4, rotateX: 0 }}
            transition={{ duration: 0.66, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
