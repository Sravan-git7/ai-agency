import { Canvas } from '@react-three/fiber'
import { Preload, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { Particles, SignalOrb, DepthGeometry } from './SceneElements'

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />

      {/* Ambient + directional lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#ffffff" />
      <directionalLight position={[-5, -2, -5]} intensity={0.15} color="#00aaff" />

      <DepthGeometry />
      <SignalOrb />
      <Particles count={100} />

      <Preload all />
    </Canvas>
  )
}
