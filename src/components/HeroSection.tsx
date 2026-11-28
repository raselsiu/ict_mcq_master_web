import { ArrowRight, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { APP_INFO } from '../data/appData';

const HERO_TABS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    src: './assets/aistudio/1-portrait_bf9fcbdd.png',
    alt: 'ICT MCQ Master home dashboard showing 1,752 MCQs and 37 quiz sets',
    caption: 'Dashboard · 1,752 MCQs & Daily Challenge',
  },
  {
    id: 'quiz',
    label: 'Live Quiz',
    src: './assets/aistudio/3-portrait_e1c91ce0.png',
    alt: 'Active quiz screen with instant Bangla explanation',
    caption: 'Quiz Set 01 · Instant Verification & Explanation',
  },
  {
    id: 'revision',
    label: 'Smart Revision',
    src: './assets/aistudio/7-portrait_497315db.png',
    alt: 'Date-wise Smart Revision calendar tracking wrong answers',
    caption: 'Smart Revision · Date-Wise Mistake Calendar',
  },
];

const HERO_METRICS = [
  { value: `${APP_INFO.totalMcqs.toLocaleString()}+`, label: 'Verified Bangla MCQs' },
  { value: String(APP_INFO.totalQuizSets), label: 'Automated 50-MCQ Sets' },
  { value: '6', label: 'Built-In Visual Themes' },
  { value: '100%', label: 'Offline Progress & PDFs' },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState(HERO_TABS[0].id);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const currentTab = HERO_TABS.find((t) => t.id === activeTab) ?? HERO_TABS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-emerald-950/10 bg-gradient-to-b from-[#F2FAF6] via-[#F8FCFA] to-white"
    >
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#3B544D]">
              <span>{APP_INFO.developer}</span>
              <span aria-hidden="true">·</span>
              <span>{APP_INFO.playStoreName}</span>
            </div>

            <h1
              className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] font-extrabold tracking-tight text-[#0F2922]"
              style={{ textWrap: 'balance' }}
            >
              Master Bangladesh ICT Exams with 1,752+ Offline MCQs
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334E46] sm:text-lg">
              Built for BCS, NTRCA, PSC, Bank, Primary, and HSC candidates. Practice automated
              50-question quiz sets, survive Sudden Death runs, fix mistakes on the Smart Revision
              calendar, and print A4 PDF question papers anywhere without internet.
            </p>

            <p className="font-bengali mt-3 max-w-2xl text-base font-medium leading-relaxed text-[#046C4E]">
              ৫০ প্রশ্নের কুইজ সেট, তাৎক্ষণিক ব্যাখ্যা, সাডেন ডেথ চ্যালেঞ্জ, স্মার্ট রিভিশন ক্যালেন্ডার এবং A4 পিডিএফ মেকার — সম্পূর্ণ অফলাইনে।
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-xl bg-[#046C4E] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#03543D] whitespace-nowrap shrink-0"
              >
                <span>Download on Google Play</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#interactive"
                className="inline-flex items-center py-2 text-sm font-semibold text-[#0F2922] underline decoration-emerald-700/40 underline-offset-4 transition-colors duration-150 hover:text-[#046C4E] whitespace-nowrap shrink-0"
              >
                Try a Live Question
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#46635A]">
              <span>BCS</span>
              <span aria-hidden="true">·</span>
              <span>NTRCA</span>
              <span aria-hidden="true">·</span>
              <span>PSC Non-Cadre</span>
              <span aria-hidden="true">·</span>
              <span>Bank</span>
              <span aria-hidden="true">·</span>
              <span>Primary</span>
              <span aria-hidden="true">·</span>
              <span>HSC ICT</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              role="tablist"
              aria-label="Preview key app screens"
              className="mb-4 inline-flex items-center gap-1 rounded-xl border border-emerald-950/10 bg-white p-1"
            >
              {HERO_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#046C4E] text-white'
                        : 'text-[#3B544D] hover:bg-emerald-50 hover:text-[#0F2922]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full max-w-[300px] rounded-[2rem] border border-emerald-950/15 bg-white p-2.5 shadow-sm">
              {imgError[currentTab.id] ? (
                <div className="flex aspect-[9/19] w-full flex-col items-center justify-center rounded-[1.5rem] bg-[#F2FAF6] p-6 text-center">
                  <Smartphone className="mb-3 h-10 w-10 text-[#046C4E]" />
                  <p className="text-sm font-semibold text-[#0F2922]">{currentTab.label}</p>
                  <p className="mt-1 text-xs text-[#3B544D]">{currentTab.caption}</p>
                </div>
              ) : (
                <img
                  src={currentTab.src}
                  alt={currentTab.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgError((prev) => ({
                      ...prev,
                      [currentTab.id]: true,
                    }))
                  }
                  className="aspect-[9/19] w-full rounded-[1.5rem] object-cover object-top"
                />
              )}
            </div>

            <p className="mt-3 text-center text-xs font-medium text-[#46635A]">
              {currentTab.caption}
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 divide-y divide-emerald-950/10 rounded-2xl border border-emerald-950/10 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-5 sm:px-6">
              <div className="font-display tabular-nums text-2xl font-extrabold tracking-tight text-[#0F2922] sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#46635A] sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
