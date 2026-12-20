import React, { Component, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

class OrbitalErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

function HolographicGyroscope({ pointerRef, motionScale = 1 }) {
  const rootRef = useRef(null)
  const outerRingRef = useRef(null)
  const midRingRef = useRef(null)
  const innerRingRef = useRef(null)
  const cageRef = useRef(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05) * motionScale

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointerRef.current.x * 0.3,
        0.06
      )
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointerRef.current.y * 0.24,
        0.06
      )
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.38
      outerRingRef.current.rotation.x += dt * 0.18
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.y -= dt * 0.5
      midRingRef.current.rotation.z -= dt * 0.24
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.58
      innerRingRef.current.rotation.y += dt * 0.34
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.2
      cageRef.current.rotation.x += dt * 0.12
    }
  })

  return (
    <Float speed={1.8 * motionScale} rotationIntensity={0.22} floatIntensity={0.28}>
      <group ref={rootRef}>
        <group ref={outerRingRef} rotation={[0.45, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[2.05, 0.02, 14, 72]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.62} />
          </mesh>
          <mesh position={[2.05, 0, 0]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshBasicMaterial color="#7dd3fc" />
          </mesh>
          <mesh position={[-2.05, 0, 0]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        </group>

        <group ref={midRingRef} rotation={[-0.65, 0.4, 0.3]}>
          <mesh>
            <torusGeometry args={[1.78, 0.022, 14, 64]} />
            <meshBasicMaterial color="#7dd3fc" transparent opacity={0.55} />
          </mesh>
          <mesh position={[0, 1.78, 0]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        <group ref={innerRingRef} rotation={[0.9, -0.5, 0]}>
          <mesh>
            <torusGeometry args={[1.52, 0.015, 12, 56]} />
            <meshBasicMaterial color="#0284c7" transparent opacity={0.7} />
          </mesh>
        </group>

        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.92, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.14} />
        </mesh>
      </group>
    </Float>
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

export default function Hero3DOrbital() {
  const [enabled, setEnabled] = useState(false)
  const [inView, setInView] = useState(true)
  const [motionScale, setMotionScale] = useState(1)
  const containerRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setMotionScale(reduced ? 0.3 : 1)

    if (!supportsWebGL()) return
    setEnabled(true)

    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  useEffect(() => {
    if (!enabled || !containerRef.current || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { rootMargin: '120px' }
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [enabled])

  if (!enabled) return null

  return (
    <OrbitalErrorBoundary>
      <div ref={containerRef} className="hero-3d-orbital-canvas" aria-hidden="true">
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          camera={{ position: [0, 0, 5.2], fov: 46 }}
          dpr={[1, 1.25]}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.6} />
          <HolographicGyroscope pointerRef={pointerRef} motionScale={motionScale} />
        </Canvas>
      </div>
    </OrbitalErrorBoundary>
  )
}
