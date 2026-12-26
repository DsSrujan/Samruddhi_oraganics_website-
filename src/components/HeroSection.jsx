import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  createBackLabelTexture,
  createFoilMaps,
  createFrontLabelTexture,
} from '../utils/pouchTextures';

export default function HeroSection({ onBookClick, onJumpToPillar }) {
  const heroRef = useRef(null);
  const giantTextRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const stageRef = useRef(null);
  const pouchCanvasRef = useRef(null);
  const flipTargetYRef = useRef(0);
  const isFlippedRef = useRef(false);

  const [flipped, setFlipped] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const handleFlip = () => {
    const next = !isFlippedRef.current;
    isFlippedRef.current = next;
    flipTargetYRef.current = next ? Math.PI : 0;
    setFlipped(next);
  };

  // Scroll parallax on giant SAMRUDDHI ORGANICS typography (subtle drift so zero clipping or collision)
  useEffect(() => {
    let rafId = null;
    const update = () => {
      rafId = null;
      const el = giantTextRef.current;
      if (!el) return;
      const scrollTop = window.scrollY;
      if (scrollTop < window.innerHeight * 1.25) {
        const letterExpand = -0.03 + (scrollTop / window.innerHeight) * 0.025;
        el.style.letterSpacing = `${letterExpand}em`;
        el.style.transform = `translate3d(0, ${-scrollTop * 0.05}px, 0) scale(${
          1 + scrollTop * 0.0001
        })`;
      }
    };
    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Ambient botanical dust particles (pauses when hero is off-screen)
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let visible = true;
    let rafId = null;
    const mouse = { x: -9999, y: -9999 };
    const colors = [
      'rgba(23,100,95,0.26)',
      'rgba(255,104,69,0.26)',
      'rgba(74,46,30,0.2)',
      'rgba(32,125,119,0.22)',
    ];

    const resize = () => {
      width = canvas.width = hero.offsetWidth;
      height = canvas.height = hero.offsetHeight;
    };
    resize();

    const particles = Array.from({ length: 40 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.8 + Math.random() * 3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.14 - Math.random() * 0.3,
      color: colors[i % colors.length],
    }));

    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 105 && dist > 0.1) {
          const force = (105 - dist) / 105;
          p.x += (dx / dist) * force * 2.2;
          p.y += (dy / dist) * force * 2.2;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    };

    const tick = () => {
      if (!visible) {
        rafId = null;
        return;
      }
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !prefersReduced && rafId === null) {
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(hero);

    if (prefersReduced) draw();
    else rafId = requestAnimationFrame(tick);

    window.addEventListener('resize', resize);
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Three.js 3D pillowed metallic foil stand-up pouch (pauses when off-screen)
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const canvas = pouchCanvasRef.current;
    if (!stage || !canvas || !hero) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      stage.clientWidth / Math.max(1, stage.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.06, 4.65);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Studio softbox environment map via PMREMGenerator
    let envRT = null;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x242c2a);
      const addPanel = (color, w, h, pos, rot) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
        );
        m.position.set(pos[0], pos[1], pos[2]);
        m.rotation.set(rot[0], rot[1], rot[2]);
        envScene.add(m);
      };
      addPanel(0xffffff, 10, 12, [6, 3, 6], [0, -Math.PI / 4, 0]);
      addPanel(0xeef6f5, 9, 12, [-6, 2, 5], [0, Math.PI / 4, 0]);
      addPanel(0xfff6eb, 14, 6, [0, 8, 0], [Math.PI / 2, 0, 0]);
      addPanel(0xffffff, 4, 14, [0, 1, -8], [0, 0, 0]);
      envRT = pmrem.fromScene(envScene, 0.035);
      scene.environment = envRT.texture;
      pmrem.dispose();
    } catch {
      // safe fallback without PMREM
    }

    // Studio lighting
    scene.add(new THREE.AmbientLight(0xfffaf2, 0.65));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xd9eeec, 0.85);
    fillLight.position.set(-4, 2, 4);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xfff0e0, 0.95);
    rimLight.position.set(0, 4, -5);
    scene.add(rimLight);

    // Custom pillowed stand-up pouch geometry
    const PW = 1.9;
    const PH = 2.55;

    const pouchHalfDepth = (u, v) => {
      const sidePinch = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 3.4)), 0.72);
      let topPinch = 1;
      if (v > 0.76) topPinch = 0;
      else if (v > 0.56) topPinch = Math.cos(((v - 0.56) / 0.2) * Math.PI * 0.5);
      const verticalCurve = Math.sin(((v + 1) * 0.5) * Math.PI * 0.92 + 0.14);
      const bottomFullness = 1 + 0.32 * Math.max(0, -v);
      let d = 0.29 * sidePinch * topPinch * verticalCurve * bottomFullness;
      if (v > 0.765 && v < 0.815) d += 0.014 * Math.sin(((v - 0.765) / 0.05) * Math.PI);
      if (v > 0.87) d += 0.004 * Math.sin(v * 260);
      return Math.max(0.008, d);
    };

    const pouchX = (u, v) => {
      let x = u * (PW / 2);
      if (v < -0.75) x *= 1 - (-0.75 - v) * 0.14;
      // Top side tear notches
      if (Math.abs(u) > 0.96 && Math.abs(v - 0.84) < 0.028) x *= 0.945;
      return x;
    };

    const buildPouchGeometry = () => {
      const segX = 48;
      const segY = 64;
      const pos = [];
      const uvs = [];
      const idx = [];
      const stride = (segX + 1) * (segY + 1);
      for (let side = 0; side < 2; side++) {
        const sign = side === 0 ? 1 : -1;
        for (let iy = 0; iy <= segY; iy++) {
          const v = (iy / segY) * 2 - 1;
          const y = v * (PH / 2);
          for (let ix = 0; ix <= segX; ix++) {
            const u = (ix / segX) * 2 - 1;
            pos.push(pouchX(u, v), y, sign * pouchHalfDepth(u, v));
            uvs.push(ix / segX, 1 - iy / segY);
          }
        }
      }
      for (let iy = 0; iy < segY; iy++) {
        for (let ix = 0; ix < segX; ix++) {
          const a = iy * (segX + 1) + ix;
          const b = a + 1;
          const c = a + segX + 1;
          const d = c + 1;
          idx.push(a, b, d, a, d, c);
          const ba = stride + a;
          const bb = stride + b;
          const bc = stride + c;
          const bd = stride + d;
          idx.push(ba, bd, bb, ba, bc, bd);
        }
      }
      for (let iy = 0; iy < segY; iy++) {
        const f1 = iy * (segX + 1);
        const f2 = (iy + 1) * (segX + 1);
        idx.push(f1, f2, stride + f2, f1, stride + f2, stride + f1);
        const r1 = f1 + segX;
        const r2 = f2 + segX;
        idx.push(r1, stride + r2, r2, r1, stride + r1, stride + r2);
      }
      for (let ix = 0; ix < segX; ix++) {
        const t1 = segY * (segX + 1) + ix;
        const t2 = t1 + 1;
        idx.push(t1, stride + t2, t2, t1, stride + t1, stride + t2);
        idx.push(ix, ix + 1, stride + ix + 1, ix, stride + ix + 1, stride + ix);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    };

    const buildCurvedLabel = (sideSign) => {
      const segX = 32;
      const segY = 44;
      const pos = [];
      const uvs = [];
      const idx = [];
      for (let iy = 0; iy <= segY; iy++) {
        const ty = iy / segY;
        const v = -0.86 + ty * (0.62 - -0.86);
        const y = v * (PH / 2);
        for (let ix = 0; ix <= segX; ix++) {
          const tx = ix / segX;
          const u = -0.8 + tx * 1.6;
          pos.push(pouchX(u, v), y, sideSign * (pouchHalfDepth(u, v) + 0.006));
          uvs.push(sideSign > 0 ? tx : 1 - tx, ty);
        }
      }
      for (let iy = 0; iy < segY; iy++) {
        for (let ix = 0; ix < segX; ix++) {
          const a = iy * (segX + 1) + ix;
          const b = a + 1;
          const c = a + segX + 1;
          const d = c + 1;
          if (sideSign > 0) idx.push(a, b, d, a, d, c);
          else idx.push(a, d, b, a, c, d);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    };

    const pouchGroup = new THREE.Group();
    scene.add(pouchGroup);

    const { bumpMap, roughnessMap } = createFoilMaps();
    const foilGeo = buildPouchGeometry();
    const foilMat = new THREE.MeshStandardMaterial({
      color: 0xdce2e0,
      metalness: 0.92,
      roughness: 0.24,
      roughnessMap,
      bumpMap,
      bumpScale: 0.02,
      envMapIntensity: 1.25,
    });
    pouchGroup.add(new THREE.Mesh(foilGeo, foilMat));

    const frontTex = createFrontLabelTexture(renderer);
    const backTex = createBackLabelTexture(renderer);

    // Optional studio PNG override hook
    const loader = new THREE.TextureLoader();
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.72,
      metalness: 0.02,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.72,
      metalness: 0.02,
    });

    if (SITE_CONFIG.packagingTextures?.frontUrl) {
      loader.load(SITE_CONFIG.packagingTextures.frontUrl, (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = renderer.capabilities.getMaxAnisotropy();
        frontMat.map = loaded;
        frontMat.needsUpdate = true;
      });
    }
    if (SITE_CONFIG.packagingTextures?.backUrl) {
      loader.load(SITE_CONFIG.packagingTextures.backUrl, (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = renderer.capabilities.getMaxAnisotropy();
        backMat.map = loaded;
        backMat.needsUpdate = true;
      });
    }

    const frontLabelGeo = buildCurvedLabel(1);
    const backLabelGeo = buildCurvedLabel(-1);
    pouchGroup.add(new THREE.Mesh(frontLabelGeo, frontMat));
    pouchGroup.add(new THREE.Mesh(backLabelGeo, backMat));

    // Re-render procedural label textures once Fraunces & Plus Jakarta Sans finish loading
    let disposed = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        if (!SITE_CONFIG.packagingTextures?.frontUrl) {
          const freshFront = createFrontLabelTexture(renderer);
          frontMat.map.dispose();
          frontMat.map = freshFront;
          frontMat.needsUpdate = true;
        }
        if (!SITE_CONFIG.packagingTextures?.backUrl) {
          const freshBack = createBackLabelTexture(renderer);
          backMat.map.dispose();
          backMat.map = freshBack;
          backMat.needsUpdate = true;
        }
      });
    }

    // Pointer drag 360° + hover tilt
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let hoverX = 0;
    let hoverY = 0;
    let targetRotX = 0;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        flipTargetYRef.current += dx * 0.011;
        targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.005));
      } else {
        const r = stage.getBoundingClientRect();
        if (
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom
        ) {
          hoverX = ((e.clientX - r.left) / r.width - 0.5) * 0.28;
          hoverY = ((e.clientY - r.top) / r.height - 0.5) * 0.18;
        } else {
          hoverX = 0;
          hoverY = 0;
        }
      }
    };
    const onPointerUp = () => {
      dragging = false;
    };

    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const resize3D = () => {
      const w = stage.clientWidth || 320;
      const h = stage.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize3D) : null;
    if (ro) ro.observe(stage);
    window.addEventListener('resize', resize3D);
    resize3D();

    const clock = new THREE.Clock();
    let visible = true;
    let rafId = null;

    const animate3D = () => {
      if (!visible || disposed) {
        rafId = null;
        return;
      }
      const t = clock.getElapsedTime();
      pouchGroup.position.y = Math.sin(t * 1.45) * 0.055;
      const desiredY = flipTargetYRef.current + (dragging ? 0 : hoverX);
      const desiredX = dragging ? targetRotX : targetRotX * 0.92 + hoverY;
      if (!dragging) targetRotX *= 0.95;
      pouchGroup.rotation.y += (desiredY - pouchGroup.rotation.y) * 0.09;
      pouchGroup.rotation.x += (desiredX - pouchGroup.rotation.x) * 0.09;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate3D);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && rafId === null && !disposed) {
          rafId = requestAnimationFrame(animate3D);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(hero);
    rafId = requestAnimationFrame(animate3D);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize3D);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      foilGeo.dispose();
      frontLabelGeo.dispose();
      backLabelGeo.dispose();
      foilMat.dispose();
      frontMat.map?.dispose();
      frontMat.dispose();
      backMat.map?.dispose();
      backMat.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
      envRT?.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full pt-24 pb-12 sm:pt-28 lg:pt-24 flex flex-col justify-center"
    >
      {/* Ambient Botanical Dust Particle Canvas */}
      <canvas
        ref={particleCanvasRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Soft Ambient Glows (Clipped inside own wrapper so body stays overflow-x: clip) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/10 blur-[110px]" />
        <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-coral/10 blur-[90px]" />
      </div>

      {/* GIANT DISPLAY WORDMARK — Full "SAMRUDDHI ORGANICS" fitting cleanly on one line */}
      <div className="pointer-events-none relative z-0 flex w-full justify-center overflow-x-clip px-3 pt-3 pb-3 sm:pt-2 sm:pb-4 lg:pt-3 lg:pb-4">
        <h1
          ref={giantTextRef}
          id="heroGiantText"
          className="hero-massive-text text-teal leading-[0.9] tracking-[-0.03em] opacity-95"
          style={{ fontSize: 'clamp(22px, 6.9vw, 112px)' }}
        >
          SAMRUDDHI ORGANICS
        </h1>
      </div>

      {/* Main 12-Column Editorial Hero Grid */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-start">
          {/* Left Copy Column — sits cleanly below SAMRUDDHI ORGANICS wordmark */}
          <div className="lg:col-span-4 order-2 lg:order-1 text-center lg:text-left space-y-5 lg:pt-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-white/80 px-3.5 py-1.5 text-xs font-bold tracking-wide text-teal backdrop-blur-sm shadow-sm">
              <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
              Dakshina Kannada • Karnataka
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] text-ink">
              Integrated
              <br />
              <span className="italic text-teal">Agricultural Solutions.</span>
            </h2>

            <p className="text-sm sm:text-base text-ink/75 max-w-sm mx-auto lg:mx-0 leading-relaxed">
              Empowering farmers, nurseries, and home gardeners through organic inputs, scientific
              soil testing, customized blends, and dependable field services.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#services"
                className="rounded-full bg-teal px-6 py-3 text-sm font-bold text-ivory shadow-[0_12px_24px_-8px_rgba(23,100,95,0.5)] transition-all duration-200 hover:bg-teal-dark hover:-translate-y-0.5"
              >
                Explore Services
              </a>
              <button
                type="button"
                onClick={() => onBookClick('Soil Testing & Nutrient Management')}
                className="rounded-full border border-teal/30 bg-white/75 px-5 py-3 text-sm font-semibold text-teal backdrop-blur-sm transition-all hover:border-coral hover:bg-coral hover:text-white"
              >
                Book a Soil Test
              </button>
            </div>
          </div>

          {/* Center Column: Interactive Three.js 3D Stand-Up Foil Pouch (kisses wordmark baseline without hiding letters) */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center justify-center relative -mt-2 sm:-mt-3 lg:-mt-6 py-2 lg:py-0">
            {/* Floating Botanical SVG Leaf Top-Left */}
            <svg
              className="animate-float-slow pointer-events-none absolute left-2 sm:left-4 top-6 h-11 w-11 sm:h-12 sm:w-12 drop-shadow-md z-20"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <path d="M54 10C30 10 12 24 10 52C38 50 54 34 54 10Z" fill="#207D77" />
              <path
                d="M10 52C24 38 38 24 54 10"
                stroke="#F3EEE8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Floating Botanical SVG Leaf Bottom-Right */}
            <svg
              className="animate-float-reverse pointer-events-none absolute right-2 sm:right-4 bottom-16 h-12 w-12 sm:h-14 sm:w-14 drop-shadow-md z-20"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <path d="M10 12C34 10 52 24 54 52C26 50 10 36 10 12Z" fill="#17645F" />
              <path
                d="M54 52C38 36 24 24 10 12"
                stroke="#F3EEE8"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            {/* Floating Accent Seeds */}
            <div className="animate-float-slow pointer-events-none absolute right-10 top-5 h-3.5 w-3.5 rounded-full bg-coral shadow-lg z-20" />
            <div className="animate-float-reverse pointer-events-none absolute left-8 bottom-20 h-2.5 w-2.5 rounded-full bg-[#4A2E1E]/80 shadow-md z-20" />

            {/* Transparent Three.js 3D Pouch Stage */}
            <div
              ref={stageRef}
              id="hero3dStage"
              className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] h-[340px] sm:h-[370px] lg:h-[460px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            >
              <canvas id="hero3dCanvas" ref={pouchCanvasRef} className="w-full h-full" />

              {webglFailed && (
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="w-56 aspect-[3/4] rounded-2xl bg-gradient-to-br from-[#d9dfdd] via-white to-[#aeb5b2] p-3 shadow-2xl flex flex-col items-center justify-center text-center border border-teal/20">
                    <span className="font-serif text-xl font-extrabold text-teal">SAMRUDDHI</span>
                    <span className="font-serif text-base font-bold text-teal">GARDEN CARE</span>
                    <span className="mt-2 text-[11px] font-semibold text-ink/70">
                      100% Organic Plant Nourishment
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Sleek Floating 'Flip 180°' Button Directly Beneath Pouch */}
            <button
              type="button"
              onClick={handleFlip}
              className="relative z-20 -mt-2 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-white/90 px-4 py-1.5 text-xs font-bold text-teal shadow-sm backdrop-blur-sm hover:border-coral hover:text-coral transition-colors"
            >
              <span>{flipped ? 'Show Front ↻' : 'Flip 180° ↻'}</span>
            </button>
          </div>

          {/* Right Highlights Column — mirrors left column cleanly below SAMRUDDHI ORGANICS */}
          <div className="lg:col-span-4 order-3 text-center lg:text-right space-y-5 lg:pt-8">
            <div className="space-y-1.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-coral">
                Est. Karnataka · India
              </p>
              <p className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.06] text-ink tracking-tight">
                Garden to
                <br />
                <span className="italic text-teal">Farm Scale.</span>
              </p>
              <p className="text-sm font-medium text-ink/70 pt-1">
                One accessible platform for modern agriculture
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-widest text-ink/55">
                What We Deliver
              </p>
              <div className="flex flex-wrap justify-center lg:justify-end gap-2 max-w-[290px] mx-auto lg:ml-auto lg:mr-0">
                <button
                  type="button"
                  onClick={() => onJumpToPillar(1)}
                  className="rounded-full bg-white/85 border border-teal/15 px-3 py-1.5 text-xs font-semibold text-teal shadow-sm hover:bg-teal hover:text-ivory transition-colors"
                >
                  Organic Inputs
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToPillar(4)}
                  className="rounded-full bg-white/85 border border-teal/15 px-3 py-1.5 text-xs font-semibold text-teal shadow-sm hover:bg-teal hover:text-ivory transition-colors"
                >
                  Soil Testing
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToPillar(3)}
                  className="rounded-full bg-white/85 border border-teal/15 px-3 py-1.5 text-xs font-semibold text-teal shadow-sm hover:bg-teal hover:text-ivory transition-colors"
                >
                  Custom Blends
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToPillar(5)}
                  className="rounded-full bg-white/85 border border-teal/15 px-3 py-1.5 text-xs font-semibold text-teal shadow-sm hover:bg-teal hover:text-ivory transition-colors"
                >
                  Field Services
                </button>
              </div>
            </div>

            {/* Interactive 3D Cue Badge */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-end gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1 text-[11px] font-bold text-teal">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                Drag 3D pouch to inspect • 360°
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
