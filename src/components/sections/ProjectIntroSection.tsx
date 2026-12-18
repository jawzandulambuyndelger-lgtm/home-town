import { Expand } from 'lucide-react';
import { ASSETS, BLOCKS, PROJECT_INFO } from '../../data/projectData';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import type { LightboxImage } from '../ui/LightboxModal';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface ProjectIntroSectionProps {
  onOpenLightbox: (image: LightboxImage) => void;
}

export function ProjectIntroSection({ onOpenLightbox }: ProjectIntroSectionProps) {
  return (
    <section
      id="tosliin-tuhai"
      className="border-b border-hairline bg-ivory py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Editorial copy & confirmed metrics */}
          <div className="lg:col-span-5">
            <Reveal variant="fade-right">
              <SectionHeading
                eyebrow="Төслийн тухай"
                title="Цэгцтэй төлөвлөлт, орчин үеийн архитектур шийдэл"
                description={`HOME TOWN нь ${PROJECT_INFO.developer}-ийн хэрэгжүүлж буй 2 блок, 16 давхар, нийт 202 айлын орон сууцны цогцолбор юм.`}
              />

              <p className="mt-6 text-sm leading-relaxed text-slate sm:text-base">
                Хотхоны төлөвлөлтөд A болон B блокийн зохистой зай, төв орцны
                архитектур хаалга, дотоод авто зогсоол, хашаалсан хүүхдийн тоглоомын
                талбай болон ногоон байгууламжийн уялдааг нэгдмэл байдлаар тусгасан.
              </p>

              {/* Animated confirmed project statistics */}
              <div className="mt-10 grid grid-cols-3 divide-x divide-hairline border-y border-hairline py-7">
                <div className="pr-4">
                  <AnimatedCounter
                    value={PROJECT_INFO.totalBlocks}
                    className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
                  />
                  <p className="mt-1.5 text-xs uppercase tracking-wider text-slate">
                    Орон сууцны блок
                  </p>
                </div>
                <div className="px-4">
                  <AnimatedCounter
                    value={PROJECT_INFO.totalApartments}
                    className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
                  />
                  <p className="mt-1.5 text-xs uppercase tracking-wider text-slate">
                    Нийт айл өрх
                  </p>
                </div>
                <div className="pl-4">
                  <AnimatedCounter
                    value={PROJECT_INFO.totalFloors}
                    className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
                  />
                  <p className="mt-1.5 text-xs uppercase tracking-wider text-slate">
                    Давхрын тоо
                  </p>
                </div>
              </div>

              {/* Confirmed block split summary */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="ease-luxury border border-hairline bg-alabaster/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-sm">
                  <p className="font-heading text-xs font-semibold uppercase tracking-editorial text-gold-dark">
                    {BLOCKS.A.name}
                  </p>
                  <p className="mt-2 font-heading text-2xl font-semibold text-charcoal">
                    {BLOCKS.A.apartments}{' '}
                    <span className="text-sm font-normal text-slate">айл</span>
                  </p>
                </div>
                <div className="ease-luxury border border-hairline bg-alabaster/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-sm">
                  <p className="font-heading text-xs font-semibold uppercase tracking-editorial text-gold-dark">
                    {BLOCKS.B.name}
                  </p>
                  <p className="mt-2 font-heading text-2xl font-semibold text-charcoal">
                    {BLOCKS.B.apartments}{' '}
                    <span className="text-sm font-normal text-slate">айл</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial dual architectural composition */}
          <div className="lg:col-span-7">
            <Reveal variant="scale-in" delayMs={140}>
              <div className="grid gap-5 sm:grid-cols-12">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: ASSETS.mainGate,
                      alt: 'HOME TOWN хотхоны гол орц болон гадна харагдац',
                      caption: 'HOME TOWN хотхоны төв орц ба гадна фасад',
                    })
                  }
                  className="group relative overflow-hidden border border-hairline bg-alabaster text-left sm:col-span-12"
                >
                  <img
                    src={ASSETS.mainGate}
                    alt="HOME TOWN хотхоны гол орц болон гадна харагдац"
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 border border-ivory/25 bg-navy/80 px-3 py-1.5 text-[11px] text-ivory opacity-90 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5 text-gold" />
                    <span>Томруулж үзэх</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: ASSETS.projectOverview,
                      alt: 'HOME TOWN хотхоны ерөнхий танилцуулга ба орон сууцны төрлүүд',
                      caption: 'HOME TOWN хотхоны ерөнхий харагдац болон өрөөний зохион байгуулалт',
                    })
                  }
                  className="group relative overflow-hidden border border-hairline bg-alabaster text-left sm:col-span-7"
                >
                  <img
                    src={ASSETS.projectOverview}
                    alt="HOME TOWN хотхоны ерөнхий танилцуулга ба орон сууцны төрлүүд"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-col justify-between border border-hairline bg-navy p-6 text-ivory sm:col-span-5">
                  <div>
                    <span className="font-heading text-[10px] font-semibold uppercase tracking-editorial text-gold">
                      Хөгжүүлэгч
                    </span>
                    <p className="mt-3 font-heading text-lg font-medium leading-snug">
                      {PROJECT_INFO.developer}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-ivory/15 pt-4">
                    <p className="text-xs leading-relaxed text-ivory/70">
                      {PROJECT_INFO.locationFull}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
