import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ReportImage } from '../data/caseStudyData';
import { resolveAssetUrl } from '../utils/assetUrl';

interface LightboxModalProps {
  image: ReportImage | null;
  onClose: () => void;
}

export default function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption || image.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14121D]/85 p-4 backdrop-blur-xs sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] max-w-4xl flex-col items-center rounded-2xl bg-white p-3 shadow-2xl sm:p-5"
      >
        <div className="mb-3 flex w-full items-center justify-between gap-4 border-b border-[#1D1A2B]/10 pb-2.5">
          <p className="text-sm font-medium text-[#1D1A2B]">
            {image.caption || image.alt}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1D1A2B]/12 bg-[#FAF8F5] text-[#1D1A2B] transition-colors hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex max-h-[76vh] w-full items-center justify-center overflow-auto rounded-xl bg-[#F6F4EF] p-2">
          <img
            src={resolveAssetUrl(image.src)}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
