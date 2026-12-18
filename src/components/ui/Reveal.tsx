import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in' | 'fade';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  'fade-up': 'translate-y-7 opacity-0',
  'fade-left': 'translate-x-7 opacity-0',
  'fade-right': '-translate-x-7 opacity-0',
  'scale-in': 'scale-[0.97] translate-y-4 opacity-0',
  fade: 'opacity-0',
};

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'fade-up',
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.08,
  });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`ease-luxury transition-[transform,opacity] duration-[850ms] will-change-transform ${
        inView ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
