import { useEffect, useRef, useState } from 'react';
import { ABOUT_METRICS, SITE_CONFIG } from '../config/siteConfig';
import FiveLeafEmblem from './FiveLeafEmblem';

function CountUpNumber({ target, prefix, suffix, active }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const duration = 1400;
    let startTime = null;
    let rafId = null;

    const step = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function AboutSection({ onBookClick }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.22 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-teal text-ivory overflow-hidden"
    >
      {/* Subtle Decorative Botanical Background Watermark */}
      <div className="pointer-events-none absolute -right-24 -top-24 opacity-[0.06]">
        <FiveLeafEmblem className="h-[420px] w-[420px] text-ivory" strokeWidth={1.1} />
      </div>
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-coral/15 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-coral">
              <span className="h-2 w-2 rounded-full bg-coral" />
              05 / About &amp; Journey
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-ivory">
              Rooted in Karnataka. <br />
              <span className="italic text-[#F5D0C3]">Built for living soil.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-ivory/85 leading-relaxed max-w-2xl">
              <p>
                Born as a student startup initiative in the Dakshina Kannada &amp; Mangaluru belt,{' '}
                <strong className="font-bold text-ivory">{SITE_CONFIG.brandName}</strong> started
                with a simple observation: growers rarely fail from lack of effort—they struggle with
                fragmented advice, generic chemical mixes, and unreliable field support.
              </p>
              <p>
                Today, we bridge traditional organic wisdom—Panchagavya, cold-pressed neem, marine
                seaweed, and vermicompost—with scientific soil testing, customized fertilizer
                blends, and practical field execution. Whether you tend six balcony pots or an
                arecanut plantation, our vision is one dependable agricultural partner from soil
                sample to harvest.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onBookClick('Agricultural Consultancy')}
                className="rounded-full bg-coral px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,104,69,0.55)] transition-all hover:bg-coral-hover hover:-translate-y-0.5"
              >
                Talk to Our Team
              </button>
              <a
                href="#product"
                className="rounded-full border border-ivory/30 px-6 py-3.5 text-sm font-semibold text-ivory hover:bg-ivory hover:text-teal transition-colors"
              >
                Explore Garden Care
              </a>
            </div>
          </div>

          {/* Right Animated Count-Up Metrics Column */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4">
              {ABOUT_METRICS.map((metric, idx) => (
                <div
                  key={metric.id}
                  className={`rounded-3xl border border-ivory/15 bg-teal-dark/55 p-6 sm:p-7 backdrop-blur-sm transition-all duration-700 ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: `${idx * 120}ms` }}
                >
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="font-serif text-4xl sm:text-5xl font-extrabold text-ivory leading-none tracking-tight">
                        <CountUpNumber
                          target={metric.target}
                          prefix={metric.prefix}
                          suffix={metric.suffix}
                          active={inView}
                        />
                      </div>
                      <p className="mt-2 text-sm sm:text-base font-bold text-ivory">
                        {metric.label}
                      </p>
                      <p className="text-xs sm:text-sm text-ivory/65 mt-0.5">{metric.sub}</p>
                    </div>
                    <span className="font-mono text-xs font-bold text-coral/90">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
