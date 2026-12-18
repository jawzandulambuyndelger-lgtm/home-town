import { ArrowDown, ArrowRight, Box } from 'lucide-react';
import { ASSETS, PROJECT_INFO } from '../../data/projectData';

export function HeroSection() {
  return (
    <section
      id="nuur"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-navy text-ivory"
    >
      {/* Real supplied architectural exterior image with slow cinematic zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={ASSETS.towersFront}
          alt="HOME TOWN хотхоны хоёр 16 давхар барилгын гадна фасад болон гол орц"
          className="animate-hero-zoom h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/35 to-transparent"
        />
      </div>

      {/* Staged cinematic entrance content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-16 pt-36 sm:px-6 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-3">
              <span
                className="animate-hero-line h-px w-10 bg-gold"
                style={{ animationDelay: '120ms' }}
                aria-hidden="true"
              />
              <span
                className="animate-hero-fade font-heading text-[11px] font-semibold uppercase tracking-editorial text-gold"
                style={{ animationDelay: '160ms' }}
              >
                {PROJECT_INFO.developer}
              </span>
            </div>

            <h1
              className="animate-hero-fade font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-ivory sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '280ms' }}
            >
              {PROJECT_INFO.heroHeadline}
            </h1>

            <p
              className="animate-hero-fade mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg"
              style={{ animationDelay: '420ms' }}
            >
              {PROJECT_INFO.heroSubtitle}
            </p>

            <div
              className="animate-hero-fade mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '560ms' }}
            >
              <a
                href="#tosliin-tuhai"
                className="group ease-luxury inline-flex items-center gap-3 border border-gold bg-gold px-7 py-4 font-heading text-xs font-semibold uppercase tracking-architectural text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-ivory hover:bg-ivory"
              >
                <span>ТӨСӨЛТЭЙ ТАНИЛЦАХ</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#3d-hothon"
                className="group ease-luxury inline-flex items-center gap-3 border border-ivory/40 bg-navy/45 px-7 py-4 font-heading text-xs font-semibold uppercase tracking-architectural text-ivory backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                <Box className="h-4 w-4 text-gold transition-transform duration-300 group-hover:scale-110" />
                <span>3D ХОТХОН ҮЗЭХ</span>
              </a>
            </div>
          </div>

          <div
            className="animate-hero-fade lg:col-span-4 lg:text-right"
            style={{ animationDelay: '650ms' }}
          >
            <p className="text-xs tracking-wide text-ivory/75">
              {PROJECT_INFO.locationFull}
            </p>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          className="animate-hero-fade mt-12 flex items-center justify-between border-t border-ivory/15 pt-6"
          style={{ animationDelay: '760ms' }}
        >
          <span className="text-[11px] uppercase tracking-editorial text-ivory/60">
            {PROJECT_INFO.brandName} · Улаанбаатар
          </span>
          <a
            href="#tosliin-tuhai"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-editorial text-ivory/75 transition-colors hover:text-gold"
            aria-label="Төслийн тухай хэсэг рүү шилжих"
          >
            <span>Доош гүйлгэх</span>
            <ArrowDown className="animate-scroll-cue h-3.5 w-3.5 text-gold" />
          </a>
        </div>
      </div>
    </section>
  );
}
