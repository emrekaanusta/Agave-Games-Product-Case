import { ArrowUp, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#1D1A2B]/10 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-[#1D1A2B]">
            Agave Games Product Case Study
          </p>
          <p className="mt-1 text-xs text-[#5E5A6D]">
            Hidden-Object Game Evaluation · Word Game Evaluation · Amaze GO!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#4A4658]">
          <a
            href="#task-1"
            className="hover:text-[#E85D3F] transition-colors whitespace-nowrap"
          >
            Task 1
          </a>
          <a
            href="#task-2"
            className="hover:text-[#3B5BDB] transition-colors whitespace-nowrap"
          >
            Task 2
          </a>
          <a
            href="#task-3"
            className="hover:text-[#B45309] transition-colors whitespace-nowrap"
          >
            Task 3
          </a>
          <a
            href="https://emrekaanusta.github.io/Amaze-Go/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#B45309] hover:text-[#92400E] whitespace-nowrap"
          >
            <span>Amaze GO! Prototype</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href="#overview"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-lg border border-[#1D1A2B]/12 px-3 py-1.5 text-[#1D1A2B] hover:bg-[#FAF8F5] whitespace-nowrap"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
