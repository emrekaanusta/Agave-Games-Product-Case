import { useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'task-1', label: 'Task 1' },
  { id: 'task-2', label: 'Task 2' },
  { id: 'task-3', label: 'Task 3' },
];

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#1D1A2B]/10'
          : 'bg-[#FAF8F5] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#overview"
          className="font-display text-lg font-bold tracking-tight text-[#1D1A2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D3F]"
        >
          Agave Case Study
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Case study sections" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D3F] ${
                  isActive
                    ? 'text-[#1D1A2B]'
                    : 'text-[#5E5A6D] hover:text-[#1D1A2B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                      item.id === 'task-1'
                        ? 'bg-[#E85D3F]'
                        : item.id === 'task-2'
                        ? 'bg-[#3B5BDB]'
                        : item.id === 'task-3'
                        ? 'bg-[#B45309]'
                        : 'bg-[#1D1A2B]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://emrekaanusta.github.io/Amaze-Go/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#1D1A2B] px-4 py-2 text-xs font-semibold text-white transition-transform duration-150 hover:bg-[#312C47] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F]"
          >
            <span>Play Prototype</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-section-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1D1A2B]/12 bg-white text-[#1D1A2B] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-section-nav"
          aria-label="Mobile case study sections"
          className="border-t border-[#1D1A2B]/10 bg-[#FAF8F5] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-[#1D1A2B] shadow-xs'
                      : 'text-[#5E5A6D] hover:bg-white/60 hover:text-[#1D1A2B]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-1 w-5 rounded-full ${
                      item.id === 'task-1'
                        ? 'bg-[#E85D3F]'
                        : item.id === 'task-2'
                        ? 'bg-[#3B5BDB]'
                        : item.id === 'task-3'
                        ? 'bg-[#B45309]'
                        : 'bg-[#1D1A2B]'
                    }`}
                  />
                </a>
              );
            })}
            <a
              href="https://emrekaanusta.github.io/Amaze-Go/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D1A2B] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap"
            >
              <span>Play Amaze GO! Prototype</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
