import React, { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, MeshDistortMaterial, Environment, Text3D, Center } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import * as THREE from 'three'

function RotatingRing({ radius, speed, color }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    ref.current.rotation.x = clock.getElapsedTime() * speed
    ref.current.rotation.y = clock.getElapsedTime() * speed * 0.6
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
    </mesh>
  )
}

function HeroOrb() {
  const meshRef = useRef()
  useFrame(({ clock }) => {
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.3
  })
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow>
        <icosahedronGeometry args={[1.5, 4]} />
        <MeshDistortMaterial
          color="#6C63FF"
          emissive="#4C3FBF"
          emissiveIntensity={0.4}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 60 }} style={{ height: '100vh' }}>
      <color attach="background" args={['#0A0A0F']} />
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#6C63FF" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#FF6584" />
      <Stars radius={100} depth={50} count={4000} factor={4} fade speed={1} />
      <HeroOrb />
      <RotatingRing radius={2.5} speed={0.4} color="#6C63FF" />
      <RotatingRing radius={3.2} speed={-0.25} color="#FF6584" />
      <RotatingRing radius={4} speed={0.15} color="#43E8D8" />
      <Environment preset="night" />
      <EffectComposer>
        <Bloom luminanceThreshold={0.3} luminanceSmoothing={0.9} intensity={1.2} />
        <ChromaticAberration offset={[0.001, 0.001]} />
      </EffectComposer>
    </Canvas>
  )
}
