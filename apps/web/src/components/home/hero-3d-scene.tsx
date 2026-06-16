"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";

// Escena 3D de ambiente para el hero (React Three Fiber). Liviana y sin assets
// externos: un blob distorsionado metálico + partículas. Da profundidad 3D real.
function Blob() {
  return (
    <Float speed={1.4} rotationIntensity={1.1} floatIntensity={1.6}>
      <mesh scale={2.2} position={[1.4, 0.2, 0]}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#1d5cff"
          distort={0.45}
          speed={1.8}
          roughness={0.15}
          metalness={0.7}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3DScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#9cc4ff" />
      <directionalLight position={[-5, -2, 2]} intensity={0.8} color="#38bdf8" />
      <Blob />
      <Sparkles count={70} scale={[12, 8, 4]} size={2.5} speed={0.35} color="#9cd2ff" opacity={0.6} />
    </Canvas>
  );
}
