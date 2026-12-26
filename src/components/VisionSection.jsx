import { useCallback, useEffect, useRef, useState } from 'react';
import FiveLeafEmblem from './FiveLeafEmblem';
import { createVisionScenes } from '../utils/visionScenes';

const VISION_SLIDES = [
  {
    id: 0,
    num: '01',
    tabLabel: 'Ecosystem',
    eyebrow: '01 · The Ecosystem',
    title: 'Smarter, profitable & sustainable agriculture.',
    body: 'Our vision is to transform agriculture into a smarter, more efficient, profitable, and sustainable ecosystem—making complete agricultural services accessible to every farmer, while eliminating labour shortages, rising cultivation costs, and limited scientific knowledge.',
    tags: ['Zero Labour Gaps', 'Lower Cultivation Costs', 'Accessible to Every Farmer'],
  },
  {
    id: 1,
    num: '02',
    tabLabel: 'Unified Platform',
    eyebrow: '02 · One Unified Platform',
    title: 'Manpower, machinery & AI under one roof.',
    body: 'We integrate skilled agricultural manpower, modern mechanization, AI-powered technology, scientific consultancy, and customized farm solutions into one unified platform built for real-world farm execution.',
    tags: ['Skilled Manpower', 'Mechanization', 'AI Technology', 'Scientific Consultancy', 'Custom Solutions'],
  },
  {
    id: 2,
    num: '03',
    tabLabel: 'Rural Workforce',
    eyebrow: '03 · People & Rural Impact',
    title: 'Empowered farmers. Meaningful rural employment.',
    body: 'Through organized workforce management, trained field teams, and technology-driven services, we deliver reliable, affordable, high-quality agricultural support while creating dignified rural employment opportunities.',
    tags: ['Organized Workforce', 'Trained Field Teams', 'Rural Livelihoods'],
  },
  {
    id: 3,
    num: '04',
    tabLabel: 'Every Taluk',
    eyebrow: '04 · Every Taluk',
    title: 'A comprehensive network across every taluk.',
    body: 'Our ultimate goal is to build a complete agricultural service network across every taluk—transforming how farming is managed and creating a future where no farmer is ever limited by a lack of labour, knowledge, or technology.',
    tags: ['Every Taluk Connected', 'No Lack of Labour', 'No Lack of Knowledge or Tech'],
  },
];

