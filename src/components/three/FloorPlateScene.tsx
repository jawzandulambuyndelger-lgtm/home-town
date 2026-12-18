import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { APARTMENT_TYPES } from '../../data/projectData';
import type { ApartmentTypeId } from '../../data/projectData';
import { ApartmentUnit3D } from './ApartmentUnit3D';

export interface FloorPlateSlot {
  slotId: string;
  typeId: ApartmentTypeId;
  position: [number, number, number];
  rotationY: number;
  mirrorX?: boolean;
  labelOffset: [number, number, number];
}

/**
 * HOME TOWN-ийн өгөгдсөн 08, 09, 10, 11 зураг дээрх "ТҮЛХҮҮР БАЙГУУЛАЛТ"-ын
 * яг байрлал:
 * - Дээд 2 булан: A төрөл (43.72 м²) × 2 (дунд нь шат, лифт)
 * - Дунд 2 тал:   B төрөл (42.64 м²) × 2
 * - Доод 2 булан: C төрөл (46.65 м²) × 2
 * - Доод төв:     D төрөл (38.07 м²) × 1
 */
const FLOOR_PLATE_SLOTS: FloorPlateSlot[] = [
  {
    slotId: 'A-left',
    typeId: 'A',
    position: [-6.7, 0, -5.85],
    rotationY: 0,
    mirrorX: false,
    labelOffset: [-6.7, 1.95, -5.85],
  },
  {
    slotId: 'A-right',
    typeId: 'A',
    position: [6.7, 0, -5.85],
    rotationY: 0,
    mirrorX: true,
    labelOffset: [6.7, 1.95, -5.85],
  },
  {
    slotId: 'B-left',
    typeId: 'B',
    position: [-6.4, 0, 0.2],
    rotationY: 0,
    mirrorX: false,
    labelOffset: [-6.4, 1.95, 0.2],
  },
  {
    slotId: 'B-right',
    typeId: 'B',
    position: [6.4, 0, 0.2],
    rotationY: 0,
    mirrorX: true,
    labelOffset: [6.4, 1.95, 0.2],
  },
  {
    slotId: 'C-left',
    typeId: 'C',
    position: [-6.8, 0, 6.2],
    rotationY: 0,
    mirrorX: false,
    labelOffset: [-6.8, 1.95, 6.2],
  },
  {
    slotId: 'C-right',
    typeId: 'C',
    position: [6.8, 0, 6.2],
    rotationY: 0,
    mirrorX: true,
    labelOffset: [6.8, 1.95, 6.2],
  },
  {
    slotId: 'D-center',
    typeId: 'D',
    position: [0, 0, 6.2],
    rotationY: 0,
    mirrorX: false,
    labelOffset: [0, 1.95, 6.2],
  },
];

interface FloorPlateSceneProps {
  hoveredSlotId: string | null;
  onHoverSlot: (slotId: string | null, typeId: ApartmentTypeId | null) => void;
  onSelectType: (typeId: ApartmentTypeId) => void;
  resetSignal: number;
  lowPowerMode: boolean;
  showLabels?: boolean;
}

const STUDIO_BG = new THREE.Color('#ECEAE4');

