import { useEffect, useRef, useState } from 'react';
import { GARDEN_CARE_LAYERS, PACK_VARIANTS } from '../config/siteConfig';
import FiveLeafEmblem from './FiveLeafEmblem';

/**
 * Deterministic organic granule texture dots scattered on each isometric slab face.
 */
const GRANULE_SEEDS = Array.from({ length: 22 }, (_, idx) => {
  const angle = (idx * 137.5 * Math.PI) / 180;
  const dist = 0.14 + ((idx * 29) % 66) / 100;
  return {
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist,
    r: 1.6 + (idx % 4) * 0.85,
  };
});

/**
 * Organic botanical garnish motifs that appear on each floating layer (zero box chrome).
 */
function LayerBotanicalGarnish({ layerId, cx, cy, hw, hh, lift, opacity }) {
  if (layerId === 1) {
    // Panchagavya: gentle rising warm golden aroma/vitality arcs above top face
    return (
      <g opacity={opacity} style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}>
        <path
          d={`M ${cx - 34} ${cy + lift - 18} Q ${cx - 44} ${cy + lift - 38} ${cx - 30} ${cy + lift - 54}`}
          fill="none"
          stroke="#D99B38"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d={`M ${cx + 2} ${cy + lift - 22} Q ${cx - 6} ${cy + lift - 46} ${cx + 6} ${cy + lift - 64}`}
          fill="none"
          stroke="#E5B257"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d={`M ${cx + 36} ${cy + lift - 16} Q ${cx + 44} ${cy + lift - 34} ${cx + 32} ${cy + lift - 48}`}
          fill="none"
          stroke="#D99B38"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.5"
        />
      </g>
    );
  }
  if (layerId === 2) {
    // Neem Cake: delicate twin neem leaves resting effortlessly off the left corner
    return (
      <g
        opacity={opacity}
        transform={`translate(${cx - hw + 8}, ${cy + lift - 2})`}
        style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        <path
          d="M 0 0 Q -20 -18 -38 -6 Q -18 10 0 0 Z"
          fill="#4D7C46"
        />
        <path
          d="M 4 2 Q -12 -30 -32 -28 Q -16 -6 4 2 Z"
          fill="#64985B"
        />
        <path d="M 0 0 Q -18 -6 -32 -6" stroke="#F3EEE8" strokeWidth="1" fill="none" opacity="0.65" />
      </g>
    );
  }
  if (layerId === 3) {
    // Seaweed Extract: flowing coastal kelp ribbon & mineral droplets along the lower-left edge
    return (
      <g
        opacity={opacity}
        transform={`translate(${cx - hw * 0.72}, ${cy + lift + hh * 0.56})`}
        style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        <path
          d="M 0 0 Q -20 12 -34 2 Q -46 -8 -58 6"
          fill="none"
          stroke="#207D77"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.72"
        />
        <circle cx="-26" cy="-12" r="3" fill="#59B4AC" opacity="0.78" />
        <circle cx="-42" cy="-18" r="2.2" fill="#17645F" opacity="0.58" />
        <circle cx="-16" cy="-8" r="1.8" fill="#59B4AC" opacity="0.62" />
      </g>
    );
  }
  // Vermicompost: tiny organic root filaments & rich humus crumbs drifting below bottom slab
  return (
    <g opacity={opacity} style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}>
      <path
        d={`M ${cx - 46} ${cy + lift + 42} Q ${cx - 56} ${cy + lift + 62} ${cx - 44} ${cy + lift + 74}`}
        fill="none"
        stroke="#784E2E"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d={`M ${cx - 6} ${cy + lift + 56} Q ${cx + 4} ${cy + lift + 76} ${cx - 8} ${cy + lift + 88}`}
        fill="none"
        stroke="#5C3A21"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d={`M ${cx + 38} ${cy + lift + 44} Q ${cx + 50} ${cy + lift + 60} ${cx + 42} ${cy + lift + 72}`}
        fill="none"
        stroke="#784E2E"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  );
}

