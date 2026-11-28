import { Check, Copy, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { APP_INFO, EXAM_TRACKS } from '../data/appData';

export function DownloadAndContact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Exam Question Request');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(APP_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg('Please write at least 10 characters in your message.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Supported Exams & App Specifications */}
      <section id="exams" className="border-b border-emerald-950/10 bg-[#F4FAF7] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#046C4E]">
                Syllabus & Exam Coverage
              </p>
              <h2
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2922]"
                style={{ textWrap: 'balance' }}
              >
                Tailored for Bangladesh Competitive & Board Exams
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3B544D]">
                Every question is categorized across Computer Basics, Number Systems, Boolean
                Algebra, Software, and Previous BCS Solutions—rendered cleanly in Hind Siliguri.
              </p>

              <div className="mt-6 rounded-2xl border border-emerald-950/10 bg-white p-5">
                <div className="text-xs font-semibold text-[#46635A]">App Specifications</div>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-emerald-950/10 pb-2">
                    <dt className="text-[#46635A]">Play Store Name</dt>
                    <dd className="font-semibold text-[#0F2922] text-right">
                      {APP_INFO.playStoreName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-emerald-950/10 pb-2">
                    <dt className="text-[#46635A]">Developer</dt>
                    <dd className="font-semibold text-[#0F2922]">{APP_INFO.developer}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-emerald-950/10 pb-2">
                    <dt className="text-[#46635A]">Offline Support</dt>
                    <dd className="font-semibold text-[#046C4E]">Full Local Storage</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#46635A]">Bangla Font</dt>
                    <dd className="font-semibold text-[#0F2922]">Hind Siliguri + English UI</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {EXAM_TRACKS.map((track) => (
                <div
                  key={track.name}
                  className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-white p-6"
                >
                  <div>
                    <div className="tabular-nums text-xs font-bold text-[#046C4E]">
                      {track.count}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0F2922]">
                      {track.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3B544D]">{track.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Download Banner & Developer Contact */}
      <section id="download" className="border-b border-emerald-950/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#046C4E] px-6 py-10 text-white sm:px-10 sm:py-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold text-emerald-100">
                  {APP_INFO.developer} · Android Application
                </p>
                <h2
                  className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {APP_INFO.playStoreName}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-emerald-50">
                  Start practicing 50-question quiz sets, Sudden Death challenges, Daily Flashcards,
                  and A4 PDF exports offline on your Android device.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <a
                  href={`https://play.google.com/store/search?q=${encodeURIComponent(
                    APP_INFO.playStoreName
                  )}&c=apps`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#046C4E] transition-colors duration-150 hover:bg-emerald-50 lg:w-auto whitespace-nowrap shrink-0"
                >
                  <span>Find on Google Play</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={APP_INFO.privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-100 hover:text-white hover:underline"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Read Official Privacy Policy</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact & Support Form */}
          <div id="contact" className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#046C4E]">
                Support & Inquiries
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0F2922]">
                Contact {APP_INFO.developer}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3B544D]">
                Have a question correction, new exam set suggestion, or technical inquiry? Reach out
                directly by email or send a message using the form.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-emerald-950/10 bg-[#F9FDFB] p-4">
                  <div className="text-xs font-medium text-[#46635A]">Developer Support Email</div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${APP_INFO.email}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2922] hover:text-[#046C4E]"
                    >
                      <Mail className="h-4 w-4 text-[#046C4E]" />
                      <span>{APP_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-950/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F2922] hover:bg-emerald-50 whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-950/10 bg-[#F9FDFB] p-4">
                  <div className="text-xs font-medium text-[#46635A]">Privacy & Data Handling</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#3B544D]">
                    Quiz progress, bookmarks, and results stay stored offline on your device. Review
                    our full privacy policy anytime:
                  </p>
                  <a
                    href={APP_INFO.privacyPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#046C4E] hover:underline break-all"
                  >
                    <span>{APP_INFO.privacyPolicyUrl}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-950/10 bg-[#F9FDFB] p-6 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="flex flex-col items-start justify-center py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#046C4E] text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-display text-xl font-bold text-[#0F2922]">
                    Message Prepared for {APP_INFO.developer}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#3B544D]">
                    Thank you, {name}. Your inquiry regarding <span className="font-semibold">{topic}</span> has been validated. You can also send it directly via your mail client to{' '}
                    <a
                      href={`mailto:${APP_INFO.email}?subject=${encodeURIComponent(
                        `[ICT MCQ Master] ${topic}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\n\n${message}`
                      )}`}
                      className="font-semibold text-[#046C4E] underline"
                    >
                      {APP_INFO.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-xl border border-emerald-950/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2922] hover:bg-emerald-50"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0F2922]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tariqul Islam"
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-3.5 py-2.5 text-sm text-[#0F2922] placeholder:text-[#7D948D]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0F2922]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-3.5 py-2.5 text-sm text-[#0F2922] placeholder:text-[#7D948D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-[#0F2922]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-3.5 py-2.5 text-sm text-[#0F2922]"
                    >
                      <option value="Exam Question Request">Exam Question Request</option>
                      <option value="MCQ Explanation Feedback">MCQ Explanation Feedback</option>
                      <option value="PDF Maker & App Support">PDF Maker & App Support</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0F2922]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your feedback or question set suggestion..."
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-white px-3.5 py-2.5 text-sm text-[#0F2922] placeholder:text-[#7D948D]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-semibold text-red-600">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#46635A]">
                      Direct support: {APP_INFO.email}
                    </span>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#046C4E] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#03543D] whitespace-nowrap shrink-0"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
