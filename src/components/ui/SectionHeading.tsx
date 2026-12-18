import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}: SectionHeadingProps) {
  const centered = align === 'center';
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const reducedMotion = useReducedMotion();
  const visible = reducedMotion || inView;

  return (
    <div
      ref={ref}
      className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${
          centered ? 'justify-center' : 'justify-start'
        }`}
      >
        <span
          aria-hidden="true"
          className={`ease-luxury h-px w-8 bg-gold transition-transform duration-700 ${
            centered ? 'origin-center' : 'origin-left'
          } ${visible ? 'scale-x-100' : 'scale-x-0'}`}
        />
        <span
          className={`ease-luxury font-heading text-[11px] font-semibold uppercase tracking-editorial transition-opacity duration-700 ${
            dark ? 'text-gold' : 'text-gold-dark'
          } ${visible ? 'opacity-100' : 'opacity-0'}`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        style={{ transitionDelay: reducedMotion ? '0ms' : '90ms' }}
        className={`ease-luxury font-heading text-2xl font-semibold leading-tight tracking-tight transition-[transform,opacity] duration-700 sm:text-3xl lg:text-4xl ${
          dark ? 'text-ivory' : 'text-charcoal'
        } ${visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          style={{ transitionDelay: reducedMotion ? '0ms' : '180ms' }}
          className={`ease-luxury mt-4 text-sm leading-relaxed transition-[transform,opacity] duration-700 sm:text-base ${
            dark ? 'text-ivory/75' : 'text-slate'
          } ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
