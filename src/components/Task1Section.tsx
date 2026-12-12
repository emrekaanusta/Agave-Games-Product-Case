import { TASK_1_DATA, type ReportImage, type Task1GameSection } from '../data/caseStudyData';
import EditorialPair from './EditorialPair';

interface Task1SectionProps {
  onOpenLightbox: (image: ReportImage) => void;
}

type PairedRow =
  | { kind: 'pair'; paragraphs: string[]; image: ReportImage }
  | { kind: 'prose'; paragraphs: string[] };

function groupGameBlocks(blocks: Task1GameSection['blocks']): PairedRow[] {
  const rows: PairedRow[] = [];
  let pendingParagraphs: string[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === 'paragraph') {
      pendingParagraphs.push(block.text);
    } else {
      if (
        pendingParagraphs.length === 0 &&
        i + 1 < blocks.length &&
        blocks[i + 1].type === 'paragraph'
      ) {
        const nextPara = (blocks[i + 1] as { type: 'paragraph'; text: string }).text;
        rows.push({
          kind: 'pair',
          paragraphs: [nextPara],
          image: block.image,
        });
        i += 1;
      } else {
        rows.push({
          kind: 'pair',
          paragraphs: pendingParagraphs,
          image: block.image,
        });
        pendingParagraphs = [];
      }
    }
  }

  if (pendingParagraphs.length > 0) {
    rows.push({ kind: 'prose', paragraphs: pendingParagraphs });
  }

  return rows;
}

function isShortParagraphGroup(paragraphs: string[]): boolean {
  const totalChars = paragraphs.reduce((sum, p) => sum + p.length, 0);
  return paragraphs.length === 1 && totalChars <= 420;
}

