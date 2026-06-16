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
          color="#2f4d86"
          distort={0.4}
          speed={1.4}
          roughness={0.2}
          metalness={0.65}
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
      <directionalLight position={[5, 5, 5]} intensity={1.3} color="#c3cbe0" />
      <directionalLight position={[-5, -2, 2]} intensity={0.7} color="#5e6f93" />
      <Blob />
      <Sparkles count={40} scale={[12, 8, 4]} size={2} speed={0.3} color="#c9d2e6" opacity={0.45} />
    </Canvas>
  );
}
