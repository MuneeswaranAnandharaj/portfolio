import React, { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'

class SkillsOrbitErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    if (this.props.onFail) this.props.onFail()
  }

  render() {
    if (this.state.hasError) return this.props.fallback || null
    return this.props.children
  }
}

const TECH_NODES = [
  { label: 'Python', color: '#38bdf8' },
  { label: 'Django & DRF', color: '#10b981' },
  { label: 'FastAPI', color: '#2dd4bf' },
  { label: 'React.js', color: '#7dd3fc' },
  { label: 'AWS Cloud', color: '#f59e0b' },
  { label: 'BERT & NLP', color: '#60a5fa' },
  { label: 'OpenAI API', color: '#a5b4fc' },
  { label: 'PostgreSQL', color: '#38bdf8' },
  { label: 'Celery & Redis', color: '#f43f5e' },
  { label: 'Redux Toolkit', color: '#818cf8' },
  { label: 'Tailwind CSS', color: '#06b6d4' },
  { label: 'Git & CI/CD', color: '#cbd5e1' },
]

function TechConstellation({ autoSpin, motionScale = 1, isMobile = false }) {
  const coreRef = useRef(null)
  const ringRef = useRef(null)

  const points = useMemo(() => {
    const count = TECH_NODES.length
    const radius = 2.15
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    return TECH_NODES.map((node, i) => {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i
      return {
        ...node,
        position: [Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius],
      }
    })
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05) * motionScale
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * (autoSpin ? 0.3 : 0.16)
      coreRef.current.rotation.x += dt * 0.1
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.25
    }
  })

  return (
    <group>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.22} />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.35, 0.014, 16, 96]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.28} />
      </mesh>

      {points.map((item) => (
        <group key={item.label} position={item.position}>
          <mesh>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color={item.color} />
          </mesh>
          <Html center distanceFactor={isMobile ? 3.4 : 4.6} style={{ pointerEvents: 'none' }}>
            <div
              className="skills-3d-node-pill"
              style={{ borderColor: `${item.color}55` }}
            >
              <span
                className="skills-3d-node-dot"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </div>
          </Html>
        </group>
      ))}
    </group>
  )
}

function CSS3DSkillsSphereFallback() {
  return (
    <div className="skills-3d-stage skills-3d-css-fallback">
      <div className="skills-3d-hint">
        <span className="skills-3d-hint-dot" />
        <span>3D Tech Stack Orbit</span>
      </div>
      <div className="css-3d-orbit-core">
        <div className="css-3d-gyro-ring ring-a" />
        <div className="css-3d-gyro-ring ring-b" />
        <div className="css-3d-gyro-ring ring-c" />
        <div className="css-3d-nodes-ring">
          {TECH_NODES.slice(0, 8).map((node, idx) => (
            <div
              key={node.label}
              className="skills-3d-node-pill css-3d-orbit-pill"
              style={{
                '--orbit-index': idx,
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

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export default function Skills3DOrbit() {
  const [webglReady, setWebglReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [motionScale, setMotionScale] = useState(1)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setMotionScale(reduced ? 0.3 : 1)
    setIsTouch(window.matchMedia('(pointer: coarse)').matches)
    setIsMobile(window.innerWidth < 640)

    if (supportsWebGL()) {
      setWebglReady(true)
    } else {
      setFailed(true)
    }
  }, [])

  if (failed || !webglReady) {
    return <CSS3DSkillsSphereFallback />
  }

  return (
    <SkillsOrbitErrorBoundary fallback={<CSS3DSkillsSphereFallback />} onFail={() => setFailed(true)}>
      <div className="skills-3d-stage">
        <div className="skills-3d-hint">
          <span className="skills-3d-hint-dot" />
          <span>{isTouch ? '3D Tech Stack Sphere' : 'Drag to Rotate 3D Tech Sphere'}</span>
        </div>
        <Canvas
          camera={{ position: [0, 0, isMobile ? 6.6 : 5.9], fov: 46 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.6} />
          <TechConstellation autoSpin={isTouch} motionScale={motionScale} isMobile={isMobile} />
          <OrbitControls
            enabled={!isTouch}
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.95 * motionScale}
            dampingFactor={0.07}
          />
        </Canvas>
      </div>
    </SkillsOrbitErrorBoundary>
  )
}
