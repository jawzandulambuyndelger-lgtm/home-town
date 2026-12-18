import { Phone } from 'lucide-react';
import { NAV_ITEMS, PHONE_CONTACTS, PROJECT_INFO } from '../../data/projectData';
import { Reveal } from '../ui/Reveal';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ivory/10 bg-[#0B1422] text-ivory">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <Reveal variant="fade-up">
          <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Developer */}
          <div className="lg:col-span-4">
            <a href="#nuur" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-gold/60 font-heading text-xs font-semibold tracking-widest text-ivory">
                HT
              </span>
              <div>
                <p className="font-heading text-sm font-semibold tracking-editorial">
                  {PROJECT_INFO.brandName}
                </p>
                <p className="text-[10px] tracking-wider text-ivory/60">
                  ОРОН СУУЦНЫ ЦОГЦОЛБОР
                </p>
              </div>
            </a>

            <p className="mt-5 text-sm font-medium text-ivory/90">
              {PROJECT_INFO.developer}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-ivory/65">
              {PROJECT_INFO.locationFull}
            </p>
          </div>

          {/* Navigation Anchors */}
          <div className="lg:col-span-5">
            <p className="font-heading text-[11px] font-semibold uppercase tracking-editorial text-gold">
              Цэс
            </p>
            <nav
              aria-label="Хөл цэс"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-xs text-ivory/75 transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Phone Links */}
          <div className="lg:col-span-3">
            <p className="font-heading text-[11px] font-semibold uppercase tracking-editorial text-gold">
              Холбоо барих
            </p>
            <ul className="mt-4 space-y-2.5">
              {PHONE_CONTACTS.map((phone) => (
                <li key={phone.raw}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-ivory/85 transition-colors hover:text-gold"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" />
                    <span>{phone.raw}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {PROJECT_INFO.brandName} · {PROJECT_INFO.developer}. Бүх эрх хуулиар
            хамгаалагдсан.
          </p>
          <p>2 блок · 16 давхар · 202 айл</p>
        </div>
      </div>
    </footer>
  );
}
