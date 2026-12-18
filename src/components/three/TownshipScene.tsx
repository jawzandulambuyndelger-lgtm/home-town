import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import type { BlockId } from '../../data/projectData';
import type { CameraPreset, LightingMode } from './types';
import { TowerBuilding } from './TowerBuilding';
import { EntranceGate } from './EntranceGate';
import { PlaygroundAndSite } from './PlaygroundAndSite';

interface TownshipSceneProps {
  selectedBlock: BlockId;
  onSelectBlock: (block: BlockId) => void;
  selectedFloor: number;
  hoveredFloor: { block: BlockId; floor: number } | null;
  onHoverFloor: (block: BlockId, floor: number | null) => void;
  onClickFloor: (block: BlockId, floor: number) => void;
  lightingMode: LightingMode;
  autoRotate: boolean;
  cameraPreset: CameraPreset;
  cameraMoveSignal: number;
  lowPowerMode: boolean;
  showLabels?: boolean;
}

// Warm architectural studio backdrop in Day mode (matching both reference videos!),
// transitioning smoothly to deep architectural navy twilight in Night mode.
const DAY_BG = new THREE.Color('#EFECE6');
const NIGHT_BG = new THREE.Color('#0B1422');
const DAY_SUN_COLOR = new THREE.Color('#FFF8EC');
const NIGHT_MOON_COLOR = new THREE.Color('#8BAAD4');

export function TownshipScene({
  selectedBlock,
  onSelectBlock,
  selectedFloor,
  hoveredFloor,
  onHoverFloor,
  onClickFloor,
  lightingMode,
  autoRotate,
  cameraPreset,
  cameraMoveSignal,
  lowPowerMode,
  showLabels = true,
}: TownshipSceneProps) {
  const { scene, camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const nightFactorRef = useRef(lightingMode === 'night' ? 1 : 0);

  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);

  const desiredCamPos = useRef(new THREE.Vector3(...cameraPreset.position));
  const desiredTarget = useRef(new THREE.Vector3(...cameraPreset.target));
  const isTransitioningCam = useRef(false);

  useEffect(() => {
    desiredCamPos.current.set(...cameraPreset.position);
    desiredTarget.current.set(...cameraPreset.target);
    isTransitioningCam.current = true;
  }, [cameraPreset, cameraMoveSignal]);

  useEffect(() => {
    const initialColor = lightingMode === 'night' ? NIGHT_BG.clone() : DAY_BG.clone();
    scene.background = initialColor;
    scene.fog = new THREE.Fog(initialColor, 115, 250);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const targetNight = lightingMode === 'night' ? 1 : 0;

    nightFactorRef.current = THREE.MathUtils.lerp(
      nightFactorRef.current,
      targetNight,
      1 - Math.exp(-delta * 3.2),
    );
    const n = nightFactorRef.current;

    if (scene.background instanceof THREE.Color) {
      scene.background.lerpColors(DAY_BG, NIGHT_BG, n);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.lerpColors(DAY_BG, NIGHT_BG, n);
    }

    if (dirLightRef.current) {
      dirLightRef.current.intensity = THREE.MathUtils.lerp(2.15, 0.45, n);
      dirLightRef.current.color.lerpColors(DAY_SUN_COLOR, NIGHT_MOON_COLOR, n);
      dirLightRef.current.position.set(
        THREE.MathUtils.lerp(48, -32, n),
        THREE.MathUtils.lerp(66, 48, n),
        THREE.MathUtils.lerp(36, -28, n),
      );
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(0.95, 0.24, n);
    }

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.42, 0.14, n);
    }

    if (isTransitioningCam.current && controlsRef.current) {
      const t = 1 - Math.exp(-delta * 4.5);
      camera.position.lerp(desiredCamPos.current, t);
      controlsRef.current.target.lerp(desiredTarget.current, t);
      controlsRef.current.update();

      if (
        camera.position.distanceTo(desiredCamPos.current) < 0.25 &&
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.25
      ) {
        isTransitioningCam.current = false;
      }
    }
  });

  return (
    <>
      <ambientLight ref={ambientLightRef} intensity={0.42} />
      <hemisphereLight ref={hemiLightRef} args={['#FFFFFF', '#B5AEA2', 0.95]} />
      <directionalLight
        ref={dirLightRef}
        position={[48, 66, 36]}
        intensity={2.15}
        castShadow={!lowPowerMode}
        shadow-mapSize-width={lowPowerMode ? 512 : 1536}
        shadow-mapSize-height={lowPowerMode ? 512 : 1536}
        shadow-camera-left={-55}
        shadow-camera-right={55}
        shadow-camera-top={55}
        shadow-camera-bottom={-55}
        shadow-camera-near={10}
        shadow-camera-far={180}
        shadow-bias={-0.0005}
      />

      {lightingMode === 'night' && !lowPowerMode ? (
        <Stars
          radius={115}
          depth={40}
          count={900}
          factor={3}
          saturation={0.15}
          fade
          speed={0.4}
        />
      ) : null}

      <PlaygroundAndSite nightFactorRef={nightFactorRef} />

      <EntranceGate
        position={[2.0, 0, -23.4]}
        rotationY={Math.PI}
        nightFactorRef={nightFactorRef}
      />

      {/* BLOCK A: 16 floors, 96 apartments, with 2-story commercial podium + canopies */}
      <TowerBuilding
        blockId="A"
        position={[-13.5, 0, -10.5]}
        hasPodium
        isSelected={selectedBlock === 'A'}
        selectedFloor={selectedFloor}
        hoveredFloor={hoveredFloor?.block === 'A' ? hoveredFloor.floor : null}
        interactiveFloors
        showLabels={showLabels}
        nightFactorRef={nightFactorRef}
        onSelectBlock={onSelectBlock}
        onHoverFloor={onHoverFloor}
        onClickFloor={onClickFloor}
      />

      {/* BLOCK B: 16 floors, 106 apartments */}
      <TowerBuilding
        blockId="B"
        position={[13.5, 0, 12.2]}
        hasPodium={false}
        isSelected={selectedBlock === 'B'}
        selectedFloor={selectedFloor}
        hoveredFloor={hoveredFloor?.block === 'B' ? hoveredFloor.floor : null}
        interactiveFloors
        showLabels={showLabels}
        nightFactorRef={nightFactorRef}
        onSelectBlock={onSelectBlock}
        onHoverFloor={onHoverFloor}
        onClickFloor={onClickFloor}
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        enablePan
        enableZoom
        autoRotate={autoRotate}
        autoRotateSpeed={0.55}
        minDistance={20}
        maxDistance={125}
        maxPolarAngle={Math.PI / 2 - 0.06}
        minPolarAngle={0.15}
        onStart={() => {
          isTransitioningCam.current = false;
        }}
      />
    </>
  );
}