export default function Task1Section({ onOpenLightbox }: Task1SectionProps) {
  return (
    <section
      id={TASK_1_DATA.id}
      aria-labelledby="task-1-heading"
      className="border-b border-[#1D1A2B]/8 bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <header className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-1 w-6 rounded-full bg-[#E85D3F]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wider text-[#C83E20] uppercase">
              Part 1 · Competitive Evaluation
            </span>
          </div>
          <h2
            id="task-1-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1D1A2B] sm:text-4xl lg:text-[2.65rem]"
          >
            {TASK_1_DATA.title}
          </h2>
          <p className="mt-5 max-w-[68ch] text-[16.5px] leading-[1.78] text-[#353144]">
            {TASK_1_DATA.intro}
          </p>
        </header>

        {/* Sub-section Quick Jump Strip */}
        <nav
          aria-label="Task 1 games"
          className="mt-8 flex flex-wrap items-center gap-2 border-y border-[#1D1A2B]/8 py-3.5"
        >
          {TASK_1_DATA.games.map((game, idx) => (
            <span key={game.id} className="contents">
              <a
                href={`#${game.id}`}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#4A4658] transition-colors hover:bg-white hover:text-[#1D1A2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F]"
              >
                {game.heading.split(' — ')[0]}
              </a>
              {idx === 0 && (
                <a
                  href={`#${TASK_1_DATA.monetizationExperiment.id}`}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#C83E20] transition-colors hover:bg-[#FFF3EF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F]"
                >
                  Monetization Experiment
                </a>
              )}
            </span>
          ))}
          <a
            href="#task-1-takeaways"
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#C83E20] transition-colors hover:bg-[#FFF3EF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F]"
          >
            Key Takeaways
          </a>
        </nav>

        {/* Five Game Subsections */}
        <div className="mt-12 space-y-14">
          {TASK_1_DATA.games.map((game) => {
            const rows = groupGameBlocks(game.blocks);
            let pairCounter = 0;
            const experiment = TASK_1_DATA.monetizationExperiment;

            return (
              <div key={game.id} className="space-y-14">
                <article
                  id={game.id}
                  aria-labelledby={`${game.id}-heading`}
                  className="rounded-3xl border border-[#1D1A2B]/8 bg-white p-5 shadow-xs sm:p-9 lg:p-11"
                >
                  <div className="space-y-10 sm:space-y-12">
                    {rows.map((row, rowIdx) => {
                      if (row.kind === 'prose') {
                        const regularParas = row.paragraphs.filter(
                          (p) => !p.startsWith('Overall:')
                        );
                        const overallParas = row.paragraphs.filter((p) =>
                          p.startsWith('Overall:')
                        );

                        return (
                          <div
                            key={rowIdx}
                            className="space-y-6 border-t border-[#1D1A2B]/8 pt-8"
                          >
                            {regularParas.length > 0 && (
                              <div className="max-w-[68ch] space-y-5">
                                {regularParas.map((p, pIdx) => (
                                  <p
                                    key={pIdx}
                                    className="text-[16.5px] leading-[1.78] text-[#353144]"
                                  >
                                    {p}
                                  </p>
                                ))}
                              </div>
                            )}

                            {overallParas.map((p, pIdx) => (
                              <p
                                key={`overall-${pIdx}`}
                                className="max-w-[68ch] rounded-2xl border border-[#1D1A2B]/8 bg-[#FAF8F5] px-5 py-4 text-[16.5px] leading-[1.78] font-medium text-[#1D1A2B] sm:px-6 sm:py-5"
                              >
                                {p}
                              </p>
                            ))}
                          </div>
                        );
                      }

                      const currentPairIndex = pairCounter;
                      pairCounter += 1;
                      const isOpeningPair = currentPairIndex === 0;
                      const isShort = isShortParagraphGroup(row.paragraphs);
                      const imageSide = currentPairIndex % 2 === 0 ? 'right' : 'left';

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
                            align="center"
                          >
                            <div>
                              <span
                                className="mb-4 block h-1 w-10 rounded-full"
                                style={{ backgroundColor: game.accentColor }}
                                aria-hidden="true"
                              />
                              <h3
                                id={`${game.id}-heading`}
                                className="font-display text-2xl font-bold tracking-tight text-[#1D1A2B] sm:text-[1.8rem]"
                              >
                                {game.heading}
                              </h3>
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

                      return (
                        <EditorialPair
                          key={rowIdx}
                          image={row.image}
                          onOpenLightbox={onOpenLightbox}
                          imageSide={imageSide}
                          surfaceBg={isShort ? '#FAF8F5' : undefined}
                          surfaceBorderClass="border-[#1D1A2B]/6"
                          layout={isShort ? 'spotlight' : 'editorial'}
                          figureSize="feature"
                          align="center"
                        >
                          <div className="space-y-5">
                            {row.paragraphs.map((p, pIdx) => (
                              <p
                                key={pIdx}
                                className={`text-[16.5px] leading-[1.78] text-[#353144] ${
                                  p.startsWith('Overall:') ? 'font-medium text-[#1D1A2B]' : ''
                                }`}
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

                {game.id === 'find-em-all' && (
                  <article
                    id={experiment.id}
                    aria-labelledby={`${experiment.id}-heading`}
                    className="rounded-3xl border border-[#E85D3F]/20 bg-[#FFFDFB] p-6 shadow-xs sm:p-9 lg:p-10"
                  >
                    <div className="max-w-3xl">
                      <span className="text-xs font-semibold tracking-wider text-[#C83E20] uppercase">
                        {experiment.kicker}
                      </span>
                      <h3
                        id={`${experiment.id}-heading`}
                        className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1D1A2B] sm:text-[1.7rem]"
                      >
                        {experiment.heading}
                      </h3>
                      <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.76] text-[#353144]">
                        {experiment.observation}
                      </p>
                    </div>

                    {/* Visual 3-Group A/B Test Comparison */}
                    <div className="mt-7 border-t border-[#1D1A2B]/8 pt-7">
                      <h4 className="font-display text-lg font-bold text-[#1D1A2B]">
                        {experiment.groupsHeading}
                      </h4>
                      <div className="mt-4 grid gap-4 md:grid-cols-3">
                        {experiment.groups.map((group) => (
                          <div
                            key={group.label}
                            style={{ backgroundColor: group.surfaceBg }}
                            className="rounded-2xl border border-[#1D1A2B]/8 p-5"
                          >
                            <span
                              className="mb-3 block h-1 w-8 rounded-full"
                              style={{ backgroundColor: group.accentColor }}
                              aria-hidden="true"
                            />
                            <p className="font-display text-base font-bold text-[#1D1A2B]">
                              {group.label}
                            </p>
                            <p
                              className="mt-0.5 text-xs font-semibold"
                              style={{ color: group.accentColor }}
                            >
                              {group.timing}
                            </p>
                            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#353144]">
                              {group.description}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.72] text-[#4A4658]">
                        {experiment.groupFollowUp}
                      </p>
                    </div>

                    {/* Metrics & Implementation Scope */}
                    <div className="mt-7 grid gap-8 border-t border-[#1D1A2B]/8 pt-7 lg:grid-cols-2 lg:gap-10">
                      <div>
                        <h4 className="font-display text-lg font-bold text-[#1D1A2B]">
                          {experiment.metricsHeading}
                        </h4>
                        <ul className="mt-3.5 list-disc space-y-2 pl-5 text-[15.5px] leading-[1.65] text-[#353144]">
                          {experiment.metrics.map((metric) => (
                            <li key={metric}>{metric}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3.5">
                        <h4 className="font-display text-lg font-bold text-[#1D1A2B]">
                          {experiment.scopeHeading}
                        </h4>
                        {experiment.scopeParagraphs.map((p, idx) => (
                          <p key={idx} className="text-[15.5px] leading-[1.7] text-[#353144]">
                            {p}
                          </p>
                        ))}
                        <p className="rounded-2xl border border-[#E85D3F]/18 bg-[#FFF5F2] px-4 py-3.5 text-[15.5px] leading-[1.68] font-medium text-[#1D1A2B]">
                          {experiment.closingGoal}
                        </p>
                      </div>
                    </div>
                  </article>
                )}
              </div>
            );
          })}
        </div>

        {/* Overall Comparison & Key Takeaways */}
        <article
          id="task-1-takeaways"
          aria-labelledby="task-1-takeaways-heading"
          className="mt-14 rounded-3xl border border-[#E85D3F]/25 bg-gradient-to-br from-[#FFF6F2] via-white to-[#FFFDF9] p-7 shadow-xs sm:p-12"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-wider text-[#C83E20] uppercase">
              Synthesis
            </span>
            <h3
              id="task-1-takeaways-heading"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1D1A2B] sm:text-3xl"
            >
              {TASK_1_DATA.takeaways.heading}
            </h3>
          </div>

          <div className="mt-7 max-w-[68ch] space-y-5">
            {TASK_1_DATA.takeaways.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`text-[16.5px] leading-[1.78] ${
                  idx === TASK_1_DATA.takeaways.paragraphs.length - 1
                    ? 'font-medium text-[#1D1A2B]'
                    : 'text-[#353144]'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
