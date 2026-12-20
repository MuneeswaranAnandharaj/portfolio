import { useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function Tilt3DCard({
  as = 'div',
  children,
  className = '',
  maxTilt = 8,
  glare = true,
  style,
  onMouseMove,
  onMouseLeave,
  ...props
}) {
  const cardRef = useRef(null)
  const [tiltEnabled, setTiltEnabled] = useState(false)

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt])

  const glareX = useTransform(smoothX, (v) => `${(v * 100).toFixed(1)}%`)
  const glareY = useTransform(smoothY, (v) => `${(v * 100).toFixed(1)}%`)
  const glareBg = useMotionTemplate`radial-gradient(circle 280px at ${glareX} ${glareY}, rgba(125, 211, 252, 0.14), rgba(56, 189, 248, 0.04) 45%, transparent 75%)`

  const glareOpacity = useMotionValue(0)
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 25 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setTiltEnabled(finePointer && !reducedMotion)
  }, [])

  const handleMouseMove = (e) => {
    if (tiltEnabled && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        mouseX.set(Math.min(1, Math.max(0, x)))
        mouseY.set(Math.min(1, Math.max(0, y)))
        glareOpacity.set(1)
      }
    }
    if (onMouseMove) onMouseMove(e)
  }

  const handleMouseLeave = (e) => {
    if (tiltEnabled) {
      mouseX.set(0.5)
      mouseY.set(0.5)
      glareOpacity.set(0)
    }
    if (onMouseLeave) onMouseLeave(e)
  }

  const MotionTag = as === 'article' ? motion.article : motion.div

  return (
    <MotionTag
      ref={cardRef}
      className={`tilt-3d-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        ...(tiltEnabled
          ? {
              transformPerspective: 1100,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
          : {}),
      }}
      {...props}
    >
      {glare && tiltEnabled && (
        <motion.div
          className="tilt-3d-glare"
          aria-hidden="true"
          style={{
            background: glareBg,
            opacity: smoothGlareOpacity,
          }}
        />
      )}
      {children}
    </MotionTag>
  )
}
