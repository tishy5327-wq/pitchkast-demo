import { useFrame, useThree } from '@react-three/fiber'
import { MutableRefObject, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Text } from '@react-three/drei'

interface IdentityObjectProps {
  scrollProgressRef: MutableRefObject<number>
  reduceMotion?: boolean
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v))
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/**
 * Scroll-Driven Founder Identity Sculpture:
 * - 0.00 -> 0.20: Assembled obsidian & brushed-gold monolith with orbiting thesis ribbons
 * - 0.20 -> 0.78: Exploded architectural view revealing the glowing Conviction Core,
 *                 separated marble/gold slabs, fanned fluted columns, and expanded thesis rings
 * - 0.78 -> 1.00: Graceful reassembly and elevated framing into the editorial sections
 */
function PillarCore({
  scrollProgressRef,
  reduceMotion,
}: {
  scrollProgressRef: MutableRefObject<number>
  reduceMotion?: boolean
}) {
  const rootRef = useRef<THREE.Group>(null!)
  const mainBlockRef = useRef<THREE.Mesh>(null!)
  const capRef = useRef<THREE.Mesh>(null!)
  const cornerBlockRef = useRef<THREE.Mesh>(null!)
  const marbleRef = useRef<THREE.Mesh>(null!)
  const columnGroupRef = useRef<THREE.Group>(null!)
  const columnCapRef = useRef<THREE.Mesh>(null!)
  const coreRef = useRef<THREE.Mesh>(null!)
  const coreHaloRef = useRef<THREE.Mesh>(null!)
  const coreLightRef = useRef<THREE.PointLight>(null!)

  useFrame((state, delta) => {
    const p = scrollProgressRef.current
    // Smooth bell-curve explosion peaking around p = 0.55
    const explode = smoothstep(0.14, 0.52, p) * (1 - smoothstep(0.76, 0.98, p) * 0.65)
    const time = state.clock.elapsedTime

    if (rootRef.current) {
      const targetRotY = p * Math.PI * 1.4 + (reduceMotion ? 0 : time * 0.09)
      const mouseX = reduceMotion ? 0 : state.pointer.x * 0.16
      const mouseY = reduceMotion ? 0 : state.pointer.y * 0.1
      rootRef.current.rotation.y = lerp(rootRef.current.rotation.y, targetRotY + mouseX, Math.min(1, delta * 4))
      rootRef.current.rotation.x = lerp(rootRef.current.rotation.x, -mouseY + explode * 0.12, Math.min(1, delta * 4))
      rootRef.current.position.y = reduceMotion ? 0 : Math.sin(time * 0.65) * 0.06
    }

    // Explode primary gold monolith to upper-left
    if (mainBlockRef.current) {
      mainBlockRef.current.position.set(
        lerp(-0.55, -1.65, explode),
        lerp(0.4, 0.9, explode),
        lerp(0, 0.65, explode)
      )
      mainBlockRef.current.rotation.z = lerp(0, 0.08, explode)
    }

    // Explode diagonal crown cap upward
    if (capRef.current) {
      capRef.current.position.set(
        lerp(-0.55, -1.75, explode),
        lerp(2.28, 3.15, explode),
        lerp(0, 0.75, explode)
      )
      capRef.current.rotation.z = lerp(-0.32, -0.52, explode)
    }

    // Explode stepped corner block lower-left-front
    if (cornerBlockRef.current) {
      cornerBlockRef.current.position.set(
        lerp(-1.15, -2.1, explode),
        lerp(-1.25, -1.9, explode),
        lerp(0.55, 1.35, explode)
      )
    }

    // Explode obsidian marble block back-right
    if (marbleRef.current) {
      marbleRef.current.position.set(
        lerp(0.55, 1.55, explode),
        lerp(-0.55, -0.95, explode),
        lerp(0.25, -0.85, explode)
      )
      marbleRef.current.rotation.y = lerp(0, -0.25, explode)
    }

    // Fan out fluted columns to the right
    if (columnGroupRef.current) {
      columnGroupRef.current.position.set(
        lerp(0, 1.35, explode),
        lerp(0, 0.35, explode),
        lerp(0, 0.55, explode)
      )
    }

    if (columnCapRef.current) {
      columnCapRef.current.position.set(
        lerp(1.15, 2.5, explode),
        lerp(1.75, 2.55, explode),
        lerp(0, 0.55, explode)
      )
      columnCapRef.current.rotation.z = lerp(-0.18, -0.35, explode)
    }

    // Inner Conviction Core reveals & pulses
    if (coreRef.current && coreHaloRef.current) {
      const coreScale = lerp(0.35, 1.05, explode)
      coreRef.current.scale.setScalar(coreScale)
      coreHaloRef.current.scale.setScalar(coreScale * 1.35)
      if (!reduceMotion) {
        coreRef.current.rotation.y -= delta * 0.45
        coreRef.current.rotation.x += delta * 0.22
      }
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = lerp(0.4, 3.8, explode)
    }
  })

  return (
    <group ref={rootRef}>
      {/* Inner Conviction Core — revealed during scroll deconstruction */}
      <pointLight ref={coreLightRef} position={[0, 0.2, 0]} color="#ffd584" intensity={0.4} distance={9} />
      <mesh ref={coreRef} position={[0, 0.2, 0]}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial
          color="#f3cf86"
          emissive="#c9933b"
          emissiveIntensity={1.15}
          metalness={0.85}
          roughness={0.15}
        />
      </mesh>
      <mesh ref={coreHaloRef} position={[0, 0.2, 0]}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial
          color="#bd9350"
          wireframe
          transparent
          opacity={0.35}
          emissive="#bd9350"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Main tall brushed-gold monolith */}
      <mesh ref={mainBlockRef} position={[-0.55, 0.4, 0]}>
        <boxGeometry args={[1.05, 3.6, 1.05]} />
        <meshStandardMaterial color="#c9a45c" metalness={0.94} roughness={0.26} />
      </mesh>

      {/* Diagonal cut cap */}
      <mesh ref={capRef} position={[-0.55, 2.28, 0]} rotation={[0, 0, -0.32]}>
        <boxGeometry args={[1.05, 0.5, 1.05]} />
        <meshStandardMaterial color="#e0c080" metalness={0.95} roughness={0.2} />
      </mesh>

      {/* Left-front stepped gold block */}
      <mesh ref={cornerBlockRef} position={[-1.15, -1.25, 0.55]} rotation={[0.3, 0.4, 0.2]}>
        <boxGeometry args={[0.75, 1.1, 0.75]} />
        <meshStandardMaterial color="#b9924d" metalness={0.94} roughness={0.3} />
      </mesh>

      {/* Dark obsidian marble block */}
      <mesh ref={marbleRef} position={[0.55, -0.55, 0.25]}>
        <boxGeometry args={[0.85, 2.1, 0.85]} />
        <meshStandardMaterial color="#141118" metalness={0.45} roughness={0.38} />
      </mesh>

      {/* Fluted gold authority columns */}
      <group ref={columnGroupRef}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[1.15, 0.45, -0.28 + i * 0.14]}>
            <cylinderGeometry args={[0.055, 0.055, 2.5, 14]} />
            <meshStandardMaterial color="#d8b671" metalness={1} roughness={0.22} />
          </mesh>
        ))}
      </group>

      {/* Column architrave cap */}
      <mesh ref={columnCapRef} position={[1.15, 1.75, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.62, 0.16, 0.62]} />
        <meshStandardMaterial color="#e2c384" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  )
}

