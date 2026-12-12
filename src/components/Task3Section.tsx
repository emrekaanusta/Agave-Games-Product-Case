import { ExternalLink } from 'lucide-react';
import { TASK_3_DATA, type DirectionRow, type ReportImage } from '../data/caseStudyData';
import EditorialPair from './EditorialPair';
import ReportFigure from './ReportFigure';

interface Task3SectionProps {
  onOpenLightbox: (image: ReportImage) => void;
}

function MirrorOrientationTile({ orientation }: { orientation: 'forward' | 'backward' }) {
  const isForward = orientation === 'forward';
  return (
    <div
      className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl border border-[#C8B9A6]/60 bg-[#F6EFE4] p-4 shadow-xs"
      aria-label={isForward ? 'Forward slash (/) mirror diagram' : 'Backslash (\\) mirror diagram'}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-hidden="true">
        <circle cx="10" cy="10" r="2" fill="#D5C8B7" />
        <circle cx="90" cy="10" r="2" fill="#D5C8B7" />
        <circle cx="10" cy="90" r="2" fill="#D5C8B7" />
        <circle cx="90" cy="90" r="2" fill="#D5C8B7" />

        <rect
          x="18"
          y="18"
          width="64"
          height="64"
          rx="14"
          fill="#FDFBF7"
          stroke="#C8B9A6"
          strokeWidth="2.5"
        />

        {isForward ? (
          <g>
            <line
              x1="31"
              y1="69"
              x2="69"
              y2="31"
              stroke="#5B3E26"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="31"
              y1="69"
              x2="69"
              y2="31"
              stroke="#F3C46E"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle cx="31" cy="69" r="4.5" fill="#FDFBF7" stroke="#5B3E26" strokeWidth="2.5" />
            <circle cx="69" cy="31" r="4.5" fill="#FDFBF7" stroke="#5B3E26" strokeWidth="2.5" />
          </g>
        ) : (
          <g>
            <line
              x1="31"
              y1="31"
              x2="69"
              y2="69"
              stroke="#5B3E26"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="31"
              y1="31"
              x2="69"
              y2="69"
              stroke="#F3C46E"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle cx="31" cy="31" r="4.5" fill="#FDFBF7" stroke="#5B3E26" strokeWidth="2.5" />
            <circle cx="69" cy="69" r="4.5" fill="#FDFBF7" stroke="#5B3E26" strokeWidth="2.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

function DirectionTable({
  heading,
  orientation,
  rows,
}: {
  heading: string;
  orientation: 'forward' | 'backward';
  rows: DirectionRow[];
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#C8B9A6]/60 bg-[#FAF6EE] p-5 sm:p-6">
      <h5 className="font-display text-lg font-bold text-[#1D1A2B]">{heading}</h5>
      <div className="mt-4 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <MirrorOrientationTile orientation={orientation} />
        <div className="w-full min-w-0 overflow-x-auto rounded-xl border border-[#1D1A2B]/10 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1D1A2B]/10 bg-[#F3ECE0] text-xs font-semibold text-[#5B3E26]">
                <th scope="col" className="px-4 py-2.5">
                  Incoming Direction
                </th>
                <th scope="col" className="px-4 py-2.5">
                  Outgoing Direction
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1D1A2B]/8 font-mono text-[13.5px] tabular-nums">
              {rows.map((row) => (
                <tr key={`${orientation}-${row.incoming}`} className="hover:bg-[#FAF6EE]/60">
                  <td className="px-4 py-2.5 font-medium text-[#353144]">{row.incoming}</td>
                  <td className="px-4 py-2.5 font-semibold text-[#92400E]">{row.outgoing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function Task3Section({ onOpenLightbox }: Task3SectionProps) {
  const {
    section31,
    section32,
    section33,
    section34,
    section35,
    section36,
    section37,
    section38,
  } = TASK_3_DATA;

  return (
    <section
      id={TASK_3_DATA.id}
      aria-labelledby="task-3-heading"
      className="bg-[#FAF5EB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <header className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-1 w-6 rounded-full bg-[#B45309]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wider text-[#92400E] uppercase">
              Part 3 · Game Mechanics &amp; Obstacle Design
            </span>
          </div>
          <h2
            id="task-3-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1D1A2B] sm:text-4xl lg:text-[2.65rem]"
          >
            {TASK_3_DATA.title}
          </h2>
          <h3 className="mt-3 font-display text-xl font-bold text-[#5B3E26] sm:text-2xl">
            {TASK_3_DATA.mainHeading}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[#5E5A6D]">
            <span className="font-semibold text-[#92400E]">{TASK_3_DATA.conceptsMeta[0]}</span>
            <span aria-hidden="true">·</span>
            <span>{TASK_3_DATA.conceptsMeta[1]}</span>
          </div>
        </header>

        {/* Sub-section Quick Jump Strip */}
        <nav
          aria-label="Task 3 sections"
          className="mt-8 flex flex-wrap items-center gap-2 border-y border-[#B45309]/15 py-3.5"
        >
          {[
            { id: 'sec-3-1', label: '3.1 Objective & Portal' },
            { id: 'sec-3-2', label: '3.2 Concept Development' },
            { id: 'sec-3-3', label: '3.3 Mirror Mechanics' },
            { id: 'sec-3-4', label: '3.4 Level Design' },
            { id: 'sec-3-5', label: '3.5 Graphics' },
            { id: 'sec-3-6', label: '3.6 Particles & FX' },
            { id: 'sec-3-7', label: '3.7 Animation Style' },
            { id: 'sec-3-8', label: '3.8 Final Prototype' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#5B3E26] transition-colors hover:bg-white hover:text-[#1D1A2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-12">
          {/* 3.1 Objective & Design Approach */}
          <article
            id="sec-3-1"
            aria-labelledby="sec-3-1-heading"
            className="rounded-3xl border border-[#B45309]/15 bg-white p-6 shadow-xs sm:p-10"
          >
            <h3
              id="sec-3-1-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
            >
              {section31.heading}
            </h3>
            <div className="mt-5 max-w-[68ch] space-y-5">
              {section31.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {p}
                </p>
              ))}
            </div>

            {/* Initial Idea — Portal */}
            <div className="mt-10 border-t border-[#1D1A2B]/8 pt-8">
              <h4 className="font-display text-xl font-bold text-[#1D1A2B]">
                {section31.portalSubheading}
              </h4>
              <div className="mt-4 max-w-[68ch] space-y-5">
                {section31.portalParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-7 rounded-2xl border border-[#C8B9A6]/45 bg-[#FAF6EE] p-5 sm:p-8">
                <div className="flex justify-center">
                  <ReportFigure
                    image={section31.portalImage}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
              </div>
            </div>

            {/* Further Research & Concept Development */}
            <div className="mt-10 border-t border-[#1D1A2B]/8 pt-8">
              <h4 className="font-display text-xl font-bold text-[#1D1A2B]">
                {section31.researchSubheading}
              </h4>
              <div className="mt-4 max-w-[68ch] space-y-5">
                {section31.researchIntroParagraphs.map((p, idx) => (
                  <div key={idx} className="space-y-3">
                    <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                      {p}
                    </p>
                    {idx === 0 && (
                      <p>
                        <a
                          href={section31.researchReferenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex max-w-full items-center gap-1.5 text-[15.5px] font-semibold text-[#92400E] underline decoration-[#B45309]/40 underline-offset-4 transition-colors hover:text-[#5B3E26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                        >
                          <span className="break-all">{section31.researchReferenceUrl}</span>
                          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                      </p>
                    )}
                  </div>
                ))}
                <ul className="list-disc space-y-3 pl-5 text-[16.5px] leading-[1.75] text-[#353144]">
                  {section31.researchBullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
                <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {section31.researchClosingParagraph}
                </p>
              </div>
            </div>
          </article>

          {/* 3.2 Concept Development */}
          <article
            id="sec-3-2"
            aria-labelledby="sec-3-2-heading"
            className="rounded-3xl border border-[#B45309]/15 bg-white p-6 shadow-xs sm:p-10"
          >
            <h3
              id="sec-3-2-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
            >
              {section32.heading}
            </h3>

            {/* Concept A — Switch Gate (Text only per guidelines) */}
            <div className="mt-7 rounded-2xl border border-[#1D1A2B]/8 bg-[#FAF8F5] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-xl font-bold text-[#1D1A2B]">
                  {section32.conceptAHeading}
                </h4>
                <a
                  href="#sec-3-8"
                  className="text-xs font-semibold text-[#5B3E26] underline decoration-[#5B3E26]/30 underline-offset-4 hover:text-[#92400E]"
                >
                  Explore in Interactive Prototype
                </a>
              </div>
              <div className="mt-4 max-w-[68ch] space-y-4">
                {section32.conceptAParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16px] leading-[1.76] text-[#353144]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Concept B — Mirror (Visual Focus) */}
            <EditorialPair
              className="mt-8"
              image={section32.mirrorArtworkImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="right"
              surfaceBg="#FAF6EE"
              surfaceBorderClass="border-[#D97706]/25"
              layout="editorial"
              align="center"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-xl font-bold text-[#1D1A2B]">
                  {section32.conceptBHeading}
                </h4>
                <span className="text-xs font-semibold text-[#92400E]">
                  Selected Primary Proposal
                </span>
              </div>
              <div className="mt-5 space-y-5">
                {section32.conceptBParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
              </div>
            </EditorialPair>
          </article>

          {/* 3.3 Mirror — Gameplay Mechanics */}
          <article
            id="sec-3-3"
            aria-labelledby="sec-3-3-heading"
            className="rounded-3xl border border-[#B45309]/15 bg-white p-6 shadow-xs sm:p-10"
          >
            <h3
              id="sec-3-3-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
            >
              {section33.heading}
            </h3>

            <div className="mt-5 max-w-[68ch] space-y-5">
              {section33.introParagraphs.map((p, idx) => (
                <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {p}
                </p>
              ))}
            </div>

            {/* Two Direction Tables + Orientation Diagrams */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <DirectionTable
                heading={section33.forwardSlashHeading}
                orientation="forward"
                rows={section33.forwardSlashRows}
              />
              <DirectionTable
                heading={section33.backslashHeading}
                orientation="backward"
                rows={section33.backslashRows}
              />
            </div>

            {/* Single & Multi-Mirror Reflection Walkthrough */}
            <EditorialPair
              className="mt-10"
              image={section33.singleMirrorImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="right"
              layout="editorial"
              align="center"
            >
              <div className="space-y-5">
                {section33.postTableParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
                <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {section33.exampleLead}
                </p>
                <p className="inline-block max-w-full break-words rounded-xl border border-[#B45309]/25 bg-[#FAF5EB] px-4 py-2.5 font-mono text-sm font-semibold text-[#5B3E26] sm:text-base">
                  {section33.exampleSequence}
                </p>
              </div>
            </EditorialPair>

            <EditorialPair
              className="mt-10"
              image={section33.twoMirrorsImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="left"
              surfaceBg="#FAF6EE"
              surfaceBorderClass="border-[#C8B9A6]/45"
              layout="spotlight"
              align="center"
            >
              <div className="space-y-5">
                <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {section33.twoMirrorsParagraph1}
                </p>
                <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {section33.closingParagraph}
                </p>
              </div>
            </EditorialPair>
          </article>

          {/* 3.4 Level Design Potential */}
          <article
            id="sec-3-4"
            aria-labelledby="sec-3-4-heading"
            className="rounded-3xl border border-[#B45309]/15 bg-white p-6 shadow-xs sm:p-10"
          >
            <h3
              id="sec-3-4-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
            >
              {section34.heading}
            </h3>

            <EditorialPair
              className="mt-6"
              image={section34.completedRouteImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="right"
              layout="editorial"
              align="center"
            >
              <div className="space-y-5">
                <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {section34.leadParagraph}
                </p>
                <ul className="list-disc space-y-3 pl-5 text-[16.5px] leading-[1.75] text-[#353144]">
                  {section34.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
                {section34.closingParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
              </div>
            </EditorialPair>
          </article>

          {/* 3.5 Graphics */}
          <article
            id="sec-3-5"
            aria-labelledby="sec-3-5-heading"
            className="rounded-3xl border border-[#B45309]/15 bg-white p-6 shadow-xs sm:p-10"
          >
            <h3
              id="sec-3-5-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
            >
              {section35.heading}
            </h3>

            <EditorialPair
              className="mt-6"
              image={section35.boardMirrorImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="left"
              surfaceBg="#FAF6EE"
              surfaceBorderClass="border-[#C8B9A6]/45"
              layout="editorial"
              align="center"
            >
              <div className="space-y-5">
                {section35.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
              </div>
            </EditorialPair>
          </article>

          {/* 3.6 Particles & Special Effects */}
          <article
            id="sec-3-6"
            aria-labelledby="sec-3-6-heading"
            className="rounded-3xl border border-[#B45309]/15 bg-white p-6 shadow-xs sm:p-10"
          >
            <h3
              id="sec-3-6-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
            >
              {section36.heading}
            </h3>

            <EditorialPair
              className="mt-6"
              image={section36.contactEffectImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="right"
              figureSize="detail"
              layout="editorial"
              align="center"
            >
              <div className="space-y-5">
                {section36.introParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
                {section36.postImageParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
                <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {section36.feedbackLead}
                </p>
                <ul className="list-disc space-y-2.5 pl-5 text-[16.5px] leading-[1.75] text-[#353144]">
                  {section36.feedbackBullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>
            </EditorialPair>
          </article>

          {/* 3.7 Animation Style */}
          <article
            id="sec-3-7"
            aria-labelledby="sec-3-7-heading"
            className="rounded-3xl border border-[#B45309]/15 bg-white p-6 shadow-xs sm:p-10"
          >
            <h3
              id="sec-3-7-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
            >
              {section37.heading}
            </h3>

            {/* Part 1: Reflection Sequence + Approaching Image */}
            <EditorialPair
              className="mt-6"
              image={section37.approachingImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="right"
              figureSize="detail"
              layout="editorial"
              align="center"
            >
              <div className="space-y-5">
                {section37.introParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
                <ol className="list-decimal space-y-2 pl-5 text-[16.5px] leading-[1.75] text-[#353144]">
                  {section37.reflectionSteps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </EditorialPair>

            {/* Part 2: Direction Change */}
            <EditorialPair
              className="mt-10 border-t border-[#1D1A2B]/8 pt-8"
              image={section37.changingDirectionImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="left"
              figureSize="detail"
              layout="editorial"
              align="center"
            >
              <div className="space-y-5">
                <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {section37.repeatParagraph}
                </p>
                {section37.continuityParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                    {p}
                  </p>
                ))}
              </div>
            </EditorialPair>

            {/* Part 3: Sequential Mirrors + Exit */}
            <EditorialPair
              className="mt-10"
              image={section37.sequentialImage}
              onOpenLightbox={onOpenLightbox}
              imageSide="right"
              surfaceBg="#FAF6EE"
              surfaceBorderClass="border-[#C8B9A6]/45"
              figureSize="detail"
              layout="spotlight"
              align="center"
            >
              <p className="text-[16.5px] leading-[1.78] text-[#353144]">
                {section37.exitParagraph}
              </p>
            </EditorialPair>
          </article>

          {/* 3.8 Final Prototype & Concept Selection */}
          <article
            id="sec-3-8"
            aria-labelledby="sec-3-8-heading"
            className="rounded-3xl border border-[#B45309]/30 bg-gradient-to-br from-[#FFFDF7] via-white to-[#FAF3E4] p-6 shadow-sm sm:p-12"
          >
            <h3
              id="sec-3-8-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-[#1D1A2B] sm:text-3xl"
            >
              {section38.heading}
            </h3>

            <p className="mt-5 max-w-[68ch] text-[16.5px] leading-[1.78] text-[#353144]">
              {section38.introParagraph}
            </p>

            {/* Clickable Prototype Links + Website Preview */}
            <div className="mt-8 grid gap-8 rounded-2xl border border-[#B45309]/20 bg-white p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center lg:gap-10">
              <div className="min-w-0 space-y-6">
                <div>
                  <p className="text-sm font-bold text-[#1D1A2B]">
                    {section38.prototypeLabel}
                  </p>
                  <a
                    href={section38.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex max-w-full items-center gap-2 rounded-xl bg-[#B45309] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] sm:px-5"
                  >
                    <span className="break-all">{section38.prototypeUrl}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="border-t border-[#1D1A2B]/8 pt-5">
                  <p className="text-sm font-bold text-[#1D1A2B]">
                    {section38.inspirationLabel}
                  </p>
                  <a
                    href={section38.inspirationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex max-w-full items-center gap-1.5 text-sm font-semibold text-[#5B3E26] underline decoration-[#B45309]/40 underline-offset-4 hover:text-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                  >
                    <span className="break-all">{section38.inspirationUrl}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="min-w-0 flex justify-center lg:justify-end">
                <ReportFigure
                  image={section38.prototypePreviewImage}
                  onOpenLightbox={onOpenLightbox}
                />
              </div>
            </div>

            <div className="mt-9 max-w-[68ch] space-y-5">
              {section38.closingParagraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`text-[16.5px] leading-[1.78] ${
                    idx === section38.closingParagraphs.length - 1
                      ? 'font-medium text-[#1D1A2B]'
                      : 'text-[#353144]'
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
