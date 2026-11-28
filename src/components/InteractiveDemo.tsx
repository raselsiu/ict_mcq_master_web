import { Check, Lightbulb, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { APP_THEMES, SAMPLE_QUESTIONS } from '../data/appData';

export function InteractiveDemo() {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [activeThemeId, setActiveThemeId] = useState(APP_THEMES[0].id);

  const currentQuestion = SAMPLE_QUESTIONS[questionIdx];
  const activeTheme = APP_THEMES.find((t) => t.id === activeThemeId) ?? APP_THEMES[0];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelectQuestion = (idx: number) => {
    setQuestionIdx(idx);
    setSelectedOption(null);
  };

  return (
    <section
      id="interactive"
      className="border-b border-emerald-950/10 bg-[#F4FAF7] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#046C4E]">
            Interactive Experience
          </p>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2922] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Test Instant Bangla Verification & Switch All 6 Themes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3B544D]">
            Experience how ICT MCQ Master renders crisp Hind Siliguri questions with immediate
            explanations and lets you switch study palettes in one tap.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Live Bengali MCQ Tester */}
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-950/10 pb-4">
                <div className="text-xs font-semibold text-[#046C4E] font-bengali">
                  {currentQuestion.category}
                </div>

                <div className="flex items-center gap-1.5" role="group" aria-label="Sample questions">
                  {SAMPLE_QUESTIONS.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleSelectQuestion(idx)}
                      className={`tabular-nums rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        idx === questionIdx
                          ? 'bg-[#046C4E] text-white'
                          : 'bg-[#F4FAF7] text-[#3B544D] hover:bg-emerald-100'
                      }`}
                    >
                      Q{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="font-bengali mt-6 text-xl font-bold leading-snug text-[#0F2922] sm:text-2xl">
                {currentQuestion.question}
              </h3>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let rowClasses =
                    'border-emerald-950/12 bg-white text-[#0F2922] hover:border-emerald-700/40 hover:bg-[#F7FCF9]';
                  let letterClasses = 'bg-[#ECFDF5] text-[#046C4E]';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      rowClasses = 'border-emerald-600 bg-emerald-50 text-[#0F2922]';
                      letterClasses = 'bg-emerald-600 text-white';
                    } else if (isThisSelected) {
                      rowClasses = 'border-red-500 bg-red-50 text-[#0F2922]';
                      letterClasses = 'bg-red-500 text-white';
                    } else {
                      rowClasses = 'border-emerald-950/10 bg-white/60 text-[#5C746D]';
                    }
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedOption(idx)}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 ${rowClasses}`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${letterClasses}`}
                        >
                          {opt.label}
                        </span>
                        <span className="font-bengali text-base font-medium">{opt.text}</span>
                      </div>

                      {isAnswered && isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <Check className="h-4 w-4" />
                          <span>Correct</span>
                        </span>
                      )}

                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 shrink-0">
                          <X className="h-4 w-4" />
                          <span>Wrong</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-5 rounded-xl border border-emerald-950/10 bg-[#F4FAF7] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2922]">
                    <Lightbulb className="h-4 w-4 text-amber-500" />
                    <span>
                      Explanation · {isCorrect ? 'Correct Answer!' : 'Added to Smart Revision'}
                    </span>
                  </div>
                  <p className="font-bengali mt-2 text-sm leading-relaxed text-[#274039]">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-emerald-950/10 pt-4">
              <span className="text-xs font-medium text-[#46635A]">
                {isAnswered
                  ? 'Try another question or reset this sample.'
                  : 'Select an option above to preview instant feedback.'}
              </span>
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                disabled={!isAnswered}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/15 px-3 py-1.5 text-xs font-semibold text-[#0F2922] transition-colors duration-150 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Right: 6-Theme Live Switcher */}
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0F2922]">
                6 Built-In Appearance Themes
              </h3>
              <p className="mt-1 text-sm text-[#3B544D]">
                Switch themes anytime from the sidebar or settings for comfortable day and night
                reading.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2" role="radiogroup" aria-label="App theme presets">
                {APP_THEMES.map((theme) => {
                  const selected = theme.id === activeTheme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setActiveThemeId(theme.id)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-[#046C4E] bg-[#ECFDF5] text-[#0F2922]'
                          : 'border-emerald-950/10 bg-white text-[#3B544D] hover:bg-[#F9FDFB]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: theme.accentBg }}
                      />
                      <span className="truncate">{theme.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Live Themed Mini App Card */}
              <div
                className="mt-6 rounded-2xl border p-5 transition-colors duration-150"
                style={{
                  backgroundColor: activeTheme.bg,
                  borderColor: activeTheme.border,
                  color: activeTheme.text,
                }}
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{activeTheme.name}</span>
                  <span style={{ color: activeTheme.mutedText }}>{activeTheme.note}</span>
                </div>

                <div
                  className="mt-3 rounded-xl border p-4"
                  style={{
                    backgroundColor: activeTheme.surface,
                    borderColor: activeTheme.border,
                  }}
                >
                  <div
                    className="text-xs font-medium"
                    style={{ color: activeTheme.mutedText }}
                  >
                    Question 05 / 50 · 00:42
                  </div>
                  <div className="font-bengali mt-1.5 text-sm font-bold">
                    ASCII কোড কত বিটের হয়?
                  </div>
                  <div
                    className="mt-3 rounded-lg px-3 py-2 text-xs font-medium"
                    style={{
                      backgroundColor: activeTheme.optionBg,
                      color: activeTheme.text,
                    }}
                  >
                    A. ৭ বিট (Standard ASCII)
                  </div>
                </div>

                <div
                  className="mt-3 rounded-xl px-4 py-2.5 text-center text-xs font-semibold"
                  style={{
                    backgroundColor: activeTheme.accentBg,
                    color: activeTheme.accentText,
                  }}
                >
                  Next Question
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-[#46635A]">
              Includes timer visibility, auto-next question, instant highlight, smooth animations,
              and compact view toggles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
