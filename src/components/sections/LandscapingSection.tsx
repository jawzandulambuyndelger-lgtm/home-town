import { Expand } from 'lucide-react';
import { LANDSCAPING_FEATURES } from '../../data/projectData';
import type { LightboxImage } from '../ui/LightboxModal';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface LandscapingSectionProps {
  onOpenLightbox: (image: LightboxImage) => void;
}

export function LandscapingSection({ onOpenLightbox }: LandscapingSectionProps) {
  return (
    <section
      id="orchnii-tohijilt"
      className="border-b border-hairline bg-ivory py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Орчны тохижилт"
            title="Амьдрах орчны цогц төлөвлөлт"
            description="Хүүхдийн тоглоомын талбай, авто зогсоол, явган хүний зам, ногоон байгууламж болон гэрэлтүүлэг бүхий гол орцны шийдэл."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {LANDSCAPING_FEATURES.map((feature, idx) => (
            <Reveal key={feature.id} variant="scale-in" delayMs={idx * 100}>
              <article className="group ease-luxury flex h-full flex-col border border-hairline bg-alabaster/45 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: feature.image,
                      alt: feature.imageAlt,
                      caption: `${feature.title} — ${feature.description}`,
                    })
                  }
                  className="relative overflow-hidden bg-navy text-left"
                >
                  <img
                    src={feature.image}
                    alt={feature.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 border border-ivory/25 bg-navy/85 px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-editorial text-gold">
                    {feature.tag}
                  </span>
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 border border-ivory/25 bg-navy/85 px-3 py-1.5 text-[11px] text-ivory opacity-90 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5 text-gold" />
                    <span>Томруулах</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-charcoal">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