function Ribbon({
  radius,
  tilt,
  speed,
  text,
  color = '#e8cf9a',
  y = 0,
  scrollProgressRef,
  reduceMotion,
}: {
  radius: number
  tilt: [number, number, number]
  speed: number
  text: string
  color?: string
  y?: number
  scrollProgressRef: MutableRefObject<number>
  reduceMotion?: boolean
}) {
  const ref = useRef<THREE.Group>(null!)

  const curve = useMemo(() => {
    const pts: THREE.Vector3[] = []
    const N = 128
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(t) * radius, y + Math.sin(t * 2) * 0.12, Math.sin(t) * radius))
    }
    return new THREE.CatmullRomCurve3(pts, true)
  }, [radius, y])

  const ribbonGeo = useMemo(() => new THREE.TubeGeometry(curve, 220, 0.14, 6, true), [curve])

  useFrame((_, delta) => {
    const p = scrollProgressRef.current
    const explode = smoothstep(0.14, 0.55, p) * (1 - smoothstep(0.78, 0.98, p) * 0.65)
    if (ref.current) {
      if (!reduceMotion) {
        ref.current.rotation.y += delta * speed
      }
      const scale = lerp(1, 1.32, explode)
      ref.current.scale.setScalar(scale)
      ref.current.rotation.x = lerp(tilt[0], tilt[0] + 0.18, explode)
    }
  })

  const textItems = useMemo(() => {
    const words = text.split(' • ')
    return words.map((w, i) => {
      const t = (i / words.length) * Math.PI * 2 + 0.4
      return {
        word: w,
        position: [Math.cos(t) * radius, y + 0.02, Math.sin(t) * radius] as [number, number, number],
        rotation: [0, -t + Math.PI / 2, 0] as [number, number, number],
      }
    })
  }, [text, radius, y])

  return (
    <group ref={ref} rotation={tilt}>
      <mesh geometry={ribbonGeo}>
        <meshStandardMaterial
          color="#d9c9a3"
          transparent
          opacity={0.22}
          metalness={0.15}
          roughness={0.2}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.012, 8, 180]} />
        <meshStandardMaterial color="#e8cf9a" metalness={1} roughness={0.28} transparent opacity={0.85} />
      </mesh>
      {textItems.map((item, i) => (
        <Text
          key={i}
          position={item.position}
          rotation={item.rotation}
          fontSize={0.3}
          color={color}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.08}
        >
          {item.word}
        </Text>
      ))}
    </group>
  )
}

