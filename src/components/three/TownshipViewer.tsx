import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  ArrowLeft,
  Building2,
  Car,
  ChevronRight,
  Compass,
  DoorOpen,
  Eye,
  Layers,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Trees,
} from 'lucide-react';
import {
  APARTMENT_TYPES,
  ASSETS,
  BLOCKS,
  PROJECT_INFO,
} from '../../data/projectData';
import type { ApartmentTypeId, BlockId } from '../../data/projectData';
import { TownshipScene } from './TownshipScene';
import { FloorPlateScene } from './FloorPlateScene';
import { Apartment3DModal } from './Apartment3DModal';
import {
  CAMERA_PRESETS,
  EXTERIOR_ZONE_PRESETS,
  MODEL_CONFIG,
  type CameraPresetId,
  type LightingMode,
  type TownshipViewerProps,
} from './types';

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticFallbackPoster({
  selectedBlock,
  onSelectBlock,
  reason,
}: {
  selectedBlock: BlockId;
  onSelectBlock: (b: BlockId) => void;
  reason: string;
}) {
  const activeBlock = BLOCKS[selectedBlock];
  return (
    <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden bg-navy text-ivory sm:min-h-[580px]">
      <img
        src={selectedBlock === 'A' ? ASSETS.aerialOverview : ASSETS.aerialSecond}
        alt="HOME TOWN хотхоны ерөнхий харагдац"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-b from-navy/90 to-transparent p-5">
        <div className="flex items-center gap-2">
          {(['A', 'B'] as BlockId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectBlock(id)}
              className={`border px-4 py-2 text-xs font-medium tracking-wider transition-colors ${
                selectedBlock === id
                  ? 'border-gold bg-gold text-navy'
                  : 'border-ivory/25 bg-navy/70 text-ivory hover:border-gold/70'
              }`}
            >
              {BLOCKS[id].name}
            </button>
          ))}
        </div>
        <span className="border border-ivory/20 bg-navy/80 px-3 py-1.5 text-[11px] text-ivory/80">
          {reason}
        </span>
      </div>
      <div className="relative z-10 bg-gradient-to-t from-navy via-navy/85 to-transparent p-6">
        <p className="font-heading text-lg font-semibold text-ivory">
          {activeBlock.name} — {activeBlock.apartments} айл, {activeBlock.floors} давхар
        </p>
        <p className="mt-1 max-w-xl text-xs leading-relaxed text-ivory/75">
          {activeBlock.summary}
        </p>
      </div>
    </div>
  );
}

const ZONE_ICONS: Record<CameraPresetId, typeof Compass> = {
  overview: Eye,
  gate: DoorOpen,
  parking: Car,
  playground: Layers,
  green: Trees,
  blockA: Building2,
  blockB: Building2,
};

const RESIDENTIAL_FLOORS_DESC = Array.from(
  { length: PROJECT_INFO.totalFloors - 2 },
  (_, i) => PROJECT_INFO.totalFloors - i,
); // 16 down to 3 (Floors 1–2 are commercial service center)

const COMMERCIAL_FLOORS_DESC = [2, 1];

const isCommercialFloor = (floor: number) => floor <= 2;

