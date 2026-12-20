import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [visible, setVisible] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [isPointerFine, setIsPointerFine] = useState(false)

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.2 })
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.2 })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return
    }
    setIsPointerFine(true)

    let isVisible = false
    const move = (e) => {
      dotX.set(e.clientX - 4)
      dotY.set(e.clientY - 4)
      rawX.set(e.clientX - 20)
      rawY.set(e.clientY - 20)
      if (!isVisible) {
        isVisible = true
        setVisible(true)
      }
    }

    const down = () => setClicked(true)
    const up = () => setClicked(false)
    const leave = () => {
      isVisible = false
      setVisible(false)
    }
    const enter = () => {
      isVisible = true
      setVisible(true)
    }

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down, { passive: true })
    window.addEventListener('mouseup', up, { passive: true })
    document.addEventListener('mouseleave', leave)
    document.addEventListener('mouseenter', enter)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
    }
  }, [dotX, dotY, rawX, rawY])

  if (!isPointerFine || !visible) return null

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{
          x: dotX,
          y: dotY,
          scale: clicked ? 0.65 : 1,
        }}
      />
      <motion.div
        className="cursor-ring"
        style={{
          x: ringX,
          y: ringY,
          scale: clicked ? 1.25 : 1,
          borderColor: clicked ? 'rgba(56, 189, 248, 0.85)' : 'rgba(56, 189, 248, 0.35)',
        }}
      />
    </>
  )
}
