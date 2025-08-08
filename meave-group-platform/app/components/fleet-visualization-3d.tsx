"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, Text, Html } from "@react-three/drei"
import * as THREE from "three"

function TruckModel({ position, color = "#3b82f6", label, status }: { 
  position: [number, number, number], 
  color?: string, 
  label: string,
  status: string 
}) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

  return (
    <group 
      ref={meshRef} 
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.2 : 1}
    >
      {/* Truck Body */}
      <mesh>
        <boxGeometry args={[2, 1, 0.8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      {/* Truck Cab */}
      <mesh position={[0.8, 0, 0]}>
        <boxGeometry args={[0.8, 1, 0.8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      {/* Wheels */}
      <mesh position={[-0.6, -0.6, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[-0.6, -0.6, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0.6, -0.6, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0.6, -0.6, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* Status Indicator */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.1]} />
        <meshStandardMaterial 
          color={status === 'active' ? '#10b981' : status === 'maintenance' ? '#f59e0b' : '#6b7280'} 
          emissive={status === 'active' ? '#10b981' : status === 'maintenance' ? '#f59e0b' : '#6b7280'}
          emissiveIntensity={0.3}
        />
      </mesh>

      {hovered && (
        <Html position={[0, 2, 0]} center>
          <div className="bg-slate-800 text-white p-2 rounded-lg border border-slate-600 text-sm whitespace-nowrap">
            <div className="font-semibold">{label}</div>
            <div className="text-slate-400">Status: {status}</div>
          </div>
        </Html>
      )}
    </group>
  )
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  const particleCount = 100
  const positions = new Float32Array(particleCount * 3)
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#06b6d4" transparent opacity={0.6} />
    </points>
  )
}

export function FleetVisualization3D() {
  const trucks = [
    { id: "MEV-001", position: [-4, 0, -2] as [number, number, number], color: "#3b82f6", status: "active" },
    { id: "MEV-002", position: [0, 0, 0] as [number, number, number], color: "#10b981", status: "active" },
    { id: "MEV-003", position: [4, 0, 2] as [number, number, number], color: "#f59e0b", status: "maintenance" },
    { id: "MEV-004", position: [-2, 0, 3] as [number, number, number], color: "#8b5cf6", status: "active" },
    { id: "MEV-005", position: [2, 0, -3] as [number, number, number], color: "#06b6d4", status: "idle" },
  ]

  return (
    <div className="w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
      <Canvas camera={{ position: [10, 5, 10], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#06b6d4" intensity={0.5} />
        
        <Environment preset="night" />
        
        {trucks.map((truck) => (
          <TruckModel
            key={truck.id}
            position={truck.position}
            color={truck.color}
            label={truck.id}
            status={truck.status}
          />
        ))}
        
        <FloatingParticles />
        
        <Text
          position={[0, 6, 0]}
          fontSize={1}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          Meave Group Fleet
        </Text>
        
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          maxPolarAngle={Math.PI / 2}
          minDistance={8}
          maxDistance={20}
        />
      </Canvas>
    </div>
  )
}
