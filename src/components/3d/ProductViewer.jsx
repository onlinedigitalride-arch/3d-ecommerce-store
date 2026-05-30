import React, { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Float, MeshDistortMaterial } from '@react-three/drei'

function ProductMesh({ color = '#6C63FF' }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.getElapsedTime() * 0.5
  })
  return (
    <Float speed={1.5} floatIntensity={0.3}>
      <mesh ref={ref} castShadow>
        <boxGeometry args={[1.5, 2, 1.5]} />
        <MeshDistortMaterial color={color} distort={0.15} speed={1.5} roughness={0.1} metalness={0.9} />
      </mesh>
    </Float>
  )
}

export default function ProductViewer({ color }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} style={{ height: '400px', borderRadius: '16px' }}>
      <color attach="background" args={['#111118']} />
      <ambientLight intensity={0.4} />
      <spotLight position={[5, 10, 5]} intensity={2} castShadow />
      <pointLight position={[-5, 0, -5]} intensity={0.5} color="#FF6584" />
      <Suspense fallback={null}>
        <ProductMesh color={color} />
        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={8} blur={2} />
        <Environment preset="studio" />
      </Suspense>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  )
}
