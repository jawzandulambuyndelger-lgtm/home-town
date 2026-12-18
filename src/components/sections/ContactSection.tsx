import { Building, ExternalLink, MapPin, Phone } from 'lucide-react';
import { PHONE_CONTACTS, PROJECT_INFO } from '../../data/projectData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSection() {
  return (
    <section id="holboo-barih" className="bg-navy py-24 text-ivory sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal variant="fade-right">
              <SectionHeading
                dark
                eyebrow="Холбоо барих"
                title="Төслийн мэдээлэл авах"
                description="HOME TOWN орон сууцны цогцолборын талаар дэлгэрэнгүй мэдээлэл авахыг хүсвэл доорх албан ёсны утсаар шууд холбогдоно уу."
              />

              <div className="mt-9 space-y-5 border-t border-ivory/15 pt-8">
                <div className="flex items-start gap-4">
                  <Building className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-heading text-[11px] font-semibold uppercase tracking-editorial text-ivory/60">
                      Хөгжүүлэгч байгууллага
                    </p>
                    <p className="mt-1 font-heading text-base font-medium text-ivory">
                      {PROJECT_INFO.developer}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-heading text-[11px] font-semibold uppercase tracking-editorial text-ivory/60">
                      Төслийн байршил
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ivory/85">
                      {PROJECT_INFO.locationFull}
                    </p>
                    <a
                      href={PROJECT_INFO.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-gold transition-colors hover:text-ivory"
                    >
                      <span>Газрын зураг дээр харах</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal variant="fade-left" delayMs={120}>
              <div className="border border-ivory/15 bg-navy-light/70 p-7 sm:p-10">
                <p className="font-heading text-[11px] font-semibold uppercase tracking-editorial text-gold">
                  Холбогдох утасны дугаарууд
                </p>
                <p className="mt-2 text-sm text-ivory/75">
                  Дугаар дээр дарж шууд залгах боломжтой.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {PHONE_CONTACTS.map((phone, idx) => (
                    <a
                      key={phone.raw}
                      href={phone.href}
                      className="group ease-luxury flex flex-col justify-between border border-ivory/20 bg-navy p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-navy/85 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-[10px] font-semibold uppercase tracking-editorial text-ivory/55">
                          Утас 0{idx + 1}
                        </span>
                        <Phone className="h-4 w-4 text-gold transition-transform group-hover:scale-110" />
                      </div>
                      <p className="mt-6 font-heading text-xl font-semibold tracking-wider text-ivory group-hover:text-gold sm:text-2xl">
                        {phone.raw}
                      </p>
                      <span className="mt-2 text-xs text-ivory/65 group-hover:text-ivory">
                        Шууд залгах
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
