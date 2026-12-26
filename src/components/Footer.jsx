import { useState } from 'react';
import FiveLeafEmblem from './FiveLeafEmblem';
import { SITE_CONFIG, TEAM_MEMBERS } from '../config/siteConfig';

function SocialIcon({ type }) {
  if (type === 'instagram') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (type === 'linkedin') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function Footer({ onBookClick }) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPrimary = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.phoneDisplay);
      } else {
        const ta = document.createElement('textarea');
        ta.value = SITE_CONFIG.phoneDisplay;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-teal text-ivory pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle warm atmospheric glows */}
      <div className="pointer-events-none absolute -top-24 right-[10%] h-80 w-80 rounded-full bg-coral/20 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-12 -left-20 h-72 w-72 rounded-full bg-[#6EE7B7]/10 blur-[100px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* 1. Engaging Closing Call-to-Action Band */}
        <div className="pb-14 sm:pb-16 border-b border-ivory/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-coral">
              <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
              Let&apos;s Connect
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-ivory">
              Ready for healthier soil &amp; <span className="italic text-[#F6D3C6]">better yields?</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory/75 max-w-xl leading-relaxed">
              Message our founding team directly on WhatsApp for soil testing, custom organic blends,
              Samruddhi Garden Care packs, or field consultations across Karnataka.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                `Hi ${SITE_CONFIG.brandName}! I would like to know more about your organic fertilizers and agricultural services.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-full bg-coral px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-8px_rgba(255,104,69,0.6)] transition-all hover:bg-coral-hover hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <SocialIcon type="whatsapp" />
              <span>Chat on WhatsApp</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>

            <button
              type="button"
              onClick={() => onBookClick('General Inquiry')}
              className="rounded-full border border-ivory/30 bg-ivory/[0.06] px-6 py-3.5 text-sm font-semibold text-ivory hover:bg-ivory hover:text-teal transition-colors"
            >
              Book / Order Form
            </button>
          </div>
        </div>

        {/* 2. Main 4-Column Editorial Footer Grid */}
        <div className="py-14 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand + Social Icons */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#hero" className="inline-flex items-center gap-3 group">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-teal transition-transform duration-300 group-hover:scale-105">
                <FiveLeafEmblem className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-extrabold text-ivory tracking-tight">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-coral mt-1">
                  Organics
                </span>
              </span>
            </a>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-ivory/75 max-w-xs leading-relaxed">
              {SITE_CONFIG.region}. Empowering farmers, nurseries, and home gardeners with living
              soil solutions.
            </p>

            {/* Social Pill Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/[0.07] px-4 py-2 text-xs font-bold text-ivory hover:bg-coral hover:border-coral transition-all"
                aria-label="Follow Samruddhi Organics on Instagram"
              >
                <SocialIcon type="instagram" />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/[0.07] px-4 py-2 text-xs font-bold text-ivory hover:bg-coral hover:border-coral transition-all"
                aria-label="Follow Samruddhi Organics on LinkedIn"
              >
                <SocialIcon type="linkedin" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm font-medium text-ivory/75">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ivory/45 mb-2">
              Explore
            </span>
            <a href="#hero" className="hover:text-coral transition-colors">
              Overview
            </a>
            <a href="#services" className="hover:text-coral transition-colors">
              Services
            </a>
            <a href="#product" className="hover:text-coral transition-colors">
              Garden Care
            </a>
            <a href="#how-it-works" className="hover:text-coral transition-colors">
              How It Works
            </a>
            <a href="#vision" className="hover:text-coral transition-colors">
              Our Vision
            </a>
            <a href="#about" className="hover:text-coral transition-colors">
              About &amp; Journey
            </a>
            <a href="#team" className="hover:text-coral transition-colors">
              Our Team
            </a>
          </div>

          {/* Col 3: Direct Team Directory (Name + Phone + Email) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-ivory/45">
              Reach the Founders
            </span>
            <div className="space-y-4">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.id} className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-base font-bold text-ivory">
                      {member.name}
                    </span>
                    {member.isPrimary && (
                      <span className="rounded-full bg-coral/25 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#FFD5C9]">
                        Primary
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col text-xs text-ivory/70 gap-0.5">
                    <a
                      href={`tel:${member.phone.replace(/\s+/g, '')}`}
                      className="hover:text-coral transition-colors w-fit"
                    >
                      {member.phone}
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="hover:text-coral transition-colors break-all w-fit"
                    >
                      {member.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4: Primary Business Desk */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-ivory/45">
              Primary Business Line
            </span>
            <div className="space-y-3">
              <div>
                <a
                  href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                  className="font-serif text-2xl sm:text-[26px] font-bold text-ivory hover:text-coral transition-colors block leading-tight"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <p className="text-xs text-ivory/60 mt-1">
                  Calls &amp; WhatsApp · Sathwik Krishna
                </p>
              </div>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-xs sm:text-sm font-semibold text-ivory/85 hover:text-coral transition-colors block break-all"
              >
                {SITE_CONFIG.email}
              </a>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyPrimary}
                  className="rounded-full border border-ivory/25 px-3.5 py-1.5 text-[11px] font-bold text-ivory hover:bg-ivory hover:text-teal transition-colors"
                >
                  {copiedPhone ? 'Copied!' : 'Copy Number'}
                </button>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-ivory/15 px-3.5 py-1.5 text-[11px] font-bold text-ivory hover:bg-coral transition-colors"
                >
                  wa.me Link ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Subtle Giant Editorial Footer Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden pt-2 text-center"
        >
          <span
            className="font-serif font-extrabold tracking-[-0.03em] text-ivory/[0.06] leading-[0.88] block whitespace-nowrap"
            style={{ fontSize: 'clamp(20px, 6.5vw, 96px)' }}
          >
            SAMRUDDHI ORGANICS
          </span>
        </div>

        {/* 4. Bottom Copyright Bar */}
        <div className="mt-6 pt-5 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-ivory/55">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </span>
          <span>A Student Startup Initiative • {SITE_CONFIG.regionShort}</span>
        </div>
      </div>
    </footer>
  );
}
