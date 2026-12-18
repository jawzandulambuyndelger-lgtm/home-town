import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { BLOCKS } from '../../data/projectData';
import type { BlockId } from '../../data/projectData';

interface TowerBuildingProps {
  blockId: BlockId;
  position: [number, number, number];
  hasPodium?: boolean;
  isSelected: boolean;
  selectedFloor: number;
  hoveredFloor: number | null;
  interactiveFloors: boolean;
  showLabels?: boolean;
  nightFactorRef: React.MutableRefObject<number>;
  onSelectBlock: (block: BlockId) => void;
  onHoverFloor: (block: BlockId, floor: number | null) => void;
  onClickFloor: (block: BlockId, floor: number) => void;
}

const TOTAL_FLOORS = 16;
const BASE_HEIGHT = 6.8;
const UPPER_FLOORS = TOTAL_FLOORS - 2;
const FLOOR_HEIGHT = 2.85;
const TOWER_W = 16.4;
const TOWER_D = 21.2;
const UPPER_HEIGHT = UPPER_FLOORS * FLOOR_HEIGHT;
const TOTAL_HEIGHT = BASE_HEIGHT + UPPER_HEIGHT;

function hashWindow(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function getFloorSliceMetrics(floor: number): { y: number; h: number } {
  if (floor <= 2) {
    const h = BASE_HEIGHT / 2;
    return { y: (floor - 0.5) * h, h };
  }
  return {
    y: BASE_HEIGHT + (floor - 2.5) * FLOOR_HEIGHT,
    h: FLOOR_HEIGHT,
  };
}

export function TowerBuilding({
  blockId,
  position,
  hasPodium = false,
  isSelected,
  selectedFloor,
  hoveredFloor,
  interactiveFloors,
  showLabels = true,
  nightFactorRef,
  onSelectBlock,
  onHoverFloor,
  onClickFloor,
}: TowerBuildingProps) {
  const litWinMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const warmWinMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const dimWinMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const podiumGlassMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const selectionRingMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const windowGroups = useMemo(() => {
    const litWarm: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number] }> = [];
    const litSoft: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number] }> = [];
    const unlit: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number] }> = [];

    const seedOffset = blockId === 'A' ? 17 : 83;
    const xColsLong = [-5.8, -2.9, 2.9, 5.8];
    const zColsSide = [-7.6, -4.2, 0, 4.2, 7.6];

    for (let f = 0; f < UPPER_FLOORS; f++) {
      const y = BASE_HEIGHT + f * FLOOR_HEIGHT + FLOOR_HEIGHT * 0.52;

      for (const side of [-1, 1]) {
        const z = side * (TOWER_D / 2 + 0.06);
        const rotY = side === 1 ? 0 : Math.PI;
        xColsLong.forEach((x, idx) => {
          const r = hashWindow(seedOffset + f * 31 + idx * 7 + (side > 0 ? 3 : 11));
          const entry = {
            pos: [x, y, z] as [number, number, number],
            rot: [0, rotY, 0] as [number, number, number],
            scale: [1.55, 1.65, 0.08] as [number, number, number],
          };
          if (r > 0.66) litWarm.push(entry);
          else if (r > 0.38) litSoft.push(entry);
          else unlit.push(entry);
        });
      }

      for (const side of [-1, 1]) {
        const x = side * (TOWER_W / 2 + 0.06);
        const rotY = side === 1 ? Math.PI / 2 : -Math.PI / 2;
        zColsSide.forEach((z, idx) => {
          const r = hashWindow(seedOffset + f * 53 + idx * 13 + (side > 0 ? 5 : 19));
          const entry = {
            pos: [x, y, z] as [number, number, number],
            rot: [0, rotY, 0] as [number, number, number],
            scale: [1.75, 1.65, 0.08] as [number, number, number],
          };
          if (r > 0.68) litWarm.push(entry);
          else if (r > 0.4) litSoft.push(entry);
          else unlit.push(entry);
        });
      }
    }

    return { litWarm, litSoft, unlit };
  }, [blockId]);

  const litWarmMeshRef = useRef<THREE.InstancedMesh>(null);
  const litSoftMeshRef = useRef<THREE.InstancedMesh>(null);
  const unlitMeshRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const applyInstances = (
      mesh: THREE.InstancedMesh | null,
      items: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number] }>,
    ) => {
      if (!mesh) return;
      const dummy = new THREE.Object3D();
      items.forEach((item, i) => {
        dummy.position.set(...item.pos);
        dummy.rotation.set(...item.rot);
        dummy.scale.set(...item.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    };

    applyInstances(litWarmMeshRef.current, windowGroups.litWarm);
    applyInstances(litSoftMeshRef.current, windowGroups.litSoft);
    applyInstances(unlitMeshRef.current, windowGroups.unlit);
  }, [windowGroups]);

  useFrame(({ clock }) => {
    const n = nightFactorRef.current;

    if (litWinMatRef.current) litWinMatRef.current.emissiveIntensity = n * 1.45;
    if (warmWinMatRef.current) warmWinMatRef.current.emissiveIntensity = n * 0.72;
    if (dimWinMatRef.current) dimWinMatRef.current.emissiveIntensity = n * 0.08;
    if (podiumGlassMatRef.current) podiumGlassMatRef.current.emissiveIntensity = n * 0.85;
    if (selectionRingMatRef.current) {
      selectionRingMatRef.current.opacity = isSelected
        ? 0.75 + Math.sin(clock.elapsedTime * 2.2) * 0.16
        : 0;
    }
  });

  const floorLines = useMemo(() => {
    const arr: number[] = [];
    for (let f = 1; f <= UPPER_FLOORS; f++) {
      arr.push(BASE_HEIGHT + f * FLOOR_HEIGHT);
    }
    return arr;
  }, []);

  const allFloors = useMemo(
    () => Array.from({ length: TOTAL_FLOORS }, (_, i) => i + 1),
    [],
  );

  const activeHighlightFloor = hoveredFloor ?? (isSelected ? selectedFloor : null);
  const blockInfo = BLOCKS[blockId];

  return (
    <group position={position}>
      {/* FLOATING ARCHITECTURAL BLOCK CALLOUT ABOVE ROOF (Matches both videos!) */}
      {showLabels ? (
        <Html position={[0, TOTAL_HEIGHT + 7.2, 0]} center distanceFactor={82} zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={() => onSelectBlock(blockId)}
            className={`flex flex-col items-center whitespace-nowrap border px-3.5 py-2 shadow-lg transition-all duration-200 ${
              isSelected
                ? 'border-gold bg-navy text-ivory scale-105'
                : 'border-charcoal/20 bg-ivory/95 text-charcoal hover:border-gold hover:bg-navy hover:text-ivory'
            }`}
          >
            <span className="font-heading text-xs font-semibold tracking-wider">
              {blockInfo.name}
            </span>
            <span
              className={`mt-0.5 text-[10px] ${
                isSelected ? 'text-gold' : 'text-slate'
              }`}
            >
              {blockInfo.apartments} айл · {blockInfo.floors} давхар
            </span>
          </button>
        </Html>
      ) : null}

      {/* 2-STORY DARK CHARCOAL BASE */}
      <mesh position={[0, BASE_HEIGHT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[TOWER_W + 0.3, BASE_HEIGHT, TOWER_D + 0.3]} />
        <meshStandardMaterial color="#34383E" roughness={0.78} metalness={0.12} />
      </mesh>

      <mesh position={[0, BASE_HEIGHT * 0.5, TOWER_D / 2 + 0.18]}>
        <boxGeometry args={[TOWER_W - 2.2, BASE_HEIGHT * 0.64, 0.08]} />
        <meshStandardMaterial
          ref={podiumGlassMatRef}
          color="#263340"
          emissive="#F6D59B"
          emissiveIntensity={0}
          roughness={0.18}
          metalness={0.6}
        />
      </mesh>
      <mesh position={[0, BASE_HEIGHT * 0.5, -TOWER_D / 2 - 0.18]}>
        <boxGeometry args={[TOWER_W - 2.2, BASE_HEIGHT * 0.64, 0.08]} />
        <meshStandardMaterial color="#263340" roughness={0.18} metalness={0.6} />
      </mesh>

      {/* EXTENDED 2-STORY COMMERCIAL PODIUM (Block A — matches 01, 04, 07) */}
      {hasPodium ? (
        <group>
          <mesh position={[-3.4, BASE_HEIGHT / 2, 3.6]} castShadow receiveShadow>
            <boxGeometry args={[TOWER_W + 7.2, BASE_HEIGHT, TOWER_D + 7.4]} />
            <meshStandardMaterial color="#2D3137" roughness={0.75} metalness={0.15} />
          </mesh>
          <mesh position={[-3.4, BASE_HEIGHT + 0.25, 3.6]} castShadow receiveShadow>
            <boxGeometry args={[TOWER_W + 8.0, 0.55, TOWER_D + 8.2]} />
            <meshStandardMaterial color="#ECECE8" roughness={0.45} />
          </mesh>
          <mesh position={[-3.4, BASE_HEIGHT + 0.56, 3.6]} receiveShadow>
            <boxGeometry args={[TOWER_W + 6.9, 0.12, TOWER_D + 7.1]} />
            <meshStandardMaterial color="#303846" roughness={0.85} />
          </mesh>
          <mesh position={[-3.4, BASE_HEIGHT + 0.95, 3.6 + (TOWER_D + 7.1) / 2]}>
            <boxGeometry args={[TOWER_W + 7.1, 0.8, 0.35]} />
            <meshStandardMaterial color="#3B3F46" roughness={0.75} />
          </mesh>
          <mesh position={[-3.4 - (TOWER_W + 7.1) / 2, BASE_HEIGHT + 0.95, 3.6]}>
            <boxGeometry args={[0.35, 0.8, TOWER_D + 7.1]} />
            <meshStandardMaterial color="#3B3F46" roughness={0.75} />
          </mesh>
          <mesh position={[-3.4 - (TOWER_W + 7.2) / 2 - 0.05, BASE_HEIGHT * 0.48, 3.6]}>
            <boxGeometry args={[0.1, BASE_HEIGHT * 0.72, TOWER_D + 5.6]} />
            <meshStandardMaterial color="#2A3A47" roughness={0.15} metalness={0.65} />
          </mesh>
          <mesh position={[-3.4, BASE_HEIGHT * 0.48, 3.6 + (TOWER_D + 7.4) / 2 + 0.05]}>
            <boxGeometry args={[TOWER_W + 5.6, BASE_HEIGHT * 0.72, 0.1]} />
            <meshStandardMaterial color="#2A3A47" roughness={0.15} metalness={0.65} />
          </mesh>

          {/* Twin white tensile shade canopies on Block A podium terrace (matches 04) */}
          {[
            [-11.8, BASE_HEIGHT + 0.6, -4.6],
            [2.4, BASE_HEIGHT + 0.6, 14.5],
          ].map(([cx, cy, cz], idx) => (
            <group key={idx} position={[cx, cy, cz]}>
              {[
                [-2.2, 1.5, -2.2],
                [2.2, 1.5, -2.2],
                [-2.2, 1.5, 2.2],
                [2.2, 1.5, 2.2],
              ].map(([px, py, pz], pIdx) => (
                <mesh key={pIdx} position={[px, py, pz]} castShadow>
                  <boxGeometry args={[0.18, 3.0, 0.18]} />
                  <meshStandardMaterial color="#2C2E33" roughness={0.5} metalness={0.4} />
                </mesh>
              ))}
              <mesh position={[0, 3.0, -2.2]}>
                <boxGeometry args={[4.6, 0.16, 0.16]} />
                <meshStandardMaterial color="#2C2E33" roughness={0.5} />
              </mesh>
              <mesh position={[0, 3.0, 2.2]}>
                <boxGeometry args={[4.6, 0.16, 0.16]} />
                <meshStandardMaterial color="#2C2E33" roughness={0.5} />
              </mesh>
              <mesh position={[0, 3.15, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
                <coneGeometry args={[3.15, 0.95, 4]} />
                <meshStandardMaterial color="#F7F7F5" roughness={0.55} side={THREE.DoubleSide} />
              </mesh>
            </group>
          ))}
        </group>
      ) : null}

      {/* MAIN 14-FLOOR UPPER TOWER MASS */}
      <mesh position={[0, BASE_HEIGHT + UPPER_HEIGHT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[TOWER_W, UPPER_HEIGHT, TOWER_D]} />
        <meshStandardMaterial color="#ECECE8" roughness={0.56} metalness={0.04} />
      </mesh>

      {/* VERTICAL DARK CHARCOAL WINDOW SPANDREL BANDS */}
      {[-5.8, -2.9, 2.9, 5.8].map((x) => (
        <group key={`band-x-${x}`}>
          <mesh position={[x, BASE_HEIGHT + UPPER_HEIGHT / 2, TOWER_D / 2 + 0.02]}>
            <boxGeometry args={[1.75, UPPER_HEIGHT - 0.3, 0.06]} />
            <meshStandardMaterial color="#585D65" roughness={0.72} />
          </mesh>
          <mesh position={[x, BASE_HEIGHT + UPPER_HEIGHT / 2, -TOWER_D / 2 - 0.02]}>
            <boxGeometry args={[1.75, UPPER_HEIGHT - 0.3, 0.06]} />
            <meshStandardMaterial color="#585D65" roughness={0.72} />
          </mesh>
        </group>
      ))}
      {[-7.6, -4.2, 0, 4.2, 7.6].map((z) => (
        <group key={`band-z-${z}`}>
          <mesh position={[TOWER_W / 2 + 0.02, BASE_HEIGHT + UPPER_HEIGHT / 2, z]}>
            <boxGeometry args={[0.06, UPPER_HEIGHT - 0.3, 1.95]} />
            <meshStandardMaterial color="#585D65" roughness={0.72} />
          </mesh>
          <mesh position={[-TOWER_W / 2 - 0.02, BASE_HEIGHT + UPPER_HEIGHT / 2, z]}>
            <boxGeometry args={[0.06, UPPER_HEIGHT - 0.3, 1.95]} />
            <meshStandardMaterial color="#585D65" roughness={0.72} />
          </mesh>
        </group>
      ))}

      {/* HORIZONTAL FLOOR JOINT LINES */}
      {floorLines.map((y, idx) => (
        <mesh key={`line-${idx}`} position={[0, y, 0]}>
          <boxGeometry args={[TOWER_W + 0.14, 0.07, TOWER_D + 0.14]} />
          <meshStandardMaterial color="#C8C9C7" roughness={0.7} />
        </mesh>
      ))}

      {/* PROJECTING GLAZED CORNER LOGGIAS */}
      {[
        [-TOWER_W / 2 - 0.35, -TOWER_D / 2 + 3.2],
        [TOWER_W / 2 + 0.35, -TOWER_D / 2 + 3.2],
        [-TOWER_W / 2 - 0.35, TOWER_D / 2 - 3.2],
        [TOWER_W / 2 + 0.35, TOWER_D / 2 - 3.2],
      ].map(([lx, lz], idx) => (
        <group key={`loggia-${idx}`} position={[lx, BASE_HEIGHT + UPPER_HEIGHT / 2, lz]}>
          <mesh castShadow>
            <boxGeometry args={[0.72, UPPER_HEIGHT - 0.6, 5.2]} />
            <meshStandardMaterial
              color="#B8CAD6"
              transparent
              opacity={0.46}
              roughness={0.14}
              metalness={0.5}
            />
          </mesh>
          <mesh position={[0, 0, -2.58]}>
            <boxGeometry args={[0.78, UPPER_HEIGHT - 0.5, 0.1]} />
            <meshStandardMaterial color="#A8AEB4" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0, 2.58]}>
            <boxGeometry args={[0.78, UPPER_HEIGHT - 0.5, 0.1]} />
            <meshStandardMaterial color="#A8AEB4" roughness={0.4} metalness={0.5} />
          </mesh>
        </group>
      ))}

      {/* INSTANCED WINDOWS */}
      <instancedMesh ref={litWarmMeshRef} args={[undefined, undefined, windowGroups.litWarm.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={litWinMatRef}
          color="#2D3944"
          emissive="#FFE1A8"
          emissiveIntensity={0}
          roughness={0.18}
          metalness={0.55}
        />
      </instancedMesh>
      <instancedMesh ref={litSoftMeshRef} args={[undefined, undefined, windowGroups.litSoft.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={warmWinMatRef}
          color="#323F4B"
          emissive="#F6DFB8"
          emissiveIntensity={0}
          roughness={0.2}
          metalness={0.5}
        />
      </instancedMesh>
      <instancedMesh ref={unlitMeshRef} args={[undefined, undefined, windowGroups.unlit.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={dimWinMatRef}
          color="#232D37"
          emissive="#647896"
          emissiveIntensity={0}
          roughness={0.2}
          metalness={0.6}
        />
      </instancedMesh>

      {/* SIGNATURE ROOFTOP CROWN */}
      <group position={[0, TOTAL_HEIGHT, 0]}>
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[TOWER_W + 0.2, 1.8, TOWER_D + 0.2]} />
          <meshStandardMaterial color="#60656E" roughness={0.72} />
        </mesh>
        <mesh position={[0, 2.2, 0]} castShadow>
          <boxGeometry args={[TOWER_W * 0.52, 2.2, TOWER_D * 0.62]} />
          <meshStandardMaterial color="#7C8088" roughness={0.75} />
        </mesh>
        <mesh position={[-TOWER_W * 0.34, 3.35, 0]} castShadow>
          <boxGeometry args={[0.55, 0.45, TOWER_D * 0.86]} />
          <meshStandardMaterial color="#C8CACD" roughness={0.5} />
        </mesh>
        <mesh position={[TOWER_W * 0.34, 3.35, 0]} castShadow>
          <boxGeometry args={[0.55, 0.45, TOWER_D * 0.86]} />
          <meshStandardMaterial color="#C8CACD" roughness={0.5} />
        </mesh>
        <mesh position={[0, 3.35, -TOWER_D * 0.42]} castShadow>
          <boxGeometry args={[TOWER_W * 0.72, 0.45, 0.55]} />
          <meshStandardMaterial color="#C8CACD" roughness={0.5} />
        </mesh>
        <mesh position={[0, 3.35, TOWER_D * 0.42]} castShadow>
          <boxGeometry args={[TOWER_W * 0.72, 0.45, 0.55]} />
          <meshStandardMaterial color="#C8CACD" roughness={0.5} />
        </mesh>
        {[
          [-TOWER_W * 0.34, -TOWER_D * 0.32],
          [-TOWER_W * 0.34, 0],
          [-TOWER_W * 0.34, TOWER_D * 0.32],
          [TOWER_W * 0.34, -TOWER_D * 0.32],
          [TOWER_W * 0.34, 0],
          [TOWER_W * 0.34, TOWER_D * 0.32],
        ].map(([rx, rz], idx) => (
          <mesh key={`rc-${idx}`} position={[rx, 2.4, rz]}>
            <boxGeometry args={[0.42, 1.8, 0.42]} />
            <meshStandardMaterial color="#6D727A" roughness={0.6} />
          </mesh>
        ))}
      </group>

      {/* INTERACTIVE PER-FLOOR HOVER & CLICK BANDS (1-2: Service Center, 3-16: Residential 3D Floor Plan) */}
      {interactiveFloors
        ? allFloors.map((floor) => {
            const { y, h } = getFloorSliceMetrics(floor);
            const isCommercial = floor <= 2;
            const isHighlighted = !isCommercial && activeHighlightFloor === floor;
            const isHovered = hoveredFloor === floor;

            return (
              <mesh
                key={`floor-hit-${floor}`}
                position={[0, y, 0]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  document.body.style.cursor = isCommercial ? 'default' : 'pointer';
                  onHoverFloor(blockId, floor);
                }}
                onPointerOut={(e) => {
                  e.stopPropagation();
                  document.body.style.cursor = 'auto';
                  onHoverFloor(blockId, null);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onClickFloor(blockId, floor);
                }}
              >
                <boxGeometry args={[TOWER_W + 1.05, h * 0.94, TOWER_D + 1.05]} />
                <meshBasicMaterial
                  color={isCommercial ? '#94A3B8' : isHovered ? '#E0BC7A' : '#C5A46D'}
                  transparent
                  opacity={
                    isCommercial
                      ? isHovered
                        ? 0.28
                        : 0
                      : isHovered
                        ? 0.52
                        : isHighlighted
                          ? 0.3
                          : 0
                  }
                  depthWrite={false}
                />
              </mesh>
            );
          })
        : null}

      {/* ACTIVE BLOCK SELECTION RING */}
      <mesh
        position={[hasPodium ? -3.4 : 0, 0.16, hasPodium ? 3.6 : 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[hasPodium ? 18.2 : 14.2, hasPodium ? 18.9 : 14.8, 4]} />
        <meshBasicMaterial
          ref={selectionRingMatRef}
          color="#C5A46D"
          transparent
          opacity={isSelected ? 0.8 : 0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
