import type { ReactNode } from 'react';
import type { ReportImage } from '../data/caseStudyData';
import ReportFigure, { type FigureSize } from './ReportFigure';

interface EditorialPairProps {
  image: ReportImage;
  onOpenLightbox: (image: ReportImage) => void;
  children: ReactNode;
  imageSide?: 'left' | 'right';
  surfaceBg?: string;
  surfaceBorderClass?: string;
  figureSize?: FigureSize;
  figureMaxWidthClass?: string;
  layout?: 'spotlight' | 'editorial';
  align?: 'center' | 'start';
  className?: string;
}

export default function EditorialPair({
  image,
  onOpenLightbox,
  children,
  imageSide = 'right',
  surfaceBg,
  surfaceBorderClass = 'border-[#1D1A2B]/6',
  figureSize = 'feature',
  figureMaxWidthClass,
  layout = 'editorial',
  align = 'center',
  className = '',
}: EditorialPairProps) {
  const isImageLeft = imageSide === 'left';
  const hasSurface = Boolean(surfaceBg);
  const isSpotlight = layout === 'spotlight';

  const mediaKind =
    figureSize === 'detail'
      ? 'detail'
      : image.aspect === 'square'
      ? 'square'
      : image.aspect === 'landscape'
      ? 'landscape'
      : 'portrait';

  const desktopColsMap: Record<typeof mediaKind, { left: string; right: string }> = {
    detail: {
      left: 'lg:grid-cols-[minmax(240px,300px)_minmax(0,1fr)]',
      right: 'lg:grid-cols-[minmax(0,1fr)_minmax(240px,300px)]',
    },
    portrait: {
      left: 'lg:grid-cols-[minmax(295px,355px)_minmax(0,1fr)]',
      right: 'lg:grid-cols-[minmax(0,1fr)_minmax(295px,355px)]',
    },
    square: {
      left: 'lg:grid-cols-[minmax(320px,400px)_minmax(0,1fr)]',
      right: 'lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)]',
    },
    landscape: {
      left: 'lg:grid-cols-[minmax(360px,450px)_minmax(0,1fr)]',
      right: 'lg:grid-cols-[minmax(0,1fr)_minmax(360px,450px)]',
    },
  };

  const desktopCols = isImageLeft
    ? desktopColsMap[mediaKind].left
    : desktopColsMap[mediaKind].right;

  return (
    <div
      style={surfaceBg ? { backgroundColor: surfaceBg } : undefined}
      className={`${
        hasSurface
          ? `rounded-2xl border ${surfaceBorderClass} px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9`
          : ''
      } ${className}`}
    >
      <div
        className={`mx-auto grid gap-7 lg:gap-12 ${
          isSpotlight ? 'max-w-[56rem]' : ''
        } ${desktopCols} ${
          align === 'center' ? 'lg:items-center' : 'lg:items-start'
        }`}
      >
        <div
          className={`min-w-0 order-1 ${
            isImageLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className={isSpotlight ? 'max-w-[48ch]' : 'max-w-[60ch]'}>
            {children}
          </div>
        </div>

        <div
          className={`min-w-0 order-2 flex justify-center ${
            isImageLeft
              ? 'lg:order-1 lg:justify-start'
              : 'lg:order-2 lg:justify-end'
          }`}
        >
          <ReportFigure
            image={image}
            onOpenLightbox={onOpenLightbox}
            size={figureSize}
            maxWidthClass={figureMaxWidthClass}
          />
        </div>
      </div>
    </div>
  );
}
