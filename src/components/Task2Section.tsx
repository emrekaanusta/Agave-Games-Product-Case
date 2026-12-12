import { ArrowRight } from 'lucide-react';
import { TASK_2_DATA, type ReportImage } from '../data/caseStudyData';
import EditorialPair from './EditorialPair';
import ReportFigure from './ReportFigure';

interface Task2SectionProps {
  onOpenLightbox: (image: ReportImage) => void;
}

type PairedRow =
  | { kind: 'pair'; paragraphs: string[]; image: ReportImage }
  | { kind: 'prose'; paragraphs: string[] };

function groupBlocks(
  blocks: (typeof TASK_2_DATA.games)[number]['blocks']
): PairedRow[] {
  const rows: PairedRow[] = [];
  let pending: string[] = [];

  for (const block of blocks) {
    if (block.type === 'paragraph') {
      pending.push(block.text);
    } else {
      rows.push({ kind: 'pair', paragraphs: pending, image: block.image });
      pending = [];
    }
  }

  if (pending.length > 0) {
    rows.push({ kind: 'prose', paragraphs: pending });
  }

  return rows;
}

function isShortParagraphGroup(paragraphs: string[]): boolean {
  const totalChars = paragraphs.reduce((sum, p) => sum + p.length, 0);
  return paragraphs.length === 1 && totalChars <= 420;
}

function getPortraitWidthClass(src: string): string | undefined {
  // 920x1400 (2:3 ratio) screenshots look much more balanced slightly wider than 738x1600
  if (
    src.includes('zen_word_game_page') ||
    src.includes('word_search_') ||
    src.includes('wordscapes_') ||
    src.includes('WhatsApp_Image_2026-12-12_at_13.11.51_806ec2d1')
  ) {
    return 'w-full max-w-[310px] sm:max-w-[350px]';
  }
  return undefined;
}

