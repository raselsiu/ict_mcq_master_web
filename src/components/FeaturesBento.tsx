import { ArrowUpRight, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { FEATURE_PILLARS } from '../data/appData';

interface FeaturesBentoProps {
  onInspectScreen: (src: string) => void;
}

export function FeaturesBento({ onInspectScreen }: FeaturesBentoProps) {
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="features" className="border-b border-emerald-950/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-emerald-950/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#046C4E]">
              Complete Preparation Architecture
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2922] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'en'
                ? 'Ten Integrated Tools Built for Every ICT Exam in Bangladesh'
                : 'বিসিএস, নিবন্ধন ও চাকরি পরীক্ষার জন্য ১০টি সমন্বিত ফিচার'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3B544D]">
              {lang === 'en'
                ? 'From structured 50-question quiz sets to date-wise mistake tracking and printable A4 PDF question papers, every tool works offline.'
                : 'ক্যাটাগরিভিত্তিক ৫০ প্রশ্নের কুইজ সেট থেকে শুরু করে স্মার্ট রিভিশন ক্যালেন্ডার ও A4 পিডিএফ মেকার — সবকিছু এক অ্যাপেই।'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Feature description language"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-emerald-950/10 bg-[#F4FAF7] p-1 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#046C4E] text-white'
                  : 'text-[#3B544D] hover:text-[#0F2922]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`font-bengali rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'bn'
                  ? 'bg-[#046C4E] text-white'
                  : 'text-[#3B544D] hover:text-[#0F2922]'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_PILLARS.map((feature) => {
            const isWide = feature.span === 'wide';
            const title = lang === 'en' ? feature.titleEn : feature.titleBn;
            const summary = lang === 'en' ? feature.summaryEn : feature.summaryBn;
            const points = lang === 'en' ? feature.pointsEn : feature.pointsBn;
            const textLangClass = lang === 'bn' ? 'font-bengali' : '';

            return (
              <article
                key={feature.id}
                className={`group flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-[#F9FDFB] p-6 transition-colors duration-150 hover:border-emerald-700/30 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div className={isWide ? 'grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center' : ''}>
                  <div className={isWide ? 'sm:col-span-7' : ''}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display tabular-nums text-xs font-bold text-[#046C4E]">
                        {feature.index}.
                      </span>
                      <button
                        type="button"
                        onClick={() => onInspectScreen(feature.screenshot)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#046C4E] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>View Screen</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <h3
                      className={`mt-3 font-display text-xl font-bold tracking-tight text-[#0F2922] ${textLangClass}`}
                    >
                      {title}
                    </h3>

                    <p className={`mt-2.5 text-sm leading-relaxed text-[#3B544D] ${textLangClass}`}>
                      {summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-emerald-950/10 pt-4">
                      {points.map((point, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2.5 text-sm leading-snug text-[#274039] ${textLangClass}`}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#046C4E]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isWide && (
                    <div className="sm:col-span-5 flex justify-center">
                      <button
                        type="button"
                        onClick={() => onInspectScreen(feature.screenshot)}
                        aria-label={`Inspect ${feature.titleEn} screen`}
                        className="block w-full max-w-[210px] overflow-hidden rounded-2xl border border-emerald-950/15 bg-white p-1.5 transition-transform duration-150 group-hover:-translate-y-0.5"
                      >
                        {failedImages[feature.id] ? (
                          <div className="flex aspect-[9/16] w-full flex-col items-center justify-center rounded-xl bg-[#F2FAF6] p-4 text-center">
                            <Smartphone className="mb-2 h-7 w-7 text-[#046C4E]" />
                            <span className="text-xs font-medium text-[#0F2922]">
                              {feature.titleEn}
                            </span>
                          </div>
                        ) : (
                          <img
                            src={feature.screenshot}
                            alt={feature.screenshotAlt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [feature.id]: true }))
                            }
                            className="aspect-[9/16] w-full rounded-xl object-cover object-top"
                          />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
