import { useEffect, useRef, useState } from 'react';
import { TEAM_MEMBERS } from '../config/siteConfig';
import FiveLeafEmblem from './FiveLeafEmblem';

function RoleGlyph({ id, color }) {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === 'sathwik' && (
        <>
          <path d="M3 17l6-6 4 4 7-7" />
          <path d="M14 8h6v6" />
          <path d="M3 21h18" />
        </>
      )}
      {id === 'suhan' && (
        <>
          <path d="M8 8l-4 4 4 4" />
          <path d="M16 8l4 4-4 4" />
          <path d="M14 5l-4 14" />
        </>
      )}
      {id === 'dhanush' && (
        <>
          <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z" />
          <path d="M16.5 8.5a5 5 0 0 1 0 7" />
          <path d="M19.5 6a8.5 8.5 0 0 1 0 12" />
        </>
      )}
    </svg>
  );
}

/**
 * Open, borderless interactive editorial Team Showcase.
 * Zero boxy white card borders — members float directly on warm ivory paper
 * with orbital botanical rings, parallax spotlight, and live role storytelling below.
 */
export default function TeamSection({ onBookClick }) {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeMember = TEAM_MEMBERS[activeIdx] || TEAM_MEMBERS[0];

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-ivory overflow-x-clip"
    >
      {/* Subtle warm botanical ambient halos directly on ivory paper */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[440px] w-[680px] rounded-full blur-[120px] transition-colors duration-700"
          style={{ backgroundColor: `${activeMember.accent}12` }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* 1. Centered Editorial Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-14 sm:mb-20 reveal-block ${
            revealed ? 'is-visible' : ''
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-coral">
            <FiveLeafEmblem className="h-4 w-4 text-teal" />
            <span>06 / Our Team</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-teal leading-[1.08] tracking-tight">
            Built by students who <span className="italic">stand in the field.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink/70 leading-relaxed">
            Meet the founding team uniting soil science, partnerships, and farmer-first outreach
            across coastal Karnataka.
          </p>
        </div>

        {/* 2. Open 3-Member Interactive Portrait Gallery (zero boxes!) */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12 items-end reveal-block ${
            revealed ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          {TEAM_MEMBERS.map((member, idx) => {
            const isActive = idx === activeIdx;
            // Subtle editorial vertical rhythm: center founder rises gently on desktop
            const staggerClass = idx === 1 ? 'md:-translate-y-4' : '';

            return (
              <div
                key={member.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                aria-pressed={isActive}
                className={`group flex flex-col items-center text-center cursor-pointer outline-none transition-all duration-500 ${staggerClass} ${
                  isActive ? 'opacity-100' : 'opacity-70 hover:opacity-95'
                }`}
              >
                {/* Floating Botanical Portrait Stage */}
                <div className="relative h-56 w-56 sm:h-60 sm:w-60 flex items-center justify-center">
                  {/* Soft ambient radial spotlight behind active member */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full blur-2xl transition-all duration-500"
                    style={{
                      backgroundColor: member.accent,
                      opacity: isActive ? 0.2 : 0.05,
                      transform: isActive ? 'scale(1.08)' : 'scale(0.92)',
                    }}
                  />

                  {/* Delicate rotating botanical ring */}
                  <svg
                    viewBox="0 0 260 260"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full pointer-events-none transition-transform duration-700"
                    style={{
                      transform: isActive ? 'rotate(18deg) scale(1.02)' : 'rotate(0deg) scale(0.98)',
                    }}
                  >
                    <circle
                      cx="130"
                      cy="130"
                      r="118"
                      fill="none"
                      stroke={isActive ? member.accent : '#17645F'}
                      strokeWidth={isActive ? '1.6' : '1'}
                      strokeDasharray="6 8"
                      opacity={isActive ? '0.65' : '0.22'}
                    />
                    {/* Small living leaf sprout perched on ring */}
                    <g transform="translate(226, 62) rotate(32)">
                      <path
                        d="M0 0 C-14 -12 -14 -24 0 -30 C14 -24 14 -12 0 0 Z"
                        fill={isActive ? member.ring : '#17645F'}
                        opacity={isActive ? '0.95' : '0.35'}
                      />
                    </g>
                    <g transform="translate(36, 198) rotate(-142)">
                      <path
                        d="M0 0 C-10 -9 -10 -18 0 -22 C10 -18 10 -9 0 0 Z"
                        fill={isActive ? member.accent : '#207D77'}
                        opacity={isActive ? '0.85' : '0.28'}
                      />
                    </g>
                  </svg>

                  {/* Circular Formal Portrait */}
                  <div
                    className="relative h-48 w-48 sm:h-52 sm:w-52 rounded-full overflow-hidden border-[3px] shadow-[0_22px_42px_-18px_rgba(20,34,32,0.28)] transition-all duration-500 bg-[#E6E8EA]"
                    style={{
                      borderColor: isActive ? member.accent : 'rgba(243,238,232,0.9)',
                      transform: isActive ? 'translateY(-6px) scale(1.03)' : 'translateY(0) scale(1)',
                    }}
                  >
                    <img
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>

                  {/* Minimal Floating Role Icon Medallion */}
                  <div
                    className="absolute bottom-3 right-5 h-11 w-11 rounded-full bg-ivory shadow-lg border flex items-center justify-center transition-all duration-300"
                    style={{
                      borderColor: isActive ? member.accent : 'rgba(23,100,95,0.2)',
                      transform: isActive ? 'scale(1.1) translateY(-2px)' : 'scale(0.95)',
                    }}
                  >
                    <RoleGlyph id={member.id} color={isActive ? member.accent : '#17645F'} />
                  </div>
                </div>

                {/* Open Typography Name & Role Directly on Ivory Paper */}
                <span
                  className="mt-5 font-mono text-[10.5px] font-extrabold uppercase tracking-[0.22em] transition-colors duration-300"
                  style={{ color: isActive ? member.accent : 'rgba(20,34,32,0.45)' }}
                >
                  {member.num} · {member.shortRole}
                </span>
                <h3 className="mt-1 font-serif text-2xl sm:text-[26px] font-bold text-teal leading-tight">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-ink/70 max-w-[230px]">
                  {member.role}
                </p>

                {/* Minimal active underline indicator */}
                <div
                  className="mt-4 h-[2.5px] rounded-full transition-all duration-500"
                  style={{
                    width: isActive ? '54px' : '18px',
                    backgroundColor: isActive ? member.accent : 'rgba(23,100,95,0.18)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 3. Open Interactive Role Storytelling Spotlight (zero card boxes!) */}
        <div
          className={`mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-teal/15 reveal-block ${
            revealed ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '180ms' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Active Member Story & Focus */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-mono text-xs font-extrabold uppercase tracking-[0.2em]"
                  style={{ color: activeMember.accent }}
                >
                  Spotlight · {activeMember.num}
                </span>
                <span className="h-1 w-1 rounded-full bg-teal/30" />
                <span className="text-xs font-bold text-teal">{activeMember.role}</span>
              </div>

              <h4 className="font-serif text-2xl sm:text-3xl font-bold text-teal leading-tight">
                {activeMember.name}
              </h4>
              <p className="text-sm sm:text-base text-ink/80 leading-relaxed max-w-xl">
                {activeMember.bio}
              </p>

              {/* Bare editorial tags */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs font-bold text-teal">
                {activeMember.focus.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: activeMember.accent }}
                    />
                    {item}
                  </span>
                ))}
              </div>

              {/* Direct founder phone & email links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm font-semibold text-ink/75">
                <a
                  href={`tel:${activeMember.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-teal transition-colors"
                >
                  <span className="text-coral">✆</span>
                  {activeMember.phone}
                  {activeMember.isPrimary && (
                    <span className="ml-1 rounded-full bg-coral/15 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-coral">
                      Primary
                    </span>
                  )}
                </a>
                <a
                  href={`mailto:${activeMember.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-teal transition-colors break-all"
                >
                  <span className="text-teal">✉</span>
                  {activeMember.email}
                </a>
              </div>
            </div>

            {/* Right: Personal Mission Line + Direct Connect CTA */}
            <div className="lg:col-span-5 lg:border-l lg:border-teal/12 lg:pl-10 space-y-5">
              <blockquote className="font-serif italic text-lg sm:text-xl text-ink/80 leading-snug">
                “{activeMember.quote}”
              </blockquote>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${activeMember.whatsapp}?text=${encodeURIComponent(
                    `Hi ${activeMember.name} (Samruddhi Organics), I'd like to connect regarding ${activeMember.shortRole.toLowerCase()}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-full bg-coral px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_22px_-8px_rgba(255,104,69,0.55)] transition-all hover:bg-coral-hover hover:-translate-y-0.5 inline-flex items-center gap-2"
                >
                  <span>WhatsApp {activeMember.name.split(' ')[0]}</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>

                <button
                  type="button"
                  onClick={() => onBookClick(activeMember.bookingOption)}
                  className="text-xs font-bold text-teal border-b border-teal/30 pb-0.5 hover:border-coral hover:text-coral transition-colors"
                >
                  Open Booking Form
                </button>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {TEAM_MEMBERS.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`View ${m.name}`}
                    className="h-2.5 rounded-full transition-all duration-300"
                    style={{
                      width: idx === activeIdx ? '24px' : '10px',
                      backgroundColor: idx === activeIdx ? m.accent : 'rgba(23,100,95,0.2)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Poster Closing Mantra — Open Hairline Banner */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-teal/10 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <FiveLeafEmblem className="h-5 w-5 text-teal shrink-0" />
          <p className="font-serif italic text-base sm:text-lg text-teal">
            Driven by purpose. Focused on farmers. Committed to healthier soils and better yields.
          </p>
        </div>
      </div>
    </section>
  );
}
