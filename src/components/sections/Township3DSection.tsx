import { lazy, Suspense, useState } from 'react';
import { Box } from 'lucide-react';
import { ASSETS } from '../../data/projectData';
import type { BlockId } from '../../data/projectData';
import { useInView } from '../../hooks/useInView';
import type { ViewerStep } from '../three/types';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const TownshipViewer = lazy(() => import('../three/TownshipViewer'));

interface Township3DSectionProps {
  selectedBlock: BlockId;
  onSelectBlock: (block: BlockId) => void;
  selectedFloor: number;
  onSelectFloor: (floor: number) => void;
  activeStep: ViewerStep;
  onChangeStep: (step: ViewerStep) => void;
}

export function Township3DSection({
  selectedBlock,
  onSelectBlock,
  selectedFloor,
  onSelectFloor,
  activeStep,
  onChangeStep,
}: Township3DSectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({
    rootMargin: '260px 0px',
    threshold: 0.01,
    once: true,
  });
  const [forceLoad, setForceLoad] = useState(false);
  const shouldLoad3D = inView || forceLoad;

  return (
    <section
      id="3d-hothon"
      ref={ref}
      className="border-b border-ivory/10 bg-navy py-24 text-ivory sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal variant="fade-up">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              dark
              eyebrow="Интерактив 3D хотхон ба давхар"
              title="HOME TOWN — Хотхон · Барилга · Давхар · Орон сууц"
              description="Гадна орчны бүсүүдээр камер чиглүүлж, барилга дээр хүссэн давхар дээрээ даран 3D давхрын план болон орон сууцны 2D / 3D зохион байгуулалтыг үзээрэй."
            />
            <p className="max-w-sm text-xs leading-relaxed text-ivory/65">
              01 Хотхон → 02 Барилга → 03 Давхар → 04 Орон сууц дарааллаар эсвэл
              баруун талын цэсээр чөлөөтэй шилжинэ.
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale-in" delayMs={120}>
        {shouldLoad3D ? (
          <Suspense
            fallback={
              <div className="relative flex h-[560px] flex-col items-center justify-center overflow-hidden border border-ivory/15 bg-navy-light">
                <img
                  src={ASSETS.aerialOverview}
                  alt="HOME TOWN 3D ачаалах урьдчилсан зураг"
                  className="absolute inset-0 h-full w-full object-cover opacity-25"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="h-0.5 w-48 overflow-hidden bg-ivory/20">
                    <div className="h-full w-2/3 animate-pulse bg-gold" />
                  </div>
                  <p className="mt-4 font-heading text-xs uppercase tracking-editorial text-ivory">
                    3D хотхоны орчныг бэлдэж байна...
                  </p>
                </div>
              </div>
            }
          >
            <TownshipViewer
              selectedBlock={selectedBlock}
              onSelectBlock={onSelectBlock}
              selectedFloor={selectedFloor}
              onSelectFloor={onSelectFloor}
              activeStep={activeStep}
              onChangeStep={onChangeStep}
            />
          </Suspense>
        ) : (
          <div className="relative flex h-[480px] flex-col items-center justify-center overflow-hidden border border-ivory/15 bg-navy-light">
            <img
              src={ASSETS.aerialOverview}
              alt="HOME TOWN 3D хотхоны урьдчилсан харагдац"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <button
              type="button"
              onClick={() => setForceLoad(true)}
              className="relative z-10 inline-flex items-center gap-3 border border-gold bg-gold px-7 py-4 font-heading text-xs font-semibold uppercase tracking-architectural text-navy transition-colors hover:bg-ivory hover:border-ivory"
            >
              <Box className="h-4 w-4" />
              <span>Интерактив 3D хотхон нээх</span>
            </button>
          </div>
        )}
        </Reveal>
      </div>
    </section>
  );
}
