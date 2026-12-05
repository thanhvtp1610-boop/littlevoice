import { useEffect, useState } from 'react';
import { DEFAULT_NEWSLETTER_DATA } from './data/newsletterContent';
import { ReadingGuide } from './components/ReadingGuide';

export default function App() {
  const data = DEFAULT_NEWSLETTER_DATA;
  const [comfortText, setComfortText] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen cozy-ambient-canvas text-[#3A2B22]">
      {/* ==================== TOP BAR (Strict 3-Zone Contract) ==================== */}
      <header className="no-print sticky top-0 z-30 bg-[#FCF8F2]/68 backdrop-blur-xl border-b border-white/75 shadow-[0_1px_0_rgba(233,218,199,0.75)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-[#3A2B22] whitespace-nowrap shrink-0"
          >
            {data.meta.title}
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#755E4E]"
            aria-label="Newsletter sections"
          >
            <button
              type="button"
              onClick={() => handleNavClick('development')}
              className="hover:text-[#3A2B22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Development
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('daily-tips')}
              className="hover:text-[#3A2B22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Daily Tips
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('community')}
              className="hover:text-[#3A2B22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Community
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('references')}
              className="hover:text-[#3A2B22] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              References
            </button>
          </nav>

          {/* Zone 3: Reading Text Size Comfort Control */}
          <div className="flex items-center gap-2.5 text-xs text-[#755E4E] shrink-0">
            <span className="hidden sm:inline font-semibold whitespace-nowrap">Text size</span>
            <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#EFE4D6]/65 backdrop-blur-sm border border-white/65">
              <button
                type="button"
                onClick={() => setComfortText(false)}
                aria-pressed={!comfortText}
                className={`px-2.5 py-1 rounded-md font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !comfortText
                    ? 'bg-white/90 text-[#3A2B22]'
                    : 'text-[#755E4E] hover:text-[#3A2B22]'
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => setComfortText(true)}
                aria-pressed={comfortText}
                className={`px-2.5 py-1 rounded-md font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  comfortText
                    ? 'bg-white/90 text-[#3A2B22]'
                    : 'text-[#755E4E] hover:text-[#3A2B22]'
                }`}
              >
                Larger
              </button>
            </div>
          </div>
        </div>

        {/* Hairline reading progress bar */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-[#C89B74] via-[#B88463] to-[#D497A2] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <ReadingGuide data={data} comfortText={comfortText} />
      </main>

      {/* ==================== QUIET FOOTER ==================== */}
      <footer className="no-print border-t border-[#E9DAC8]/65 bg-white/45 backdrop-blur-lg">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7A6557]">
          <div className="space-y-1">
            <p className="text-sm font-extrabold text-[#3A2B22]">{data.meta.title}</p>
            <p>
              {data.meta.edition} · {data.meta.community} · {data.meta.supportLine}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