export function FloorPlateScene({
  hoveredSlotId,
  onHoverSlot,
  onSelectType,
  resetSignal,
  lowPowerMode,
  showLabels = true,
}: FloorPlateSceneProps) {
  const { scene, camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  useEffect(() => {
    scene.background = STUDIO_BG.clone();
    scene.fog = null;
  }, [scene]);

  useEffect(() => {
    camera.position.set(16.5, 20.5, 19.5);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0.5, 0.4);
      controlsRef.current.update();
    }
  }, [camera, resetSignal]);

  return (
    <>
      <ambientLight intensity={0.78} />
      <hemisphereLight args={['#FFFFFF', '#C9C4BA', 0.65]} />
      <directionalLight
        position={[18, 28, 16]}
        intensity={1.35}
        castShadow={!lowPowerMode}
        shadow-mapSize-width={lowPowerMode ? 512 : 1024}
        shadow-mapSize-height={lowPowerMode ? 512 : 1024}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
      />
      <directionalLight position={[-14, 18, -12]} intensity={0.45} />

      {/* Subtle architectural plinth */}
      <mesh position={[0, -0.24, 0.25]} receiveShadow>
        <boxGeometry args={[22.8, 0.16, 20.6]} />
        <meshStandardMaterial color="#DFDCD5" roughness={0.9} />
      </mesh>

      {/* CENTRAL ELEVATOR & STAIRCASE LOBBY CORE (matches ТҮЛХҮҮР БАЙГУУЛАЛТ) */}
      <group position={[0, 0, -2.5]}>
        {/* Hallway tiled floor */}
        <mesh position={[0, 0.01, 0.6]} receiveShadow>
          <boxGeometry args={[5.4, 0.05, 11.4]} />
          <meshStandardMaterial color="#DCD8D0" roughness={0.7} />
        </mesh>

        {/* Staircase block (top-center) */}
        <group position={[0, 0, -4.3]}>
          <mesh position={[0, 0.55, -0.8]} castShadow>
            <boxGeometry args={[5.2, 1.1, 0.2]} />
            <meshStandardMaterial color="#6D6861" roughness={0.8} />
          </mesh>
          {Array.from({ length: 7 }).map((_, i) => (
            <mesh key={`step-${i}`} position={[-1.4 + i * 0.42, 0.12 + i * 0.11, 0]} castShadow>
              <boxGeometry args={[0.38, 0.12, 1.35]} />
              <meshStandardMaterial color="#C8C4BC" roughness={0.85} />
            </mesh>
          ))}
        </group>

        {/* Two Elevator Shafts */}
        {[-1.1, 1.1].map((ex, idx) => (
          <group key={`elev-${idx}`} position={[ex, 0.56, -1.7]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.65, 1.12, 1.65]} />
              <meshStandardMaterial color="#96999E" roughness={0.65} />
            </mesh>
            <mesh position={[0, 0.02, 0.84]}>
              <boxGeometry args={[1.1, 0.92, 0.04]} />
              <meshStandardMaterial color="#585E66" metalness={0.4} roughness={0.4} />
            </mesh>
          </group>
        ))}

        {/* Elevator hall label */}
        {showLabels ? (
          <Html position={[0, 1.45, -1.7]} center distanceFactor={28} zIndexRange={[10, 0]}>
            <div className="pointer-events-none select-none whitespace-nowrap border border-charcoal/20 bg-ivory/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-slate shadow-sm backdrop-blur-sm">
              Лифт · Шат
            </div>
          </Html>
        ) : null}
      </group>

      {/* ALL 7 APARTMENT UNITS ON THE FLOOR PLATE (2×A, 2×B, 2×C, 1×D) */}
      {FLOOR_PLATE_SLOTS.map((slot) => {
        const apt = APARTMENT_TYPES.find((t) => t.id === slot.typeId)!;
        const isHovered = hoveredSlotId === slot.slotId;

        return (
          <group key={slot.slotId}>
            <ApartmentUnit3D
              typeId={slot.typeId}
              position={slot.position}
              rotationY={slot.rotationY}
              mirrorX={slot.mirrorX}
              hovered={isHovered}
              onPointerOver={() => onHoverSlot(slot.slotId, slot.typeId)}
              onPointerOut={() => onHoverSlot(null, null)}
              onClick={() => onSelectType(slot.typeId)}
            />

            {/* Clickable interactive architectural hotspot badge (Type + Area ONLY, no unit numbers!) */}
            {showLabels ? (
              <Html position={slot.labelOffset} center distanceFactor={26} zIndexRange={[10, 0]}>
                <button
                  type="button"
                  onMouseEnter={() => onHoverSlot(slot.slotId, slot.typeId)}
                  onMouseLeave={() => onHoverSlot(null, null)}
                  onClick={() => onSelectType(slot.typeId)}
                  className={`group flex items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 font-heading text-xs font-semibold shadow-md transition-all duration-200 ${
                    isHovered
                      ? 'scale-110 border-gold bg-navy text-ivory'
                      : 'border-charcoal/20 bg-ivory/95 text-charcoal hover:border-gold hover:bg-navy hover:text-ivory'
                  }`}
                >
                  <span className={isHovered ? 'text-gold' : 'text-gold-dark'}>
                    {apt.id}
                  </span>
                  <span className="h-3 w-px bg-current opacity-25" />
                  <span className="text-[11px] font-medium">{apt.areaDisplay}</span>
                </button>
              </Html>
            ) : null}
          </group>
        );
      })}

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        enablePan
        enableZoom
        minDistance={11}
        maxDistance={42}
        maxPolarAngle={Math.PI / 2 - 0.14}
        minPolarAngle={0.18}
      />
    </>
  );
}
