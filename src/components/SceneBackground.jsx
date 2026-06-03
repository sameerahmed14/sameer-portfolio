import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useRef } from "react";

function MouseCameraRig() {
  const { camera, mouse } = useThree();

  useFrame(() => {
    camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.03;
    camera.position.y += (mouse.y * 0.8 + 1.5 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function MovingGrid() {
  const gridRef = useRef();

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.z = state.clock.elapsedTime * 0.025;
      gridRef.current.position.y =
        -2 + Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
    }
  });

  return (
    <group ref={gridRef} rotation={[Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <gridHelper args={[46, 46, "#ffffff", "#3b3b3b"]} />
    </group>
  );
}

function FloatingCore() {
  const coreRef = useRef();
  const ringOneRef = useRef();
  const ringTwoRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.x = time * 0.18;
      coreRef.current.rotation.y = time * 0.24;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.x = time * 0.22;
      ringOneRef.current.rotation.z = time * 0.12;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y = time * -0.18;
      ringTwoRef.current.rotation.z = time * 0.16;
    }
  });

  return (
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.8}>
      <group position={[0, 0.25, -1]}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>

        <mesh ref={ringOneRef}>
          <torusGeometry args={[2.25, 0.008, 16, 120]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.006, 16, 120]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingParticles() {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.035;
    }
  });

  const particles = Array.from({ length: 28 }, (_, index) => ({
    id: index,
    x: Math.sin(index * 1.7) * 5,
    y: Math.cos(index * 2.1) * 2.5,
    z: Math.sin(index * 0.9) * 4,
    size: 0.025 + (index % 4) * 0.01,
  }));

  return (
    <group ref={groupRef}>
      {particles.map((particle) => (
        <mesh
          key={particle.id}
          position={[particle.x, particle.y, particle.z]}
        >
          <sphereGeometry args={[particle.size, 12, 12]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function SceneBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-[#031923]">
      <Canvas camera={{ position: [0, 1.5, 7], fov: 55 }}>
        <MouseCameraRig />

        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.4} />
        <pointLight position={[-5, -2, 3]} intensity={0.8} />

        <Stars
          radius={90}
          depth={55}
          count={1200}
          factor={3.2}
          saturation={0}
          fade
          speed={0.45}
        />

        <FloatingParticles />
        <FloatingCore />
        <MovingGrid />
      </Canvas>
    </div>
  );
}

export default SceneBackground;