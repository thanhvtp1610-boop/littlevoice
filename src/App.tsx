import { useEffect, useState } from 'react';
import { Check, Pencil, RotateCcw } from 'lucide-react';
import {
  DEFAULT_NEWSLETTER_DATA,
  normalizeNewsletterDashes,
  type NewsletterData,
} from './data/newsletterContent';
import { ReadingGuide } from './components/ReadingGuide';

const DATA_STORAGE_KEY = 'little-voices-newsletter-data-v1';

function loadSavedData(): NewsletterData {
  try {
    const raw = localStorage.getItem(DATA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<NewsletterData>;
      if (parsed && parsed.meta && Array.isArray(parsed.tips)) {
        return normalizeNewsletterDashes({
          ...DEFAULT_NEWSLETTER_DATA,
          ...parsed,
          meta: { ...DEFAULT_NEWSLETTER_DATA.meta, ...parsed.meta },
          captions: { ...DEFAULT_NEWSLETTER_DATA.captions, ...parsed.captions },
          didYouKnow: { ...DEFAULT_NEWSLETTER_DATA.didYouKnow, ...parsed.didYouKnow },
          whenToCheckIn: {
            ...DEFAULT_NEWSLETTER_DATA.whenToCheckIn,
            ...parsed.whenToCheckIn,
          },
        });
      }
    }
  } catch {
    // Ignore storage parse issues and fall back to defaults
  }
  return DEFAULT_NEWSLETTER_DATA;
}

export default function App() {
  const [data, setData] = useState<NewsletterData>(loadSavedData);
  const [isEditing, setIsEditing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [comfortText, setComfortText] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const hasCustomEdits = JSON.stringify(data) !== JSON.stringify(DEFAULT_NEWSLETTER_DATA);

  useEffect(() => {
    try {
      localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage write errors
    }
  }, [data]);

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
  }, [isEditing]);

  const handleNavClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleEdit = () => {
    setIsEditing((prev) => {
      if (prev) setConfirmReset(false);
      return !prev;
    });
  };

  const handleResetDefault = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setData(DEFAULT_NEWSLETTER_DATA);
    setConfirmReset(false);
    try {
      localStorage.removeItem(DATA_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div className="min-h-screen cozy-ambient-canvas text-[#2C2621]">
      {/* ==================== TOP BAR (Strict 3-Zone Contract) ==================== */}
      <header className="no-print sticky top-0 z-30 bg-[#FAF7F2]/68 backdrop-blur-xl border-b border-white/70 shadow-[0_1px_0_rgba(229,221,208,0.7)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-[#241F1B] whitespace-nowrap shrink-0"
          >
            {data.meta.title}
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#5E544B]"
            aria-label="Newsletter sections"
          >
            <button
              type="button"
              onClick={() => handleNavClick('development')}
              className="hover:text-[#241F1B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Development
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('daily-tips')}
              className="hover:text-[#241F1B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Daily Tips
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('community')}
              className="hover:text-[#241F1B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Community
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('references')}
              className="hover:text-[#241F1B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              References
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleToggleEdit}
              aria-pressed={isEditing}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2C5E53] text-[#FFFFFF] text-xs sm:text-sm font-bold hover:bg-[#234C43] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C5E53]"
            >
              {isEditing ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Done Editing
                </>
              ) : (
                <>
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  Edit Content
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hairline reading progress bar */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-[#2C5E53] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* ==================== COZY WORKSPACE UTILITY BAR ==================== */}
      <div id="top" className="no-print border-b border-[#E6DDD0]/65 bg-white/45 backdrop-blur-lg">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          {/* Left: Reset control (shown only when edited) */}
          <div className="flex flex-wrap items-center gap-3">

            {hasCustomEdits && (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResetDefault}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    confirmReset
                      ? 'bg-[#A8532C] text-[#FFFFFF] hover:bg-[#8E4322]'
                      : 'text-[#6B6056] hover:text-[#241F1B] hover:bg-[#EBE3D6]'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  {confirmReset ? 'Confirm Reset' : 'Reset Default'}
                </button>
                {confirmReset && (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-2 rounded-xl text-xs font-bold text-[#6B6056] hover:text-[#241F1B] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Reading Text Size Comfort Control */}
          <div className="flex items-center gap-3 text-xs text-[#5E544B]">
            <span className="font-semibold">Text size</span>
            <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#EBE3D6]/60 backdrop-blur-sm border border-white/60">
              <button
                type="button"
                onClick={() => setComfortText(false)}
                aria-pressed={!comfortText}
                className={`px-2.5 py-1 rounded-md font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !comfortText
                    ? 'bg-white/88 text-[#241F1B]'
                    : 'text-[#5E544B] hover:text-[#241F1B]'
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
                    ? 'bg-white/88 text-[#241F1B]'
                    : 'text-[#5E544B] hover:text-[#241F1B]'
                }`}
              >
                Larger
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <ReadingGuide
          data={data}
          isEditing={isEditing}
          comfortText={comfortText}
          onUpdateData={setData}
        />
      </main>

      {/* ==================== QUIET FOOTER ==================== */}
      <footer className="no-print border-t border-[#E6DDD0]/65 bg-white/45 backdrop-blur-lg">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B6056]">
          <div className="space-y-1">
            <p className="text-sm font-extrabold text-[#2C2621]">{data.meta.title}</p>
            <p>
              {data.meta.edition} · {data.meta.community} · {data.meta.supportLine}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
