import React, { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

class WebGLErrorBoundary extends Component {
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

function NeuralParticleCloud({ count = 600, pointerRef, motionScale = 1 }) {
  const pointsRef = useRef(null)
  const elapsedRef = useRef(0)

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#38bdf8'),
      new THREE.Color('#7dd3fc'),
      new THREE.Color('#0284c7'),
      new THREE.Color('#60a5fa'),
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      pos[i3] = (Math.random() - 0.5) * 28
      pos[i3 + 1] = (Math.random() - 0.5) * 22
      pos[i3 + 2] = (Math.random() - 0.5) * 22 - 4

      const c = palette[i % palette.length]
      col[i3] = c.r
      col[i3 + 1] = c.g
      col[i3 + 2] = c.b
    }

    return { positions: pos, colors: col }
  }, [count])

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    const rawDt = Math.min(delta, 0.05)
    elapsedRef.current += rawDt
    const warpBoost = elapsedRef.current < 1.2 ? 1 + (1 - elapsedRef.current / 1.2) * 3.5 : 1
    const dt = rawDt * motionScale * warpBoost
    pointsRef.current.rotation.y += dt * 0.045
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointerRef.current.y * 0.09,
      0.04
    )
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -pointerRef.current.x * 0.06,
      0.04
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.085}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function FloatingWireframes({ isMobile, motionScale = 1 }) {
  const icoRef = useRef(null)
  const octRef = useRef(null)
  const torusRef = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime * motionScale
    const dt = Math.min(delta, 0.05) * motionScale

    if (icoRef.current) {
      icoRef.current.rotation.x += dt * 0.16
      icoRef.current.rotation.y += dt * 0.2
      icoRef.current.position.y = 2.4 + Math.sin(t * 0.5) * 0.4
    }
    if (octRef.current) {
      octRef.current.rotation.x -= dt * 0.14
      octRef.current.rotation.z += dt * 0.18
      octRef.current.position.y = -2.6 + Math.cos(t * 0.45) * 0.35
    }
    if (torusRef.current) {
      torusRef.current.rotation.y += dt * 0.12
      torusRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.35) * 0.15
    }
  })

  const spreadX = isMobile ? 3.0 : 6.2

  return (
    <group>
      <mesh ref={icoRef} position={[-spreadX, 2.4, -10]}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.16} />
      </mesh>

      <mesh ref={octRef} position={[spreadX, -2.6, -11]}>
        <octahedronGeometry args={[1.55, 0]} />
        <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.15} />
      </mesh>

      <mesh ref={torusRef} position={[0, 0.2, -13.5]}>
        <torusGeometry args={[3.4, 0.04, 16, 72]} />
        <meshBasicMaterial color="#0284c7" wireframe transparent opacity={0.18} />
      </mesh>
    </group>
  )
}

function CameraRig({ pointerRef, scrollRef }) {
  const introElapsedRef = useRef(0)

  useFrame((state, delta) => {
    introElapsedRef.current = Math.min(1.25, introElapsedRef.current + Math.min(delta, 0.05))
    const t = introElapsedRef.current / 1.25
    const easeOutExpo = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)
    const introZOffset = (1 - easeOutExpo) * 14

    const scrollProgress = scrollRef.current
    const targetX = pointerRef.current.x * 0.65
    const targetY = -scrollProgress * 2.4 + pointerRef.current.y * 0.45
    const targetZ = 8 - scrollProgress * 2.2 + introZOffset

    const lerpSpeed = t < 1 ? 0.14 : 0.05
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, lerpSpeed)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, lerpSpeed)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, lerpSpeed)
    state.camera.lookAt(0, -scrollProgress * 1.4, -5)
  })

  return null
}

function CSS3DBackdropFallback() {
  return (
    <div className="scene-3d-fallback" aria-hidden="true">
      <div className="scene-3d-floor-grid" />
      <div className="scene-3d-orb orb-1" />
      <div className="scene-3d-orb orb-2" />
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

export default function Scene3DBackground() {
  const [webglReady, setWebglReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [motionScale, setMotionScale] = useState(1)
  const pointerRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setMotionScale(reduced ? 0.25 : 1)

    if (supportsWebGL()) {
      setWebglReady(true)
    } else {
      setFailed(true)
    }

    const updateViewport = () => {
      setIsMobile(window.innerWidth < 768)
    }
    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0
    }

    updateViewport()
    onScroll()

    window.addEventListener('resize', updateViewport)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('resize', updateViewport)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (failed || !webglReady) {
    return <CSS3DBackdropFallback />
  }

  return (
    <WebGLErrorBoundary fallback={<CSS3DBackdropFallback />} onFail={() => setFailed(true)}>
      <div className="scene-3d-canvas" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 22], fov: 55, near: 0.1, far: 60 }}
          dpr={[1, 1.25]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <fog attach="fog" args={['#07090e', 10, 27]} />
          <ambientLight intensity={0.45} />
          <NeuralParticleCloud count={isMobile ? 220 : 620} pointerRef={pointerRef} motionScale={motionScale} />
          <FloatingWireframes isMobile={isMobile} motionScale={motionScale} />
          <CameraRig pointerRef={pointerRef} scrollRef={scrollRef} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  )
}
