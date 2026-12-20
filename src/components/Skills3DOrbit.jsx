import { useEffect, useRef, useState } from 'react'

const PRIMARY_RING = [
  { label: 'Python', color: '#38bdf8' },
  { label: 'Django & DRF', color: '#10b981' },
  { label: 'FastAPI', color: '#2dd4bf' },
  { label: 'React.js', color: '#7dd3fc' },
  { label: 'AWS Cloud', color: '#f59e0b' },
  { label: 'BERT & NLP', color: '#60a5fa' },
]

const SECONDARY_RING = [
  { label: 'OpenAI API', color: '#a5b4fc' },
  { label: 'PostgreSQL', color: '#38bdf8' },
  { label: 'Celery & Redis', color: '#f43f5e' },
  { label: 'Redux Toolkit', color: '#818cf8' },
  { label: 'Tailwind CSS', color: '#06b6d4' },
  { label: 'Git & CI/CD', color: '#cbd5e1' },
]

export default function Skills3DOrbit() {
  const stageRef = useRef(null)
  const coreRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, startY: 0, rotX: 0, rotY: 0 })
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches)
  }, [])

  const applyTilt = (rx, ry) => {
    if (coreRef.current) {
      coreRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`
    }
  }

  const handlePointerDown = (e) => {
    if (isTouch) return
    dragRef.current.active = true
    dragRef.current.startX = e.clientX
    dragRef.current.startY = e.clientY
  }

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    const dy = e.clientY - dragRef.current.startY
    dragRef.current.startX = e.clientX
    dragRef.current.startY = e.clientY
    dragRef.current.rotY += dx * 0.45
    dragRef.current.rotX = Math.max(-28, Math.min(28, dragRef.current.rotX - dy * 0.3))
    applyTilt(dragRef.current.rotX, dragRef.current.rotY)
  }

  const handlePointerUp = () => {
    dragRef.current.active = false
  }

  return (
    <div
      ref={stageRef}
      className="skills-3d-stage skills-3d-css-stage"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <div className="skills-3d-hint">
        <span className="skills-3d-hint-dot" />
        <span>{isTouch ? '3D Tech Stack Orbit' : 'Drag to Rotate 3D Tech Sphere'}</span>
      </div>

      <div ref={coreRef} className="css-3d-orbit-core">
        <div className="css-3d-gyro-ring ring-a" />
        <div className="css-3d-gyro-ring ring-b" />
        <div className="css-3d-gyro-ring ring-c" />

        <div className="css-3d-nodes-ring ring-primary">
          {PRIMARY_RING.map((node, idx) => (
            <div
              key={node.label}
              className="skills-3d-node-pill css-3d-orbit-pill"
              style={{
                '--orbit-angle': `${idx * 60}deg`,
                '--orbit-radius': isTouch ? '115px' : '155px',
                borderColor: `${node.color}55`,
              }}
            >
              <span className="skills-3d-node-dot" style={{ backgroundColor: node.color }} />
              <span>{node.label}</span>
            </div>
          ))}
        </div>

        <div className="css-3d-nodes-ring ring-secondary">
          {SECONDARY_RING.map((node, idx) => (
            <div
              key={node.label}
              className="skills-3d-node-pill css-3d-orbit-pill"
              style={{
                '--orbit-angle': `${idx * 60 + 30}deg`,
                '--orbit-radius': isTouch ? '96px' : '130px',
                borderColor: `${node.color}55`,
              }}
            >
              <span className="skills-3d-node-dot" style={{ backgroundColor: node.color }} />
              <span>{node.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
