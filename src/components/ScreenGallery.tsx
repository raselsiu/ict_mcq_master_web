import { ChevronLeft, ChevronRight, Maximize2, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { APP_SCREENS, type ScreenCategory } from '../data/appData';

const FILTER_TABS: { id: ScreenCategory; label: string }[] = [
  { id: 'all', label: 'All Screens (16)' },
  { id: 'quiz', label: 'Quiz & Practice' },
  { id: 'revision', label: 'Revision & Search' },
  { id: 'pdf', label: 'PDF & Analytics' },
  { id: 'themes', label: 'Dashboard & Themes' },
];

interface ScreenGalleryProps {
  externalSelectedSrc: string | null;
  onClearExternalSelection: () => void;
}

export function ScreenGallery({
  externalSelectedSrc,
  onClearExternalSelection,
}: ScreenGalleryProps) {
  const [filter, setFilter] = useState<ScreenCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(APP_SCREENS[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredScreens =
    filter === 'all'
      ? APP_SCREENS
      : APP_SCREENS.filter((screen) => screen.category === filter);

  const activeScreen =
    filteredScreens.find((s) => s.id === selectedId) ??
    filteredScreens[0] ??
    APP_SCREENS[0];

  useEffect(() => {
    if (!externalSelectedSrc) return;
    const match = APP_SCREENS.find((s) => s.src === externalSelectedSrc);
    if (match) {
      setFilter('all');
      setSelectedId(match.id);
      setLightboxOpen(true);
    }
    onClearExternalSelection();
  }, [externalSelectedSrc, onClearExternalSelection]);

  const currentIdx = filteredScreens.findIndex((s) => s.id === activeScreen.id);

  const goPrev = () => {
    const prevIdx = (currentIdx - 1 + filteredScreens.length) % filteredScreens.length;
    setSelectedId(filteredScreens[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % filteredScreens.length;
    setSelectedId(filteredScreens[nextIdx].id);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="screens" className="border-b border-emerald-950/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-emerald-950/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#046C4E]">
              Visual Walkthrough
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2922] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Explore Every Screen Inside ICT MCQ Master
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3B544D]">
              Browse all 16 real app screens—from 50-question quiz sets and Sudden Death runs to
              date-wise Smart Revision and printable A4 PDF previews.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter app screenshots"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-emerald-950/10 bg-[#F4FAF7] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(tab.id);
                    const nextList =
                      tab.id === 'all'
                        ? APP_SCREENS
                        : APP_SCREENS.filter((s) => s.category === tab.id);
                    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedId)) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#046C4E] text-white'
                      : 'text-[#3B544D] hover:text-[#0F2922]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Spotlight Phone Frame */}
          <div className="rounded-2xl border border-emerald-950/10 bg-[#F4FAF7] p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#46635A]">
              <span>{activeScreen.categoryLabel}</span>
              <span className="tabular-nums">
                {currentIdx + 1} / {filteredScreens.length}
              </span>
            </div>

            <div className="mt-4 flex justify-center">
              <div className="relative w-full max-w-[260px] rounded-[2rem] border border-emerald-950/15 bg-white p-2 shadow-sm">
                {failedImages[activeScreen.id] ? (
                  <div className="flex aspect-[9/19] w-full flex-col items-center justify-center rounded-[1.5rem] bg-[#F2FAF6] p-6 text-center">
                    <Smartphone className="mb-3 h-10 w-10 text-[#046C4E]" />
                    <p className="text-sm font-semibold text-[#0F2922]">{activeScreen.title}</p>
                  </div>
                ) : (
                  <img
                    src={activeScreen.src}
                    alt={activeScreen.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeScreen.id]: true }))
                    }
                    className="aspect-[9/19] w-full rounded-[1.5rem] object-cover object-top"
                  />
                )}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-lg font-bold text-[#0F2922]">
                {activeScreen.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3B544D]">
                {activeScreen.caption}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous screen"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-950/15 bg-white text-[#0F2922] transition-colors duration-150 hover:bg-emerald-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next screen"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-950/15 bg-white text-[#0F2922] transition-colors duration-150 hover:bg-emerald-50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#046C4E] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#03543D] whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Full View</span>
                </button>
              </div>
            </div>
          </div>

          {/* Grid of Screen Thumbnails */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:col-span-7">
            {filteredScreens.map((screen) => {
              const isSelected = screen.id === activeScreen.id;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setSelectedId(screen.id)}
                  className={`group flex flex-col overflow-hidden rounded-xl border p-2 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#046C4E] bg-[#ECFDF5]'
                      : 'border-emerald-950/10 bg-[#F9FDFB] hover:border-emerald-700/30'
                  }`}
                >
                  {failedImages[screen.id] ? (
                    <div className="flex aspect-[9/16] w-full items-center justify-center rounded-lg bg-[#F2FAF6]">
                      <Smartphone className="h-6 w-6 text-[#046C4E]" />
                    </div>
                  ) : (
                    <img
                      src={screen.src}
                      alt={screen.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [screen.id]: true }))
                      }
                      className="aspect-[9/16] w-full rounded-lg object-cover object-top"
                    />
                  )}
                  <span className="mt-2 line-clamp-1 text-xs font-semibold text-[#0F2922]">
                    {screen.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-xl flex-col items-center rounded-2xl bg-white p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between gap-4 pb-3">
              <div>
                <h4 className="font-display text-base font-bold text-[#0F2922]">
                  {activeScreen.title}
                </h4>
                <p className="text-xs text-[#46635A]">{activeScreen.categoryLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full view"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-950/15 text-[#0F2922] hover:bg-emerald-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex max-h-[65vh] w-full items-center justify-center overflow-hidden rounded-xl bg-[#F4FAF7] p-3">
              <img
                src={activeScreen.src}
                alt={activeScreen.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto rounded-xl object-contain"
              />
            </div>

            <p className="mt-3 text-center text-sm text-[#3B544D]">{activeScreen.caption}</p>

            <div className="mt-4 flex w-full items-center justify-between">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/15 px-3.5 py-2 text-xs font-semibold text-[#0F2922] hover:bg-emerald-50"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <span className="tabular-nums text-xs font-medium text-[#46635A]">
                {currentIdx + 1} / {filteredScreens.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/15 px-3.5 py-2 text-xs font-semibold text-[#0F2922] hover:bg-emerald-50"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
