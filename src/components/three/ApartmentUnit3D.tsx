import * as THREE from 'three';
import type { ApartmentTypeId } from '../../data/projectData';

interface ApartmentUnit3DProps {
  typeId: ApartmentTypeId;
  position?: [number, number, number];
  rotationY?: number;
  mirrorX?: boolean;
  hovered?: boolean;
  selected?: boolean;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
  onClick?: () => void;
}

const WALL_H = 1.2;
const WALL_T = 0.13;
const EXT_T = 0.2;

const C = {
  woodFloor: '#CFAF8C',
  tileFloor: '#EFECE6',
  balconyFloor: '#9A9EA4',
  wallInner: '#F0EDE7',
  wallOuter: '#6D675F',
  wallCap: '#504B45',
  windowFrame: '#30343A',
  glass: '#A4BCCB',
  curtain: '#E8E0D5',
  sofa: '#5E5148',
  rug: '#98948F',
  bedDuvet: '#D4CAC1',
  pillow: '#F7F5F0',
  woodCabinet: '#E2D0A8',
  kitchenWhite: '#F5F3EE',
  ceramic: '#FFFFFF',
  tubInterior: '#E6E9EC',
  plant: '#4B6B3B',
  doorWood: '#4A392F',
  highlight: '#C5A46D',
};

function WallSeg({
  pos,
  size,
  outer = false,
}: {
  pos: [number, number, number];
  size: [number, number, number];
  outer?: boolean;
}) {
  return (
    <group position={pos}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={outer ? C.wallOuter : C.wallInner}
          roughness={0.82}
        />
      </mesh>
      {/* Crisp architectural cut-plane top cap */}
      <mesh position={[0, size[1] / 2 + 0.015, 0]}>
        <boxGeometry args={[size[0] + 0.01, 0.03, size[2] + 0.01]} />
        <meshStandardMaterial color={C.wallCap} roughness={0.75} />
      </mesh>
    </group>
  );
}

function WindowWall({
  pos,
  length,
  rotY = 0,
  withCurtain = true,
}: {
  pos: [number, number, number];
  length: number;
  rotY?: number;
  withCurtain?: boolean;
}) {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Low window sill */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, 0.48, EXT_T]} />
        <meshStandardMaterial color={C.wallOuter} roughness={0.82} />
      </mesh>
      {/* Dark aluminum window frame & glass */}
      <mesh position={[0, 0.82, 0]}>
        <boxGeometry args={[length - 0.16, 0.68, 0.06]} />
        <meshStandardMaterial color={C.glass} transparent opacity={0.45} roughness={0.15} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.49, 0]}>
        <boxGeometry args={[length - 0.08, 0.06, 0.12]} />
        <meshStandardMaterial color={C.windowFrame} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <boxGeometry args={[length - 0.08, 0.06, 0.12]} />
        <meshStandardMaterial color={C.windowFrame} roughness={0.4} />
      </mesh>
      {/* Translucent sheer curtain */}
      {withCurtain ? (
        <mesh position={[0, 0.62, -0.14]}>
          <boxGeometry args={[length - 0.26, 1.08, 0.05]} />
          <meshStandardMaterial color={C.curtain} transparent opacity={0.72} roughness={0.95} />
        </mesh>
      ) : null}
    </group>
  );
}

function EntryDoor({
  pos,
  rotY = 0,
}: {
  pos: [number, number, number];
  rotY?: number;
}) {
  return (
    <mesh position={pos} rotation={[0, rotY, 0]} castShadow>
      <boxGeometry args={[0.88, 1.16, 0.14]} />
      <meshStandardMaterial color={C.doorWood} roughness={0.65} />
    </mesh>
  );
}

function FloorSlab({
  pos,
  size,
  color = C.woodFloor,
  highlighted = false,
}: {
  pos: [number, number, number];
  size: [number, number];
  color?: string;
  highlighted?: boolean;
}) {
  return (
    <group position={pos}>
      {/* Structural concrete base slab */}
      <mesh position={[0, -0.09, 0]} receiveShadow>
        <boxGeometry args={[size[0] + 0.12, 0.16, size[1] + 0.12]} />
        <meshStandardMaterial
          color={highlighted ? C.highlight : '#969189'}
          roughness={0.78}
        />
      </mesh>
      {/* Finish floor surface */}
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <boxGeometry args={[size[0], 0.04, size[1]]} />
        <meshStandardMaterial color={color} roughness={0.76} />
      </mesh>
      {highlighted ? (
        <mesh position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[size[0], size[1]]} />
          <meshBasicMaterial
            color={C.highlight}
            transparent
            opacity={0.22}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ) : null}
    </group>
  );
}

