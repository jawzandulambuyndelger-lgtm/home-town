import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PlaygroundAndSiteProps {
  nightFactorRef: React.MutableRefObject<number>;
}

const TREE_POSITIONS: Array<[number, number, number, number]> = [
  [-21, 0, 18, 1.15],
  [-17, 0, 23, 1.0],
  [-11, 0, 25, 1.25],
  [-15, 0, 15, 0.95],
  [-6, 0, 22, 1.1],
  [-2, 0, 27, 0.9],
  [-24, 0, 12, 1.0],
  [-28, 0, -24, 1.05],
  [-28, 0, -14, 1.1],
  [-28, 0, -4, 0.95],
  [-28, 0, 6, 1.1],
  [-28, 0, 16, 1.0],
  [-28, 0, 26, 1.05],
  [-18, 0, -26.5, 1.0],
  [-10, 0, -26.5, 1.1],
  [8, 0, -26.5, 1.05],
  [16, 0, -26.5, 1.15],
  [24, 0, -26.5, 0.95],
  [20, 0, -14, 1.1],
  [22, 0, -6, 1.0],
  [24, 0, 2, 1.15],
  [28, 0, 12, 1.05],
  [28, 0, 22, 0.95],
  [2, 0, 28, 1.0],
  [22, 0, 27, 1.1],
];

const PARKED_CARS: Array<{ pos: [number, number, number]; rotY: number; color: string }> = [
  { pos: [-1.5, 0.45, -16.5], rotY: Math.PI / 2, color: '#28303B' },
  { pos: [-1.5, 0.45, -13.2], rotY: Math.PI / 2, color: '#E8E9E6' },
  { pos: [-1.5, 0.45, -9.9], rotY: Math.PI / 2, color: '#C6C8CC' },
  { pos: [-1.5, 0.45, -6.6], rotY: Math.PI / 2, color: '#9C2B32' },
  { pos: [-1.5, 0.45, -3.3], rotY: Math.PI / 2, color: '#F0F1EE' },
  { pos: [10.5, 0.45, -15.5], rotY: -Math.PI / 2, color: '#D4D6D9' },
  { pos: [10.5, 0.45, -12.2], rotY: -Math.PI / 2, color: '#38414C' },
  { pos: [10.5, 0.45, -8.9], rotY: -Math.PI / 2, color: '#F2F2EF' },
  { pos: [10.5, 0.45, -5.6], rotY: -Math.PI / 2, color: '#64707C' },
  { pos: [8.5, 0.45, 25.5], rotY: 0, color: '#8F2930' },
  { pos: [11.5, 0.45, 25.5], rotY: 0, color: '#E8EAEB' },
  { pos: [14.5, 0.45, 25.5], rotY: 0, color: '#3E556B' },
  { pos: [-26.2, 0.45, -9.0], rotY: 0, color: '#42474E' },
  { pos: [-26.2, 0.45, -2.5], rotY: 0, color: '#D9DBDE' },
  { pos: [-26.2, 0.45, 4.0], rotY: 0, color: '#2F465C' },
];

const LAMP_POSITIONS: Array<[number, number, number]> = [
  [-26.5, 0, -22],
  [-26.5, 0, 2],
  [-26.5, 0, 24],
  [-12, 0, -26.5],
  [12, 0, -26.5],
  [14.5, 0, -10],
  [14.5, 0, 2],
  [6, 0, 28],
];

const BENCH_POSITIONS: Array<{ pos: [number, number, number]; rotY: number }> = [
  { pos: [-16, 0.3, 17], rotY: Math.PI / 4 },
  { pos: [-11.5, 0.3, 21.5], rotY: Math.PI / 4 },
  { pos: [-9.5, 0.3, 15.5], rotY: -Math.PI / 2 },
];