export default function VisionSection() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const canvasRef = useRef(null);

  const currentRef = useRef(0);
  const prevRef = useRef(0);
  const fadeAlphaRef = useRef(1);
  const scenesRef = useRef(null);

  const [current, setCurrent] = useState(0);
  const [dragging, setDragging] = useState(false);

  const total = VISION_SLIDES.length;

  const goToSlide = useCallback(
    (index) => {
      const next = ((index % total) + total) % total;
      if (next !== currentRef.current) {
        prevRef.current = currentRef.current;
        currentRef.current = next;
        fadeAlphaRef.current = 0;
        setCurrent(next);
      }
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${next * 100}%, 0, 0)`;
      }
    },
    [total]
  );

  const stepSlide = useCallback(
    (delta) => {
      goToSlide(currentRef.current + delta);
    },
    [goToSlide]
  );

  // Keyboard arrow navigation (ignored while typing inside form inputs)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') stepSlide(1);
      else if (e.key === 'ArrowLeft') stepSlide(-1);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [stepSlide]);

  // Mouse drag & touch swipe (preserves vertical page scroll)
  useEffect(() => {
    const slider = sliderRef.current;
    const track = trackRef.current;
    if (!slider || !track) return;

    let startX = 0;
    let startY = 0;
    let dragDX = 0;
    let isDown = false;
    let isHorizontal = false;

    const onPointerDown = (e) => {
      if (e.target.closest('button') || e.target.closest('#visionCanvas')) return;
      isDown = true;
      isHorizontal = false;
      startX = e.clientX;
      startY = e.clientY;
      dragDX = 0;
    };

    const onPointerMove = (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!isHorizontal) {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          isHorizontal = true;
          setDragging(true);
        } else if (Math.abs(dy) > 12) {
          isDown = false;
          return;
        }
      }

      if (isHorizontal) {
        dragDX = dx;
        const pct = (dx / Math.max(260, slider.clientWidth)) * 100;
        track.style.transform = `translate3d(calc(-${currentRef.current * 100}% + ${pct}%), 0, 0)`;
      }
    };

    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      setDragging(false);

      if (isHorizontal) {
        if (dragDX < -48) stepSlide(1);
        else if (dragDX > 48) stepSlide(-1);
        else track.style.transform = `translate3d(-${currentRef.current * 100}%, 0, 0)`;
      }
      isHorizontal = false;
      dragDX = 0;
    };

    slider.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    return () => {
      slider.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, [stepSlide]);

  // Single high-DPI 60fps canvas engine (pauses cleanly when off-screen)
  useEffect(() => {
    const section = sectionRef.current;
    const wrap = canvasWrapRef.current;
    const canvas = canvasRef.current;
    if (!section || !wrap || !canvas) return;
    const ctx = canvas.getContext('2d');

    const scenes = createVisionScenes();
    scenesRef.current = scenes;

    const pointer = { x: 0, y: 0, nx: 0, ny: 0, active: false };
    let W = 440;
    let H = 400;
    let elapsed = 0;

    const resizeCanvas = () => {
      const w = wrap.clientWidth || 360;
      const h = wrap.clientHeight || 240;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width === targetW && canvas.height === targetH && W === w && H === h) {
        return;
      }
      W = w;
      H = h;
      canvas.width = targetW;
      canvas.height = targetH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    if (ro) ro.observe(wrap);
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

    const onMove = (e) => updatePtr(e.clientX, e.clientY);
    const onLeave = () => {
      pointer.active = false;
    };
    const onDown = (e) => {
      updatePtr(e.clientX, e.clientY);
      const sc = scenes[currentRef.current];
      if (sc?.onClick) {
        try {
          sc.onClick(pointer.x, pointer.y, W, H, elapsed);
        } catch {
          // keep canvas stable
        }
      }
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);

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
      elapsed = now / 1000;

      if (fadeAlphaRef.current < 1) {
        fadeAlphaRef.current = Math.min(1, fadeAlphaRef.current + dt * 3.8);
      }

      ctx.clearRect(0, 0, W, H);

      if (fadeAlphaRef.current < 1 && scenes[prevRef.current]) {
        ctx.save();
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';
        ctx.setLineDash([]);
        ctx.globalAlpha = 1 - fadeAlphaRef.current;
        try {
          scenes[prevRef.current].render(ctx, W, H, elapsed, dt, pointer);
        } catch {
          // keep canvas stable
        }
        ctx.restore();
      }

      if (scenes[currentRef.current]) {
        ctx.save();
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';
        ctx.setLineDash([]);
        ctx.globalAlpha = fadeAlphaRef.current;
        try {
          scenes[currentRef.current].render(ctx, W, H, elapsed, dt, pointer);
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
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, []);

  const currentSlide = VISION_SLIDES[current];

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="w-full py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-teal/10 bg-ivory"
    >
      <div className="mx-auto max-w-6xl">
        {/* 1. Compact Top Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-coral">
              <FiveLeafEmblem className="h-4 w-4 text-teal shrink-0" />
              <span>04 / Our Vision</span>
            </div>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-teal tracking-tight leading-[1.08]">
              Farming without <span className="italic">limits.</span>
            </h2>
          </div>

          {/* Right: Counter + Circular Arrow Controls */}
          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-mono text-xs font-bold tracking-widest text-teal/80 mr-1">
              {currentSlide.num} / 0{total}
            </span>
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous vision slide"
              className="h-11 w-11 rounded-full border border-teal/20 bg-white/85 text-teal flex items-center justify-center shadow-sm transition-all duration-200 hover:border-teal hover:bg-teal hover:text-ivory active:scale-95"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next vision slide"
              className="h-11 w-11 rounded-full bg-coral text-white flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(255,104,69,0.65)] transition-all duration-200 hover:bg-coral-hover active:scale-95"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* 2. Horizontal Sliding Storytelling Stage */}
        <div
          id="visionSlider"
          ref={sliderRef}
          className="relative rounded-3xl bg-gradient-to-br from-teal via-teal to-teal-dark text-ivory shadow-[0_28px_64px_-22px_rgba(15,69,65,0.42)] border border-ivory/10 overflow-hidden select-none cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'pan-y' }}
        >
          {/* Soft atmospheric sunrise glow (warmer & more organic than a square grid) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-coral/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#6EE7B7]/10 blur-[85px]"
          />

          {/* 2-Column Layout: Visual Top (Mobile) / Right 46% (Desktop); Copy Left 54% */}
          <div className="relative z-10 flex flex-col lg:flex-row items-stretch">
            {/* Right 46% (Desktop) / Top (Mobile): Interactive Storytelling Canvas */}
            <div
              ref={canvasWrapRef}
              className="relative order-1 lg:order-2 w-full lg:w-[46%] h-[250px] sm:h-[290px] lg:h-auto lg:min-h-[430px] border-b lg:border-b-0 lg:border-l border-ivory/10 bg-teal-dark/30 overflow-hidden"
            >
              <canvas
                id="visionCanvas"
                ref={canvasRef}
                className="absolute inset-0 w-full h-full block cursor-pointer"
                style={{ touchAction: 'pan-y' }}
              />
              {/* Subtle corner chapter watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-4 font-serif text-6xl sm:text-7xl font-bold text-ivory/[0.06] leading-none"
              >
                {currentSlide.num}
              </span>
            </div>

            {/* Left 54% (Desktop) / Bottom (Mobile): Horizontal Sliding Editorial Copy Track */}
            <div className="order-2 lg:order-1 w-full lg:w-[54%] overflow-hidden flex items-center">
              <div
                ref={trackRef}
                className={`vision-track w-full flex ${dragging ? 'is-dragging' : ''}`}
                style={{ transform: `translate3d(-${current * 100}%, 0, 0)` }}
              >
                {VISION_SLIDES.map((slide) => {
                  const active = slide.id === current;
                  return (
                    <article
                      key={slide.id}
                      className={`vision-slide ${
                        active ? 'is-active' : ''
                      } p-6 sm:p-9 lg:p-12 flex flex-col justify-center`}
                    >
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-coral">
                        {slide.eyebrow}
                      </span>
                      <h3 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.12] tracking-tight text-ivory">
                        {slide.title}
                      </h3>
                      <p className="mt-4 text-sm sm:text-[15px] text-ivory/85 leading-relaxed">
                        {slide.body}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {slide.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-ivory/20 bg-ivory/[0.08] px-3.5 py-1.5 text-xs font-semibold text-ivory"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Bottom Compact Chapter Navigation Rail (clean unboxed hairline tabs) */}
        <div className="mt-6 sm:mt-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 flex-1">
            {VISION_SLIDES.map((slide) => {
              const active = slide.id === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(slide.id)}
                  className={`vision-tab ${
                    active ? 'is-active' : ''
                  } group text-left py-2 transition-all`}
                >
                  <div
                    className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${
                      active ? 'text-teal' : 'text-ink/50 group-hover:text-teal'
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${active ? 'text-coral' : 'text-coral/70'}`}>
                      {slide.num}
                    </span>
                    <span className="truncate">{slide.tabLabel}</span>
                  </div>
                  <div className="mt-2 h-[2px] w-full rounded-full bg-teal/15 overflow-hidden">
                    <div className="tab-progress h-full bg-coral rounded-full" />
                  </div>
                </button>
              );
            })}
          </div>

          <p className="font-serif italic text-[12px] text-ink/50 text-center md:text-right shrink-0">
            Drag, swipe or use ← → keys
          </p>
        </div>
      </div>
    </section>
  );
}