function LivingSofaGroup({
  pos,
  rotY = 0,
  withArmchairs = false,
}: {
  pos: [number, number, number];
  rotY?: number;
  withArmchairs?: boolean;
}) {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Textured grey area rug */}
      <mesh position={[0, 0.03, 0.52]} receiveShadow>
        <boxGeometry args={[1.9, 0.02, 1.48]} />
        <meshStandardMaterial color={C.rug} roughness={0.96} />
      </mesh>
      {/* Sofa base & cushions */}
      <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.72, 0.28, 0.72]} />
        <meshStandardMaterial color={C.sofa} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.42, -0.28]} castShadow>
        <boxGeometry args={[1.72, 0.36, 0.16]} />
        <meshStandardMaterial color={C.sofa} roughness={0.86} />
      </mesh>
      <mesh position={[-0.8, 0.32, 0]} castShadow>
        <boxGeometry args={[0.14, 0.3, 0.72]} />
        <meshStandardMaterial color={C.sofa} roughness={0.86} />
      </mesh>
      <mesh position={[0.8, 0.32, 0]} castShadow>
        <boxGeometry args={[0.14, 0.3, 0.72]} />
        <meshStandardMaterial color={C.sofa} roughness={0.86} />
      </mesh>
      {/* Twin round coffee tables (white + warm beige — exact match to 08, 09, 10, 11) */}
      <mesh position={[0.18, 0.24, 0.68]} castShadow>
        <cylinderGeometry args={[0.31, 0.31, 0.05, 20]} />
        <meshStandardMaterial color="#F7F6F3" roughness={0.35} />
      </mesh>
      <mesh position={[0.18, 0.12, 0.68]}>
        <cylinderGeometry args={[0.04, 0.12, 0.22, 10]} />
        <meshStandardMaterial color="#3E3C3A" roughness={0.5} />
      </mesh>
      <mesh position={[-0.26, 0.19, 0.58]} castShadow>
        <cylinderGeometry args={[0.23, 0.23, 0.05, 18]} />
        <meshStandardMaterial color="#E6C9B0" roughness={0.45} />
      </mesh>
      {/* Potted indoor plant */}
      <group position={[-0.95, 0.03, 0.92]}>
        <mesh position={[0, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.1, 0.26, 12]} />
          <meshStandardMaterial color="#EFECE6" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.38, 0]} castShadow>
          <dodecahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color={C.plant} roughness={0.85} />
        </mesh>
      </group>
      {/* Two round accent armchairs (Type D living room) */}
      {withArmchairs ? (
        <>
          <mesh position={[-0.5, 0.26, 1.15]} castShadow>
            <cylinderGeometry args={[0.28, 0.24, 0.44, 14]} />
            <meshStandardMaterial color="#6D6158" roughness={0.88} />
          </mesh>
          <mesh position={[0.25, 0.26, 1.2]} castShadow>
            <cylinderGeometry args={[0.28, 0.24, 0.44, 14]} />
            <meshStandardMaterial color="#6D6158" roughness={0.88} />
          </mesh>
        </>
      ) : null}
    </group>
  );
}

function BedGroup({
  pos,
  rotY = 0,
}: {
  pos: [number, number, number];
  rotY?: number;
}) {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Bedroom rug */}
      <mesh position={[0, 0.03, 0.15]} receiveShadow>
        <boxGeometry args={[2.1, 0.02, 1.75]} />
        <meshStandardMaterial color="#DCD5CC" roughness={0.95} />
      </mesh>
      {/* Bed mattress + duvet */}
      <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.52, 0.3, 1.88]} />
        <meshStandardMaterial color={C.bedDuvet} roughness={0.9} />
      </mesh>
      {/* Headboard */}
      <mesh position={[0, 0.48, -0.92]} castShadow>
        <boxGeometry args={[1.58, 0.68, 0.1]} />
        <meshStandardMaterial color="#9C9289" roughness={0.85} />
      </mesh>
      {/* Two crisp pillows */}
      <mesh position={[-0.35, 0.4, -0.66]} castShadow>
        <boxGeometry args={[0.54, 0.13, 0.34]} />
        <meshStandardMaterial color={C.pillow} roughness={0.92} />
      </mesh>
      <mesh position={[0.35, 0.4, -0.66]} castShadow>
        <boxGeometry args={[0.54, 0.13, 0.34]} />
        <meshStandardMaterial color={C.pillow} roughness={0.92} />
      </mesh>
      {/* Round white nightstand */}
      <mesh position={[0.96, 0.24, -0.68]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.42, 14]} />
        <meshStandardMaterial color={C.kitchenWhite} roughness={0.5} />
      </mesh>
    </group>
  );
}

