import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, PHONE_CONTACTS, PROJECT_INFO } from '../../data/projectData';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [phoneMenuOpen, setPhoneMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-hairline bg-ivory/95 text-charcoal backdrop-blur-md'
          : 'border-b border-ivory/10 bg-navy/25 text-ivory backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Wordmark */}
        <a
          href="#nuur"
          className="group flex items-center gap-3 focus-visible:outline-gold"
          aria-label="HOME TOWN нүүр хуудас"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center border font-heading text-xs font-semibold tracking-widest transition-colors ${
              scrolled || mobileOpen
                ? 'border-charcoal/25 text-charcoal group-hover:border-gold group-hover:text-gold-dark'
                : 'border-ivory/35 text-ivory group-hover:border-gold group-hover:text-gold'
            }`}
          >
            HT
          </span>
          <div className="flex flex-col">
            <span className="font-heading text-sm font-semibold tracking-editorial sm:text-base">
              {PROJECT_INFO.brandName}
            </span>
            <span
              className={`text-[10px] tracking-wider ${
                scrolled || mobileOpen ? 'text-slate' : 'text-ivory/70'
              }`}
            >
              ОРОН СУУЦНЫ ЦОГЦОЛБОР
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Үндсэн цэс" className="hidden items-center gap-5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-2 text-[12px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? scrolled
                      ? 'text-charcoal'
                      : 'text-gold'
                    : scrolled
                      ? 'text-slate hover:text-charcoal'
                      : 'text-ivory/80 hover:text-ivory'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right actions: Phone CTA + Mobile menu button */}
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setPhoneMenuOpen((open) => !open)}
              aria-expanded={phoneMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-2 border px-4 py-2.5 font-heading text-xs font-medium tracking-wider transition-colors ${
                scrolled
                  ? 'border-charcoal bg-charcoal text-ivory hover:border-gold hover:bg-navy'
                  : 'border-gold/75 bg-navy/55 text-ivory hover:bg-gold hover:text-navy'
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{PHONE_CONTACTS[0].formatted}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  phoneMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {phoneMenuOpen ? (
              <div
                role="menu"
                onMouseLeave={() => setPhoneMenuOpen(false)}
                className="absolute right-0 mt-2 w-56 border border-hairline bg-ivory p-2 text-charcoal shadow-lg"
              >
                <p className="border-b border-hairline px-3 py-2 text-[10px] font-semibold uppercase tracking-editorial text-slate">
                  Холбогдох утас
                </p>
                {PHONE_CONTACTS.map((phone) => (
                  <a
                    key={phone.raw}
                    role="menuitem"
                    href={phone.href}
                    onClick={() => setPhoneMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-alabaster hover:text-gold-dark"
                  >
                    <span>{phone.raw}</span>
                    <Phone className="h-3.5 w-3.5 text-gold-dark" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors xl:hidden ${
              scrolled || mobileOpen
                ? 'border-charcoal/20 text-charcoal hover:border-gold'
                : 'border-ivory/30 text-ivory hover:border-gold'
            }`}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Цэс хаах' : 'Цэс нээх'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {mobileOpen ? (
        <div className="border-t border-hairline bg-ivory px-6 pb-8 pt-6 text-charcoal xl:hidden">
          <nav aria-label="Гар утасны цэс" className="flex flex-col divide-y divide-hairline">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 font-heading text-sm font-medium transition-colors ${
                    isActive ? 'text-gold-dark' : 'text-charcoal hover:text-gold-dark'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? <span className="h-1.5 w-1.5 bg-gold" /> : null}
                </a>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-hairline pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-editorial text-slate">
              Холбоо барих утас
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PHONE_CONTACTS.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.href}
                  className="inline-flex items-center justify-center gap-2 border border-charcoal/20 bg-alabaster px-4 py-3 text-sm font-medium text-charcoal transition-colors hover:border-gold hover:text-gold-dark"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-dark" />
                  <span>{phone.raw}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
