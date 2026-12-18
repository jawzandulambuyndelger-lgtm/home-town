import { Suspense, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import {
  Box,
  Compass,
  LayoutGrid,
  Phone,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  APARTMENT_TYPES,
  BLOCKS,
  PHONE_CONTACTS,
} from '../../data/projectData';
import type { ApartmentTypeId, BlockId } from '../../data/projectData';
import { ApartmentUnit3D } from './ApartmentUnit3D';

interface Apartment3DModalProps {
  open: boolean;
  blockId: BlockId;
  floor: number;
  typeId: ApartmentTypeId | null;
  onSelectType: (typeId: ApartmentTypeId) => void;
  onClose: () => void;
}

type ModalTab = '2d' | '3d';

export function Apartment3DModal({
  open,
  blockId,
  floor,
  typeId,
  onSelectType,
  onClose,
}: Apartment3DModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('2d');
  const [zoomed2D, setZoomed2D] = useState(false);
  const [camKey, setCamKey] = useState(0);

  useEffect(() => {
    setZoomed2D(false);
    setCamKey((k) => k + 1);
  }, [typeId, activeTab]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !typeId) return null;

  const apt = APARTMENT_TYPES.find((t) => t.id === typeId) ?? APARTMENT_TYPES[0];
  const block = BLOCKS[blockId];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${block.name}, ${floor}-р давхар, ${apt.label}`}
      className="animate-modal-backdrop fixed inset-0 z-[9999] flex items-center justify-center bg-navy/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-hairline bg-ivory text-charcoal shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top editorial modal header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline bg-ivory px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <p className="font-heading text-[11px] font-semibold uppercase tracking-editorial text-gold-dark">
              {block.name} · {floor}-р давхар · Түлхүүр байгуулалт
            </p>
            <h3 className="mt-1 font-heading text-xl font-semibold text-charcoal sm:text-2xl">
              Таны шинэ орон зай · {apt.label}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick switcher between A/B/C/D types right inside modal */}
            <div
              className="hidden items-center border border-hairline bg-alabaster p-0.5 md:flex"
              role="group"
              aria-label="Төрөл солих"
            >
              {APARTMENT_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectType(item.id)}
                  className={`px-3 py-1.5 font-heading text-xs font-semibold transition-colors ${
                    item.id === apt.id
                      ? 'bg-navy text-ivory'
                      : 'text-slate hover:text-charcoal'
                  }`}
                >
                  {item.id}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-alabaster text-charcoal transition-colors hover:border-gold hover:text-gold-dark"
              aria-label="Хаах"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal body split: Visual left + Room specifications right */}
        <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
          {/* Left visual workspace */}
          <div className="flex min-h-0 flex-col border-b border-hairline bg-[#F0EFEA] lg:col-span-7 lg:border-b-0 lg:border-r">
            {/* 2D зураг / 3D зураг switcher (matching video 00:09–00:19) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-ivory px-5 py-3 sm:px-8">
              <div className="flex items-center gap-5" role="tablist" aria-label="Харах горим">
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === '2d'}
                  onClick={() => setActiveTab('2d')}
                  className={`inline-flex items-center gap-2 border-b-2 pb-2 pt-1 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeTab === '2d'
                      ? 'border-gold text-navy'
                      : 'border-transparent text-slate hover:text-charcoal'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>2D зураг</span>
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === '3d'}
                  onClick={() => setActiveTab('3d')}
                  className={`inline-flex items-center gap-2 border-b-2 pb-2 pt-1 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeTab === '3d'
                      ? 'border-gold text-navy'
                      : 'border-transparent text-slate hover:text-charcoal'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>3D зураг</span>
                </button>
              </div>

              {activeTab === '2d' ? (
                <button
                  type="button"
                  onClick={() => setZoomed2D((z) => !z)}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-1.5 text-xs text-charcoal transition-colors hover:border-gold"
                >
                  {zoomed2D ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" />
                      <span>Багасгах</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>Томруулах</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCamKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-alabaster px-3 py-1.5 text-xs text-charcoal transition-colors hover:border-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Камер сэргээх</span>
                </button>
              )}
            </div>

            {activeTab === '2d' ? (
              <div className="relative flex min-h-[380px] flex-1 items-center justify-center overflow-auto bg-[#EAEAEA] p-4 sm:min-h-[480px] sm:p-6">
                <img
                  src={apt.image}
                  alt={apt.imageAlt}
                  onClick={() => setZoomed2D((z) => !z)}
                  className={`max-h-[470px] transition-transform duration-300 ${
                    zoomed2D
                      ? 'scale-125 cursor-zoom-out sm:scale-150'
                      : 'w-full cursor-zoom-in object-contain'
                  }`}
                />
              </div>
            ) : (
              <div className="relative h-[400px] w-full flex-1 bg-[#ECEAE4] sm:h-[490px]">
                <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 border border-hairline bg-ivory/90 px-3 py-1.5 text-[11px] text-slate backdrop-blur-sm">
                  <Compass className="h-3.5 w-3.5 text-gold-dark" />
                  <span>Чирж эргүүлж, 3D зохион байгуулалтыг харна уу</span>
                </div>

                <Canvas
                  key={`${apt.id}-${camKey}`}
                  shadows
                  dpr={[1, 1.8]}
                  camera={{ position: [6.8, 7.2, 7.6], fov: 38, near: 0.2, far: 80 }}
                >
                  <color attach="background" args={['#ECEAE4']} />
                  <ambientLight intensity={0.82} />
                  <hemisphereLight args={['#FFFFFF', '#C9C2B6', 0.65]} />
                  <directionalLight
                    position={[8, 14, 9]}
                    intensity={1.35}
                    castShadow
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                  />
                  <directionalLight position={[-8, 9, -6]} intensity={0.45} />

                  <Suspense fallback={null}>
                    <ApartmentUnit3D typeId={apt.id} selected={false} />
                  </Suspense>

                  <OrbitControls
                    makeDefault
                    enableDamping
                    dampingFactor={0.08}
                    minDistance={5}
                    maxDistance={18}
                    maxPolarAngle={Math.PI / 2 - 0.12}
                    minPolarAngle={0.18}
                  />
                </Canvas>
              </div>
            )}
          </div>

          {/* Right editorial specification panel */}
          <div className="flex min-h-0 flex-col justify-between bg-ivory p-6 sm:p-8 lg:col-span-5 lg:overflow-y-auto">
            <div>
              {/* Top 3 clean metrics (matching video layout without price/unit number) */}
              <div className="grid grid-cols-3 divide-x divide-hairline border-b border-hairline pb-6 text-center">
                <div className="pr-2">
                  <p className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
                    {apt.id}
                  </p>
                  <p className="mt-1 text-[11px] text-slate">Төрөл</p>
                </div>
                <div className="px-2">
                  <p className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
                    {apt.areaSqm.toFixed(2)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate">Нийт талбай (м²)</p>
                </div>
                <div className="pl-2">
                  <p className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
                    {floor}
                  </p>
                  <p className="mt-1 text-[11px] text-slate">Давхар</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate">
                {apt.summary}
              </p>

              {/* Exact room-by-room table */}
              <div className="mt-6">
                <h4 className="font-heading text-sm font-semibold text-charcoal">
                  Өрөөний талбай
                </h4>
                <dl className="mt-3 divide-y divide-hairline border-y border-hairline">
                  {apt.rooms.map((room) => (
                    <div
                      key={room.name}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <dt className="text-slate">{room.name}</dt>
                      <dd className="font-heading font-medium text-charcoal">
                        {room.area}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="font-heading font-semibold text-charcoal">
                    Нийт талбай
                  </span>
                  <span className="font-heading text-base font-semibold text-navy">
                    {apt.areaDisplay}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-7 space-y-3 border-t border-hairline pt-5">
              <p className="text-[11px] leading-relaxed text-slate">
                Зурагт тусгагдсан талбайн мэдээлэл. 3D интерьер нь эх 2D/изометрик
                зурагт тулгуурлан сэргээн бүтээгдсэн.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PHONE_CONTACTS[0].href}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-navy bg-navy px-4 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:border-gold hover:bg-charcoal"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" />
                  <span>{PHONE_CONTACTS[0].raw}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center border border-hairline bg-alabaster px-5 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-gold"
                >
                  Буцах
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