export default function Task2Section({ onOpenLightbox }: Task2SectionProps) {
  const { recommendation, evaluation } = TASK_2_DATA;

  return (
    <section
      id={TASK_2_DATA.id}
      aria-labelledby="task-2-heading"
      className="border-b border-[#1D1A2B]/8 bg-[#F4F6FB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <header className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-1 w-6 rounded-full bg-[#3B5BDB]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wider text-[#2B48C4] uppercase">
              Part 2 · Feature Discovery &amp; Product Proposal
            </span>
          </div>
          <h2
            id="task-2-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1D1A2B] sm:text-4xl lg:text-[2.65rem]"
          >
            {TASK_2_DATA.title}
          </h2>
          <div className="mt-5 max-w-[68ch] space-y-5">
            {TASK_2_DATA.intro.map((p, idx) => (
              <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                {p}
              </p>
            ))}
          </div>
        </header>

        {/* Sub-section Quick Jump Strip */}
        <nav
          aria-label="Task 2 subsections"
          className="mt-8 flex flex-wrap items-center gap-2 border-y border-[#1D1A2B]/8 py-3.5"
        >
          {TASK_2_DATA.games.map((game) => (
            <a
              key={game.id}
              href={`#${game.id}`}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#4A4658] transition-colors hover:bg-white hover:text-[#1D1A2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BDB]"
            >
              {game.heading.split(' — ')[0]}
            </a>
          ))}
          <a
            href="#task-2-observations"
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#4A4658] transition-colors hover:bg-white hover:text-[#1D1A2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BDB]"
          >
            Key Observations
          </a>
          <a
            href="#paper-plane-proposal"
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7]/60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            Paper Plane Proposal
          </a>
          <a
            href={`#${evaluation.id}`}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#2B48C4] transition-colors hover:bg-[#EEF2FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BDB]"
          >
            Feature Evaluation
          </a>
        </nav>

        {/* 1. Game Comparison */}
        <div className="mt-12">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]">
            {TASK_2_DATA.comparisonHeading}
          </h3>

          <div className="mt-6 space-y-14">
            {TASK_2_DATA.games.map((game) => {
              const rows = groupBlocks(game.blocks);
              let pairCounter = 0;

              return (
                <article
                  key={game.id}
                  id={game.id}
                  aria-labelledby={`${game.id}-heading`}
                  className="rounded-3xl border border-[#1D1A2B]/8 bg-white p-5 shadow-xs sm:p-9 lg:p-11"
                >
                  <div className="space-y-10 sm:space-y-12">
                    {rows.map((row, rowIdx) => {
                      if (row.kind === 'prose') {
                        return (
                          <div
                            key={rowIdx}
                            className="border-t border-[#1D1A2B]/8 pt-7"
                          >
                            <div className="max-w-[68ch] space-y-5">
                              {row.paragraphs.map((p, pIdx) => (
                                <p
                                  key={pIdx}
                                  className="text-[16.5px] leading-[1.78] text-[#353144]"
                                >
                                  {p}
                                </p>
                              ))}
                            </div>
                          </div>
                        );
                      }

                      const currentPairIndex = pairCounter;
                      pairCounter += 1;
                      const isOpeningPair = currentPairIndex === 0;
                      const isShort = isShortParagraphGroup(row.paragraphs);
                      const imageSide = currentPairIndex % 2 === 0 ? 'right' : 'left';
                      const widthOverride = getPortraitWidthClass(row.image.src);

                      if (isOpeningPair) {
                        return (
                          <EditorialPair
                            key={rowIdx}
                            image={row.image}
                            onOpenLightbox={onOpenLightbox}
                            imageSide="right"
                            surfaceBg={game.tintBg}
                            surfaceBorderClass="border-[#1D1A2B]/6"
                            layout={isShort ? 'spotlight' : 'editorial'}
                            figureSize="feature"
                            figureMaxWidthClass={widthOverride}
                            align="center"
                          >
                            <div>
                              <span
                                className="mb-4 block h-1 w-10 rounded-full"
                                style={{ backgroundColor: game.accentColor }}
                                aria-hidden="true"
                              />
                              <h4
                                id={`${game.id}-heading`}
                                className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B] sm:text-[1.75rem]"
                              >
                                {game.heading}
                              </h4>
                              <div className="mt-5 space-y-4">
                                {row.paragraphs.map((p, pIdx) => (
                                  <p
                                    key={pIdx}
                                    className="text-[16.5px] leading-[1.78] text-[#353144]"
                                  >
                                    {p}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </EditorialPair>
                        );
                      }

                      const isZenReference = Boolean(row.image.badge);

                      return (
                        <EditorialPair
                          key={rowIdx}
                          image={row.image}
                          onOpenLightbox={onOpenLightbox}
                          imageSide={imageSide}
                          surfaceBg={
                            isZenReference
                              ? '#ECFDF5'
                              : isShort
                              ? '#F7F8FC'
                              : undefined
                          }
                          surfaceBorderClass={
                            isZenReference
                              ? 'border-[#059669]/20'
                              : 'border-[#1D1A2B]/6'
                          }
                          layout={isShort ? 'spotlight' : 'editorial'}
                          figureSize="feature"
                          figureMaxWidthClass={widthOverride}
                          align="center"
                        >
                          <div className="space-y-5">
                            {row.paragraphs.map((p, pIdx) => (
                              <p
                                key={pIdx}
                                className="text-[16.5px] leading-[1.78] text-[#353144]"
                              >
                                {p}
                              </p>
                            ))}
                          </div>
                        </EditorialPair>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 2. Key Observations */}
        <article
          id="task-2-observations"
          aria-labelledby="task-2-observations-heading"
          className="mt-14 rounded-3xl border border-[#3B5BDB]/18 bg-white p-7 shadow-xs sm:p-11"
        >
          <h3
            id="task-2-observations-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
          >
            {TASK_2_DATA.observations.heading}
          </h3>
          <div className="mt-6 max-w-[68ch] space-y-5">
            {TASK_2_DATA.observations.paragraphs.map((p, idx) => (
              <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                {p}
              </p>
            ))}
          </div>
        </article>

        {/* 3. Product Recommendation — Paper Plane for Word Tiles (Visual Highlight) */}
        <article
          id="paper-plane-proposal"
          aria-labelledby="paper-plane-heading"
          className="mt-14 rounded-3xl border border-[#D97706]/30 bg-gradient-to-b from-[#FFFDF7] via-[#FFF9EC] to-[#FFFDF8] p-6 shadow-sm sm:p-11"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-wider text-[#B45309] uppercase">
              Original Word Tiles Feature Proposal
            </span>
            <h3
              id="paper-plane-heading"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1D1A2B] sm:text-3xl"
            >
              {recommendation.heading}
            </h3>
          </div>

          {/* Opening & Player Need */}
          <div className="mt-6 max-w-[68ch] space-y-5">
            {recommendation.introParagraphs.map((p, idx) => (
              <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                {p}
              </p>
            ))}
          </div>

          {/* Visual Introduction: Two Original Paper Plane Designs Together as a Sequence */}
          <div className="mt-8 rounded-2xl border border-[#D97706]/20 bg-white p-5 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1D1A2B]/8 pb-4">
              <p className="font-display text-base font-bold text-[#1D1A2B]">
                Proposed Word Tiles Design Sequence
              </p>
              <span className="text-xs font-semibold text-[#B45309]">
                Original Design · Not Zen Word Reference
              </span>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-6 md:flex-row md:items-start md:gap-8">
              <div className="flex max-w-full flex-col items-center">
                <span className="mb-3 text-xs font-semibold text-[#B45309]">
                  Step 1 · Paper Plane Approaching
                </span>
                <ReportFigure
                  image={{ ...recommendation.design1, badge: undefined }}
                  onOpenLightbox={onOpenLightbox}
                  size="feature"
                />
              </div>

              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#B45309] md:mt-48"
              >
                <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
              </div>

              <div className="flex max-w-full flex-col items-center">
                <span className="mb-3 text-xs font-semibold text-[#B45309]">
                  Step 2 · Letter Reveal &amp; Gold Rewards
                </span>
                <ReportFigure
                  image={{ ...recommendation.design2, badge: undefined }}
                  onOpenLightbox={onOpenLightbox}
                  size="feature"
                />
              </div>
            </div>
          </div>

          {/* Core Mechanic + Design 1 */}
          <EditorialPair
            className="mt-10"
            image={recommendation.design1}
            onOpenLightbox={onOpenLightbox}
            imageSide="right"
            surfaceBg="#FFF7E2"
            surfaceBorderClass="border-[#D97706]/20"
            layout="spotlight"
            figureSize="feature"
            align="center"
          >
            <p className="text-[16.5px] leading-[1.78] text-[#353144]">
              {recommendation.coreParagraph}
            </p>
          </EditorialPair>

          {/* Selection Logic + Design 2 */}
          <EditorialPair
            className="mt-8"
            image={recommendation.design2}
            onOpenLightbox={onOpenLightbox}
            imageSide="left"
            surfaceBg="#FFF7E2"
            surfaceBorderClass="border-[#D97706]/20"
            layout="spotlight"
            figureSize="feature"
            align="center"
          >
            <div className="space-y-4">
              {recommendation.logicParagraphs.map((p, idx) => (
                <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                  {p}
                </p>
              ))}
            </div>
          </EditorialPair>

          {/* Closing Paragraphs */}
          <div className="mt-10 max-w-[68ch] space-y-5">
            {recommendation.closingParagraphs.map((p, idx) => (
              <p key={idx} className="text-[16.5px] leading-[1.78] text-[#353144]">
                {p}
              </p>
            ))}
          </div>
        </article>

        {/* How I Would Evaluate the Feature */}
        <article
          id={evaluation.id}
          aria-labelledby="task-2-evaluation-heading"
          className="mt-14 rounded-3xl border border-[#3B5BDB]/18 bg-white p-7 shadow-xs sm:p-11"
        >
          <div className="flex items-center gap-3">
            <span className="h-1 w-6 rounded-full bg-[#3B5BDB]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wider text-[#2B48C4] uppercase">
              Feature Measurement · Word Tiles
            </span>
          </div>
          <h3
            id="task-2-evaluation-heading"
            className="mt-3 font-display text-2xl font-bold tracking-tight text-[#1D1A2B]"
          >
            {evaluation.heading}
          </h3>

          <p className="mt-5 max-w-[68ch] text-[16.5px] leading-[1.78] text-[#353144]">
            {evaluation.introParagraph}
          </p>

          <div className="mt-6 rounded-2xl border border-[#3B5BDB]/12 bg-[#F7F8FC] p-5 sm:p-6">
            <p className="text-[15.5px] font-semibold text-[#1D1A2B]">
              {evaluation.metricsLead}
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {evaluation.metrics.map((metric) => (
                <li
                  key={metric}
                  className="flex items-start gap-3 rounded-xl border border-[#1D1A2B]/8 bg-white px-4 py-3 text-[15px] leading-snug text-[#353144]"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#3B5BDB]"
                    aria-hidden="true"
                  />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-[68ch] text-[16.5px] leading-[1.78] text-[#353144]">
            {evaluation.closingParagraph}
          </p>
        </article>
      </div>
    </section>
  );
}
