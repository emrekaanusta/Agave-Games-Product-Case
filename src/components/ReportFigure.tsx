import { Expand } from 'lucide-react';
import type { ReportImage } from '../data/caseStudyData';
import { resolveAssetUrl } from '../utils/assetUrl';

export type FigureSize = 'standard' | 'feature' | 'large' | 'detail';

interface ReportFigureProps {
  image: ReportImage;
  onOpenLightbox: (image: ReportImage) => void;
  className?: string;
  size?: FigureSize;
  maxWidthClass?: string;
}

export default function ReportFigure({
  image,
  onOpenLightbox,
  className = '',
  size = 'standard',
  maxWidthClass,
}: ReportFigureProps) {
  const isPortrait = image.aspect === 'portrait';
  const isDetail = size === 'detail';

  const resolvedWidthClass =
    maxWidthClass ??
    (isDetail
      ? 'w-full max-w-[300px]'
      : isPortrait
      ? size === 'large'
        ? 'w-full max-w-[310px] sm:max-w-[345px]'
        : size === 'feature'
        ? 'w-full max-w-[295px] sm:max-w-[320px]'
        : 'w-full max-w-[275px] sm:max-w-[295px]'
      : image.aspect === 'square'
      ? 'w-full max-w-[360px] sm:max-w-[400px]'
      : 'w-full max-w-[540px] lg:max-w-[640px]');

  return (
    <figure className={`flex max-w-full flex-col ${resolvedWidthClass} ${className}`}>
      {image.badge && (
        <span className="mb-2.5 text-xs font-semibold tracking-wide text-[#047857]">
          {image.badge}
        </span>
      )}

      {isDetail ? (
        <button
          type="button"
          onClick={() => onOpenLightbox(image)}
          aria-label={`Inspect full image: ${image.caption || image.alt}`}
          className="group relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#C8B9A6]/55 bg-[#F6EFE4] p-6 text-left transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] sm:p-8"
        >
          <img
            src={resolveAssetUrl(image.src)}
            alt={image.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="block h-auto w-auto max-h-[240px] max-w-full rounded-xl object-contain"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D1A2B]/75 text-white opacity-0 backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100"
          >
            <Expand className="h-4 w-4" />
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onOpenLightbox(image)}
          aria-label={`Inspect full image: ${image.caption || image.alt}`}
          className="group relative w-full overflow-hidden rounded-2xl border border-[#1D1A2B]/10 bg-[#F3F1EC] text-left shadow-[0_14px_34px_-14px_rgba(29,26,43,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(29,26,43,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D3F]"
        >
          <img
            src={resolveAssetUrl(image.src)}
            alt={image.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-contain"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D1A2B]/75 text-white opacity-0 backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100"
          >
            <Expand className="h-4 w-4" />
          </span>
        </button>
      )}

      {image.caption && (
        <figcaption className="mt-2.5 text-[12.5px] leading-snug text-[#5E5A6D]">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}
