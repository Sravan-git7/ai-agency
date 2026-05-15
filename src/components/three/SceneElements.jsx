import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Ambient particles floating in the scene
export function Particles({ count = 120 }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15
      ),
      speed: 0.002 + Math.random() * 0.004,
      offset: Math.random() * Math.PI * 2,
      scale: 0.02 + Math.random() * 0.06,
    }))
  }, [count])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    particles.forEach((p, i) => {
      const y = p.position.y + Math.sin(t * p.speed + p.offset) * 0.3
      dummy.position.set(p.position.x, y, p.position.z)
      dummy.scale.setScalar(p.scale)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial color="#9fb3c8" transparent opacity={0.25} />
    </instancedMesh>
  )
}

// Subtle animated signal orb — the centerpiece light source
export function SignalOrb() {
  const orbRef = useRef()
  const glowRef = useRef()
  const ringRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    if (orbRef.current) {
      orbRef.current.position.y = Math.sin(t * 0.4) * 0.3
      orbRef.current.position.x = Math.sin(t * 0.25) * 0.5
      orbRef.current.rotation.y = t * 0.2
    }
    if (glowRef.current) {
      const s = 1 + Math.sin(t * 0.8) * 0.12
      glowRef.current.scale.setScalar(s)
      glowRef.current.material.opacity = 0.06 + Math.sin(t * 0.8) * 0.03
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.15
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.15
      ringRef.current.material.opacity = 0.15 + Math.sin(t * 0.6) * 0.05
    }
  })

  return (
    <group>
      {/* Core orb */}
      <mesh ref={orbRef}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color="#00ffcc"
          emissive="#00ffcc"
          emissiveIntensity={1.2}
          metalness={0.2}
          roughness={0.1}
        />
      </mesh>

      {/* Outer glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.4, 16, 16]} />
        <meshBasicMaterial color="#00ffcc" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>

      {/* Orbital ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.006, 8, 80]} />
        <meshBasicMaterial color="#00aaff" transparent opacity={0.18} />
      </mesh>

      {/* Point light from orb */}
      <pointLight color="#00ffcc" intensity={1.5} distance={8} decay={2} />
    </group>
  )
}

// Floating geometric depth elements
export function DepthGeometry() {
  const group = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = t * 0.04
      group.current.rotation.x = Math.sin(t * 0.02) * 0.05
    }
  })

  return (
    <group ref={group}>
      {/* Far background grid plane */}
      <mesh position={[0, -5, -8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 40, 24, 24]} />
        <meshBasicMaterial
          color="#00aaff"
          transparent
          opacity={0.04}
          wireframe
        />
      </mesh>

      {/* Scattered wireframe cubes */}
      {[
        { pos: [-7, 1, -5], rot: [0.3, 0.5, 0], scale: 0.8 },
        { pos: [8, -2, -6], rot: [0.8, 0.2, 0.4], scale: 1.2 },
        { pos: [-4, -3, -4], rot: [0.1, 0.9, 0.2], scale: 0.5 },
        { pos: [5, 3, -7], rot: [0.6, 0.1, 0.7], scale: 0.9 },
        { pos: [0, 5, -9], rot: [0.2, 0.4, 0.8], scale: 1.4 },
      ].map(({ pos, rot, scale }, i) => (
        <mesh key={i} position={pos} rotation={rot} scale={scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#00aaff' : '#00ffcc'} transparent opacity={0.06} wireframe />
        </mesh>
      ))}

      {/* Icosahedron mid-depth */}
      <mesh position={[-6, 2, -3]}>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshBasicMaterial color="#bf00ff" transparent opacity={0.08} wireframe />
      </mesh>
      <mesh position={[6, -1, -4]}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshBasicMaterial color="#ff6b00" transparent opacity={0.08} wireframe />
      </mesh>
    </group>
  )
}