export default function TownshipViewer({
  selectedBlock,
  onSelectBlock,
  selectedFloor,
  onSelectFloor,
  activeStep,
  onChangeStep,
}: TownshipViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightingMode, setLightingMode] = useState<LightingMode>('day');
  const [autoRotate, setAutoRotate] = useState(false);
  const [presetId, setPresetId] = useState<CameraPresetId>('overview');
  const [cameraMoveSignal, setCameraMoveSignal] = useState(0);
  const [floorResetSignal, setFloorResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const [hoveredTowerFloor, setHoveredTowerFloor] = useState<{
    block: BlockId;
    floor: number;
  } | null>(null);
  const [serviceFloorNotice, setServiceFloorNotice] = useState<number | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [hoveredAptTypeId, setHoveredAptTypeId] = useState<ApartmentTypeId | null>(null);
  const [modalAptTypeId, setModalAptTypeId] = useState<ApartmentTypeId | null>(null);

  const [webglSupported] = useState(() =>
    typeof window !== 'undefined' ? detectWebGLSupport() : true,
  );
  const [lowPowerMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isSmall = window.innerWidth < 768;
    const lowCores =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;
    return isSmall || lowCores;
  });

  const activePreset = useMemo(
    () => CAMERA_PRESETS.find((p) => p.id === presetId) ?? CAMERA_PRESETS[0],
    [presetId],
  );

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleSelectBlock = (block: BlockId) => {
    onSelectBlock(block);
    setPresetId(block === 'A' ? 'blockA' : 'blockB');
    setCameraMoveSignal((s) => s + 1);
    if (activeStep === 'township') {
      onChangeStep('building');
    }
  };

  const handleZoneClick = (id: CameraPresetId) => {
    setPresetId(id);
    setCameraMoveSignal((s) => s + 1);
    if (activeStep === 'floor') {
      onChangeStep('township');
    } else if (id === 'overview') {
      onChangeStep('township');
    }
  };

  const handleClickTowerFloor = (block: BlockId, floor: number) => {
    onSelectBlock(block);
    if (isCommercialFloor(floor)) {
      setServiceFloorNotice(floor);
      setPresetId(block === 'A' ? 'blockA' : 'blockB');
      setCameraMoveSignal((s) => s + 1);
      onChangeStep('building');
      return;
    }
    setServiceFloorNotice(null);
    onSelectFloor(floor);
    setHoveredTowerFloor(null);
    onChangeStep('floor');
    setFloorResetSignal((s) => s + 1);
  };

  const handleSelectFloorFromRail = (floor: number) => {
    if (isCommercialFloor(floor)) {
      setServiceFloorNotice(floor);
      setPresetId(selectedBlock === 'A' ? 'blockA' : 'blockB');
      setCameraMoveSignal((s) => s + 1);
      onChangeStep('building');
      return;
    }
    setServiceFloorNotice(null);
    onSelectFloor(floor);
    if (activeStep !== 'floor') {
      onChangeStep('floor');
      setFloorResetSignal((s) => s + 1);
    }
  };

  const handleReset = () => {
    if (activeStep === 'floor') {
      setFloorResetSignal((s) => s + 1);
    } else {
      setPresetId('overview');
      setAutoRotate(false);
      onChangeStep('township');
      setCameraMoveSignal((s) => s + 1);
    }
  };

  const handleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen unavailable in restricted environments
    }
  };

  const activeBlock = BLOCKS[selectedBlock];
  const displayFloor = hoveredTowerFloor?.floor ?? serviceFloorNotice ?? selectedFloor;
  const displayIsCommercial = isCommercialFloor(displayFloor);
  const displayBlock = hoveredTowerFloor
    ? BLOCKS[hoveredTowerFloor.block]
    : activeBlock;
  const hoveredApt = hoveredAptTypeId
    ? APARTMENT_TYPES.find((a) => a.id === hoveredAptTypeId) ?? null
    : null;
  const isDarkCanvas = activeStep !== 'floor' && lightingMode === 'night';

  if (!webglSupported) {
    return (
      <StaticFallbackPoster
        selectedBlock={selectedBlock}
        onSelectBlock={onSelectBlock}
        reason="Энэ төхөөрөмжид WebGL дэмжигдээгүй тул рендер зургаар харуулж байна"
      />
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        className="flex flex-col border border-hairline bg-ivory text-charcoal shadow-xl"
      >
        {/* TOP 4-STEP BREADCRUMB BAR (Matches IMG_5467.mp4!) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-ivory px-4 py-3 sm:px-6">
          <nav
            aria-label="3D хотхоны шатлал"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => {
                onChangeStep('township');
                setPresetId('overview');
                setCameraMoveSignal((s) => s + 1);
              }}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-heading text-xs font-medium transition-colors ${
                activeStep === 'township'
                  ? 'border-navy bg-navy text-ivory'
                  : 'border-hairline bg-alabaster/70 text-charcoal hover:border-gold'
              }`}
            >
              <span className={activeStep === 'township' ? 'text-gold' : 'text-gold-dark'}>
                01
              </span>
              <span>Хотхон</span>
            </button>

            <ChevronRight className="h-3.5 w-3.5 text-slate/50" aria-hidden="true" />

            <button
              type="button"
              onClick={() => handleSelectBlock(selectedBlock)}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-heading text-xs font-medium transition-colors ${
                activeStep === 'building'
                  ? 'border-navy bg-navy text-ivory'
                  : 'border-hairline bg-alabaster/70 text-charcoal hover:border-gold'
              }`}
            >
              <span className={activeStep === 'building' ? 'text-gold' : 'text-gold-dark'}>
                02
              </span>
              <span>{activeBlock.name}</span>
            </button>

            <ChevronRight className="h-3.5 w-3.5 text-slate/50" aria-hidden="true" />

            <button
              type="button"
              onClick={() => {
                setServiceFloorNotice(null);
                onChangeStep('floor');
                setFloorResetSignal((s) => s + 1);
              }}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 font-heading text-xs font-medium transition-colors ${
                activeStep === 'floor'
                  ? 'border-navy bg-navy text-ivory'
                  : 'border-hairline bg-alabaster/70 text-charcoal hover:border-gold'
              }`}
            >
              <span className={activeStep === 'floor' ? 'text-gold' : 'text-gold-dark'}>
                03
              </span>
              <span>{selectedFloor}-р давхар</span>
            </button>

            <ChevronRight className="h-3.5 w-3.5 text-slate/50" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setModalAptTypeId(hoveredAptTypeId ?? 'A')}
              className="inline-flex items-center gap-2 border border-hairline bg-alabaster/70 px-3.5 py-2 font-heading text-xs font-medium text-charcoal transition-colors hover:border-gold hover:bg-navy hover:text-ivory"
            >
              <span className="text-gold-dark">04</span>
              <span>Орон сууц</span>
            </button>
          </nav>

          {/* Lighting & Viewport Controls */}
          <div className="flex items-center gap-1.5">
            {activeStep !== 'floor' ? (
              <>
                <button
                  type="button"
                  onClick={() => setLightingMode((m) => (m === 'day' ? 'night' : 'day'))}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-2 text-xs font-medium text-charcoal transition-colors hover:border-gold hover:text-gold-dark"
                  aria-label={
                    lightingMode === 'day'
                      ? 'Шөнийн горим руу шилжих'
                      : 'Өдрийн горим руу шилжих'
                  }
                >
                  {lightingMode === 'day' ? (
                    <>
                      <Moon className="h-3.5 w-3.5 text-gold-dark" />
                      <span>Шөнө</span>
                    </>
                  ) : (
                    <>
                      <Sun className="h-3.5 w-3.5 text-gold-dark" />
                      <span>Өдөр</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
                    autoRotate
                      ? 'border-gold bg-navy text-gold'
                      : 'border-hairline bg-alabaster text-charcoal hover:border-gold'
                  }`}
                  title={autoRotate ? 'Автомат эргэлтийг зогсоох' : 'Автомат эргэлт асаах'}
                  aria-label={autoRotate ? 'Автомат эргэлтийг зогсоох' : 'Автомат эргэлт асаах'}
                >
                  {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
              </>
            ) : null}

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-alabaster text-charcoal transition-colors hover:border-gold"
              title="Камер анхны байрлалд буцаах"
              aria-label="Камер анхны байрлалд буцаах"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-alabaster text-charcoal transition-colors hover:border-gold"
              title={isFullscreen ? 'Бүтэн дэлгэцээс гарах' : 'Бүтэн дэлгэцээр үзэх'}
              aria-label={isFullscreen ? 'Бүтэн дэлгэцээс гарах' : 'Бүтэн дэлгэцээр үзэх'}
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* MAIN SPLIT LAYOUT: Interactive 3D Viewport (Left) + Architectural Sidebar (Right) */}
        <div
          className={`grid lg:grid-cols-12 ${
            isFullscreen ? 'h-[calc(100vh-110px)]' : 'min-h-[560px] lg:h-[660px]'
          }`}
        >
          {/* LEFT: 3D CANVAS VIEWPORT */}
          <div className="relative flex h-[480px] overflow-hidden bg-[#EFECE6] lg:col-span-8 xl:col-span-9 lg:h-full">
            {!isReady ? (
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-ivory/95">
                <div className="h-0.5 w-44 overflow-hidden bg-hairline">
                  <div className="h-full w-2/3 animate-pulse bg-gold" />
                </div>
                <p className="mt-4 font-heading text-xs uppercase tracking-editorial text-charcoal">
                  3D хотхон ачааллаж байна...
                </p>
              </div>
            ) : null}

            <div className="relative flex-1">
              <CanvasErrorBoundary
                fallback={
                  <StaticFallbackPoster
                    selectedBlock={selectedBlock}
                    onSelectBlock={onSelectBlock}
                    reason="3D дүрслэл ачаалахад алдаа гарсан тул рендер зургаар харуулж байна"
                  />
                }
              >
                <Canvas
                  shadows={!lowPowerMode}
                  dpr={lowPowerMode ? [1, 1.25] : [1, 1.85]}
                  camera={{ position: CAMERA_PRESETS[0].position, fov: 40, near: 0.4, far: 360 }}
                  gl={{ antialias: !lowPowerMode, powerPreference: 'high-performance' }}
                  onCreated={() => setIsReady(true)}
                >
                  <Suspense fallback={null}>
                    {activeStep === 'floor' ? (
                      <FloorPlateScene
                        hoveredSlotId={hoveredSlotId}
                        onHoverSlot={(slotId, typeId) => {
                          setHoveredSlotId(slotId);
                          setHoveredAptTypeId(typeId);
                        }}
                        onSelectType={(typeId) => setModalAptTypeId(typeId)}
                        resetSignal={floorResetSignal}
                        lowPowerMode={lowPowerMode}
                        showLabels={!modalAptTypeId}
                      />
                    ) : (
                      <TownshipScene
                        selectedBlock={selectedBlock}
                        onSelectBlock={handleSelectBlock}
                        selectedFloor={selectedFloor}
                        hoveredFloor={hoveredTowerFloor}
                        onHoverFloor={(block, floor) =>
                          setHoveredTowerFloor(floor ? { block, floor } : null)
                        }
                        onClickFloor={handleClickTowerFloor}
                        lightingMode={lightingMode}
                        autoRotate={autoRotate}
                        cameraPreset={activePreset}
                        cameraMoveSignal={cameraMoveSignal}
                        lowPowerMode={lowPowerMode}
                        showLabels={!modalAptTypeId}
                      />
                    )}
                  </Suspense>
                </Canvas>
              </CanvasErrorBoundary>

              {/* TOP-LEFT FLOATING ARCHITECTURAL INFO CARD (Matches IMG_5467.mp4!) */}
              <div
                className={`pointer-events-auto absolute left-4 top-4 z-10 max-w-[260px] border p-4 backdrop-blur-md transition-colors sm:left-6 sm:top-6 ${
                  isDarkCanvas
                    ? 'border-ivory/15 bg-navy/85 text-ivory'
                    : 'border-hairline bg-ivory/92 text-charcoal shadow-sm'
                }`}
              >
                <p className="font-heading text-[10px] font-semibold uppercase tracking-editorial text-gold-dark">
                  {PROJECT_INFO.brandName} · {displayBlock.name}
                </p>

                {activeStep === 'floor' ? (
                  <>
                    <p className="mt-1 font-heading text-xl font-semibold">
                      {selectedFloor}-р давхар
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate">
                      {hoveredApt
                        ? `${hoveredApt.label} · ${hoveredApt.areaDisplay} — дарж 2D/3D дэлгэрэнгүй үзнэ үү`
                        : 'Орон сууцны төрөл (A, B, C, D) дээр дарж 2D болон 3D дотоод зохион байгуулалт үзнэ үү.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => onChangeStep('building')}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-navy transition-colors hover:text-gold-dark"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Гадна 3D харагдац руу буцах</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="mt-1 flex items-center gap-2">
                      <p className="font-heading text-xl font-semibold">
                        {displayFloor}-р давхар
                      </p>
                      {displayIsCommercial ? (
                        <span className="border border-gold/50 bg-gold/15 px-2 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                          Үйлчилгээний төв
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={`mt-1 text-[11px] leading-relaxed ${
                        isDarkCanvas ? 'text-ivory/75' : 'text-slate'
                      }`}
                    >
                      {displayIsCommercial
                        ? '1 болон 2-р давхарт үйлчилгээний төв байрлах тул орон сууцны 3D давхрын план байхгүй. 3–16 давхрыг сонгон үзнэ үү.'
                        : hoveredTowerFloor
                          ? `${displayBlock.name}, ${displayFloor}-р давхар — дарж 3D давхрын план руу орно уу`
                          : `${displayBlock.apartments} айл · 3–16 орон сууцны давхар. Хүссэн давхар дээрээ дарж доторх төлөвлөлтийг үзээрэй.`}
                    </p>
                  </>
                )}
              </div>

              {/* TOP-RIGHT COMPASS & 360° INDICATOR */}
              <div
                className={`pointer-events-none absolute right-4 top-4 z-10 hidden items-center gap-2 border px-3 py-1.5 text-[11px] backdrop-blur-sm sm:flex ${
                  isDarkCanvas
                    ? 'border-ivory/15 bg-navy/80 text-ivory/85'
                    : 'border-hairline bg-ivory/90 text-charcoal'
                }`}
              >
                <Compass className="h-3.5 w-3.5 text-gold-dark" />
                <span className="font-heading font-semibold">360°</span>
                <span className="opacity-50">|</span>
                <span>Чирж эргүүлэх · Ойртуулах</span>
              </div>
            </div>

            {/* SLEEK VERTICAL FLOOR RAIL (16 down to 03 residential, 02-01 service center) */}
            <div className="hidden w-14 flex-col border-l border-hairline bg-ivory/95 py-2 sm:flex">
              <span className="pb-1.5 text-center font-heading text-[9px] font-semibold uppercase tracking-widest text-slate">
                Давхар
              </span>
              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-1.5">
                {RESIDENTIAL_FLOORS_DESC.map((floor) => {
                  const isCurrent = !serviceFloorNotice && selectedFloor === floor;
                  const isHovered = hoveredTowerFloor?.floor === floor;
                  return (
                    <button
                      key={`rail-${floor}`}
                      type="button"
                      onMouseEnter={() =>
                        setHoveredTowerFloor({ block: selectedBlock, floor })
                      }
                      onMouseLeave={() => setHoveredTowerFloor(null)}
                      onClick={() => handleSelectFloorFromRail(floor)}
                      className={`flex h-7 w-full items-center justify-center font-heading text-[11px] font-semibold transition-colors ${
                        isCurrent
                          ? 'bg-navy text-gold'
                          : isHovered
                            ? 'bg-gold/25 text-navy'
                            : 'text-slate hover:bg-alabaster hover:text-charcoal'
                      }`}
                      title={`${floor}-р давхрын 3D план үзэх`}
                    >
                      {String(floor).padStart(2, '0')}
                    </button>
                  );
                })}
                <div className="my-1 border-t border-hairline pt-1">
                  {COMMERCIAL_FLOORS_DESC.map((floor) => (
                    <button
                      key={`rail-comm-${floor}`}
                      type="button"
                      onMouseEnter={() =>
                        setHoveredTowerFloor({ block: selectedBlock, floor })
                      }
                      onMouseLeave={() => setHoveredTowerFloor(null)}
                      onClick={() => handleSelectFloorFromRail(floor)}
                      className={`flex h-6 w-full items-center justify-center font-heading text-[10px] font-medium transition-colors ${
                        serviceFloorNotice === floor
                          ? 'bg-gold/25 text-navy'
                          : 'bg-alabaster/80 text-slate/70 hover:bg-gold/15 hover:text-charcoal'
                      }`}
                      title={`${floor}-р давхар — Үйлчилгээний төв`}
                    >
                      {String(floor).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: ARCHITECTURAL CONTROL SIDEBAR (Matches last_video (1).mp4!) */}
          <aside className="flex flex-col justify-between overflow-y-auto border-t border-hairline bg-ivory p-5 lg:col-span-4 xl:col-span-3 lg:border-l lg:border-t-0">
            <div className="space-y-6">
              {/* Exterior zones navigation (Matches last_video (1).mp4) */}
              <div>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-editorial text-gold-dark">
                  Гадна орчны харагдац
                </p>
                <div className="mt-2.5 divide-y divide-hairline border border-hairline bg-alabaster/45">
                  {EXTERIOR_ZONE_PRESETS.map((id) => {
                    const preset = CAMERA_PRESETS.find((p) => p.id === id)!;
                    const Icon = ZONE_ICONS[id];
                    const active = activeStep !== 'floor' && presetId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleZoneClick(id)}
                        className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                          active
                            ? 'bg-navy text-ivory'
                            : 'text-charcoal hover:bg-alabaster'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-xs font-medium">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? 'text-gold' : 'text-gold-dark'
                            }`}
                          />
                          <span>{preset.label}</span>
                        </span>
                        <ChevronRight
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-gold' : 'text-slate/50'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Block selector cards */}
              <div>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-editorial text-gold-dark">
                  Блок сонгох
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {(['A', 'B'] as BlockId[]).map((id) => {
                    const info = BLOCKS[id];
                    const active = selectedBlock === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSelectBlock(id)}
                        className={`flex flex-col items-start border p-3.5 text-left transition-colors ${
                          active
                            ? 'border-navy bg-navy text-ivory'
                            : 'border-hairline bg-alabaster/55 text-charcoal hover:border-gold'
                        }`}
                      >
                        <span className="font-heading text-lg font-semibold">
                          {info.id}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            active ? 'text-gold' : 'text-charcoal'
                          }`}
                        >
                          {info.name}
                        </span>
                        <span
                          className={`mt-1 text-[10px] ${
                            active ? 'text-ivory/70' : 'text-slate'
                          }`}
                        >
                          {info.apartments} айл · {info.floors} давхар
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contextual bottom module: Either Floor 3D Plate CTA OR Apartment Types on Floor */}
              {activeStep === 'floor' ? (
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-[10px] font-semibold uppercase tracking-editorial text-gold-dark">
                      {selectedFloor}-р давхрын төрлүүд
                    </p>
                    <span className="text-[10px] text-slate">Түлхүүр байгуулалт</span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {APARTMENT_TYPES.map((apt) => (
                      <button
                        key={apt.id}
                        type="button"
                        onMouseEnter={() => setHoveredAptTypeId(apt.id)}
                        onMouseLeave={() => setHoveredAptTypeId(null)}
                        onClick={() => setModalAptTypeId(apt.id)}
                        className={`border p-3 text-left transition-colors ${
                          hoveredAptTypeId === apt.id
                            ? 'border-gold bg-navy text-ivory'
                            : 'border-hairline bg-alabaster/60 text-charcoal hover:border-gold'
                        }`}
                      >
                        <span className="block font-heading text-xs font-semibold">
                          {apt.label}
                        </span>
                        <span
                          className={`mt-0.5 block text-xs ${
                            hoveredAptTypeId === apt.id ? 'text-gold' : 'text-slate'
                          }`}
                        >
                          {apt.areaDisplay}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-[10px] font-semibold uppercase tracking-editorial text-gold-dark">
                      Орон сууцны давхар (3–16)
                    </p>
                    <span className="font-heading text-xs font-semibold text-navy">
                      {selectedFloor}-р давхар
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-7 gap-1 lg:grid-cols-4">
                    {RESIDENTIAL_FLOORS_DESC.map((f) => (
                      <button
                        key={`side-f-${f}`}
                        type="button"
                        onClick={() => handleSelectFloorFromRail(f)}
                        className={`border py-1.5 font-heading text-[11px] font-semibold transition-colors ${
                          selectedFloor === f && !serviceFloorNotice
                            ? 'border-navy bg-navy text-gold'
                            : 'border-hairline bg-alabaster/60 text-charcoal hover:border-gold'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>

                  {/* 1–2 Floors: Commercial Service Center notice (no 3D residential plan) */}
                  <div className="mt-2.5 border border-hairline bg-alabaster/80 px-3 py-2">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                        1–2 давхар
                      </span>
                      <span className="font-heading text-[10px] font-semibold text-gold-dark">
                        Үйлчилгээний төв
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-slate">
                      Үйлчилгээний зориулалттай давхрууд (орон сууцны 3D план байхгүй).
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setServiceFloorNotice(null);
                      onChangeStep('floor');
                      setFloorResetSignal((s) => s + 1);
                    }}
                    className="mt-3 flex w-full items-center justify-center gap-2 border border-navy bg-navy px-4 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:border-gold hover:bg-charcoal"
                  >
                    <Layers className="h-3.5 w-3.5 text-gold" />
                    <span>{selectedFloor}-р давхрын 3D план үзэх</span>
                  </button>
                </div>
              )}
            </div>

            <p className="mt-5 border-t border-hairline pt-3 text-[10px] leading-relaxed text-slate">
              {MODEL_CONFIG.sourceNote}
            </p>
          </aside>
        </div>
      </div>

      {/* STEP 04: 2D + 3D APARTMENT DETAIL MODAL (Matches IMG_5467.mp4 00:09–00:19!) */}
      <Apartment3DModal
        open={Boolean(modalAptTypeId)}
        blockId={selectedBlock}
        floor={selectedFloor}
        typeId={modalAptTypeId}
        onSelectType={(t) => setModalAptTypeId(t)}
        onClose={() => setModalAptTypeId(null)}
      />
    </>
  );
}
