import { useEffect, useRef, useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../config/siteConfig';

function StepIcon({ type, active }) {
  const stroke = active ? '#F3EEE8' : '#17645F';
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === 'probe' && (
        <>
          <path d="M12 3v12" />
          <path d="M8 3h8" />
          <path d="M12 15l-2 6h4l-2-6z" />
          <path d="M4 18h16" />
        </>
      )}
      {type === 'blend' && (
        <>
          <path d="M5 4h14l-2 7H7L5 4z" />
          <path d="M7 11c0 4 2.2 7 5 7s5-3 5-7" />
          <path d="M12 18v3" />
          <path d="M9 21h6" />
        </>
      )}
      {type === 'dispatch' && (
        <>
          <rect x="2" y="7" width="12" height="9" rx="2" />
          <path d="M14 10h4l3 3v3h-7v-6z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </>
      )}
      {type === 'consult' && (
        <>
          <path d="M12 21c4.5-2.5 7-6.8 7-11.5C19 5.9 15.9 3 12 3S5 5.9 5 9.5C5 14.2 7.5 18.5 12 21z" />
          <path d="M12 14V8" />
          <path d="M9.5 10.5L12 8l2.5 2.5" />
        </>
      )}
    </svg>
  );
}

export default function HowItWorksSection({ onBookClick }) {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const [progress, setProgress] = useState(0.25);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Start filling as top enters 78% of viewport, reach 100% when bottom reaches 58%
      const start = vh * 0.78;
      const end = vh * 0.52;
      const total = Math.max(1, rect.height + (start - end));
      const p = (start - rect.top) / total;
      setProgress(Math.max(0.06, Math.min(1, p)));
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeCount = Math.max(1, Math.min(4, Math.ceil(progress * 4)));

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-teal/10 bg-ivory"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div className="max-w-2xl">
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-coral">
              03 / How It Works
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-teal leading-[1.08] tracking-tight">
              From soil sample to thriving harvest.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
              A disciplined four-step loop that removes guesswork and keeps every gram of nutrition
              working where it belongs—at the root zone.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookClick('Soil Testing & Nutrient Management')}
            className="self-start md:self-auto rounded-full bg-teal px-6 py-3 text-sm font-bold text-ivory shadow-[0_12px_24px_-8px_rgba(23,100,95,0.45)] transition-all hover:bg-teal-dark hover:-translate-y-0.5 shrink-0"
          >
            Start With a Soil Test
          </button>
        </div>

        {/* Scroll-Progress Timeline Container */}
        <div ref={timelineRef} className="relative">
          {/* DESKTOP Horizontal Scroll-Progress Track */}
          <div className="hidden lg:block relative mb-10 mx-8">
            <div className="h-[3px] w-full rounded-full bg-teal/12 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-150 ease-out"
                style={{
                  width: `${progress * 100}%`,
                  background: 'linear-gradient(90deg, #17645F 0%, #207D77 55%, #FF6845 100%)',
                }}
              />
            </div>
          </div>

          {/* MOBILE / TABLET Vertical Scroll-Progress Track */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-[23px] top-6 bottom-6 w-[3px] rounded-full bg-teal/12 overflow-hidden"
          >
            <div
              className="w-full rounded-full transition-all duration-150 ease-out"
              style={{
                height: `${progress * 100}%`,
                background: 'linear-gradient(180deg, #17645F 0%, #207D77 55%, #FF6845 100%)',
              }}
            />
          </div>

          {/* 4 Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-7 lg:gap-6">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const reached = idx < activeCount;
              const isCurrent = idx === activeCount - 1;
              return (
                <article
                  key={step.num}
                  className={`relative pl-14 lg:pl-0 transition-all duration-500 ${
                    reached ? 'opacity-100 translate-y-0' : 'opacity-45 translate-y-2'
                  }`}
                >
                  {/* Step Node Circle */}
                  <div className="absolute left-0 top-0 lg:static lg:mb-6 flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition-all duration-300 shadow-sm ${
                        isCurrent
                          ? 'bg-coral border-coral scale-105 shadow-[0_10px_22px_-8px_rgba(255,104,69,0.6)]'
                          : reached
                          ? 'bg-teal border-teal'
                          : 'bg-white border-teal/20'
                      }`}
                    >
                      <StepIcon type={step.icon} active={reached} />
                    </div>
                    <span className="hidden lg:inline font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-coral">
                      Step {step.num}
                    </span>
                  </div>

                  {/* Step Card Content */}
                  <div
                    className={`rounded-2xl border p-5 sm:p-6 transition-all duration-300 h-full ${
                      isCurrent
                        ? 'bg-white border-coral/40 shadow-[0_20px_42px_-18px_rgba(20,34,32,0.14)]'
                        : reached
                        ? 'bg-white/85 border-teal/15 shadow-sm'
                        : 'bg-white/45 border-teal/10'
                    }`}
                  >
                    <span className="lg:hidden font-mono text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-coral">
                      Step {step.num}
                    </span>
                    <h3 className="mt-1 lg:mt-0 font-serif text-xl sm:text-2xl font-bold text-teal leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ink/50 mt-1">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-ink/75 leading-relaxed">{step.description}</p>
                    <div className="mt-4 pt-3 border-t border-teal/10 flex items-center gap-2 text-xs font-semibold text-teal">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrent ? 'bg-coral' : 'bg-teal'
                        }`}
                      />
                      {step.detail}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
