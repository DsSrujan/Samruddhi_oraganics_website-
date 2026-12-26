import { drawFiveLeafEmblem } from './canvasHelpers';

/**
 * Helper: responsive sizing inside the dark-teal Vision storytelling stage.
 */
function getStage(w, h) {
  const compact = w < 390 || h < 270;
  const s = Math.max(0.58, Math.min(1.18, Math.min(w / 460, h / 410)));
  return { compact, s, cx: w * 0.5, cy: h * 0.5 };
}

/**
 * Helper: draw a delicate swaying palm / crop silhouette on a hillside contour.
 */
function drawTinyCrop(c, x, y, scale, healthyAmt, sway) {
  const h = (14 + healthyAmt * 10) * scale;
  const r = Math.round(218 + (110 - 218) * healthyAmt);
  const g = Math.round(176 + (231 - 176) * healthyAmt);
  const b = Math.round(122 + (183 - 122) * healthyAmt);

  c.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.42 + healthyAmt * 0.5})`;
  c.lineWidth = Math.max(1.2, 1.8 * scale);
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + sway * 3 * scale, y - h * 0.55, x + sway * 5 * scale, y - h);
  c.stroke();

  // Tiny twin crown fronds / sprout leaves
  const tx = x + sway * 5 * scale;
  const ty = y - h;
  c.beginPath();
  c.moveTo(tx, ty);
  c.quadraticCurveTo(tx - 5 * scale, ty - 2 * scale, tx - 8 * scale, ty + 3 * scale);
  c.moveTo(tx, ty);
  c.quadraticCurveTo(tx + 5 * scale, ty - 2 * scale, tx + 8 * scale, ty + 3 * scale);
  c.stroke();
}

/**
 * Helper: draw miniature domain icons inside Slide 02 orbital medallions.
 */
function drawPillarIcon(c, key, x, y, r, strokeCol) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = strokeCol;
  c.fillStyle = strokeCol;
  c.lineWidth = Math.max(1.2, r * 0.14);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const k = r * 0.48;

  if (key === 'manpower') {
    // Stylized farmer / worker silhouette
    c.beginPath();
    c.arc(0, -k * 0.48, k * 0.34, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(0, k * 0.72, k * 0.75, Math.PI * 1.15, Math.PI * 1.85);
    c.stroke();
  } else if (key === 'mech') {
    // Minimal tractor wheel / gear rim
    c.beginPath();
    c.arc(0, 0, k * 0.68, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, k * 0.25, 0, Math.PI * 2);
    c.fill();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      c.beginPath();
      c.moveTo(Math.cos(a) * k * 0.68, Math.sin(a) * k * 0.68);
      c.lineTo(Math.cos(a) * k * 0.98, Math.sin(a) * k * 0.98);
      c.stroke();
    }
  } else if (key === 'ai') {
    // Smart leaf sensor crosshair
    c.beginPath();
    c.moveTo(-k * 0.72, k * 0.55);
    c.quadraticCurveTo(-k * 0.6, -k * 0.85, k * 0.72, -k * 0.62);
    c.quadraticCurveTo(k * 0.6, k * 0.72, -k * 0.72, k * 0.55);
    c.stroke();
    c.beginPath();
    c.arc(0, -k * 0.05, k * 0.22, 0, Math.PI * 2);
    c.fill();
  } else if (key === 'science') {
    // Soil-science droplet / beaker pulse
    c.beginPath();
    c.moveTo(0, -k * 0.85);
    c.bezierCurveTo(k * 0.68, -k * 0.05, k * 0.76, k * 0.82, 0, k * 0.82);
    c.bezierCurveTo(-k * 0.76, k * 0.82, -k * 0.68, -k * 0.05, 0, -k * 0.85);
    c.stroke();
  } else {
    // Custom blend bowl + sprout
    c.beginPath();
    c.arc(0, k * 0.05, k * 0.76, 0, Math.PI);
    c.closePath();
    c.stroke();
    c.beginPath();
    c.moveTo(0, k * 0.02);
    c.lineTo(0, -k * 0.78);
    c.stroke();
    c.beginPath();
    c.moveTo(0, -k * 0.45);
    c.quadraticCurveTo(-k * 0.5, -k * 0.85, -k * 0.55, -k * 0.35);
    c.moveTo(0, -k * 0.5);
    c.quadraticCurveTo(k * 0.5, -k * 0.85, k * 0.55, -k * 0.35);
    c.stroke();
  }
  c.restore();
}

export function createVisionScenes() {
  /* -----------------------------------------------------------------------
     SCENE 01 — Terraced Western Ghats Awakening at Dawn (The Ecosystem)
     Click/Tap anywhere to send a fresh golden-emerald sunrise renewal wave!
     ----------------------------------------------------------------------- */
  const scene0 = (() => {
    const dawnSparks = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2.2,
      speed: 0.018 + Math.random() * 0.028,
      phase: Math.random() * Math.PI * 2,
    }));
    let waveOrigin = null;
    let waveProgress = 0;

    const hills = [
      { base: 0.44, amp: 24, freq: 2.1, phase: 0.4, fill: 'rgba(15, 69, 65, 0.55)', crops: false },
      { base: 0.56, amp: 20, freq: 2.6, phase: 1.5, fill: 'rgba(14, 58, 54, 0.72)', crops: true, count: 9 },
      { base: 0.71, amp: 17, freq: 3.0, phase: 2.4, fill: 'rgba(11, 47, 44, 0.88)', crops: true, count: 10 },
      { base: 0.86, amp: 14, freq: 3.4, phase: 0.9, fill: 'rgba(9, 36, 34, 0.96)', crops: true, count: 11 },
    ];

    function hillY(hl, nx, h, t) {
      return (
        h * hl.base +
        Math.sin(nx * Math.PI * hl.freq + hl.phase + t * 0.14) * hl.amp +
        Math.cos(nx * Math.PI * 4.2 + hl.phase) * 5
      );
    }

    function onClick(x, y) {
      waveOrigin = { x, y };
      waveProgress = 0.01;
    }

    function render(c, w, h, t, dt, ptr) {
      const { s } = getStage(w, h);
      if (waveProgress > 0) {
        waveProgress += dt * 0.75;
        if (waveProgress > 1.2) {
          waveProgress = 0;
          waveOrigin = null;
        }
      }

      // Warm sunrise sky aura rising smoothly near top-right horizon
      const sunX = w * 0.62 + (ptr.active ? ptr.nx * 14 : 0);
      const sunY = h * 0.28 + Math.sin(t * 0.4) * 5;
      const skyGlow = c.createRadialGradient(sunX, sunY, 8 * s, sunX, sunY, Math.max(w, h) * 0.62);
      skyGlow.addColorStop(0, 'rgba(255, 198, 130, 0.42)');
      skyGlow.addColorStop(0.28, 'rgba(255, 104, 69, 0.2)');
      skyGlow.addColorStop(0.62, 'rgba(32, 125, 119, 0.08)');
      skyGlow.addColorStop(1, 'rgba(15, 69, 65, 0)');
      c.fillStyle = skyGlow;
      c.fillRect(0, 0, w, h);

      // Soft sun disc & delicate rays
      c.fillStyle = 'rgba(255, 228, 185, 0.85)';
      c.beginPath();
      c.arc(sunX, sunY, 22 * s, 0, Math.PI * 2);
      c.fill();

      c.save();
      c.translate(sunX, sunY);
      c.rotate(t * 0.08);
      c.strokeStyle = 'rgba(255, 220, 175, 0.16)';
      c.lineWidth = 1.6 * s;
      for (let i = 0; i < 8; i++) {
        c.rotate(Math.PI / 4);
        c.beginPath();
        c.moveTo(30 * s, 0);
        c.lineTo((54 + (i % 2) * 14) * s, 0);
        c.stroke();
      }
      c.restore();

      // Gliding morning birds
      c.strokeStyle = 'rgba(243, 238, 232, 0.48)';
      c.lineWidth = 1.4 * s;
      c.lineCap = 'round';
      for (let b = 0; b < 3; b++) {
        const bx = ((t * 22 + b * (w * 0.36)) % (w + 60)) - 30;
        const by = h * (0.18 + b * 0.055) + Math.sin(t * 1.8 + b * 2) * 5;
        c.beginPath();
        c.arc(bx - 5 * s, by, 5 * s, Math.PI * 1.15, Math.PI * 1.9);
        c.arc(bx + 5 * s, by, 5 * s, Math.PI * 1.1, Math.PI * 1.85);
        c.stroke();
      }

      // Sweeping emerald-dawn renewal wave across hillsides
      const sweepX = ((t * 0.19) % 1.4) - 0.2;

      hills.forEach((hl, idx) => {
        c.beginPath();
        c.moveTo(0, h);
        for (let x = 0; x <= w; x += 8) {
          c.lineTo(x, hillY(hl, x / w, h, t));
        }
        c.lineTo(w, h);
        c.closePath();
        c.fillStyle = hl.fill;
        c.fill();

        // Glowing ridge contour line sweeping ochre -> coral -> emerald
        c.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y = hillY(hl, x / w, h, t);
          if (x === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        const grad = c.createLinearGradient(0, 0, w, 0);
        const stop = Math.max(0.05, Math.min(0.95, sweepX));
        grad.addColorStop(0, 'rgba(217, 180, 128, 0.22)');
        grad.addColorStop(Math.max(0, stop - 0.15), 'rgba(255, 104, 69, 0.5)');
        grad.addColorStop(stop, 'rgba(110, 231, 183, 0.92)');
        grad.addColorStop(Math.min(1, stop + 0.18), 'rgba(243, 238, 232, 0.3)');
        grad.addColorStop(1, 'rgba(217, 180, 128, 0.16)');
        c.strokeStyle = grad;
        c.lineWidth = idx >= 2 ? 2 : 1.3;
        c.stroke();

        // Tiny crop silhouettes awakening as dawn wave sweeps over
        if (hl.crops) {
          for (let k = 0; k < hl.count; k++) {
            const nx = (k + 0.5) / hl.count;
            const cx = nx * w;
            const cy = hillY(hl, nx, h, t) + 1;
            const distSweep = Math.abs(nx - sweepX);
            let alive = Math.max(0.18, 1 - distSweep * 2.8);
            if (waveOrigin && waveProgress > 0) {
              const wr = waveProgress * Math.max(w, h) * 0.95;
              const d = Math.hypot(cx - waveOrigin.x, cy - waveOrigin.y);
              if (Math.abs(d - wr) < 70) alive = 1;
            }
            const sway = Math.sin(t * 1.4 + k * 0.9 + idx) * 0.4;
            drawTinyCrop(c, cx, cy, s * (0.68 + idx * 0.11), alive, sway);
          }
        }
      });

      // Click-triggered dawn renewal ripple
      if (waveOrigin && waveProgress > 0) {
        c.save();
        c.globalAlpha = Math.max(0, (1 - waveProgress * 0.85) * 0.65);
        c.strokeStyle = '#6EE7B7';
        c.lineWidth = 2.2;
        c.beginPath();
        c.arc(waveOrigin.x, waveOrigin.y, waveProgress * Math.max(w, h) * 0.75, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      // Warm floating morning pollen sparks
      dawnSparks.forEach((p) => {
        const py = ((p.y - t * p.speed) % 1 + 1) % 1;
        const px = p.x + Math.sin(t * 0.8 + p.phase) * 0.02;
        const a = 0.2 + 0.5 * Math.sin(t * 2 + p.phase);
        c.fillStyle = `rgba(255, 226, 178, ${a})`;
        c.beginPath();
        c.arc(px * w, py * h, p.r, 0, Math.PI * 2);
        c.fill();
      });

      // Quiet editorial caption inside scene
      c.fillStyle = 'rgba(243, 238, 232, 0.52)';
      c.font = `600 ${Math.max(9, Math.round(10 * s))}px "Plus Jakarta Sans", sans-serif`;
      c.textAlign = 'left';
      c.fillText('Tap sky or hills to awaken the valley', 18, h - 14);
    }

    return { render, onClick };
  })();

  /* -----------------------------------------------------------------------
     SCENE 02 — One Unified Platform (5 Living Pillars Flowing Into 5-Leaf Core)
     Hover/Click any medallion to spotlight its role inside the ecosystem!
     ----------------------------------------------------------------------- */
  const scene1 = (() => {
    const items = [
      { key: 'manpower', label: 'Manpower', note: 'Trained field teams on schedule', offset: 0.1 },
      { key: 'mech', label: 'Mechanization', note: 'Modern precision farm machinery', offset: 1.35 },
      { key: 'ai', label: 'AI Tech', note: 'Smart crop & deficiency insights', offset: 2.61 },
      { key: 'science', label: 'Consultancy', note: 'Soil-tested dosage guidance', offset: 3.86 },
      { key: 'custom', label: 'Custom Blends', note: 'Farm-specific organic ratios', offset: 5.12 },
    ];
    let focusedIdx = -1;
    let pulseWave = 0;

    function computePos(item, t, cx, cy, rx, ry) {
      const ang = t * 0.26 + item.offset;
      return {
        x: cx + Math.cos(ang) * rx,
        y: cy + Math.sin(ang) * ry,
        depth: Math.sin(ang),
      };
    }

    function onClick(x, y, w, h, t) {
      const { cx, cy, s } = getStage(w, h);
      const rx = Math.min(w * 0.36, 152 * s);
      const ry = Math.min(h * 0.31, 118 * s);
      let best = -1;
      let minDist = 48 * s;
      items.forEach((item, i) => {
        const p = computePos(item, t, cx, cy, rx, ry);
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < minDist) {
          minDist = d;
          best = i;
        }
      });
      focusedIdx = best;
      pulseWave = 0.01;
    }

    function render(c, w, h, t, dt, ptr) {
      const { compact, cx, cy, s } = getStage(w, h);
      const rx = Math.min(w * 0.36, 152 * s);
      const ry = Math.min(h * 0.31, 118 * s);

      if (pulseWave > 0) {
        pulseWave += dt * 1.4;
        if (pulseWave > 1) pulseWave = 0;
      }

      // Soft ambient coral core aura
      const aura = c.createRadialGradient(cx, cy, 8, cx, cy, 130 * s);
      aura.addColorStop(0, 'rgba(255, 104, 69, 0.24)');
      aura.addColorStop(0.55, 'rgba(110, 231, 183, 0.08)');
      aura.addColorStop(1, 'rgba(15, 69, 65, 0)');
      c.fillStyle = aura;
      c.beginPath();
      c.arc(cx, cy, 130 * s, 0, Math.PI * 2);
      c.fill();

      // Delicate tilted orbital track
      c.save();
      c.strokeStyle = 'rgba(243, 238, 232, 0.16)';
      c.setLineDash([4, 6]);
      c.lineWidth = 1.2;
      c.beginPath();
      c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
      c.restore();

      const positioned = items.map((item, idx) => ({
        item,
        idx,
        ...computePos(item, t, cx, cy, rx, ry),
      }));

      // Hover spotlight
      if (ptr.active) {
        let hoverHit = -1;
        positioned.forEach((p) => {
          if (Math.hypot(p.x - ptr.x, p.y - ptr.y) < 34 * s) hoverHit = p.idx;
        });
        if (hoverHit >= 0) focusedIdx = hoverHit;
      }

      // Flowing curved energy streams from all 5 medallions -> central 5-leaf hub
      positioned.forEach((p) => {
        const isFocus = p.idx === focusedIdx;
        const midX = (p.x + cx) * 0.5 + (p.y - cy) * 0.12;
        const midY = (p.y + cy) * 0.5 - (p.x - cx) * 0.12;

        c.strokeStyle = isFocus ? 'rgba(255, 104, 69, 0.65)' : 'rgba(243, 238, 232, 0.18)';
        c.lineWidth = isFocus ? 2 : 1.1;
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.quadraticCurveTo(midX, midY, cx, cy);
        c.stroke();

        // Continuous traveling coral/emerald pulse dot toward core
        const flow = (t * (isFocus ? 0.85 : 0.45) + p.idx * 0.2) % 1;
        const inv = 1 - flow;
        const fx = inv * inv * p.x + 2 * inv * flow * midX + flow * flow * cx;
        const fy = inv * inv * p.y + 2 * inv * flow * midY + flow * flow * cy;
        c.fillStyle = isFocus ? '#6EE7B7' : '#FF6845';
        c.beginPath();
        c.arc(fx, fy, (isFocus ? 3.8 : 2.8) * s, 0, Math.PI * 2);
        c.fill();
      });

      const drawNode = (p) => {
        const isFocus = p.idx === focusedIdx;
        const scaleDepth = 0.86 + (p.depth + 1) * 0.1;
        const r = (compact ? 17 : 21) * s * scaleDepth * (isFocus ? 1.14 : 1);

        c.save();
        c.globalAlpha = 0.72 + (p.depth + 1) * 0.14;
        c.fillStyle = isFocus ? '#FF6845' : '#0F4541';
        c.strokeStyle = isFocus ? '#F3EEE8' : 'rgba(243, 238, 232, 0.55)';
        c.lineWidth = isFocus ? 2 : 1.4;
        c.beginPath();
        c.arc(p.x, p.y, r, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        drawPillarIcon(c, p.item.key, p.x, p.y, r, '#F3EEE8');

        c.fillStyle = isFocus ? '#FFFFFF' : 'rgba(243, 238, 232, 0.88)';
        c.font = `700 ${compact ? 8.5 : 10.5}px "Plus Jakarta Sans", sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'top';
        c.fillText(p.item.label, p.x, p.y + r + 5 * s);
        c.restore();
      };

      // Back nodes behind core
      positioned.filter((p) => p.depth < 0).forEach(drawNode);

      // Core click ripple
      if (pulseWave > 0) {
        c.save();
        c.globalAlpha = (1 - pulseWave) * 0.75;
        c.strokeStyle = '#6EE7B7';
        c.lineWidth = 2.2;
        c.beginPath();
        c.arc(cx, cy, (26 + pulseWave * 75) * s, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      // Central 5-Leaf Unified Platform Hub
      const breath = 1 + Math.sin(t * 2.1) * 0.04;
      const coreR = (compact ? 26 : 33) * s * breath;
      c.fillStyle = '#0F4541';
      c.strokeStyle = '#FF6845';
      c.lineWidth = 2.4;
      c.beginPath();
      c.arc(cx, cy, coreR, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      drawFiveLeafEmblem(c, cx, cy, coreR * 1.12, '#F3EEE8', 2 * s);

      // Front nodes over core
      positioned.filter((p) => p.depth >= 0).forEach(drawNode);

      // Quiet bottom spotlight note
      const noteText =
        focusedIdx >= 0
          ? `${items[focusedIdx].label} · ${items[focusedIdx].note}`
          : 'Hover or tap any pillar medallion to spotlight';
      c.fillStyle = focusedIdx >= 0 ? 'rgba(255, 226, 178, 0.92)' : 'rgba(243, 238, 232, 0.52)';
      c.font = `600 ${Math.max(9, Math.round(10.5 * s))}px "Plus Jakarta Sans", sans-serif`;
      c.textAlign = 'center';
      c.fillText(noteText, cx, h - 14);
    }

    return { render, onClick };
  })();

  /* -----------------------------------------------------------------------
     SCENE 03 — People & Rural Impact (Synchronized Field Teams Harvesting Together)
     Click/Tap any row to send a trained field team blooming that plot!
     ----------------------------------------------------------------------- */
  const scene2 = (() => {
    const ROWS = 3;
    const COLS = 5;
    const plotHealth = Array.from({ length: ROWS * COLS }, () => 0.2);
    const teams = [
      { row: 0, prog: 0.12, dir: 1, speed: 0.18 },
      { row: 1, prog: 0.58, dir: -1, speed: 0.15 },
      { row: 2, prog: 0.34, dir: 1, speed: 0.2 },
    ];
    const sparkles = [];

    function getPlotGeom(r, col, w, h) {
      const { s } = getStage(w, h);
      const padX = w * 0.12;
      const topY = h * 0.34;
      const rowGap = Math.min(72 * s, h * 0.19);
      const spanW = w - padX * 2;
      const skew = (r - 1) * 14 * s;
      const x = padX + skew + (col + 0.5) * (spanW / COLS);
      const y = topY + r * rowGap;
      return { x, y, cellW: spanW / COLS, rowGap };
    }

    function onClick(x, y, w, h) {
      let bestRow = 0;
      let bestDist = Infinity;
      for (let r = 0; r < ROWS; r++) {
        const g = getPlotGeom(r, 2, w, h);
        const d = Math.abs(y - g.y);
        if (d < bestDist) {
          bestDist = d;
          bestRow = r;
        }
      }
      const padX = w * 0.12;
      const targetProg = Math.max(0.05, Math.min(0.95, (x - padX) / (w - padX * 2)));
      teams[bestRow].prog = targetProg;
      for (let i = 0; i < 10; i++) {
        sparkles.push({
          x: x + (Math.random() - 0.5) * 32,
          y: y + (Math.random() - 0.5) * 14,
          vy: -28 - Math.random() * 24,
          life: 1,
        });
      }
    }

    function drawWorkerPair(c, x, y, s, walkCycle) {
      c.save();
      c.translate(x, y);
      // Two tiny dignified team members walking together
      [-7 * s, 7 * s].forEach((ox, idx) => {
        const bob = Math.sin(walkCycle + idx * 1.4) * 1.8 * s;
        // Soft ground shadow
        c.fillStyle = 'rgba(0,0,0,0.22)';
        c.beginPath();
        c.ellipse(ox, 2 * s, 5 * s, 2.2 * s, 0, 0, Math.PI * 2);
        c.fill();
        // Body (ivory / coral tunic)
        c.fillStyle = idx === 0 ? '#FF6845' : '#F3EEE8';
        c.beginPath();
        c.moveTo(ox - 4.2 * s, 0 + bob);
        c.lineTo(ox + 4.2 * s, 0 + bob);
        c.lineTo(ox + 3 * s, -12 * s + bob);
        c.lineTo(ox - 3 * s, -12 * s + bob);
        c.closePath();
        c.fill();
        // Head
        c.fillStyle = '#F2C19E';
        c.beginPath();
        c.arc(ox, -15.5 * s + bob, 3.2 * s, 0, Math.PI * 2);
        c.fill();
        // Woven farm sun hat
        c.fillStyle = '#E5B257';
        c.beginPath();
        c.ellipse(ox, -18 * s + bob, 5.5 * s, 1.8 * s, 0, 0, Math.PI * 2);
        c.fill();
      });
      c.restore();
    }

    function render(c, w, h, t, dt) {
      const { s } = getStage(w, h);

      // Gentle distant village roof silhouette on upper horizon (rural livelihood context)
      const hy = h * 0.23;
      const vGlow = c.createRadialGradient(w * 0.5, hy, 4, w * 0.5, hy, 120 * s);
      vGlow.addColorStop(0, 'rgba(255, 208, 145, 0.16)');
      vGlow.addColorStop(1, 'rgba(15, 69, 65, 0)');
      c.fillStyle = vGlow;
      c.beginPath();
      c.arc(w * 0.5, hy, 120 * s, 0, Math.PI * 2);
      c.fill();

      // Delicate Mangalore-tile cottages on ridge
      [0.34, 0.5, 0.66].forEach((rx, i) => {
        const hx = w * rx;
        const size = (i === 1 ? 15 : 11) * s;
        c.fillStyle = 'rgba(243, 238, 232, 0.22)';
        c.fillRect(hx - size * 0.7, hy - size * 0.55, size * 1.4, size * 0.7);
        c.fillStyle = i === 1 ? 'rgba(255, 104, 69, 0.65)' : 'rgba(255, 104, 69, 0.42)';
        c.beginPath();
        c.moveTo(hx - size, hy - size * 0.5);
        c.lineTo(hx, hy - size * 1.25);
        c.lineTo(hx + size, hy - size * 0.5);
        c.closePath();
        c.fill();
        // Warm home window dot
        c.fillStyle = '#FCD34D';
        c.fillRect(hx - 1.5 * s, hy - size * 0.35, 3 * s, 3.2 * s);
      });

      // Horizon line separating village from terraced field plots
      c.strokeStyle = 'rgba(243, 238, 232, 0.16)';
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(w * 0.08, hy + 4 * s);
      c.quadraticCurveTo(w * 0.5, hy - 4 * s, w * 0.92, hy + 4 * s);
      c.stroke();

      // Update synchronized teams
      teams.forEach((tm) => {
        tm.prog += dt * tm.speed * tm.dir;
        if (tm.prog > 0.94) tm.dir = -1;
        if (tm.prog < 0.06) tm.dir = 1;
      });

      // Render furrowed farm rows & thriving crops behind/around teams
      for (let r = 0; r < ROWS; r++) {
        const gStart = getPlotGeom(r, 0, w, h);
        const gEnd = getPlotGeom(r, COLS - 1, w, h);

        // Soft organic furrowed terrace stripe
        c.strokeStyle = 'rgba(217, 180, 128, 0.22)';
        c.lineWidth = 18 * s;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(gStart.x - gStart.cellW * 0.35, gStart.y + 4 * s);
        c.lineTo(gEnd.x + gEnd.cellW * 0.35, gEnd.y + 4 * s);
        c.stroke();

        const tm = teams[r];
        const tx = gStart.x + tm.prog * (gEnd.x - gStart.x);
        const ty = gStart.y;

        // Delicate connecting arc from village cottages down to active field team
        c.strokeStyle = 'rgba(255, 198, 130, 0.14)';
        c.setLineDash([3, 5]);
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(w * (0.34 + r * 0.16), hy + 2 * s);
        c.lineTo(tx, ty - 16 * s);
        c.stroke();
        c.setLineDash([]);

        for (let col = 0; col < COLS; col++) {
          const gp = getPlotGeom(r, col, w, h);
          const idx = r * COLS + col;
          const dist = Math.abs(gp.x - tx);
          if (dist < gStart.cellW * 0.95) {
            plotHealth[idx] = Math.min(1, plotHealth[idx] + dt * 1.9);
            if (Math.random() < 0.04) {
              sparkles.push({ x: gp.x, y: gp.y - 12 * s, vy: -22, life: 0.85 });
            }
          } else {
            plotHealth[idx] = Math.max(0.22, plotHealth[idx] - dt * 0.05);
          }

          const sway = Math.sin(t * 2 + col + r) * 0.32;
          drawTinyCrop(c, gp.x - 10 * s, gp.y + 2 * s, s * (0.85 + r * 0.08), plotHealth[idx], sway);
          drawTinyCrop(c, gp.x + 10 * s, gp.y + 4 * s, s * (0.78 + r * 0.08), plotHealth[idx], sway);
        }

        // Pulsing service wave beneath team
        const rWave = 14 + ((t * 22 + r * 9) % 20);
        c.strokeStyle = `rgba(255, 104, 69, ${Math.max(0, 1 - (rWave - 14) / 20) * 0.5})`;
        c.lineWidth = 1.6;
        c.beginPath();
        c.ellipse(tx, ty + 6 * s, rWave * s, rWave * 0.4 * s, 0, 0, Math.PI * 2);
        c.stroke();

        drawWorkerPair(c, tx, ty + 8 * s, s, t * 7 + r * 2);
      }

      // Golden harvest sparkles rising cleanly
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.y += sp.vy * dt;
        sp.life -= dt * 1.1;
        if (sp.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        c.save();
        c.globalAlpha = sp.life * 0.85;
        c.fillStyle = '#FCD34D';
        c.beginPath();
        c.arc(sp.x, sp.y, 2.2 * s, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      c.fillStyle = 'rgba(243, 238, 232, 0.52)';
      c.font = `600 ${Math.max(9, Math.round(10 * s))}px "Plus Jakarta Sans", sans-serif`;
      c.textAlign = 'left';
      c.fillText('Tap any terrace row to send a trained field team', 18, h - 14);
    }

    return { render, onClick };
  })();

  /* -----------------------------------------------------------------------
     SCENE 04 — Every Taluk Connected (Illuminated Coastal Karnataka Network)
     Click/Tap anywhere to send a celebratory pulse across every taluk!
     ----------------------------------------------------------------------- */
  const scene3 = (() => {
    const taluks = [
      { name: 'Udupi', rx: -0.5, ry: -0.68, phase: 0.0 },
      { name: 'Moodbidri', rx: 0.02, ry: -0.56, phase: 0.6 },
      { name: 'Belthangady', rx: 0.56, ry: -0.34, phase: 1.2 },
      { name: 'Mangaluru', rx: -0.56, ry: 0.06, phase: 1.8 },
      { name: 'Puttur', rx: 0.54, ry: 0.36, phase: 2.4 },
      { name: 'Sullia', rx: 0.24, ry: 0.72, phase: 3.0 },
      { name: 'Bantwal', rx: -0.24, ry: 0.44, phase: 3.6 },
    ];
    let pulseWave = 0;

    function onClick() {
      pulseWave = 0.01;
    }

    function render(c, w, h, t, dt) {
      const { compact, cx, cy, s } = getStage(w, h);
      const mapR = Math.min(w * 0.37, h * 0.38);

      if (pulseWave > 0) {
        pulseWave += dt * 0.9;
        if (pulseWave > 1.15) pulseWave = 0;
      }

      // Soft Arabian Sea coastline curves on left
      c.save();
      c.strokeStyle = 'rgba(110, 231, 183, 0.2)';
      c.lineWidth = 1.6 * s;
      c.lineCap = 'round';
      [-0.95, -0.84].forEach((off, idx) => {
        c.beginPath();
        for (let k = -0.85; k <= 0.85; k += 0.1) {
          const wx = cx + (off + Math.sin(k * 5 + t * 1.3 + idx) * 0.03) * mapR;
          const wy = cy + k * mapR;
          if (k === -0.85) c.moveTo(wx, wy);
          else c.lineTo(wx, wy);
        }
        c.stroke();
      });

      // Soft Western Ghats contour ridges on right
      c.strokeStyle = 'rgba(243, 238, 232, 0.14)';
      c.lineWidth = 1.4 * s;
      [0.82, 0.94].forEach((off) => {
        c.beginPath();
        c.moveTo(cx + off * mapR - 10 * s, cy - 0.82 * mapR);
        c.quadraticCurveTo(
          cx + off * mapR + 18 * s,
          cy - 0.1 * mapR,
          cx + off * mapR - 6 * s,
          cy + 0.78 * mapR
        );
        c.stroke();
      });
      c.restore();

      // Continuous outward reach wave
      const rRing = ((t * 42) % (mapR * 1.05));
      c.strokeStyle = `rgba(243, 238, 232, ${Math.max(0, 1 - rRing / (mapR * 1.05)) * 0.24})`;
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(cx, cy, rRing, 0, Math.PI * 2);
      c.stroke();

      // Tap-triggered celebratory reach wave
      if (pulseWave > 0) {
        c.save();
        c.globalAlpha = Math.max(0, (1 - pulseWave * 0.85) * 0.8);
        c.strokeStyle = '#FF6845';
        c.lineWidth = 2.6;
        c.beginPath();
        c.arc(cx, cy, pulseWave * mapR * 1.25, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      // Soft perimeter link arcs connecting taluks into one thriving belt
      c.strokeStyle = 'rgba(243, 238, 232, 0.12)';
      c.lineWidth = 1;
      c.beginPath();
      [0, 1, 2, 4, 5, 6, 3, 0].forEach((idx, i) => {
        const px = cx + taluks[idx].rx * mapR;
        const py = cy + taluks[idx].ry * mapR;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      });
      c.stroke();

      // Curved luminous coral arcs from Hub -> Every Taluk
      taluks.forEach((n, i) => {
        const nx = cx + n.rx * mapR;
        const ny = cy + n.ry * mapR;
        const ctrlX = (cx + nx) * 0.5 + (i % 2 === 0 ? -16 : 16) * s;
        const ctrlY = (cy + ny) * 0.5 - 12 * s;

        c.strokeStyle = 'rgba(255, 104, 69, 0.42)';
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(cx, cy);
        c.quadraticCurveTo(ctrlX, ctrlY, nx, ny);
        c.stroke();

        // Traveling signal dot
        const p = (t * 0.36 + i * 0.14) % 1;
        const inv = 1 - p;
        const px = inv * inv * cx + 2 * inv * p * ctrlX + p * p * nx;
        const py = inv * inv * cy + 2 * inv * p * ctrlY + p * p * ny;
        c.fillStyle = '#FF6845';
        c.beginPath();
        c.arc(px, py, 3.1 * s, 0, Math.PI * 2);
        c.fill();

        // Blooming emerald/coral taluk beacon
        const glow = 0.5 + 0.5 * Math.sin(t * 2.1 - n.phase);
        const burst = pulseWave > 0 && Math.abs(Math.hypot(n.rx, n.ry) - pulseWave * 1.1) < 0.25 ? 1 : 0;
        c.fillStyle = burst
          ? 'rgba(110, 231, 183, 0.52)'
          : `rgba(255, 104, 69, ${0.14 + glow * 0.26})`;
        c.beginPath();
        c.arc(nx, ny, (10 + glow * 4 + burst * 6) * s, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = burst ? '#6EE7B7' : '#F3EEE8';
        c.beginPath();
        c.arc(nx, ny, 4.4 * s, 0, Math.PI * 2);
        c.fill();

        // Clean taluk name label
        c.fillStyle = 'rgba(243, 238, 232, 0.88)';
        c.font = `700 ${compact ? 8.5 : 10.5}px "Fraunces", Georgia, serif`;
        c.textAlign = 'center';
        c.textBaseline = 'top';
        c.fillText(n.name, nx, ny + 8 * s);
      });

      // Central 5-Leaf Hub
      const breath = 1 + Math.sin(t * 2.3) * 0.04;
      const coreR = (compact ? 22 : 28) * s * breath;
      c.fillStyle = '#0F4541';
      c.strokeStyle = '#FF6845';
      c.lineWidth = 2.2;
      c.beginPath();
      c.arc(cx, cy, coreR, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      drawFiveLeafEmblem(c, cx, cy, coreR * 1.1, '#F3EEE8', 1.8 * s);

      c.fillStyle = 'rgba(243, 238, 232, 0.52)';
      c.font = `600 ${Math.max(9, Math.round(10 * s))}px "Plus Jakarta Sans", sans-serif`;
      c.textAlign = 'left';
      c.fillText('Tap map to pulse the taluk network', 18, h - 14);
    }

    return { render, onClick };
  })();

  return [scene0, scene1, scene2, scene3];
}
