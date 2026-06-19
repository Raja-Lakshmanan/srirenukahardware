import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingShape({ geometry, material, position, scale, speed, scrollMultiplier = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle auto-rotation
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.x += 0.001 * speed;
      
      // Micro-bobbing
      const time = state.clock.elapsedTime;
      const basePos = position[1];
      const newY = basePos + Math.sin(time * speed) * 0.1;
      
      // Horizontal slide based on scroll
      // Using document.documentElement.scrollTop for smooth cross-browser reading
      const scrollY = document.documentElement.scrollTop || document.body.scrollTop || window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollProgress = scrollY / maxScroll;
      
      meshRef.current.position.set(
        position[0] + scrollProgress * scrollMultiplier,
        newY,
        position[2]
      );
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} material={material} position={position} scale={scale} />
  );
}

function AmbientScene() {
  const { glassMaterial, metalMaterial, navyMetalMaterial } = useMemo(() => {
    return {
      glassMaterial: new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        metalness: 0.1,
        roughness: 0.2,
        transparent: true,
        opacity: 1,
        transmission: 0.6,
        thickness: 0.5,
        ior: 1.5,
        side: THREE.DoubleSide
      }),
      metalMaterial: new THREE.MeshStandardMaterial({
        color: "#F97316", // Warm Orange/Brass tint
        metalness: 0.8,
        roughness: 0.3,
      }),
      navyMetalMaterial: new THREE.MeshStandardMaterial({
        color: "#0A2540", // Navy tint
        metalness: 0.7,
        roughness: 0.4,
      })
    };
  }, []);

  const { cylGeo, ringGeo, paneGeo, sphereGeo } = useMemo(() => {
    return {
      cylGeo: new THREE.CylinderGeometry(0.5, 0.5, 2, 32),
      ringGeo: new THREE.TorusGeometry(1, 0.15, 16, 100),
      paneGeo: new THREE.BoxGeometry(2, 3, 0.1),
      sphereGeo: new THREE.IcosahedronGeometry(1, 1)
    };
  }, []);

  return (
    <>
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#F97316" />
      <directionalLight position={[-5, -5, -5]} intensity={1} color="#0A2540" />

      {/* Glass Pane - Left side, moves left on scroll */}
      <FloatingShape geometry={paneGeo} material={glassMaterial} position={[-4, 1, -3]} scale={1.5} speed={0.8} scrollMultiplier={-3} />
      
      {/* Orange Metal Ring - Right side, moves right on scroll */}
      <FloatingShape geometry={ringGeo} material={metalMaterial} position={[4, -1, -4]} scale={1.2} speed={1.2} scrollMultiplier={4} />

      {/* Navy Cylinder - Top center, moves right */}
      <FloatingShape geometry={cylGeo} material={navyMetalMaterial} position={[1, 3, -5]} scale={0.8} speed={0.9} scrollMultiplier={2} />

      {/* Glass Icosahedron - Bottom left, moves left */}
      <FloatingShape geometry={sphereGeo} material={glassMaterial} position={[-3, -3, -4]} scale={0.9} speed={1.5} scrollMultiplier={-2} />

      {/* Second Glass Ring - Background center, moves left slowly */}
      <FloatingShape geometry={ringGeo} material={glassMaterial} position={[0, 0, -6]} scale={2} speed={0.5} scrollMultiplier={-1} />
    </>
  );
}

export default function Scene() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 50, near: 0.1, far: 100 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        style={{ background: 'transparent' }}
      >
        <AmbientScene />
      </Canvas>
    </div>
  );
}