function StudyDesk({
  pos,
  rotY = 0,
}: {
  pos: [number, number, number];
  rotY?: number;
}) {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <mesh position={[0, 0.46, 0]} castShadow>
        <boxGeometry args={[1.15, 0.07, 0.46]} />
        <meshStandardMaterial color={C.kitchenWhite} roughness={0.45} />
      </mesh>
      <mesh position={[-0.5, 0.23, 0]}>
        <boxGeometry args={[0.08, 0.46, 0.42]} />
        <meshStandardMaterial color={C.kitchenWhite} roughness={0.5} />
      </mesh>
      <mesh position={[0.5, 0.23, 0]}>
        <boxGeometry args={[0.08, 0.46, 0.42]} />
        <meshStandardMaterial color={C.kitchenWhite} roughness={0.5} />
      </mesh>
      {/* Chair */}
      <mesh position={[0, 0.28, 0.42]} castShadow>
        <cylinderGeometry args={[0.19, 0.16, 0.44, 12]} />
        <meshStandardMaterial color="#F2EFEA" roughness={0.6} />
      </mesh>
    </group>
  );
}

function RoundDiningSet({ pos }: { pos: [number, number, number] }) {
  return (
    <group position={pos}>
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.46, 0.46, 0.05, 22]} />
        <meshStandardMaterial color={C.kitchenWhite} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.21, 0]}>
        <cylinderGeometry args={[0.06, 0.15, 0.42, 10]} />
        <meshStandardMaterial color="#3F3F3F" roughness={0.5} />
      </mesh>
      {[
        [0, 0.6],
        [0, -0.6],
        [0.6, 0],
        [-0.6, 0],
      ].map(([cx, cz], idx) => (
        <mesh key={idx} position={[cx, 0.26, cz]} castShadow>
          <cylinderGeometry args={[0.16, 0.15, 0.46, 12]} />
          <meshStandardMaterial color="#464648" roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function OvalBathtub({
  pos,
  rotY = 0,
}: {
  pos: [number, number, number];
  rotY?: number;
}) {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Outer oval shell */}
      <mesh position={[0, 0.24, 0]} scale={[1.0, 1.0, 1.85]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.34, 0.44, 20]} />
        <meshStandardMaterial color={C.ceramic} roughness={0.22} />
      </mesh>
      {/* Inner recessed tub basin */}
      <mesh position={[0, 0.44, 0]} scale={[0.84, 1.0, 1.64]}>
        <cylinderGeometry args={[0.36, 0.32, 0.06, 18]} />
        <meshStandardMaterial color={C.tubInterior} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Cabinet({
  pos,
  size,
  color = C.woodCabinet,
}: {
  pos: [number, number, number];
  size: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={pos} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.62} />
    </mesh>
  );
}

function BalconyRail({
  pos,
  size,
}: {
  pos: [number, number, number];
  size: [number, number, number];
}) {
  return (
    <group position={pos}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color={C.glass} transparent opacity={0.42} roughness={0.15} metalness={0.45} />
      </mesh>
      <mesh position={[0, size[1] / 2, 0]}>
        <boxGeometry args={[size[0] + 0.04, 0.06, size[2] + 0.04]} />
        <meshStandardMaterial color={C.windowFrame} roughness={0.45} />
      </mesh>
    </group>
  );
}

/**
 * HOME TOWN-ийн A (43.72м²), B (42.64м²), C (46.65м²), D (38.07м²) орон сууцны
 * өгөгдсөн 2D/изометрик эх зургуудтай (10, 08, 11, 09) яг таарах 3D загвар.
 */
export function ApartmentUnit3D({
  typeId,
  position = [0, 0, 0],
  rotationY = 0,
  mirrorX = false,
  hovered = false,
  selected = false,
  onPointerOver,
  onPointerOut,
  onClick,
}: ApartmentUnit3DProps) {
  const hi = hovered || selected;

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      scale={[mirrorX ? -1 : 1, 1, 1]}
      onPointerOver={(e) => {
        if (!onPointerOver) return;
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onPointerOver();
      }}
      onPointerOut={(e) => {
        if (!onPointerOut) return;
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onPointerOut();
      }}
      onClick={(e) => {
        if (!onClick) return;
        e.stopPropagation();
        onClick();
      }}
    >
      {/* ================================================================= */}
      {/* TYPE A — 43.72 м² (Matches 10_apartment_type_A_43-72sqm.webp)     */}
      {/* ================================================================= */}
      {typeId === 'A' ? (
        <group>
          {/* Main rectangular body */}
          <FloorSlab pos={[-0.35, 0, 0]} size={[6.0, 5.2]} highlighted={hi} />
          {/* Projecting glazed balcony on right (+X) */}
          <FloorSlab pos={[3.15, 0, 0.55]} size={[1.1, 2.7]} color={C.balconyFloor} highlighted={hi} />

          {/* Outer perimeter walls */}
          <WallSeg pos={[-0.35, WALL_H / 2, -2.5]} size={[6.0, WALL_H, EXT_T]} outer />
          <WallSeg pos={[-3.25, WALL_H / 2, 0]} size={[EXT_T, WALL_H, 5.2]} outer />
          <WallSeg pos={[-1.75, WALL_H / 2, 2.5]} size={[3.2, WALL_H, EXT_T]} outer />
          <WindowWall pos={[1.25, 0, 2.5]} length={2.8} />
          <WindowWall pos={[2.55, 0, -1.35]} length={2.3} rotY={Math.PI / 2} />
          <WindowWall pos={[2.55, 0, 1.05]} length={2.5} rotY={Math.PI / 2} />

          {/* Balcony glass railings */}
          <BalconyRail pos={[3.68, 0.54, 0.55]} size={[0.06, 0.96, 2.7]} />
          <BalconyRail pos={[3.15, 0.54, -0.78]} size={[1.1, 0.96, 0.06]} />
          <BalconyRail pos={[3.15, 0.54, 1.88]} size={[1.1, 0.96, 0.06]} />

          {/* Entry Door on left-center (-X) + Corridor wardrobe */}
          <EntryDoor pos={[-3.25, 0.58, 0.45]} rotY={Math.PI / 2} />
          <Cabinet pos={[-2.88, 0.5, -0.65]} size={[0.48, 0.96, 1.65]} />

          {/* Bathroom (top-left: 4.78 m²) */}
          <mesh position={[-2.15, 0.032, -1.42]} receiveShadow>
            <boxGeometry args={[2.0, 0.02, 1.95]} />
            <meshStandardMaterial color={C.tileFloor} roughness={0.45} />
          </mesh>
          <WallSeg pos={[-1.12, WALL_H / 2, -1.42]} size={[WALL_T, WALL_H, 1.98]} />
          <WallSeg pos={[-1.95, WALL_H / 2, -0.45]} size={[1.7, WALL_H, WALL_T]} />
          <OvalBathtub pos={[-2.15, 0.04, -1.92]} rotY={Math.PI / 2} />
          <Cabinet pos={[-2.82, 0.34, -1.1]} size={[0.52, 0.62, 0.52]} color={C.kitchenWhite} />
          <Cabinet pos={[-1.5, 0.34, -0.95]} size={[0.44, 0.56, 0.56]} color={C.ceramic} />

          {/* Walk-in Closet (top-center: 2.40 m²) */}
          <WallSeg pos={[0.05, WALL_H / 2, -1.42]} size={[WALL_T, WALL_H, 1.98]} />
          <WallSeg pos={[-0.55, WALL_H / 2, -0.45]} size={[1.1, WALL_H, WALL_T]} />
          <Cabinet pos={[-0.55, 0.5, -2.14]} size={[1.0, 0.96, 0.46]} />

          {/* Bedroom (top-right: 14.17 m²) */}
          <WallSeg pos={[1.3, WALL_H / 2, 0.15]} size={[2.55, WALL_H, WALL_T]} />
          <StudyDesk pos={[1.15, 0.03, -2.1]} />
          <BedGroup pos={[1.45, 0.03, -0.82]} rotY={-Math.PI / 2} />

          {/* Living & Kitchen (bottom: 14.52 m²) */}
          <Cabinet pos={[-1.75, 0.42, 2.12]} size={[2.4, 0.78, 0.52]} color={C.kitchenWhite} />
          <RoundDiningSet pos={[-0.95, 0.03, 0.95]} />
          <LivingSofaGroup pos={[1.22, 0.03, 0.85]} rotY={0} />
          <Cabinet pos={[1.22, 0.28, 2.22]} size={[1.65, 0.42, 0.36]} color={C.kitchenWhite} />
        </group>
      ) : null}

      {/* ================================================================= */}
      {/* TYPE B — 42.64 м² (Matches 08_apartment_type_B_42-64sqm.webp)     */}
      {/* Stepped two-wing silhouette, NO balcony                           */}
      {/* ================================================================= */}
      {typeId === 'B' ? (
        <group>
          {/* Left stepped Bedroom wing */}
          <FloorSlab pos={[-1.95, 0, 1.1]} size={[2.7, 3.85]} highlighted={hi} />
          {/* Right stepped Living/Kitchen + Bathroom + Entry wing */}
          <FloorSlab pos={[1.25, 0, -0.15]} size={[3.8, 5.1]} highlighted={hi} />

          {/* Left Bedroom outer walls */}
          <WallSeg pos={[-1.95, WALL_H / 2, -0.78]} size={[2.75, WALL_H, EXT_T]} outer />
          <WallSeg pos={[-3.22, WALL_H / 2, 1.1]} size={[EXT_T, WALL_H, 3.9]} outer />
          <WindowWall pos={[-1.95, 0, 2.95]} length={2.65} />

          {/* Partition between Bedroom and Living */}
          <WallSeg pos={[-0.62, WALL_H / 2, 1.55]} size={[WALL_T, WALL_H, 2.85]} />

          {/* Right wing outer walls */}
          <WallSeg pos={[1.25, WALL_H / 2, -2.62]} size={[3.85, WALL_H, EXT_T]} outer />
          <WallSeg pos={[-0.58, WALL_H / 2, -1.72]} size={[EXT_T, WALL_H, 1.9]} outer />
          <WallSeg pos={[3.08, WALL_H / 2, -0.15]} size={[EXT_T, WALL_H, 5.15]} outer />
          <WindowWall pos={[1.1, 0, 2.32]} length={3.45} />

          {/* Entry door at top-right (+X) + Corridor wardrobe (3.11 m²) */}
          <EntryDoor pos={[3.08, 0.58, -1.7]} rotY={Math.PI / 2} />
          <Cabinet pos={[2.72, 0.5, -0.25]} size={[0.48, 0.96, 1.75]} />

          {/* Bathroom (top-center of right wing: 5.05 m²) */}
          <mesh position={[0.58, 0.032, -1.55]} receiveShadow>
            <boxGeometry args={[2.1, 0.02, 1.95]} />
            <meshStandardMaterial color={C.tileFloor} roughness={0.45} />
          </mesh>
          <WallSeg pos={[1.65, WALL_H / 2, -1.55]} size={[WALL_T, WALL_H, 2.0]} />
          <WallSeg pos={[0.58, WALL_H / 2, -0.55]} size={[2.2, WALL_H, WALL_T]} />
          <OvalBathtub pos={[0.2, 0.04, -1.65]} rotY={0} />
          <Cabinet pos={[1.18, 0.34, -2.18]} size={[0.54, 0.62, 0.52]} color={C.kitchenWhite} />
          <Cabinet pos={[1.22, 0.34, -1.05]} size={[0.44, 0.56, 0.56]} color={C.ceramic} />

          {/* Spacious Living & Kitchen (22.41 m²) */}
          <Cabinet pos={[0.62, 0.42, -0.18]} size={[2.05, 0.78, 0.5]} color={C.kitchenWhite} />
          <RoundDiningSet pos={[1.75, 0.03, 0.78]} />
          <LivingSofaGroup pos={[0.42, 0.03, 1.38]} rotY={Math.PI / 2} />

          {/* Bedroom (left wing: 12.07 m²) */}
          <Cabinet pos={[-1.95, 0.5, -0.38]} size={[2.2, 0.96, 0.52]} />
          <BedGroup pos={[-1.98, 0.03, 1.35]} rotY={Math.PI / 2} />
        </group>
      ) : null}

      {/* ================================================================= */}
      {/* TYPE C — 46.65 м² (Matches 11_apartment_type_C_46-65sqm.webp)     */}
      {/* Stepped 3-wing silhouette: main body + lower-right entry + left balcony */}
      {/* ================================================================= */}
      {typeId === 'C' ? (
        <group>
          {/* Main upper/center body */}
          <FloorSlab pos={[0.15, 0, -0.25]} size={[5.5, 4.4]} highlighted={hi} />
          {/* Projecting lower-right entry corridor wing */}
          <FloorSlab pos={[1.75, 0, 2.45]} size={[2.3, 1.4]} highlighted={hi} />
          {/* Projecting far-left glazed balcony wing */}
          <FloorSlab pos={[-3.25, 0, 0.65]} size={[1.3, 2.5]} color={C.balconyFloor} highlighted={hi} />

          {/* Outer perimeter walls */}
          <WallSeg pos={[0.15, WALL_H / 2, -2.38]} size={[5.55, WALL_H, EXT_T]} outer />
          <WallSeg pos={[2.82, WALL_H / 2, 0.35]} size={[EXT_T, WALL_H, 5.55]} outer />
          <WallSeg pos={[1.75, WALL_H / 2, 3.08]} size={[2.35, WALL_H, EXT_T]} outer />
          <WallSeg pos={[0.62, WALL_H / 2, 2.5]} size={[EXT_T, WALL_H, 1.2]} outer />
          <WallSeg pos={[-1.0, WALL_H / 2, 1.9]} size={[3.3, WALL_H, EXT_T]} outer />
          <WindowWall pos={[-2.52, 0, -1.3]} length={2.1} rotY={Math.PI / 2} />
          <WindowWall pos={[-2.52, 0, 0.75]} length={2.2} rotY={Math.PI / 2} />

          {/* Left glazed balcony railings */}
          <BalconyRail pos={[-3.88, 0.54, 0.65]} size={[0.06, 0.96, 2.5]} />
          <BalconyRail pos={[-3.25, 0.54, -0.58]} size={[1.3, 0.96, 0.06]} />
          <BalconyRail pos={[-3.25, 0.54, 1.88]} size={[1.3, 0.96, 0.06]} />

          {/* Entry Door at bottom-right wing + hallway wardrobe */}
          <EntryDoor pos={[2.2, 0.58, 3.08]} rotY={0} />
          <Cabinet pos={[1.1, 0.5, 2.68]} size={[0.92, 0.96, 0.48]} />

          {/* Walk-in Closet (top-right: 3.88 m²) */}
          <WallSeg pos={[0.85, WALL_H / 2, -1.35]} size={[WALL_T, WALL_H, 2.05]} />
          <WallSeg pos={[1.82, WALL_H / 2, -0.35]} size={[1.95, WALL_H, WALL_T]} />
          <Cabinet pos={[2.35, 0.5, -1.35]} size={[0.52, 0.96, 1.75]} />

          {/* Bathroom (middle-right: 4.60 m²) */}
          <mesh position={[1.82, 0.032, 0.62]} receiveShadow>
            <boxGeometry args={[1.85, 0.02, 1.85]} />
            <meshStandardMaterial color={C.tileFloor} roughness={0.45} />
          </mesh>
          <WallSeg pos={[0.88, WALL_H / 2, 0.62]} size={[WALL_T, WALL_H, 1.9]} />
          <WallSeg pos={[1.82, WALL_H / 2, 1.55]} size={[1.95, WALL_H, WALL_T]} />
          <OvalBathtub pos={[2.08, 0.04, 0.52]} rotY={0} />
          <Cabinet pos={[1.25, 0.34, 0.65]} size={[0.46, 0.56, 0.62]} color={C.ceramic} />

          {/* Bedroom (top-left: 12.67 m²) */}
          <WallSeg pos={[-0.85, WALL_H / 2, -0.35]} size={[3.35, WALL_H, WALL_T]} />
          <StudyDesk pos={[-0.1, 0.03, -2.0]} />
          <BedGroup pos={[-1.42, 0.03, -1.28]} rotY={Math.PI / 2} />

          {/* Living & Kitchen (center-left: 17.61 m²) */}
          <LivingSofaGroup pos={[-0.95, 0.03, 0.25]} rotY={0} />
          <Cabinet pos={[0.45, 0.42, 0.72]} size={[0.5, 0.78, 1.85]} color={C.kitchenWhite} />
        </group>
      ) : null}

      {/* ================================================================= */}
      {/* TYPE D — 38.07 м² (Matches 09_apartment_type_D_38-07sqm.webp)     */}
      {/* Clean compact rectangle with recessed top-left glazed balcony     */}
      {/* ================================================================= */}
      {typeId === 'D' ? (
        <group>
          {/* Main living/bedroom/bathroom floor */}
          <FloorSlab pos={[0, 0, 0.15]} size={[5.7, 4.7]} highlighted={hi} />
          {/* Top-left recessed balcony floor */}
          <mesh position={[-1.58, 0.035, -1.72]} receiveShadow>
            <boxGeometry args={[2.35, 0.02, 0.95]} />
            <meshStandardMaterial color={C.balconyFloor} roughness={0.85} />
          </mesh>

          {/* Outer perimeter walls */}
          <WallSeg pos={[1.25, WALL_H / 2, -2.12]} size={[3.2, WALL_H, EXT_T]} outer />
          <WallSeg pos={[2.76, WALL_H / 2, 0.15]} size={[EXT_T, WALL_H, 4.75]} outer />
          <WallSeg pos={[0, WALL_H / 2, 2.42]} size={[5.75, WALL_H, EXT_T]} outer />
          <WallSeg pos={[-2.76, WALL_H / 2, 0.58]} size={[EXT_T, WALL_H, 3.8]} outer />
          <WindowWall pos={[-1.58, 0, -1.25]} length={2.35} />

          {/* Top-left balcony railing */}
          <BalconyRail pos={[-1.58, 0.54, -2.18]} size={[2.4, 0.96, 0.06]} />
          <BalconyRail pos={[-2.78, 0.54, -1.72]} size={[0.06, 0.96, 0.96]} />

          {/* Entry Door at bottom-right (+X) */}
          <EntryDoor pos={[2.76, 0.58, 1.6]} rotY={Math.PI / 2} />
          <Cabinet pos={[2.32, 0.42, 0.45]} size={[0.52, 0.78, 1.55]} color={C.kitchenWhite} />

          {/* Bathroom (bottom-center: 6.68 m²) */}
          <mesh position={[0.72, 0.032, 1.48]} receiveShadow>
            <boxGeometry args={[2.1, 0.02, 1.75]} />
            <meshStandardMaterial color={C.tileFloor} roughness={0.45} />
          </mesh>
          <WallSeg pos={[-0.32, WALL_H / 2, 1.48]} size={[WALL_T, WALL_H, 1.8]} />
          <WallSeg pos={[0.72, WALL_H / 2, 0.58]} size={[2.15, WALL_H, WALL_T]} />
          <WallSeg pos={[1.76, WALL_H / 2, 1.48]} size={[WALL_T, WALL_H, 1.8]} />
          <OvalBathtub pos={[0.72, 0.04, 1.98]} rotY={Math.PI / 2} />
          <Cabinet pos={[0.1, 0.34, 1.05]} size={[0.46, 0.56, 0.54]} color={C.ceramic} />
          <Cabinet pos={[1.38, 0.34, 1.05]} size={[0.44, 0.54, 0.48]} color={C.kitchenWhite} />

          {/* Living & Kitchen (top-right: 14.52 m²) */}
          <LivingSofaGroup pos={[1.05, 0.03, -1.52]} rotY={0} withArmchairs />

          {/* Bedroom (left side: 14.17 m²) */}
          <WallSeg pos={[-0.32, WALL_H / 2, -0.35]} size={[WALL_T, WALL_H, 1.85]} />
          <StudyDesk pos={[-1.58, 0.03, -0.82]} />
          <BedGroup pos={[-1.55, 0.03, 0.65]} rotY={Math.PI / 2} />
          <Cabinet pos={[-0.68, 0.5, 1.58]} size={[0.46, 0.96, 1.35]} />
        </group>
      ) : null}
    </group>
  );
}