export function PlaygroundAndSite({ nightFactorRef }: PlaygroundAndSiteProps) {
  const lampBulbMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const courtyardLampLightRef = useRef<THREE.PointLight>(null);
  const playgroundLampLightRef = useRef<THREE.PointLight>(null);
  const trunkInstRef = useRef<THREE.InstancedMesh>(null);
  const crownMainInstRef = useRef<THREE.InstancedMesh>(null);
  const crownTopInstRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const applyTreeMatrices = (
      mesh: THREE.InstancedMesh | null,
      offsetY: number,
      scaleMult: [number, number, number],
    ) => {
      if (!mesh) return;
      const dummy = new THREE.Object3D();
      TREE_POSITIONS.forEach(([x, y, z, s], i) => {
        dummy.position.set(x, y + offsetY * s, z);
        dummy.scale.set(scaleMult[0] * s, scaleMult[1] * s, scaleMult[2] * s);
        dummy.rotation.set(0, i * 1.1, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    };

    applyTreeMatrices(trunkInstRef.current, 1.4, [1, 1, 1]);
    applyTreeMatrices(crownMainInstRef.current, 3.8, [1.05, 1.15, 1.05]);
    applyTreeMatrices(crownTopInstRef.current, 5.1, [0.75, 0.85, 0.75]);
  }, []);

  useFrame(() => {
    const n = nightFactorRef.current;
    if (lampBulbMatRef.current) lampBulbMatRef.current.emissiveIntensity = 0.2 + n * 3.0;
    if (courtyardLampLightRef.current) courtyardLampLightRef.current.intensity = n * 28;
    if (playgroundLampLightRef.current) playgroundLampLightRef.current.intensity = n * 20;
  });

  const crosswalkStripes = useMemo(() => [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6], []);
  const parkingLinesZ = useMemo(() => [-18.1, -14.8, -11.5, -8.2, -4.9, -1.6], []);

  return (
    <group>
      {/* ARCHITECTURAL MAQUETTE PLINTH BASE (Matches crisp presentation in both videos!) */}
      <mesh position={[-3, -1.1, -1]} receiveShadow>
        <boxGeometry args={[92, 2.0, 92]} />
        <meshStandardMaterial color="#D6D2C9" roughness={0.9} />
      </mesh>
      <mesh position={[-3, -0.05, -1]} receiveShadow>
        <boxGeometry args={[90, 0.14, 90]} />
        <meshStandardMaterial color="#647B46" roughness={0.94} />
      </mesh>

      {/* SITE BASE PAVED SIDEWALK PLATFORM */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[52, 0.08, 56]} />
        <meshStandardMaterial color="#DDD9D0" roughness={0.85} />
      </mesh>

      {/* SOUTHWEST MANICURED GREEN LAWN PARK + WALKWAYS */}
      <mesh position={[-13.5, 0.08, 19.5]} receiveShadow>
        <boxGeometry args={[22, 0.06, 17.5]} />
        <meshStandardMaterial color="#678246" roughness={0.92} />
      </mesh>
      {/* Diagonal stone pedestrian park walkway */}
      <mesh position={[-13.5, 0.115, 19.5]} rotation={[0, Math.PI / 4, 0]} receiveShadow>
        <boxGeometry args={[2.2, 0.02, 21]} />
        <meshStandardMaterial color="#E6E2D8" roughness={0.85} />
      </mesh>

      {/* Wooden park benches */}
      {BENCH_POSITIONS.map((b, idx) => (
        <group key={`bench-${idx}`} position={b.pos} rotation={[0, b.rotY, 0]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[1.6, 0.14, 0.55]} />
            <meshStandardMaterial color="#8E6342" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.48, -0.22]} castShadow>
            <boxGeometry args={[1.6, 0.34, 0.1]} />
            <meshStandardMaterial color="#8E6342" roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* EAST GREEN BUFFER STRIP */}
      <mesh position={[23.5, 0.08, -11]} receiveShadow>
        <boxGeometry args={[6.5, 0.06, 26]} />
        <meshStandardMaterial color="#637D44" roughness={0.92} />
      </mesh>

      {/* MAIN 2-LANE AVENUE (West edge, x = -34.5) */}
      <mesh position={[-34.5, 0.05, -1]} receiveShadow>
        <boxGeometry args={[12.5, 0.06, 90]} />
        <meshStandardMaterial color="#888D94" roughness={0.86} />
      </mesh>
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={`lane-w-${i}`} position={[-34.5, 0.09, -38 + i * 9]}>
          <boxGeometry args={[0.2, 0.02, 4.2]} />
          <meshStandardMaterial color="#F2F2EE" roughness={0.6} />
        </mesh>
      ))}

      {/* NORTH CROSS STREET (z = -34.5) */}
      <mesh position={[-3, 0.05, -34.5]} receiveShadow>
        <boxGeometry args={[90, 0.06, 11]} />
        <meshStandardMaterial color="#888D94" roughness={0.86} />
      </mesh>

      {/* SOUTH PERIMETER ROAD (z = 33.5) */}
      <mesh position={[4, 0.05, 33.5]} receiveShadow>
        <boxGeometry args={[76, 0.06, 7.5]} />
        <meshStandardMaterial color="#969A9F" roughness={0.86} />
      </mesh>

      {/* ZEBRA CROSSWALKS */}
      {crosswalkStripes.map((offset, idx) => (
        <group key={`cw-${idx}`}>
          <mesh position={[-34.5 + offset * 1.15, 0.095, -26.5]}>
            <boxGeometry args={[0.55, 0.02, 3.2]} />
            <meshStandardMaterial color="#F2F2EE" roughness={0.6} />
          </mesh>
          <mesh position={[-26.2, 0.095, -34.5 + offset * 1.05]}>
            <boxGeometry args={[3.2, 0.02, 0.55]} />
            <meshStandardMaterial color="#F2F2EE" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* COURTYARD ASPHALT PARKING LOT + PAINTED WHITE STALL LINES */}
      <mesh position={[4.8, 0.08, -10.5]} receiveShadow>
        <boxGeometry args={[19.5, 0.05, 29.5]} />
        <meshStandardMaterial color="#92969D" roughness={0.84} />
      </mesh>
      {parkingLinesZ.map((pz, idx) => (
        <group key={`pline-${idx}`}>
          <mesh position={[-1.5, 0.112, pz]}>
            <boxGeometry args={[4.4, 0.015, 0.1]} />
            <meshStandardMaterial color="#ECECE8" roughness={0.6} />
          </mesh>
          <mesh position={[10.5, 0.112, pz + 0.8]}>
            <boxGeometry args={[4.4, 0.015, 0.1]} />
            <meshStandardMaterial color="#ECECE8" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Driveway connecting Gate to North Street */}
      <mesh position={[2.0, 0.08, -26.8]} receiveShadow>
        <boxGeometry args={[10.5, 0.05, 8.5]} />
        <meshStandardMaterial color="#92969D" roughness={0.84} />
      </mesh>
      {/* Secondary parking bay south of Block B */}
      <mesh position={[13.5, 0.08, 26.8]} receiveShadow>
        <boxGeometry args={[14.5, 0.05, 7.5]} />
        <meshStandardMaterial color="#92969D" roughness={0.84} />
      </mesh>

      {/* YELLOW ACCESSIBLE PARKING ZONE MARKING next to playground (matches 05 & 06) */}
      <mesh position={[-1.4, 0.112, 0.8]}>
        <boxGeometry args={[4.4, 0.02, 2.8]} />
        <meshStandardMaterial color="#D9B13B" roughness={0.65} />
      </mesh>
      <mesh position={[-1.4, 0.118, 0.8]}>
        <boxGeometry args={[3.8, 0.02, 2.2]} />
        <meshStandardMaterial color="#92969D" roughness={0.84} />
      </mesh>

      {/* UNDERGROUND GARAGE RAMP */}
      <group position={[18.5, 0, -17.5]}>
        <mesh position={[0, -0.45, 0]} rotation={[0.16, 0, 0]} receiveShadow>
          <boxGeometry args={[5.2, 0.15, 11.5]} />
          <meshStandardMaterial color="#7B7F86" roughness={0.88} />
        </mesh>
        <mesh position={[-2.7, 0.45, 0]} castShadow>
          <boxGeometry args={[0.35, 1.0, 11.5]} />
          <meshStandardMaterial color="#D8D7D3" roughness={0.75} />
        </mesh>
        <mesh position={[2.7, 0.45, 0]} castShadow>
          <boxGeometry args={[0.35, 1.0, 11.5]} />
          <meshStandardMaterial color="#D8D7D3" roughness={0.75} />
        </mesh>
      </group>

      {/* FENCED CHILDREN'S PLAYGROUND (Matches 05_childrens_playground.webp!) */}
      <group position={[-0.2, 0.09, 7.2]}>
        <mesh position={[0, 0.02, 0]} receiveShadow>
          <boxGeometry args={[10.8, 0.06, 9.6]} />
          <meshStandardMaterial color="#AA6460" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.65, -4.8]}>
          <boxGeometry args={[10.9, 1.3, 0.12]} />
          <meshStandardMaterial color="#2C2F34" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.65, 4.8]}>
          <boxGeometry args={[10.9, 1.3, 0.12]} />
          <meshStandardMaterial color="#2C2F34" roughness={0.6} />
        </mesh>
        <mesh position={[-5.4, 0.65, 0]}>
          <boxGeometry args={[0.12, 1.3, 9.6]} />
          <meshStandardMaterial color="#2C2F34" roughness={0.6} />
        </mesh>

        {/* Circular orange-rimmed sandbox */}
        <mesh position={[2.8, 0.22, -2.5]} castShadow>
          <cylinderGeometry args={[1.65, 1.75, 0.36, 20]} />
          <meshStandardMaterial color="#B85C28" roughness={0.7} />
        </mesh>
        <mesh position={[2.8, 0.26, -2.5]}>
          <cylinderGeometry args={[1.25, 1.25, 0.32, 18]} />
          <meshStandardMaterial color="#E5D7B8" roughness={0.95} />
        </mesh>

        {/* Wood & blue climbing playhouse with pitched roof & slide */}
        <group position={[-0.4, 0, -0.4]}>
          <mesh position={[0, 1.0, 0]} castShadow>
            <boxGeometry args={[2.1, 2.0, 1.8]} />
            <meshStandardMaterial color="#DFC9A4" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.6, 0.94]}>
            <boxGeometry args={[1.9, 1.1, 0.1]} />
            <meshStandardMaterial color="#2A6AC2" roughness={0.5} />
          </mesh>
          <mesh position={[0, 2.45, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[1.7, 0.95, 4]} />
            <meshStandardMaterial color="#B55528" roughness={0.65} />
          </mesh>
          <mesh position={[-1.9, 0.65, 0]} rotation={[0, 0, 0.42]} castShadow>
            <boxGeometry args={[2.3, 0.14, 0.72]} />
            <meshStandardMaterial color="#BD6228" roughness={0.45} />
          </mesh>
        </group>

        {/* Red outdoor fitness bars */}
        {[-3.6, -2.5].map((fx, i) => (
          <group key={`fit-${i}`} position={[fx, 0.7, 3.1]}>
            <mesh position={[0, 0, -0.5]}>
              <cylinderGeometry args={[0.06, 0.06, 1.4, 8]} />
              <meshStandardMaterial color="#C83434" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0, 0.5]}>
              <cylinderGeometry args={[0.06, 0.06, 1.4, 8]} />
              <meshStandardMaterial color="#C83434" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 1.05, 8]} />
              <meshStandardMaterial color="#D8DCE0" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>
        ))}
      </group>

      {/* STYLIZED PARKED VEHICLES */}
      {PARKED_CARS.map((car, idx) => (
        <group key={`car-${idx}`} position={car.pos} rotation={[0, car.rotY, 0]}>
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[1.75, 0.68, 4.1]} />
            <meshStandardMaterial color={car.color} roughness={0.35} metalness={0.45} />
          </mesh>
          <mesh position={[0, 0.68, -0.15]} castShadow>
            <boxGeometry args={[1.48, 0.52, 2.05]} />
            <meshStandardMaterial color="#2A343E" roughness={0.2} metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* INSTANCED DECIDUOUS TREES */}
      <instancedMesh
        ref={trunkInstRef}
        args={[undefined, undefined, TREE_POSITIONS.length]}
        castShadow
      >
        <cylinderGeometry args={[0.16, 0.24, 2.8, 6]} />
        <meshStandardMaterial color="#584738" roughness={0.95} />
      </instancedMesh>
      <instancedMesh
        ref={crownMainInstRef}
        args={[undefined, undefined, TREE_POSITIONS.length]}
        castShadow
      >
        <dodecahedronGeometry args={[1.85, 1]} />
        <meshStandardMaterial color="#516E38" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={crownTopInstRef}
        args={[undefined, undefined, TREE_POSITIONS.length]}
        castShadow
      >
        <dodecahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial color="#658646" roughness={0.9} />
      </instancedMesh>

      {/* MODERN DARK STREETLAMPS */}
      {LAMP_POSITIONS.map(([lx, ly, lz], idx) => (
        <group key={`lamp-${idx}`} position={[lx, ly, lz]}>
          <mesh position={[0, 3.0, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.11, 6.0, 6]} />
            <meshStandardMaterial color="#25282E" roughness={0.5} metalness={0.5} />
          </mesh>
          <mesh position={[0.45, 5.95, 0]}>
            <boxGeometry args={[1.1, 0.12, 0.22]} />
            <meshStandardMaterial color="#25282E" roughness={0.5} />
          </mesh>
          <mesh position={[0.78, 5.86, 0]}>
            <boxGeometry args={[0.42, 0.08, 0.18]} />
            <meshStandardMaterial
              ref={idx === 0 ? lampBulbMatRef : undefined}
              color="#FFF4DA"
              emissive="#FFD993"
              emissiveIntensity={1.0}
            />
          </mesh>
        </group>
      ))}

      <pointLight
        ref={courtyardLampLightRef}
        position={[5, 8.5, -10]}
        color="#FFDFA8"
        intensity={0}
        distance={36}
        decay={2}
      />
      <pointLight
        ref={playgroundLampLightRef}
        position={[0, 7.5, 8]}
        color="#FFE2B3"
        intensity={0}
        distance={26}
        decay={2}
      />
    </group>
  );
}
