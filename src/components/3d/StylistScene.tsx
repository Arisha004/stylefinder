import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Float, 
  MeshDistortMaterial, 
  Sphere, 
  PerspectiveCamera,
  Environment,
  ContactShadows,
  PresentationControls,
  MeshWobbleMaterial,
  Torus
} from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Mannequin() {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Head */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.12, 64, 64]} />
        <meshPhysicalMaterial 
          color="#d4af37" /* Gold */
          roughness={0.05} 
          metalness={0.9} 
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
      
      {/* Torso */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.22, 0.18, 0.7, 64]} />
        <meshPhysicalMaterial 
          color="#800000" /* Maroon */
          roughness={0.1} 
          metalness={0.3}
          clearcoat={1}
        />
      </mesh>
      
      {/* Abstract Rings around mannequin */}
      <Float speed={4} rotationIntensity={2} floatIntensity={2}>
        <Torus args={[0.4, 0.01, 16, 100]} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.1, 0]}>
          <meshBasicMaterial color="#d4af37" transparent opacity={0.5} />
        </Torus>
      </Float>
      <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5}>
        <Torus args={[0.45, 0.005, 16, 100]} rotation={[Math.PI / 2.5, 0.5, 0]} position={[0, 1.1, 0]}>
          <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
        </Torus>
      </Float>
    </group>
  );
}

function Particles({ count = 150 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 12;
      p[i * 3 + 1] = (Math.random() - 0.5) * 12;
      p[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return p;
  }, [count]);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.0008;
      ref.current.rotation.x += 0.0004;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.015} color="#ffffff" transparent opacity={0.3} sizeAttenuation />
    </points>
  );
}

function FloatingShapes() {
  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[0.8, 64, 64]} position={[-4, 2, -6]}>
          <MeshDistortMaterial
            color="#d4af37"
            speed={4}
            distort={0.5}
            radius={1}
            transparent
            opacity={0.15}
          />
        </Sphere>
      </Float>
      <Float speed={1.5} rotationIntensity={2} floatIntensity={3}>
        <Sphere args={[1.2, 64, 64]} position={[5, -2, -10]}>
          <MeshWobbleMaterial
            color="#800000"
            speed={2}
            factor={0.6}
            transparent
            opacity={0.1}
          />
        </Sphere>
      </Float>
    </group>
  );
}

export default function StylistScene() {
  return (
    <div className="w-full h-full min-h-[600px] relative overflow-hidden bg-black">
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[0, 1, 4.5]} fov={45} />
        
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 15]} />

        <ambientLight intensity={0.4} />
        <spotLight position={[5, 5, 5]} angle={0.25} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#d4af37" />
        <pointLight position={[5, -5, 5]} intensity={1} color="#800000" />
        
        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
          snap
        >
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
            <Mannequin />
          </Float>
        </PresentationControls>

        <FloatingShapes />
        <Particles count={300} />
        
        <ContactShadows position={[0, -0.01, 0]} opacity={0.6} scale={12} blur={2.5} far={1.5} />
        <Environment preset="night" />
      </Canvas>
      
      {/* Vignette effect */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
}
