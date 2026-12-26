import { useCallback, useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { SERVICE_PILLARS } from '../config/siteConfig';
import { createPillarScenes } from '../utils/pillarScenes';

const ServicePillarsSection = forwardRef(function ServicePillarsSection({ onBookClick }, ref) {
  const sectionRef = useRef(null);
  const stickyStageRef = useRef(null);
  const stageAreaRef = useRef(null);
  const canvasRef = useRef(null);

  const activePillarRef = useRef(1);
  const prevPillarRef = useRef(1);
  const transitionAlphaRef = useRef(1);
  const scrollLockUntilRef = useRef(0);
  const lastSwitchTimeRef = useRef(0);
  const scrollBiasRef = useRef(0);
  const scrollBiasTargetRef = useRef(0);
  const scenesRef = useRef(null);

  const [activePillar, setActivePillar] = useState(1);
  const [scene2Mode, setScene2Mode] = useState('stress');
  const [scene3Crop, setScene3Crop] = useState('arecanut');
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const applyActivePillar = useCallback((num) => {
    const target = Math.max(1, Math.min(6, Number(num)));
    if (target !== activePillarRef.current) {
      prevPillarRef.current = activePillarRef.current;
      activePillarRef.current = target;
      transitionAlphaRef.current = 0;
      lastSwitchTimeRef.current = performance.now();
      setActivePillar(target);
    }
  }, []);

  const scrollToChapter = useCallback((num) => {
    const ch = sectionRef.current?.querySelector(`.story-chapter[data-pillar="${num}"]`);
    const stickyEl = stickyStageRef.current;
    if (!ch || !stickyEl) return;
    scrollLockUntilRef.current = performance.now() + 800;
    const rect = ch.getBoundingClientRect();
    let targetY;
    if (window.innerWidth >= 1024) {
      targetY = window.scrollY + rect.top - (window.innerHeight * 0.45 - rect.height * 0.5);
    } else {
      const stageBottom = stickyEl.getBoundingClientRect().bottom;
      targetY = window.scrollY + rect.top - (stageBottom + 18);
    }
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  }, []);

  const goToPillar = useCallback(
    (num) => {
      applyActivePillar(num);
      scrollToChapter(num);
    },
    [applyActivePillar, scrollToChapter]
  );

  const stepPillar = useCallback(
    (delta) => {
      let next = activePillarRef.current + delta;
      if (next > 6) next = 1;
      if (next < 1) next = 6;
      goToPillar(next);
    },
    [goToPillar]
  );

  useImperativeHandle(ref, () => ({
    jumpToPillar: goToPillar,
  }));

  const handleScene2Mode = (mode) => {
    setScene2Mode(mode);
    scenesRef.current?.[2]?.setMode?.(mode);
  };

  const handleScene3Crop = (crop) => {
    setScene3Crop(crop);
    scenesRef.current?.[3]?.setCrop?.(crop);
  };

  // Single borderless high-DPI 60fps canvas + deterministic rAF scroll tracker
  useEffect(() => {
    const section = sectionRef.current;
    const stickyStage = stickyStageRef.current;
    const stageArea = stageAreaRef.current;
    const canvas = canvasRef.current;
    if (!section || !stickyStage || !stageArea || !canvas) return;
    const ctx = canvas.getContext('2d');

    const scenes = createPillarScenes({
      onScene2ModeChange: (m) => setScene2Mode(m),
    });
    scenesRef.current = scenes;

    const pointer = { x: 0, y: 0, nx: 0, ny: 0, active: false };
    let stageW = 640;
    let stageH = 540;

    // Deterministic rAF scroll tracker with hysteresis deadband & cooldown (prevents boundary flicker)
    let ticking = false;
    const syncFromScroll = () => {
      ticking = false;
      const sRect = section.getBoundingClientRect();

      let anchorY = window.innerHeight * 0.45;
      if (window.innerWidth < 1024) {
        const stageBottom = stickyStage.getBoundingClientRect().bottom;
        anchorY = stageBottom + (window.innerHeight - stageBottom) * 0.35;
      }

      const current = activePillarRef.current;
      let best = current;
      let minDist = Infinity;
      let currentDist = Infinity;
      let currentOffset = 0;

      section.querySelectorAll('.story-chapter').forEach((ch) => {
        const pillarId = Number(ch.dataset.pillar);
        const r = ch.getBoundingClientRect();
        const centerDiff = r.top + r.height * 0.5 - anchorY;
        const dist = Math.abs(centerDiff);
        if (pillarId === current) {
          currentDist = dist;
          currentOffset = Math.max(-1, Math.min(1, centerDiff / Math.max(180, r.height)));
        }
        if (dist < minDist) {
          minDist = dist;
          best = pillarId;
        }
      });
      scrollBiasTargetRef.current = currentOffset;

      const now = performance.now();
      if (now < scrollLockUntilRef.current) return;
      if (now - lastSwitchTimeRef.current < 220) return;

      if (sRect.top > window.innerHeight * 0.6) {
        if (current !== 1) applyActivePillar(1);
        return;
      }
      if (sRect.bottom < window.innerHeight * 0.35) {
        if (current !== 6) applyActivePillar(6);
        return;
      }

      // 36px hysteresis deadband so stopping right on a chapter edge NEVER oscillates
      if (best !== current && minDist < currentDist - 36) {
        applyActivePillar(best);
      }
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncFromScroll);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    const resizeCanvas = () => {
      const w = stageArea.clientWidth || 360;
      const h = stageArea.clientHeight || 290;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width === targetW && canvas.height === targetH && stageW === w && stageH === h) {
        return;
      }
      stageW = w;
      stageH = h;
      canvas.width = targetW;
      canvas.height = targetH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    if (ro) ro.observe(stageArea);
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const updatePtr = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = clientX - r.left;
      pointer.y = clientY - r.top;
      pointer.nx = (pointer.x / Math.max(1, r.width)) * 2 - 1;
      pointer.ny = (pointer.y / Math.max(1, r.height)) * 2 - 1;
      pointer.active = true;
    };

    const onPointerMove = (e) => updatePtr(e.clientX, e.clientY);
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onPointerDown = (e) => {
      updatePtr(e.clientX, e.clientY);
      const sc = scenes[activePillarRef.current];
      if (sc?.onClick) {
        try {
          sc.onClick(pointer.x, pointer.y, stageW, stageH);
        } catch {
          // keep canvas stable
        }
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown);

    // Pause animation when off-screen
    let isVisible = true;
    let disposed = false;
    let rafId = null;
    let lastTime = performance.now();

    const animate = (now) => {
      if (!isVisible || disposed) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;
      if (transitionAlphaRef.current < 1) {
        transitionAlphaRef.current = Math.min(1, transitionAlphaRef.current + dt * 3.6);
      }

      ctx.clearRect(0, 0, stageW, stageH);

      // Smoothly lerp scroll bias so transitions never jump vertically
      scrollBiasRef.current +=
        (scrollBiasTargetRef.current - scrollBiasRef.current) * Math.min(1, dt * 8);
      const bias = scrollBiasRef.current;

      // Cross-fade outgoing scene smoothly with gentle vertical drift
      if (transitionAlphaRef.current < 1 && scenes[prevPillarRef.current]) {
        const out = 1 - transitionAlphaRef.current;
        ctx.save();
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';
        ctx.setLineDash([]);
        ctx.globalAlpha = out;
        ctx.translate(0, -(1 - out) * 18);
        try {
          scenes[prevPillarRef.current].render(ctx, stageW, stageH, t, dt, pointer, bias);
        } catch {
          // keep canvas stable
        }
        ctx.restore();
      }

      // Fade in active scene organically on the open paper background
      if (scenes[activePillarRef.current]) {
        const eased = 1 - Math.pow(1 - transitionAlphaRef.current, 2);
        ctx.save();
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';
        ctx.setLineDash([]);
        ctx.globalAlpha = eased;
        ctx.translate(0, (1 - eased) * 18);
        try {
          scenes[activePillarRef.current].render(ctx, stageW, stageH, t, dt, pointer, bias);
        } catch {
          // keep canvas stable
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && rafId === null && !disposed) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(section);
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
    };
  }, [applyActivePillar]);

  const currentMeta = SERVICE_PILLARS[activePillar - 1] || SERVICE_PILLARS[0];

  const openHints = {
    1: isTouch ? 'Tap the soil or plant to sprinkle organic nutrients' : 'Click anywhere to sprinkle organic nutrients & bloom the shoot',
    2: isTouch ? 'Tap the leaf to apply organic recovery' : 'Move magnifying glass over leaf · Click to heal yellowing',
    3: isTouch ? 'Tap the sack to shake & blend' : 'Choose a crop below · Click the sack for a fresh blend burst',
    4: isTouch ? 'Tap the grassy soil to test a new spot' : 'Click anywhere on the grassy soil to plunge a fresh core sample',
    5: isTouch ? 'Tap a palm row to send the service cart' : 'Click any terrace row to dispatch the mist applicator',
    6: isTouch ? 'Tap a village node to dispatch a team' : 'Click any taluk node to dispatch a field team & tractor',
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-teal/10 bg-ivory"
    >
      <div className="mx-auto max-w-6xl">
        {/* Minimal Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-coral">
              01 / Integrated Service Pillars
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-teal leading-[1.08] tracking-tight">
              Six pillars built for modern farming.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
              Scroll through the story—watch how living compost, leaf diagnostics, custom blends,
              soil testing, field execution, and rural dispatch connect seamlessly.
            </p>
          </div>

          {/* Ultra-clean chapter jump numbers (bare editorial dots + Prev/Next) */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              {SERVICE_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => goToPillar(pillar.id)}
                  className={`font-mono text-xs font-extrabold pb-1 border-b-2 transition-all ${
                    activePillar === pillar.id
                      ? 'text-teal border-coral'
                      : 'text-ink/35 border-transparent hover:text-teal/75'
                  }`}
                >
                  {pillar.num}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepPillar(-1)}
                className="text-xs font-bold text-teal/70 hover:text-teal transition-colors px-1.5"
                aria-label="Previous pillar"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => stepPillar(1)}
                className="text-xs font-bold text-coral hover:text-coral-hover transition-colors px-1.5"
                aria-label="Next pillar"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* 2-COLUMN BORDERLESS STORYTELLING LAYOUT */}
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-12 relative">
          {/* Open Borderless Sticky Visual Stage (Zero box, zero border, zero shadow!) */}
          <div
            ref={stickyStageRef}
            id="stickyStage"
            className="sticky top-[68px] lg:top-20 w-full lg:w-[58%] lg:order-2 z-20 shrink-0"
          >
            {/* Feathered paper backing on mobile only so scrolled chapters vanish softly behind; 100% transparent on desktop */}
            <div className="sticky-mobile-fade">
              <div
                ref={stageAreaRef}
                className="relative h-[290px] sm:h-[380px] lg:h-[540px] w-full select-none"
              >
                {/* Faint giant watermark numeral drifting behind illustration — no clipping box */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[190px] sm:text-[260px] lg:text-[320px] font-extrabold leading-none text-teal/[0.035] transition-all duration-700"
                >
                  {currentMeta.num}
                </div>

                {/* SINGLE TRANSPARENT BORDERLESS HIGH-DPI CANVAS */}
                <canvas
                  ref={canvasRef}
                  id="stageCanvas"
                  className="absolute inset-0 w-full h-full cursor-pointer"
                />
              </div>

              {/* Fixed-height caption & controls zone so #stickyStage NEVER jumps height while switching chapters */}
              <div className="mt-1 pb-2 lg:pb-0 h-[72px] sm:h-[62px] flex flex-col items-center justify-start gap-2 text-center overflow-hidden">
                {/* Scene 02 minimal inline toggle */}
                {activePillar === 2 && (
                  <div className="flex items-center gap-5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => handleScene2Mode('stress')}
                      className={`pb-0.5 border-b-2 transition-colors ${
                        scene2Mode === 'stress'
                          ? 'text-coral border-coral'
                          : 'text-ink/45 border-transparent hover:text-teal'
                      }`}
                    >
                      Yellowing Stress
                    </button>
                    <button
                      type="button"
                      onClick={() => handleScene2Mode('recovered')}
                      className={`pb-0.5 border-b-2 transition-colors ${
                        scene2Mode === 'recovered'
                          ? 'text-teal border-teal'
                          : 'text-ink/45 border-transparent hover:text-teal'
                      }`}
                    >
                      Recovered Leaf
                    </button>
                  </div>
                )}

                {/* Scene 03 minimal inline crop preset selector */}
                {activePillar === 3 && (
                  <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold">
                    {[
                      { key: 'arecanut', label: 'Arecanut' },
                      { key: 'pepper', label: 'Black Pepper' },
                      { key: 'garden', label: 'Home Garden' },
                    ].map((preset) => (
                      <button
                        key={preset.key}
                        type="button"
                        onClick={() => handleScene3Crop(preset.key)}
                        className={`pb-0.5 border-b-2 transition-colors ${
                          scene3Crop === preset.key
                            ? 'text-teal border-coral'
                            : 'text-ink/45 border-transparent hover:text-teal'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Quiet editorial interaction prompt */}
                <p className="font-serif italic text-[12px] sm:text-[13px] text-ink/55">
                  {openHints[activePillar]}
                </p>
              </div>
            </div>
          </div>

          {/* Scrolling Editorial Chapters (Left 42% on desktop — NO vertical coral left border) */}
          <div className="w-full lg:w-[42%] lg:order-1 pb-24 lg:pb-40">
            {SERVICE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                data-pillar={pillar.id}
                onClick={() => goToPillar(pillar.id)}
                className={`story-chapter ${
                  activePillar === pillar.id ? 'is-active' : ''
                } cursor-pointer py-10 lg:py-16 lg:min-h-[460px] flex flex-col justify-center border-b border-teal/10`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-coral">
                    Chapter {pillar.num}
                  </span>
                  {pillar.expandingSoon && (
                    <span className="rounded-full bg-coral/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-coral">
                      Expanding Soon
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-teal leading-[1.12]">
                  {pillar.title}
                </h3>
                <p className="mt-3.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                  {pillar.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-teal">
                  {pillar.tags.map((tag) => (
                    <span key={tag}>• {tag}</span>
                  ))}
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookClick(pillar.serviceOption);
                    }}
                    className="group inline-flex items-center gap-2 border-b-2 border-coral pb-1 text-sm font-bold text-ink hover:text-coral transition-colors"
                  >
                    {pillar.ctaLabel}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default ServicePillarsSection;