function DashedCircle({ reduceMotion }: { reduceMotion?: boolean }) {
  const lineLoopObj = useMemo(() => {
    const pts: THREE.Vector3[] = []
    const N = 200
    for (let i = 0; i < N; i++) {
      if (i % 2 === 0) {
        const t = (i / N) * Math.PI * 2
        pts.push(new THREE.Vector3(Math.cos(t) * 4.8, Math.sin(t) * 4.8, -1.4))
      }
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    const mat = new THREE.LineBasicMaterial({ color: '#8a7a55', transparent: true, opacity: 0.4 })
    return new THREE.LineLoop(geo, mat)
  }, [])

  useFrame((_, delta) => {
    if (!reduceMotion) {
      lineLoopObj.rotation.z += delta * 0.025
    }
  })

  return <primitive object={lineLoopObj} />
}

function Dust({ reduceMotion }: { reduceMotion?: boolean }) {
  const pointsObj = useMemo(() => {
    const count = 280
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 3.8
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.9
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
      const warm = Math.random() > 0.35
      const c = warm ? [1, 0.82, 0.45] : [0.75, 0.75, 0.82]
      col[i * 3] = c[0]
      col[i * 3 + 1] = c[1]
      col[i * 3 + 2] = c[2]
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const mat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
      depthWrite: false,
    })
    return new THREE.Points(geo, mat)
  }, [])

  useFrame((_, delta) => {
    if (!reduceMotion) {
      pointsObj.rotation.y += delta * 0.02
    }
  })

  return <primitive object={pointsObj} />
}

function ScrollCameraRig({ scrollProgressRef }: { scrollProgressRef: MutableRefObject<number> }) {
  const { camera } = useThree()
  const targetPos = useMemo(() => new THREE.Vector3(2.2, 0.3, 10.8), [])
  const lookTarget = useMemo(() => new THREE.Vector3(0, 0, 0), [])

  useFrame((_, delta) => {
    const p = scrollProgressRef.current
    // 4-beat Apple-style camera choreography across scroll progress
    let cx = 2.1
    let cy = 0.3
    let cz = 10.8
    let lx = -1.2

    if (p < 0.28) {
      const t = smoothstep(0, 0.28, p)
      cx = lerp(2.1, -1.8, t)
      cy = lerp(0.3, 0.9, t)
      cz = lerp(10.8, 9.4, t)
      lx = lerp(-1.2, 0.9, t)
    } else if (p < 0.6) {
      const t = smoothstep(0.28, 0.6, p)
      cx = lerp(-1.8, 2.3, t)
      cy = lerp(0.9, 1.3, t)
      cz = lerp(9.4, 8.6, t)
      lx = lerp(0.9, -1.0, t)
    } else if (p < 0.85) {
      const t = smoothstep(0.6, 0.85, p)
      cx = lerp(2.3, -1.0, t)
      cy = lerp(1.3, -0.5, t)
      cz = lerp(8.6, 8.2, t)
      lx = lerp(-1.0, 0.7, t)
    } else {
      const t = smoothstep(0.85, 1.0, p)
      cx = lerp(-1.0, 0, t)
      cy = lerp(-0.5, 0.2, t)
      cz = lerp(8.2, 10.6, t)
      lx = lerp(0.7, 0, t)
    }

    targetPos.set(cx, cy, cz)
    camera.position.lerp(targetPos, Math.min(1, delta * 4.5))
    lookTarget.lerp(new THREE.Vector3(lx, 0.1, 0), Math.min(1, delta * 4.5))
    camera.lookAt(lookTarget)
  })

  return null
}

export default function IdentityObject({ scrollProgressRef, reduceMotion }: IdentityObjectProps) {
  return (
    <>
      <ScrollCameraRig scrollProgressRef={scrollProgressRef} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 8, 6]} intensity={1.7} color="#fff3d6" />
      <directionalLight position={[-6, 2, -4]} intensity={0.85} color="#c9a45c" />
      <pointLight position={[0, -3, 4]} intensity={0.65} color="#bd9350" />

      <PillarCore scrollProgressRef={scrollProgressRef} reduceMotion={reduceMotion} />
      <DashedCircle reduceMotion={reduceMotion} />
      <Dust reduceMotion={reduceMotion} />

      <Ribbon
        radius={2.7}
        tilt={[0.9, 0, 0.35]}
        speed={0.16}
        y={0.9}
        text="FOUNDER STORY • POINT OF VIEW • CATEGORY THESIS"
        scrollProgressRef={scrollProgressRef}
        reduceMotion={reduceMotion}
      />
      <Ribbon
        radius={3.0}
        tilt={[0.55, 0, -0.5]}
        speed={-0.11}
        y={-0.1}
        text="ORIGIN & BELIEF • TRACTION & PROOF • POINT OF VIEW"
        scrollProgressRef={scrollProgressRef}
        reduceMotion={reduceMotion}
      />
      <Ribbon
        radius={2.5}
        tilt={[1.25, 0, 0.15]}
        speed={0.2}
        y={-1.0}
        text="LINKEDIN AUTHORITY • OWNED DESTINATION"
        scrollProgressRef={scrollProgressRef}
        reduceMotion={reduceMotion}
      />
    </>
  )
}
