import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'

function Stars() {
  const ref = useRef()
  const pos = useMemo(() => {
    const a = new Float32Array(900 * 3)
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 16
    return a
  }, [])
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.03 })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={900} array={pos} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#8fb4ff" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Core() {
  const outer = useRef()
  const inner = useRef()
  const { viewport } = useThree()
  const x = viewport.width > 8 ? 2.8 : 0
  useFrame((s, dt) => {
    outer.current.rotation.x += dt * 0.15
    outer.current.rotation.y += dt * 0.22
    inner.current.rotation.x -= dt * 0.3
    inner.current.rotation.z += dt * 0.25
    s.camera.position.x += (s.pointer.x * 0.7 - s.camera.position.x) * 0.04
    s.camera.position.y += (s.pointer.y * 0.5 - s.camera.position.y) * 0.04
    s.camera.lookAt(0, 0, 0)
  })
  return (
    <group position={[x, 0, 0]}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.9, 1]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.7} />
      </mesh>
    </group>
  )
}

export default function HeroScene({ active }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 7], fov: 55 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      aria-hidden
    >
      <Stars />
      <Core />
    </Canvas>
  )
}
