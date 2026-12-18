import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EntranceGateProps {
  position: [number, number, number];
  rotationY?: number;
  nightFactorRef: React.MutableRefObject<number>;
}

/**
 * 02_main_gate_exterior.webp дээрх гол орцны хаалганы сэргээн бүтээлт:
 * бараан саарал чулуун арк, дотор ирмэгийн LED гэрэлтүүлэг,
 * HT тэмдэглэгээний алтлаг самбар, автомат хаалт болон ногоон тохижилт.
 */
export function EntranceGate({
  position,
  rotationY = 0,
  nightFactorRef,
}: EntranceGateProps) {
  const ledMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const gateLightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    const n = nightFactorRef.current;
    if (ledMatRef.current) {
      ledMatRef.current.emissiveIntensity = 0.85 + n * 2.4;
    }
    if (gateLightRef.current) {
      gateLightRef.current.intensity = n * 24;
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Left wide monolithic pier */}
      <mesh position={[-5.4, 3.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 6.0, 1.3]} />
        <meshStandardMaterial color="#373A40" roughness={0.78} metalness={0.1} />
      </mesh>

      {/* Right slender pier */}
      <mesh position={[5.6, 2.65, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 5.3, 1.3]} />
        <meshStandardMaterial color="#373A40" roughness={0.78} metalness={0.1} />
      </mesh>

      {/* Overhead cantilevered architectural beam (slight taper matching 02) */}
      <mesh position={[0.1, 5.45, 0]} rotation={[0, 0, -0.055]} castShadow receiveShadow>
        <boxGeometry args={[13.2, 1.45, 1.35]} />
        <meshStandardMaterial color="#373A40" roughness={0.76} metalness={0.12} />
      </mesh>

      {/* Continuous glowing architectural LED strip along inner portal edge */}
      <mesh position={[-3.68, 2.55, 0.68]}>
        <boxGeometry args={[0.14, 5.1, 0.08]} />
        <meshStandardMaterial
          ref={ledMatRef}
          color="#FFFFFF"
          emissive="#FFF3DC"
          emissiveIntensity={1.0}
        />
      </mesh>
      <mesh position={[5.02, 2.32, 0.68]}>
        <boxGeometry args={[0.14, 4.65, 0.08]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFF3DC"
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh position={[0.68, 4.86, 0.68]} rotation={[0, 0, -0.055]}>
        <boxGeometry args={[8.85, 0.14, 0.08]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFF3DC"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Champagne / rose-gold HT architectural accent monogram on left pier */}
      <group position={[-5.4, 3.25, 0.69]}>
        {/* Stylized 'H' */}
        <mesh position={[-0.55, 0, 0]}>
          <boxGeometry args={[0.16, 1.15, 0.06]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.65} roughness={0.3} />
        </mesh>
        <mesh position={[-0.05, 0, 0]}>
          <boxGeometry args={[0.16, 1.15, 0.06]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.65} roughness={0.3} />
        </mesh>
        <mesh position={[-0.3, 0.02, 0]}>
          <boxGeometry args={[0.56, 0.14, 0.06]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.65} roughness={0.3} />
        </mesh>
        {/* Stylized 'T' */}
        <mesh position={[0.55, 0.5, 0]}>
          <boxGeometry args={[0.8, 0.15, 0.06]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.65} roughness={0.3} />
        </mesh>
        <mesh position={[0.55, -0.04, 0]}>
          <boxGeometry args={[0.16, 1.08, 0.06]} />
          <meshStandardMaterial color="#C5A46D" metalness={0.65} roughness={0.3} />
        </mesh>
      </group>

      {/* Automatic orange barrier posts + boom arms */}
      <mesh position={[-3.0, 0.55, 0.25]} castShadow>
        <boxGeometry args={[0.35, 1.1, 0.35]} />
        <meshStandardMaterial color="#D97A2B" roughness={0.4} />
      </mesh>
      <mesh position={[-1.25, 0.9, 0.25]}>
        <boxGeometry args={[3.4, 0.09, 0.09]} />
        <meshStandardMaterial color="#EFEFEF" roughness={0.4} />
      </mesh>
      <mesh position={[4.2, 0.55, 0.25]} castShadow>
        <boxGeometry args={[0.35, 1.1, 0.35]} />
        <meshStandardMaterial color="#D97A2B" roughness={0.4} />
      </mesh>

      {/* Decorative pale boulders & ornamental shrubs at left pier base (matches 02) */}
      <mesh position={[-6.4, 0.4, 1.5]} scale={[1.4, 0.55, 0.9]} castShadow>
        <dodecahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial color="#D2C8B6" roughness={0.9} />
      </mesh>
      <mesh position={[-8.2, 0.55, 1.3]} castShadow>
        <sphereGeometry args={[0.75, 8, 8]} />
        <meshStandardMaterial color="#6F8448" roughness={0.9} />
      </mesh>
      <mesh position={[-9.2, 0.45, 1.4]} castShadow>
        <sphereGeometry args={[0.6, 8, 8]} />
        <meshStandardMaterial color="#7D9354" roughness={0.9} />
      </mesh>

      {/* Dark metal vertical picket perimeter fence extending left */}
      <mesh position={[-11.0, 1.0, -0.2]} castShadow>
        <boxGeometry args={[7.8, 2.0, 0.12]} />
        <meshStandardMaterial color="#25282D" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Night accent glow */}
      <pointLight
        ref={gateLightRef}
        position={[0.5, 4.3, 1.6]}
        color="#FFE5B8"
        intensity={0}
        distance={22}
        decay={2}
      />
    </group>
  );
}
