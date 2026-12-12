import { ArrowDownRight } from 'lucide-react';

const CHAPTER_CARDS = [
  {
    id: 'task-1',
    chapter: 'Chapter 01',
    title: 'Hidden-Object Game Evaluation',
    subtitle: 'Find ’Em All · Find the Cat 2 · Differences · Seek It · Search It',
    accentBg: 'bg-[#FFF3EF]',
    accentBorder: 'border-[#E85D3F]/25 hover:border-[#E85D3F]/60',
    accentText: 'text-[#C83E20]',
    barColor: 'bg-[#E85D3F]',
  },
  {
    id: 'task-2',
    chapter: 'Chapter 02',
    title: 'Word Game Evaluation',
    subtitle: 'Word Tiles · Zen Word · Word Search Explorer · Wordscapes · Paper Plane',
    accentBg: 'bg-[#EEF2FF]',
    accentBorder: 'border-[#3B5BDB]/25 hover:border-[#3B5BDB]/60',
    accentText: 'text-[#2B48C4]',
    barColor: 'bg-[#3B5BDB]',
  },
  {
    id: 'task-3',
    chapter: 'Chapter 03',
    title: 'Amaze GO!',
    subtitle: 'Obstacle Design · Mirror Concept · Mechanics & Interactive Prototype',
    accentBg: 'bg-[#FBF5E8]',
    accentBorder: 'border-[#B45309]/25 hover:border-[#B45309]/60',
    accentText: 'text-[#92400E]',
    barColor: 'bg-[#B45309]',
  },
];

export default function HeroSection() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-[#1D1A2B]/8 bg-gradient-to-b from-[#FFFDF9] via-[#FAF8F5] to-[#FAF8F5]"
    >
      {/* Subtle geometric studio backdrop shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#FFE8DF]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -left-24 h-72 w-72 rounded-full bg-[#E5ECFF]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#E85D3F] uppercase">
            Product Design &amp; Game Evaluation Case Study
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#1D1A2B] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Agave Games Product Case Study
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4A4658] sm:text-lg">
            Hidden-Object Game Evaluation · Word Game Evaluation &amp; Paper Plane Feature Proposal · Amaze GO! Mirror Obstacle Design
          </p>
        </div>

        {/* Three chapter cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CHAPTER_CARDS.map((card) => (
            <a
              key={card.id}
              href={`#${card.id}`}
              className={`group flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F] ${card.accentBorder}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-semibold ${card.accentText}`}>
                    {card.chapter}
                  </span>
                  <span className={`h-1.5 w-8 rounded-full ${card.barColor}`} aria-hidden="true" />
                </div>
                <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-[#1D1A2B]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5A6D]">
                  {card.subtitle}
                </p>
              </div>
              <div className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${card.accentText}`}>
                <span>Read section</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