export default function FlagshipProductSection({ onBookClick }) {
  const [separation, setSeparation] = useState(78); // 0 = Assembled, 100 = Fully Exploded
  const [activeLayerId, setActiveLayerId] = useState(1);
  const [selectedPackId, setSelectedPackId] = useState('1kg');
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  // Subtle reveal as user scrolls into section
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

  const isExploded = separation >= 35;
  const selectedPack = PACK_VARIANTS.find((p) => p.id === selectedPackId) || PACK_VARIANTS[1];

  // Vertical spacing per slab driven smoothly by slider (0..100)
  const slabGap = 14 + (separation / 100) * 60;
  const baseCenterY = 250;
  const stackOffsets = GARDEN_CARE_LAYERS.map((_, i) => (i - 1.5) * slabGap);
  const cx = 270;
  const hw = 136;
  const hh = 54;
  const thick = 22;

  return (
    <section
      id="product"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-teal/10"
      style={{
        background:
          'linear-gradient(180deg, #F3EEE8 0%, #ECE4DA 20%, #ECE4DA 80%, #F3EEE8 100%)',
      }}
    >
      {/* Soft ambient radial botanical tint directly on paper (zero box edges) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-[18%] top-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-teal/[0.06] blur-[110px]" />
        <div className="absolute right-[12%] top-[34%] h-[360px] w-[360px] rounded-full bg-[#D99B38]/[0.07] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Editorial Section Header (zero box chrome) */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16 reveal-block ${revealed ? 'is-visible' : ''
            }`}
        >
          <div className="max-w-2xl">
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-coral">
              02 / Flagship Product Showcase
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-teal leading-[1.08] tracking-tight">
              Samruddhi <span className="italic">Garden Care</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
              Four living organic layers working in quiet harmony—from home balcony pots to
              thriving nursery rows. Slide between the unified blend and each botanical layer.
            </p>
          </div>

          {/* Minimal bare editorial toggle (no pill container) */}
          <div className="flex items-center gap-6 text-sm font-bold self-start lg:self-end pb-1">
            <button
              type="button"
              onClick={() => setSeparation(0)}
              className={`pb-1 border-b-2 transition-colors ${!isExploded
                ? 'text-teal border-coral'
                : 'text-ink/40 border-transparent hover:text-teal'
                }`}
            >
              Assembled Blend
            </button>
            <button
              type="button"
              onClick={() => setSeparation(88)}
              className={`pb-1 border-b-2 transition-colors ${isExploded
                ? 'text-teal border-coral'
                : 'text-ink/40 border-transparent hover:text-teal'
                }`}
            >
              Exploded 4 Layers
            </button>
          </div>
        </div>

        {/* Open Borderless Storytelling Spread: Isometric Visual + Editorial Layer Notes */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center reveal-block ${revealed ? 'is-visible' : ''
            }`}
          style={{ transitionDelay: '100ms' }}
        >
          {/* Left 7 Cols: Pure Open Isometric 4-Layer Visual Floating Directly on Paper */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[580px]">
              {/* Whisper-light background emblem halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.035]"
              >
                <FiveLeafEmblem className="h-[340px] w-[340px] text-teal" strokeWidth={1.1} />
              </div>

              <svg
                viewBox="0 0 600 500"
                className="relative z-10 w-full h-auto select-none overflow-visible"
                role="img"
                aria-label="Interactive open isometric 4-layer story of Samruddhi Garden Care: Panchagavya, Neem Cake, Seaweed Extract, and Vermicompost"
              >
                <defs>
                  <filter id="openSlabShadow" x="-25%" y="-25%" width="150%" height="175%">
                    <feDropShadow
                      dx="0"
                      dy="14"
                      stdDeviation="10"
                      floodColor="#142220"
                      floodOpacity="0.16"
                    />
                  </filter>
                  <radialGradient id="openFloorShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#142220" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#142220" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Soft Ground Contact Shadow */}
                <ellipse
                  cx={cx}
                  cy={baseCenterY + stackOffsets[3] + 84}
                  rx={158 - (separation / 100) * 20}
                  ry={40 - (separation / 100) * 6}
                  fill="url(#openFloorShadow)"
                  style={{ transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />

                {/* Delicate vertical organic axis connecting all 4 layers when exploded */}
                <line
                  x1={cx}
                  y1={baseCenterY + stackOffsets[0] - 60}
                  x2={cx}
                  y2={baseCenterY + stackOffsets[3] + 58}
                  stroke="#17645F"
                  strokeWidth="1.2"
                  strokeDasharray="3 6"
                  opacity={separation > 22 ? 0.24 : 0}
                  style={{ transition: 'opacity 0.3s ease' }}
                />

                {/* Render bottom-to-top so upper layers sit visually in front */}
                {[...GARDEN_CARE_LAYERS].reverse().map((layer) => {
                  const idx = layer.id - 1;
                  const cy = baseCenterY + stackOffsets[idx];
                  const isActive = activeLayerId === layer.id;
                  const lift = isActive && separation > 18 ? -9 : 0;

                  const topPts = `${cx},${cy - hh + lift} ${cx + hw},${cy + lift} ${cx},${cy + hh + lift} ${cx - hw},${cy + lift}`;
                  const leftPts = `${cx - hw},${cy + lift} ${cx},${cy + hh + lift} ${cx},${cy + hh + thick + lift} ${cx - hw},${cy + thick + lift}`;
                  const rightPts = `${cx + hw},${cy + lift} ${cx},${cy + hh + lift} ${cx},${cy + hh + thick + lift} ${cx + hw},${cy + thick + lift}`;

                  const calloutStartX = cx + hw * 0.72;
                  const calloutStartY = cy + lift + thick * 0.36;
                  const calloutEndX = 434;

                  return (
                    <g
                      key={layer.id}
                      onClick={() => setActiveLayerId(layer.id)}
                      onMouseEnter={() => setActiveLayerId(layer.id)}
                      className="cursor-pointer"
                      style={{
                        transition: 'opacity 0.3s ease',
                        opacity: isActive || separation < 20 ? 1 : 0.78,
                      }}
                    >
                      {/* Delicate botanical garnish motif anchored to each layer */}
                      <LayerBotanicalGarnish
                        layerId={layer.id}
                        cx={cx}
                        cy={cy}
                        hw={hw}
                        hh={hh}
                        lift={lift}
                        opacity={separation >= 24 ? (isActive ? 1 : 0.72) : 0}
                      />

                      {/* Isometric Slab Side Faces */}
                      <polygon
                        points={leftPts}
                        fill={layer.leftFill}
                        style={{ transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
                      />
                      <polygon
                        points={rightPts}
                        fill={layer.rightFill}
                        style={{ transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
                      />
                      {/* Top Face */}
                      <polygon
                        points={topPts}
                        fill={layer.topFill}
                        stroke={isActive && separation > 18 ? '#FF6845' : 'rgba(243,238,232,0.45)'}
                        strokeWidth={isActive && separation > 18 ? 2.4 : 1}
                        filter={isActive ? 'url(#openSlabShadow)' : undefined}
                        style={{ transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
                      />

                      {/* Tactile Organic Granules */}
                      {GRANULE_SEEDS.map((g, gIdx) => (
                        <ellipse
                          key={gIdx}
                          cx={cx + g.dx * hw * 0.9}
                          cy={cy + lift + g.dy * hh * 0.85}
                          rx={g.r * 1.15}
                          ry={g.r * 0.65}
                          fill={layer.particles}
                          opacity={0.74}
                          style={{ transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
                        />
                      ))}

                      {/* Minimal floating numeral dot on left edge */}
                      <g
                        opacity={separation >= 20 ? 1 : 0}
                        style={{ transition: 'opacity 0.25s ease' }}
                      >
                        <circle
                          cx={cx - hw - 26}
                          cy={cy + lift + thick * 0.4}
                          r={isActive ? 14 : 11}
                          fill={isActive ? '#FF6845' : '#17645F'}
                          style={{ transition: 'all 0.3s ease' }}
                        />
                        <text
                          x={cx - hw - 26}
                          y={cy + lift + thick * 0.4 + 3.5}
                          textAnchor="middle"
                          fill="#F3EEE8"
                          fontSize="9.5"
                          fontWeight="800"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          {layer.num}
                        </text>
                      </g>

                      {/* Whisper-thin leader line & bare serif label on right */}
                      <g
                        opacity={separation >= 28 ? 1 : 0}
                        style={{ transition: 'opacity 0.3s ease' }}
                      >
                        <line
                          x1={calloutStartX}
                          y1={calloutStartY}
                          x2={calloutEndX}
                          y2={calloutStartY}
                          stroke={isActive ? '#FF6845' : 'rgba(23,100,95,0.34)'}
                          strokeWidth={isActive ? 1.8 : 1.1}
                          strokeDasharray={isActive ? 'none' : '3 4'}
                        />
                        <circle
                          cx={calloutStartX}
                          cy={calloutStartY}
                          r={isActive ? 3.8 : 2.6}
                          fill={isActive ? '#FF6845' : '#17645F'}
                        />
                        <text
                          x={calloutEndX + 10}
                          y={calloutStartY - 3}
                          fill={isActive ? '#17645F' : '#142220'}
                          fontSize="13.5"
                          fontWeight="700"
                          fontFamily="'Fraunces', Georgia, serif"
                        >
                          {layer.name}
                        </text>
                        <text
                          x={calloutEndX + 10}
                          y={calloutStartY + 12}
                          fill={isActive ? '#FF6845' : 'rgba(20,34,32,0.55)'}
                          fontSize="9.5"
                          fontWeight="700"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          {layer.share} · {layer.metric}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Unified 5-Leaf Mark Appearing on Top Face When Fully Assembled */}
                <g
                  transform={`translate(${cx - 21.6}, ${baseCenterY + stackOffsets[0] - 26.4})`}
                  opacity={separation < 18 ? 1 : 0}
                  style={{ transition: 'opacity 0.35s ease', pointerEvents: 'none' }}
                >
                  <g
                    fill="none"
                    stroke="#F3EEE8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    transform="scale(1.2)"
                  >
                    <path d="M18 3 C22.8 8.2 22.8 14.5 18 19.2 C13.2 14.5 13.2 8.2 18 3 Z" />
                    <path d="M15.8 29 C8.5 29 4.5 24 4.5 17.2 C11.2 17.2 15.8 21.8 15.8 29 Z" />
                    <path d="M20.2 29 C27.5 29 31.5 24 31.5 17.2 C24.8 17.2 20.2 21.8 20.2 29 Z" />
                    <path d="M15.8 40.5 C8.5 40.5 4.5 35.5 4.5 28.7 C11.2 28.7 15.8 33.3 15.8 40.5 Z" />
                    <path d="M20.2 40.5 C27.5 40.5 31.5 35.5 31.5 28.7 C24.8 28.7 20.2 33.3 20.2 40.5 Z" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Minimal Open Separation Slider Floating Directly on Paper */}
            <div className="mt-2 w-full max-w-[440px] flex items-center gap-4">
              <span className="font-serif italic text-xs sm:text-sm text-teal/75 shrink-0">
                Assembled
              </span>
              <input
                id="layerSeparationSlider"
                type="range"
                min={0}
                max={100}
                value={separation}
                onChange={(e) => setSeparation(Number(e.target.value))}
                aria-label="Separate the four organic layers of Samruddhi Garden Care"
                className="samruddhi-slider w-full"
              />
              <span className="font-serif italic text-xs sm:text-sm text-coral shrink-0">
                Exploded
              </span>
            </div>
            <p className="mt-2 font-serif italic text-[12px] text-ink/50 text-center">
              {separation < 22
                ? 'One unified blend — slide right or click any layer story'
                : 'Hover or click any layer to inspect its role in the soil'}
            </p>
          </div>

          {/* Right 5 Cols: Open Editorial Typography List (NO 4 white stacked cards!) */}
          <div className="lg:col-span-5 divide-y divide-teal/12 border-t border-b border-teal/12">
            {GARDEN_CARE_LAYERS.map((layer) => {
              const isActive = activeLayerId === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    setActiveLayerId(layer.id);
                    if (separation < 45) setSeparation(82);
                  }}
                  onMouseEnter={() => setActiveLayerId(layer.id)}
                  className={`w-full text-left py-5 sm:py-6 transition-all duration-300 flex items-start gap-4 sm:gap-5 ${isActive
                    ? 'opacity-100 lg:translate-x-1.5'
                    : 'opacity-45 hover:opacity-80'
                    }`}
                >
                  {/* Bare Editorial Serif Numeral */}
                  <span
                    className="font-serif text-2xl sm:text-3xl font-extrabold leading-none shrink-0 mt-0.5 transition-colors duration-300"
                    style={{ color: isActive ? '#FF6845' : layer.color }}
                  >
                    {layer.num}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-teal leading-tight">
                        {layer.name}
                      </h3>
                      <span className="font-mono text-xs font-extrabold text-ink/60 shrink-0">
                        {layer.share}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-coral mt-1">
                      {layer.role}
                    </p>
                    <p className="text-xs sm:text-sm text-ink/75 mt-2 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Horizontal Pack Selector Band (NO giant outer card, NO 3 boxed pack cards!) */}
        <div
          className={`mt-16 sm:mt-20 pt-10 sm:pt-12 border-t border-teal/15 reveal-block ${revealed ? 'is-visible' : ''
            }`}
          style={{ transitionDelay: '180ms' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            {/* Left Copy */}
            <div className="max-w-sm">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-coral">
                Pack Variants
              </span>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-teal leading-tight">
                Sized for balcony pots to nursery rows.
              </h3>
              <p className="text-xs sm:text-sm text-ink/70 mt-2 leading-relaxed">
                {selectedPack.bestFor}. Sealed in a moisture-lock metallic foil stand-up pouch with
                zipper closure.
              </p>
            </div>

            {/* Center: 3 Bare Tactile Typographic Pack Choices (bottom bar indicator only) */}
            <div className="flex items-end gap-7 sm:gap-10">
              {PACK_VARIANTS.map((pack) => {
                const active = pack.id === selectedPackId;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`group text-left pb-3 border-b-2 transition-all duration-300 ${active
                      ? 'border-coral opacity-100 -translate-y-1'
                      : 'border-teal/15 opacity-50 hover:opacity-85 hover:border-teal/40'
                      }`}
                  >
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-coral min-h-[15px]">
                      {pack.badge || '\u00A0'}
                    </span>
                    <span
                      className={`block font-serif text-3xl sm:text-4xl font-extrabold leading-none mt-1 transition-colors ${active ? 'text-teal' : 'text-ink'
                        }`}
                    >
                      {pack.weight}
                    </span>
                    <span className="mt-1.5 block text-xs font-semibold text-ink/60">
                      {pack.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right CTA */}
            <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onBookClick(selectedPack.serviceOption)}
                className="group rounded-full bg-coral px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_-8px_rgba(255,104,69,0.55)] transition-all hover:bg-coral-hover hover:-translate-y-0.5 active:scale-95 whitespace-nowrap inline-flex items-center gap-2"
              >
                <span>Order {selectedPack.weight} Pack</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
              <span className="text-[11px] font-medium text-teal/80">
                Current pricing shared on WhatsApp
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
