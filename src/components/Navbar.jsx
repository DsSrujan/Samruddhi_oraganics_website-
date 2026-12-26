import { useEffect, useState } from 'react';
import FiveLeafEmblem from './FiveLeafEmblem';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_ITEMS = [
  { id: 'services', label: 'Services' },
  { id: 'product', label: 'Product' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'vision', label: 'Vision' },
  { id: 'about', label: 'About' },
  { id: 'team', label: 'Team' },
];

export default function Navbar({ onBookClick }) {
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = ['hero', ...NAV_ITEMS.map((item) => item.id), 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === 'hero' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-6xl rounded-full border border-teal/15 bg-ivory/85 px-4 py-2.5 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(20,34,32,0.12)] flex items-center justify-between gap-3"
      >
        {/* Brand: Exact 5-Leaf Outline Emblem (Icon Only) + SAMRUDDHI Wordmark */}
        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-ivory transition-transform duration-300 group-hover:scale-105 shadow-sm">
            <FiveLeafEmblem className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-teal">
              {SITE_CONFIG.shortName}
            </span>
            <span className="text-[9px] font-extrabold uppercase tracking-[0.28em] text-coral mt-0.5">
              Organics
            </span>
          </span>
        </a>

        {/* Center Nav Links (Desktop) with Active Scroll-Spy */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6 text-[13px] lg:text-sm font-semibold text-ink/75 whitespace-nowrap">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link hover:text-teal transition-colors ${
                activeId === item.id ? 'is-active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookClick('Samruddhi Garden Care — 1kg Pack');
            }}
            className="rounded-full bg-coral px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(255,104,69,0.65)] transition-all duration-200 hover:bg-coral-hover active:scale-95"
          >
            Book / Order
          </button>

          {/* Compact Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-teal/20 bg-white/80 text-teal hover:bg-teal hover:text-ivory transition-colors"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <path d="M5 5l10 10" />
                  <path d="M15 5L5 15" />
                </>
              ) : (
                <>
                  <path d="M3 6h14" />
                  <path d="M3 10h14" />
                  <path d="M3 14h14" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill Sheet */}
      {menuOpen && (
        <div className="md:hidden mx-auto max-w-6xl mt-2 rounded-3xl border border-teal/15 bg-ivory/95 p-3 backdrop-blur-md shadow-[0_18px_40px_-14px_rgba(20,34,32,0.18)] flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                activeId === item.id
                  ? 'bg-teal text-ivory'
                  : 'text-ink/80 hover:bg-teal/10 hover:text-teal'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
