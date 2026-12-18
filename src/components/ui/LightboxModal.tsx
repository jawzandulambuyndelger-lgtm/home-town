import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [image]);

  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      className="animate-modal-backdrop fixed inset-0 z-[9999] flex flex-col bg-navy/95 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between pb-4 text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="truncate pr-4 text-xs tracking-wide text-ivory/80 sm:text-sm">
          {image.caption ?? image.alt}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex h-10 items-center gap-2 border border-ivory/20 bg-navy-light/80 px-3 text-xs font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
            aria-label={zoomed ? 'Зургийг жижигрүүлэх' : 'Зургийг томруулах'}
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            <span className="hidden sm:inline">{zoomed ? 'Багасгах' : 'Томруулах'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-ivory/20 bg-navy-light/80 text-ivory transition-colors hover:border-gold hover:text-gold"
            aria-label="Хаах"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="animate-modal-panel mx-auto flex flex-1 w-full max-w-6xl items-center justify-center overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          onClick={() => setZoomed((z) => !z)}
          className={`max-h-[82vh] transition-transform duration-300 ${
            zoomed
              ? 'w-auto max-w-none scale-125 cursor-zoom-out sm:scale-150'
              : 'max-w-full cursor-zoom-in object-contain'
          }`}
        />
      </div>
    </div>,
    document.body,
  );
}
