import { useState } from 'react';
import { ExternalLink, Layers, Map as MapIcon, MapPin, Navigation } from 'lucide-react';
import { LOCATION_ADVANTAGES, PROJECT_INFO } from '../../data/projectData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

type MapLayerMode = 'm' | 'k';

export function LocationSection() {
  const [mapMode, setMapMode] = useState<MapLayerMode>('m');

  const verifiedLat = import.meta.env.VITE_SITE_LAT as string | undefined;
  const verifiedLng = import.meta.env.VITE_SITE_LNG as string | undefined;
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const mapEmbedSrc =
    verifiedLat && verifiedLng && mapsApiKey
      ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsApiKey)}&q=${encodeURIComponent(`${verifiedLat},${verifiedLng}`)}&zoom=17&maptype=${mapMode === 'k' ? 'satellite' : 'roadmap'}`
      : `https://maps.google.com/maps?q=${encodeURIComponent(PROJECT_INFO.mapsEmbedQuery)}&t=${mapMode === 'k' ? 'k' : ''}&z=17&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="bairshil"
      className="border-b border-hairline bg-alabaster/70 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Location text & advantages */}
          <div className="lg:col-span-5">
            <Reveal variant="fade-right">
              <SectionHeading
                eyebrow="Байршил"
                title="Хотын төвд ойр, тав тухтай амьдрах орчин"
                description="HOME TOWN хотхон нь Улаанбаатар хотын Сүхбаатар дүүргийн 11-р хороо, Дөлгөөн нуур Go.to Market худалдааны төвийн яг баруун талд байрлана."
              />

              <div className="mt-8 border border-hairline bg-ivory p-6 sm:p-8">
                <div className="flex items-center gap-3 border-b border-hairline pb-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold/40 bg-gold/10 text-gold-dark">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-architectural text-charcoal">
                    Байршлын давуу тал
                  </h3>
                </div>

                <ul className="mt-5 divide-y divide-hairline">
                  {LOCATION_ADVANTAGES.map((item) => (
                    <li
                      key={item.place}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-charcoal">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 bg-gold"
                        />
                        {item.place}
                      </span>
                      <span className="text-right text-slate">{item.detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-hairline pt-6">
                  <a
                    href={PROJECT_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 border border-charcoal bg-charcoal px-5 py-3 font-heading text-xs font-medium uppercase tracking-architectural text-ivory transition-colors hover:border-gold hover:bg-navy"
                  >
                    <Navigation className="h-3.5 w-3.5 text-gold" />
                    <span>Google Maps дээр нээх</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Interactive real map of Go.to Market / HOME TOWN location */}
          <div className="lg:col-span-7">
            <Reveal variant="scale-in" delayMs={140}>
              <div className="border border-hairline bg-ivory p-3">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2 text-xs text-charcoal">
                    <MapPin className="h-3.5 w-3.5 text-gold-dark" />
                    <span className="font-medium">
                      Go.to Market-ийн яг баруун талд · СБД, 11-р хороо
                    </span>
                  </div>
                  <div
                    className="inline-flex border border-hairline bg-alabaster p-0.5"
                    role="group"
                    aria-label="Газрын зургийн горим"
                  >
                    <button
                      type="button"
                      onClick={() => setMapMode('m')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-heading text-[11px] font-medium transition-colors ${
                        mapMode === 'm'
                          ? 'bg-navy text-ivory'
                          : 'text-slate hover:text-charcoal'
                      }`}
                    >
                      <MapIcon className="h-3 w-3" />
                      <span>Газрын зураг</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapMode('k')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-heading text-[11px] font-medium transition-colors ${
                        mapMode === 'k'
                          ? 'bg-navy text-ivory'
                          : 'text-slate hover:text-charcoal'
                      }`}
                    >
                      <Layers className="h-3 w-3" />
                      <span>Хиймэл дагуул</span>
                    </button>
                  </div>
                </div>

                <div className="relative overflow-hidden border border-hairline bg-alabaster">
                  <iframe
                    title="HOME TOWN хотхоны байршил — Go.to Market-ийн баруун талд"
                    src={mapEmbedSrc}
                    className="h-[420px] w-full sm:h-[480px]"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
