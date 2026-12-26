import { drawFiveLeafEmblem, roundRectPath } from './canvasHelpers';

/**
 * Computes responsive coordinate space for borderless open-canvas scenes.
 */
function getLayout(w, h) {
  const compact = w < 460 || h < 320;
  const s = Math.max(0.52, Math.min(1.18, Math.min(w / 620, h / 500)));
  return { compact, s, cx: w * 0.5, cy: h * 0.5 };
}

/**
 * Soft feathered radial paper-tint halo behind each illustration (zero hard edges).
 */
function drawSoftAura(c, cx, cy, r, rgbaCenter) {
  const g = c.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
  g.addColorStop(0, rgbaCenter);
  g.addColorStop(1, 'rgba(243, 238, 232, 0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.fill();
}

/**
 * Helper: smooth leaf shape oriented at angle `ang` with length `len` and width `wid`.
 */
function drawBotanicalLeaf(c, x, y, len, wid, ang, fill, veinColor) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.38, -wid, len, 0);
  c.quadraticCurveTo(len * 0.38, wid, 0, 0);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  if (veinColor) {
    c.strokeStyle = veinColor;
    c.lineWidth = Math.max(0.8, wid * 0.09);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(len * 0.08, 0);
    c.quadraticCurveTo(len * 0.5, -wid * 0.08, len * 0.88, 0);
    c.stroke();
    // Delicate side veins
    c.lineWidth = Math.max(0.5, wid * 0.05);
    for (let k = 0.25; k <= 0.7; k += 0.22) {
      c.beginPath();
      c.moveTo(len * k, 0);
      c.lineTo(len * (k + 0.14), -wid * 0.48 * (1 - k * 0.4));
      c.moveTo(len * k, 0);
      c.lineTo(len * (k + 0.14), wid * 0.48 * (1 - k * 0.4));
      c.stroke();
    }
  }
  c.restore();
}

/* =========================================================================
   SCENE 01 — Living Compost Mound → Roots → Thriving Sprouting Plant
   Click/Tap anywhere to sprinkle organic granules & bloom a fresh leaf shoot!
   ========================================================================= */
function createScene1() {
  const spores = Array.from({ length: 24 }, (_, i) => ({
    rx: (Math.random() - 0.5) * 2.1,
    y: Math.random(),
    speed: 0.06 + Math.random() * 0.12,
    size: 1.6 + Math.random() * 2.6,
    phase: Math.random() * Math.PI * 2,
    color: i % 3 === 0 ? '#D99B38' : i % 3 === 1 ? '#207D77' : '#FF6845',
  }));

  const granules = []; // Dropped when user taps/clicks
  const rootPulses = []; // Golden nutrient energy pulses climbing roots -> leaves
  let growthBoost = 0; // Temporary lush bloom boost when fed

  const soilDots = Array.from({ length: 34 }, () => ({
    dx: (Math.random() - 0.5) * 1.75,
    dy: 0.14 + Math.random() * 0.72,
    r: 1.5 + Math.random() * 3.4,
    col: Math.random() > 0.4 ? '#5D3A24' : Math.random() > 0.5 ? '#8C5B35' : '#321D11',
  }));

  const roots = [
    { ang: Math.PI * 0.52, len: 88, curve: -22, sub: [-0.45, 0.35] },
    { ang: Math.PI * 0.32, len: 96, curve: 18, sub: [-0.3, 0.4] },
    { ang: Math.PI * 0.68, len: 92, curve: -18, sub: [-0.35, 0.3] },
    { ang: Math.PI * 0.18, len: 74, curve: 14, sub: [0.25] },
    { ang: Math.PI * 0.82, len: 76, curve: -16, sub: [-0.25] },
    { ang: Math.PI * 0.42, len: 68, curve: 10, sub: [-0.2] },
  ];

  function triggerFeed(x, y, w, h) {
    const { cx, cy, s } = getLayout(w, h);
    const groundY = cy + 36 * s;
    const targetX = x !== undefined ? x : cx + (Math.random() - 0.5) * 140 * s;
    const startY = y !== undefined ? Math.min(y, groundY - 40 * s) : groundY - 120 * s;

    for (let i = 0; i < 16; i++) {
      granules.push({
        x: targetX + (Math.random() - 0.5) * 44 * s,
        y: startY + (Math.random() - 0.5) * 20 * s,
        vx: (Math.random() - 0.5) * 52,
        vy: -30 - Math.random() * 55,
        r: 2.2 + Math.random() * 2.8,
        col: i % 4 === 0 ? '#D99B38' : i % 4 === 1 ? '#4D7C46' : i % 4 === 2 ? '#17645F' : '#5C3A21',
        life: 1,
      });
    }
    rootPulses.push({ p: 0 });
    growthBoost = Math.min(1, growthBoost + 0.55);
  }

  function render(c, w, h, t, dt, ptr, scrollBias) {
    const { cx, cy, s } = getLayout(w, h);
    const groundY = cy + 44 * s + scrollBias * 12;
    const breeze = Math.sin(t * 1.45) * 0.08 + (ptr.active ? ptr.nx * 0.14 : 0);

    growthBoost = Math.max(0, growthBoost - dt * 0.24);
    const vigor = 1 + growthBoost * 0.22;

    drawSoftAura(c, cx, cy + 8 * s, 215 * s, 'rgba(23, 100, 95, 0.085)');

    // Gentle living earth mound (organic feathered curve — no hard container)
    c.save();
    c.beginPath();
    c.moveTo(cx - 195 * s, groundY + 12 * s);
    c.bezierCurveTo(
      cx - 118 * s,
      groundY - 26 * s,
      cx - 48 * s,
      groundY - 38 * s,
      cx,
      groundY - 34 * s
    );
    c.bezierCurveTo(
      cx + 56 * s,
      groundY - 38 * s,
      cx + 124 * s,
      groundY - 22 * s,
      cx + 195 * s,
      groundY + 12 * s
    );
    c.bezierCurveTo(
      cx + 172 * s,
      groundY + 108 * s,
      cx + 94 * s,
      groundY + 136 * s,
      cx,
      groundY + 138 * s
    );
    c.bezierCurveTo(
      cx - 96 * s,
      groundY + 136 * s,
      cx - 172 * s,
      groundY + 106 * s,
      cx - 195 * s,
      groundY + 12 * s
    );
    c.closePath();

    const soilGrad = c.createLinearGradient(0, groundY - 38 * s, 0, groundY + 140 * s);
    soilGrad.addColorStop(0, '#4E311E');
    soilGrad.addColorStop(0.45, '#3E2516');
    soilGrad.addColorStop(0.86, 'rgba(62, 37, 22, 0.38)');
    soilGrad.addColorStop(1, 'rgba(243, 238, 232, 0)');
    c.fillStyle = soilGrad;
    c.fill();

    // Soft highlight rim on mound crest
    c.strokeStyle = 'rgba(217, 155, 56, 0.25)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(cx - 135 * s, groundY - 12 * s);
    c.quadraticCurveTo(cx, groundY - 40 * s, cx + 135 * s, groundY - 12 * s);
    c.stroke();

    // Soil humus crumb texture
    soilDots.forEach((d) => {
      c.fillStyle = d.col;
      c.globalAlpha = 0.55 * (1 - d.dy * 0.65);
      c.beginPath();
      c.arc(cx + d.dx * 145 * s, groundY - 8 * s + d.dy * 125 * s, d.r * s, 0, Math.PI * 2);
      c.fill();
    });
    c.globalAlpha = 1;

    // Gentle living earthworm silhouette curving faintly inside humus
    const wx = cx + 62 * s + Math.sin(t * 0.9) * 8 * s;
    const wy = groundY + 34 * s;
    c.strokeStyle = 'rgba(226, 154, 128, 0.65)';
    c.lineWidth = 4 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(wx - 16 * s, wy);
    c.quadraticCurveTo(wx - 5 * s, wy - 5 * s * Math.sin(t * 2.5), wx + 6 * s, wy + 2 * s);
    c.quadraticCurveTo(wx + 15 * s, wy + 7 * s * Math.cos(t * 2.2), wx + 22 * s, wy - 1 * s);
    c.stroke();

    // Branching organic mycorrhizal roots
    const rootOriginY = groundY - 18 * s;
    roots.forEach((rt, idx) => {
      const sway = Math.sin(t * 0.9 + idx * 1.1) * 3.5 * s;
      const ex = cx + Math.cos(rt.ang) * rt.len * s + sway;
      const ey = rootOriginY + Math.sin(rt.ang) * rt.len * s;
      const mx = (cx + ex) * 0.5 + rt.curve * s;
      const my = (rootOriginY + ey) * 0.5 + 8 * s;

      c.strokeStyle = 'rgba(243, 229, 200, 0.72)';
      c.lineWidth = 2.6 * s;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx, rootOriginY);
      c.quadraticCurveTo(mx, my, ex, ey);
      c.stroke();

      // Secondary root filaments
      c.lineWidth = 1.3 * s;
      c.strokeStyle = 'rgba(243, 229, 200, 0.45)';
      rt.sub.forEach((sa) => {
        const bx = cx * 0.45 + ex * 0.55;
        const by = rootOriginY * 0.45 + ey * 0.55;
        const sx = bx + Math.cos(rt.ang + sa) * 28 * s;
        const sy = by + Math.sin(rt.ang + sa) * 28 * s;
        c.beginPath();
        c.moveTo(bx, by);
        c.quadraticCurveTo((bx + sx) * 0.5, by + 6 * s, sx, sy);
        c.stroke();
      });

      // Continuous glowing nutrient droplet ascending root -> stem
      const np = (t * 0.45 + idx * 0.19) % 1;
      const inv = 1 - np;
      const px = inv * inv * ex + 2 * inv * np * mx + np * np * cx;
      const py = inv * inv * ey + 2 * inv * np * my + np * np * rootOriginY;
      c.fillStyle = idx % 2 === 0 ? '#6EE7B7' : '#FCD34D';
      c.beginPath();
      c.arc(px, py, 2.5 * s, 0, Math.PI * 2);
      c.fill();
    });

    // Click-triggered golden nutrient wave racing up roots
    for (let i = rootPulses.length - 1; i >= 0; i--) {
      const rp = rootPulses[i];
      rp.p += dt * 0.85;
      if (rp.p >= 1) {
        rootPulses.splice(i, 1);
        continue;
      }
      const glowR = (28 + rp.p * 115) * s;
      c.save();
      c.globalAlpha = (1 - rp.p) * 0.6;
      c.strokeStyle = '#FCD34D';
      c.lineWidth = 2.4 * s;
      c.beginPath();
      c.arc(cx, rootOriginY + 28 * s, glowR, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }
    c.restore();

    // Grass tufts anchoring the mound naturally
    c.strokeStyle = '#207D77';
    c.lineCap = 'round';
    [-112, -88, -54, 48, 86, 114].forEach((ox, idx) => {
      const gx = cx + ox * s;
      const gy = groundY - 22 * s + Math.abs(ox) * 0.12 * s;
      const gh = (16 + (idx % 3) * 8) * s;
      c.lineWidth = 2.2 * s;
      c.beginPath();
      c.moveTo(gx, gy);
      c.quadraticCurveTo(
        gx + (ox < 0 ? -6 : 6) * s + breeze * 34 * s,
        gy - gh * 0.6,
        gx + breeze * 52 * s,
        gy - gh
      );
      c.stroke();
    });

    // Thriving main botanical sapling growing out of living compost
    const stemBaseY = groundY - 26 * s;
    const stemH = 166 * s * vigor;
    const topX = cx + Math.sin(breeze) * 28 * s;
    const topY = stemBaseY - stemH;
    const midX = cx + Math.sin(breeze) * 10 * s;
    const midY = stemBaseY - stemH * 0.52;

    c.strokeStyle = '#17645F';
    c.lineWidth = 7.5 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx, stemBaseY + 4 * s);
    c.quadraticCurveTo(midX - 6 * s, midY, topX, topY);
    c.stroke();

    // Lower pair of broad lush leaves
    const lowerNodeX = cx + Math.sin(breeze) * 8 * s;
    const lowerNodeY = stemBaseY - stemH * 0.34;
    drawBotanicalLeaf(
      c,
      lowerNodeX,
      lowerNodeY,
      86 * s * vigor,
      27 * s,
      -Math.PI + 0.42 + breeze * 0.9,
      '#17645F',
      'rgba(243,238,232,0.45)'
    );
    drawBotanicalLeaf(
      c,
      lowerNodeX,
      lowerNodeY - 8 * s,
      92 * s * vigor,
      29 * s,
      -0.36 + breeze * 0.9,
      '#207D77',
      'rgba(243,238,232,0.48)'
    );

    // Mid-upper leaf pair
    const midNodeX = cx + Math.sin(breeze) * 16 * s;
    const midNodeY = stemBaseY - stemH * 0.67;
    drawBotanicalLeaf(
      c,
      midNodeX,
      midNodeY,
      78 * s * vigor,
      24 * s,
      -Math.PI + 0.66 + breeze * 1.1,
      '#288C75',
      'rgba(243,238,232,0.52)'
    );
    drawBotanicalLeaf(
      c,
      midNodeX,
      midNodeY - 6 * s,
      74 * s * vigor,
      22 * s,
      -0.68 + breeze * 1.1,
      '#1E7464',
      'rgba(243,238,232,0.5)'
    );

    // Crown fresh tender sprout leaf + coral bud when fed
    drawBotanicalLeaf(
      c,
      topX,
      topY + 4 * s,
      58 * s * vigor,
      19 * s,
      -Math.PI * 0.5 + breeze * 1.25,
      '#46A876',
      'rgba(243,238,232,0.62)'
    );

    if (growthBoost > 0.04) {
      c.save();
      c.globalAlpha = Math.min(1, growthBoost * 1.4);
      c.fillStyle = '#FF6845';
      for (let p = 0; p < 5; p++) {
        const pa = (Math.PI * 2 * p) / 5 + t * 0.6;
        c.beginPath();
        c.ellipse(
          topX + Math.cos(pa) * 9 * s * vigor,
          topY - 46 * s * vigor + Math.sin(pa) * 9 * s * vigor,
          6 * s,
          3.4 * s,
          pa,
          0,
          Math.PI * 2
        );
        c.fill();
      }
      c.fillStyle = '#FCD34D';
      c.beginPath();
      c.arc(topX, topY - 46 * s * vigor, 4 * s, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Subtle rising microbial life spores drifting upwards into the ivory air
    spores.forEach((sp) => {
      sp.y -= dt * sp.speed;
      if (sp.y < 0) sp.y = 1;
      const sx = cx + sp.rx * 135 * s + Math.sin(t * 1.6 + sp.phase) * 14 * s;
      const sy = groundY - 20 * s - (1 - sp.y) * 210 * s;
      c.save();
      c.globalAlpha = Math.sin(sp.y * Math.PI) * 0.55;
      c.fillStyle = sp.color;
      c.beginPath();
      c.arc(sx, sy, sp.size * s, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });

    // Sprinkled falling organic granules on tap/click
    for (let i = granules.length - 1; i >= 0; i--) {
      const g = granules[i];
      g.vy += 260 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      if (g.y > groundY - 12 * s) {
        g.y = groundY - 12 * s;
        g.vy *= -0.25;
        g.life -= dt * 1.8;
      }
      if (g.life <= 0) {
        granules.splice(i, 1);
        continue;
      }
      c.save();
      c.globalAlpha = g.life;
      c.fillStyle = g.col;
      c.beginPath();
      c.arc(g.x, g.y, g.r * s, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Whisper-light inline botanical label (borderless, editorial)
    c.fillStyle = 'rgba(20, 34, 32, 0.45)';
    c.font = `700 ${Math.max(9, Math.round(10.5 * s))}px "Plus Jakarta Sans", sans-serif`;
    c.textAlign = 'center';
    c.fillText('LIVING SOIL · MICROBIAL FLOW', cx, groundY + 132 * s);
  }

  return { render, onClick: triggerFeed };
}

/* =========================================================================
   SCENE 02 — Real Botanical Leaf Checkup & Warm Magnifying Glass
   Move to inspect chlorosis vs veins · Click/Tap leaf to heal to lush green!
   ========================================================================= */
function createScene2(onModeChange) {
  let mode = 'stress';
  let healProgress = 0; // 0 = yellowing chlorosis, 1 = deep healthy emerald
  let healing = false;
  const lens = { x: 0, y: 0, ready: false };

  const dewDrops = [];

  function setMode(m) {
    mode = m;
    if (m === 'recovered') {
      healing = false;
      healProgress = 1;
    } else {
      healing = false;
      healProgress = 0;
    }
  }

  function onClick() {
    if (mode === 'stress') {
      healing = true;
      healProgress = 0;
      onModeChange?.('recovered');
      for (let i = 0; i < 14; i++) {
        dewDrops.push({
          ang: Math.random() * Math.PI * 2,
          dist: 18 + Math.random() * 90,
          r: 2 + Math.random() * 3.5,
          life: 1,
        });
      }
    } else {
      setMode('stress');
      onModeChange?.('stress');
    }
  }

  function lerpColor(a, b, t) {
    const ar = (a >> 16) & 255;
    const ag = (a >> 8) & 255;
    const ab = a & 255;
    const br = (b >> 16) & 255;
    const bg = (b >> 8) & 255;
    const bb = b & 255;
    return `rgb(${Math.round(ar + (br - ar) * t)},${Math.round(ag + (bg - ag) * t)},${Math.round(
      ab + (bb - ab) * t
    )})`;
  }

  function traceHeroLeaf(c, cx, cy, s) {
    c.beginPath();
    c.moveTo(cx - 148 * s, cy + 92 * s);
    c.bezierCurveTo(cx - 138 * s, cy - 35 * s, cx - 18 * s, cy - 132 * s, cx + 148 * s, cy - 92 * s);
    c.bezierCurveTo(cx + 124 * s, cy + 36 * s, cx + 18 * s, cy + 128 * s, cx - 148 * s, cy + 92 * s);
    c.closePath();
  }

  function drawVeins(c, cx, cy, s, col, alpha) {
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = col;
    c.lineWidth = 3.2 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - 146 * s, cy + 90 * s);
    c.quadraticCurveTo(cx - 6 * s, cy + 4 * s, cx + 142 * s, cy - 88 * s);
    c.stroke();

    // Lateral vein pairs branching organically
    c.lineWidth = 1.6 * s;
    const branches = [
      { t: 0.22, u: [-36, -54], d: [36, 38] },
      { t: 0.42, u: [-38, -74], d: [52, 46] },
      { t: 0.62, u: [-34, -68], d: [52, 34] },
      { t: 0.79, u: [-20, -46], d: [38, 18] },
    ];
    branches.forEach((br) => {
      const mx = cx - 146 * s + br.t * 288 * s;
      const my = cy + 90 * s - br.t * 178 * s;
      c.beginPath();
      c.moveTo(mx, my);
      c.quadraticCurveTo(mx + br.u[0] * 0.5 * s, my + br.u[1] * 0.6 * s, mx + br.u[0] * s, my + br.u[1] * s);
      c.moveTo(mx, my);
      c.quadraticCurveTo(mx + br.d[0] * 0.5 * s, my + br.d[1] * 0.35 * s, mx + br.d[0] * s, my + br.d[1] * s);
      c.stroke();
    });
    c.restore();
  }

  function render(c, w, h, t, dt, ptr, scrollBias) {
    const { compact, cx, cy, s } = getLayout(w, h);
    const ly = cy + Math.sin(t * 1.1) * 4 + scrollBias * 10;

    if (healing) {
      healProgress = Math.min(1, healProgress + dt * 0.75);
      if (healProgress >= 1) {
        healing = false;
        mode = 'recovered';
      }
    }

    const hp = healProgress;
    drawSoftAura(
      c,
      cx,
      ly,
      205 * s,
      hp > 0.5 ? 'rgba(23, 100, 95, 0.095)' : 'rgba(216, 168, 62, 0.11)'
    );

    // Secondary smaller leaves tucked gently behind for real branch feel
    drawBotanicalLeaf(
      c,
      cx - 122 * s,
      ly + 72 * s,
      98 * s,
      28 * s,
      -2.35 + Math.sin(t * 1.3) * 0.04,
      hp > 0.5 ? '#155B56' : '#6A8F4A',
      'rgba(243,238,232,0.35)'
    );
    drawBotanicalLeaf(
      c,
      cx - 102 * s,
      ly + 82 * s,
      86 * s,
      24 * s,
      0.85 + Math.cos(t * 1.2) * 0.04,
      hp > 0.5 ? '#1E7A69' : '#7E9648',
      'rgba(243,238,232,0.35)'
    );

    // Curved woody stem petiole
    c.strokeStyle = '#52341F';
    c.lineWidth = 6 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - 210 * s, ly + 136 * s);
    c.quadraticCurveTo(cx - 172 * s, ly + 114 * s, cx - 144 * s, ly + 90 * s);
    c.stroke();

    // Main hero leaf body
    c.save();
    traceHeroLeaf(c, cx, ly, s);
    const leafGrad = c.createLinearGradient(cx - 145 * s, ly + 90 * s, cx + 145 * s, ly - 90 * s);
    leafGrad.addColorStop(0, lerpColor(0x3a7a54, 0x0f4541, hp));
    leafGrad.addColorStop(0.55, lerpColor(0x9ca941, 0x17645f, hp));
    leafGrad.addColorStop(1, lerpColor(0xdcb043, 0x2ca286, hp));
    c.fillStyle = leafGrad;
    c.fill();

    // Clip interior details (chlorosis spots fading out smoothly as leaf heals)
    c.clip();
    if (hp < 0.96) {
      c.globalAlpha = (1 - hp) * 0.72;
      [
        [62, -26, 26, '#DF8B42'],
        [98, -56, 22, '#C86634'],
        [28, -54, 18, '#E4BA54'],
        [72, 16, 17, '#D49244'],
      ].forEach(([dx, dy, r, col]) => {
        const sg = c.createRadialGradient(
          cx + dx * s,
          ly + dy * s,
          2,
          cx + dx * s,
          ly + dy * s,
          r * s
        );
        sg.addColorStop(0, col);
        sg.addColorStop(1, 'rgba(220,176,67,0)');
        c.fillStyle = sg;
        c.beginPath();
        c.arc(cx + dx * s, ly + dy * s, r * s, 0, Math.PI * 2);
        c.fill();
      });
      c.globalAlpha = 1;
    }

    drawVeins(c, cx, ly, s, '#F3EEE8', 0.42 + hp * 0.18);

    // Emerald healing wave sweeping across the leaf
    if (healing) {
      const wx = cx - 165 * s + hp * 340 * s;
      const wg = c.createLinearGradient(wx - 54 * s, 0, wx + 22 * s, 0);
      wg.addColorStop(0, 'rgba(52,211,153,0)');
      wg.addColorStop(0.68, 'rgba(52,211,153,0.48)');
      wg.addColorStop(1, 'rgba(243,238,232,0.85)');
      c.fillStyle = wg;
      c.fillRect(cx - 170 * s, ly - 150 * s, 350 * s, 300 * s);
    }

    // Subtle glossy sunlit sheen on healthy leaf
    if (hp > 0.3) {
      c.globalAlpha = (hp - 0.3) * 0.22;
      c.fillStyle = '#FFFFFF';
      c.beginPath();
      c.ellipse(cx - 12 * s, ly - 32 * s, 96 * s, 26 * s, -0.58, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    }
    c.restore();

    // Sparkling dew beads appearing on healing
    for (let i = dewDrops.length - 1; i >= 0; i--) {
      const d = dewDrops[i];
      d.life -= dt * 0.55;
      if (d.life <= 0) {
        dewDrops.splice(i, 1);
        continue;
      }
      const dx = cx + Math.cos(d.ang) * d.dist * s;
      const dy = ly + Math.sin(d.ang) * d.dist * 0.65 * s;
      c.save();
      c.globalAlpha = d.life * 0.9;
      c.fillStyle = '#FFFFFF';
      c.beginPath();
      c.arc(dx, dy, d.r * s, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Warm Wooden-Handled Botanical Magnifying Glass
    const targetX = ptr.active
      ? Math.max(46, Math.min(w - 46, ptr.x))
      : cx + Math.sin(t * 0.75) * 68 * s + 18 * s;
    const targetY = ptr.active
      ? Math.max(46, Math.min(h - 46, ptr.y))
      : ly + Math.cos(t * 1.1) * 32 * s - 18 * s;

    if (!lens.ready) {
      lens.x = targetX;
      lens.y = targetY;
      lens.ready = true;
    } else {
      lens.x += (targetX - lens.x) * Math.min(1, dt * 8);
      lens.y += (targetY - lens.y) * Math.min(1, dt * 8);
    }

    const lensR = (compact ? 42 : 58) * Math.max(0.84, s);

    // Handle behind rim
    c.save();
    c.translate(lens.x, lens.y);
    c.rotate(0.78);
    c.fillStyle = '#7A4A2B';
    roundRectPath(c, lensR + 4, -6 * s, 56 * s, 12 * s, 6 * s);
    c.fill();
    c.fillStyle = '#C9923C';
    c.fillRect(lensR + 1, -5 * s, 8 * s, 10 * s);
    c.restore();

    // Magnified view inside circular glass
    c.save();
    c.beginPath();
    c.arc(lens.x, lens.y, lensR, 0, Math.PI * 2);
    c.clip();
    c.fillStyle = hp > 0.5 ? '#ECF6F4' : '#FAF3E6';
    c.fillRect(lens.x - lensR, lens.y - lensR, lensR * 2, lensR * 2);

    // Zoomed leaf inside lens
    c.save();
    c.translate(lens.x, lens.y);
    c.scale(1.28, 1.28);
    c.translate(-lens.x, -lens.y);
    traceHeroLeaf(c, cx, ly, s);
    c.fillStyle = leafGrad;
    c.fill();
    drawVeins(c, cx, ly, s, hp > 0.5 ? '#A7F3D0' : '#FFDFB5', 0.85);
    c.restore();

    // Delicate glass specular highlight
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 4 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(lens.x, lens.y, lensR * 0.72, Math.PI * 1.12, Math.PI * 1.48);
    c.stroke();
    c.restore();

    // Brass / Coral rim ring
    c.strokeStyle = hp > 0.5 ? '#17645F' : '#C98A32';
    c.lineWidth = 3.5 * s;
    c.beginPath();
    c.arc(lens.x, lens.y, lensR, 0, Math.PI * 2);
    c.stroke();

    // Minimal floating borderless annotation tethered to the lens
    const labelRight = lens.x < w * 0.55;
    const lx = labelRight ? lens.x + lensR + 18 : lens.x - lensR - 18;
    const lyText = Math.max(46, Math.min(h - 48, lens.y - 14));
    c.strokeStyle = hp > 0.5 ? 'rgba(23,100,95,0.4)' : 'rgba(255,104,69,0.5)';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(labelRight ? lens.x + lensR + 3 : lens.x - lensR - 3, lens.y - 4);
    c.lineTo(lx, lyText);
    c.stroke();

    c.textAlign = labelRight ? 'left' : 'right';
    c.fillStyle = hp > 0.5 ? '#17645F' : '#D95334';
    c.font = `700 ${compact ? 11 : 13.5}px "Fraunces", Georgia, serif`;
    c.fillText(
      hp > 0.5 ? 'Balanced Chlorophyll' : 'Yellowing · Low Nitrogen',
      lx + (labelRight ? 6 : -6),
      lyText - 2
    );
    c.fillStyle = 'rgba(20,34,32,0.6)';
    c.font = `600 ${compact ? 9 : 10.5}px "Plus Jakarta Sans", sans-serif`;
    c.fillText(
      hp > 0.5 ? 'Resilient & actively growing' : 'Tap leaf to apply nutrition',
      lx + (labelRight ? 6 : -6),
      lyText + (compact ? 12 : 14)
    );
  }

  return { render, onClick, setMode };
}

/* =========================================================================
   SCENE 03 — 4 Handcrafted Ingredient Vessels Pouring into Custom Blend Sack
   Switch crop presets or click the burlap sack for a joyful mix burst!
   ========================================================================= */
function createScene3() {
  let crop = 'arecanut';
  let burstTimer = 0;

  const presets = {
    arecanut: [25, 30, 15, 30], // Panchagavya, Neem, Seaweed, Vermicompost
    pepper: [20, 35, 25, 20],
    garden: [25, 25, 25, 25],
  };
  const currentRatios = [...presets.arecanut];

  const vessels = [
    { name: 'Panchagavya', color: '#D99B38', rim: '#A36A16', droplet: '#F4C96B' },
    { name: 'Neem Cake', color: '#4D7C46', rim: '#2D4D28', droplet: '#83B079' },
    { name: 'Seaweed', color: '#17645F', rim: '#0D3E3A', droplet: '#59B4AC' },
    { name: 'Vermicompost', color: '#5C3A21', rim: '#3A2313', droplet: '#8F6445' },
  ];

  const streamDrops = Array.from({ length: 44 }, (_, i) => ({
    vIdx: i % 4,
    p: Math.random(),
    spd: 0.65 + Math.random() * 0.5,
    wob: Math.random() * Math.PI * 2,
  }));

  const splashBits = [];

  function setCrop(key) {
    if (!presets[key]) return;
    crop = key;
    burstTimer = 0.65;
  }

  function onClick(_x, _y, w, h) {
    const { cx, cy, s } = getLayout(w, h);
    const sackY = cy + 88 * s;
    burstTimer = 0.9;
    for (let i = 0; i < 20; i++) {
      splashBits.push({
        x: cx + (Math.random() - 0.5) * 60 * s,
        y: sackY - 42 * s,
        vx: (Math.random() - 0.5) * 140,
        vy: -110 - Math.random() * 110,
        r: 2.2 + Math.random() * 2.8,
        col: vessels[i % 4].color,
        life: 1,
      });
    }
  }

  function render(c, w, h, t, dt, _ptr, scrollBias) {
    const { compact, cx, cy, s } = getLayout(w, h);
    if (burstTimer > 0) burstTimer = Math.max(0, burstTimer - dt);

    const tgt = presets[crop];
    for (let i = 0; i < 4; i++) {
      currentRatios[i] += (tgt[i] - currentRatios[i]) * Math.min(1, dt * 6);
    }

    drawSoftAura(c, cx, cy + 16 * s, 215 * s, 'rgba(217, 155, 56, 0.09)');

    const arcW = compact ? w * 0.78 : Math.min(470 * s, w * 0.84);
    const sackY = cy + 88 * s + scrollBias * 10;
    const sackShake = burstTimer > 0 ? Math.sin(t * 42) * burstTimer * 5 * s : 0;

    // 4 curved pouring streams arcing into the woven burlap sack
    vessels.forEach((v, i) => {
      const frac = i / 3 - 0.5;
      const vx = cx + frac * arcW;
      const vy = cy - (108 - Math.abs(frac) * 34) * s;
      const tiltTowardCenter = frac < 0 ? 0.24 : -0.24;
      const spoutX = vx + (frac < 0 ? 18 : -18) * s;
      const spoutY = vy + 18 * s;
      const thickness = Math.max(1.8, (currentRatios[i] / 35) * 6.5 * s);

      // Soft translucent curved pouring ribbon
      c.save();
      c.strokeStyle = v.color;
      c.globalAlpha = 0.28;
      c.lineWidth = thickness * 1.4;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(spoutX, spoutY);
      c.quadraticCurveTo((spoutX + cx) * 0.5, spoutY + 26 * s, cx + frac * 42 * s, sackY - 40 * s);
      c.stroke();
      c.restore();

      // Draw tiny vessel/bowl tilted inward toward sack
      c.save();
      c.translate(vx, vy + Math.sin(t * 1.8 + i) * 3 * s);
      c.rotate(tiltTowardCenter * (currentRatios[i] / 25));

      // Rounded ceramic / wooden bowl
      c.beginPath();
      c.moveTo(-26 * s, -6 * s);
      c.quadraticCurveTo(-22 * s, 26 * s, 0, 26 * s);
      c.quadraticCurveTo(22 * s, 26 * s, 26 * s, -6 * s);
      c.closePath();
      c.fillStyle = '#FBF7F0';
      c.fill();
      c.strokeStyle = v.color;
      c.lineWidth = 2.6 * s;
      c.stroke();

      // Colored ingredient mound peeking over rim
      c.fillStyle = v.color;
      c.beginPath();
      c.ellipse(0, -6 * s, 22 * s, 9 * s, 0, Math.PI, 0);
      c.fill();
      c.beginPath();
      c.ellipse(0, -6 * s, 22 * s, 5 * s, 0, 0, Math.PI * 2);
      c.fillStyle = v.rim;
      c.globalAlpha = 0.45;
      c.fill();
      c.globalAlpha = 1;
      c.restore();

      // Clean floating label + percentage above vessel (no boxes)
      c.textAlign = 'center';
      c.fillStyle = '#17645F';
      c.font = `700 ${compact ? 9.5 : 11.5}px "Fraunces", Georgia, serif`;
      c.fillText(v.name, vx, vy - 34 * s);
      c.fillStyle = v.color;
      c.font = `800 ${compact ? 10 : 12}px "Plus Jakarta Sans", sans-serif`;
      c.fillText(`${Math.round(currentRatios[i])}%`, vx, vy - 19 * s);
    });

    // Animated falling organic granules along streams
    streamDrops.forEach((d) => {
      d.p = (d.p + dt * d.spd * (burstTimer > 0 ? 2.1 : 1)) % 1;
      const frac = d.vIdx / 3 - 0.5;
      const vx = cx + frac * arcW;
      const vy = cy - (108 - Math.abs(frac) * 34) * s;
      const spoutX = vx + (frac < 0 ? 18 : -18) * s;
      const spoutY = vy + 18 * s;
      const ctrlX = (spoutX + cx) * 0.5;
      const ctrlY = spoutY + 26 * s;
      const endX = cx + frac * 42 * s;
      const endY = sackY - 40 * s;

      const inv = 1 - d.p;
      const px = inv * inv * spoutX + 2 * inv * d.p * ctrlX + d.p * d.p * endX;
      const py = inv * inv * spoutY + 2 * inv * d.p * ctrlY + d.p * d.p * endY;
      c.fillStyle = vessels[d.vIdx].droplet;
      c.beginPath();
      c.arc(px + Math.sin(d.wob + t * 5) * 2 * s, py, (2 + (currentRatios[d.vIdx] / 35) * 1.8) * s, 0, Math.PI * 2);
      c.fill();
    });

    // Ground contact shadow beneath woven burlap sack
    c.fillStyle = 'rgba(20, 34, 32, 0.1)';
    c.beginPath();
    c.ellipse(cx, sackY + 60 * s, 96 * s, 16 * s, 0, 0, Math.PI * 2);
    c.fill();

    // Open Burlap Custom-Blend Sack
    c.save();
    c.translate(cx + sackShake, sackY);

    // Sack belly
    c.beginPath();
    c.moveTo(-64 * s, -44 * s);
    c.bezierCurveTo(-88 * s, 2 * s, -82 * s, 54 * s, -46 * s, 58 * s);
    c.lineTo(46 * s, 58 * s);
    c.bezierCurveTo(82 * s, 54 * s, 88 * s, 2 * s, 64 * s, -44 * s);
    c.closePath();
    const sackGrad = c.createLinearGradient(-70 * s, -40 * s, 70 * s, 50 * s);
    sackGrad.addColorStop(0, '#E9D7B9');
    sackGrad.addColorStop(0.55, '#D6BA90');
    sackGrad.addColorStop(1, '#BB996B');
    c.fillStyle = sackGrad;
    c.fill();
    c.strokeStyle = '#8C683E';
    c.lineWidth = 2 * s;
    c.stroke();

    // Rich blended soil mound overflowing top rim
    c.beginPath();
    c.ellipse(0, -44 * s, 58 * s, 16 * s, 0, 0, Math.PI * 2);
    c.fillStyle = '#4B301D';
    c.fill();
    for (let k = 0; k < 22; k++) {
      const kx = Math.cos(k * 2.1 + t * 0.4) * 44 * s;
      const ky = -44 * s + Math.sin(k * 3.7) * 9 * s;
      c.fillStyle = vessels[k % 4].droplet;
      c.beginPath();
      c.arc(kx, ky, 2.4 * s, 0, Math.PI * 2);
      c.fill();
    }

    // Rolled burlap collar
    c.strokeStyle = '#9D784B';
    c.lineWidth = 5 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-64 * s, -40 * s);
    c.quadraticCurveTo(0, -24 * s, 64 * s, -40 * s);
    c.stroke();

    // Tiny woven brand emblem + label printed on sack
    drawFiveLeafEmblem(c, 0, -2 * s, 28 * s, '#17645F', 2 * s);
    c.fillStyle = '#17645F';
    c.textAlign = 'center';
    c.font = `800 ${Math.max(9.5, Math.round(12 * s))}px "Fraunces", Georgia, serif`;
    c.fillText('Custom Blend', 0, 25 * s);
    c.fillStyle = '#5C3A21';
    c.font = `700 ${Math.max(7.5, Math.round(8.8 * s))}px "Plus Jakarta Sans", sans-serif`;
    c.fillText(
      crop === 'arecanut' ? 'ARECANUT FORMULA' : crop === 'pepper' ? 'BLACK PEPPER FORMULA' : 'GARDEN CARE BLEND',
      0,
      40 * s
    );
    c.restore();

    // Joyful mix-burst granules flying when tapped
    for (let i = splashBits.length - 1; i >= 0; i--) {
      const b = splashBits[i];
      b.vy += 320 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt * 1.1;
      if (b.life <= 0) {
        splashBits.splice(i, 1);
        continue;
      }
      c.save();
      c.globalAlpha = b.life;
      c.fillStyle = b.col;
      c.beginPath();
      c.arc(b.x, b.y, b.r * s, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }

  return { render, onClick, setCrop };
}

/* =========================================================================
   SCENE 04 — Floating Organic Karnataka Soil Cutaway + Auger + Open Telemetry
   Tap/Click anywhere on the grassy topsoil to plunge a fresh core sample!
   ========================================================================= */
function createScene4() {
  let augerRx = 0.48;
  let augerPhase = 0;
  let spotIdx = 1;
  const spots = [
    { ph: 6.1, n: 0.68, p: 0.58, k: 0.74, oc: 0.78, note: 'Slightly Acidic · Add Lime' },
    { ph: 6.5, n: 0.84, p: 0.74, k: 0.86, oc: 0.88, note: 'Ideal · Dakshina Kannada Loam' },
    { ph: 6.9, n: 0.62, p: 0.82, k: 0.68, oc: 0.72, note: 'Boost Organic Carbon + Neem' },
  ];
  const cur = { ph: 6.5, n: 0.84, p: 0.74, k: 0.86, oc: 0.88 };

  const pebbles = Array.from({ length: 18 }, () => ({
    rx: 0.08 + Math.random() * 0.84,
    ry: 0.46 + Math.random() * 0.3,
    r: 2 + Math.random() * 4,
  }));

  // Single shared geometry helper so render() and tap hit-testing ALWAYS match 1:1
  function getSoilGeom(w, h, scrollBias = 0) {
    const { compact, cx, cy, s } = getLayout(w, h);
    if (compact) {
      const islandW = Math.max(150, Math.min(w * 0.56, 225));
      const islandH = Math.max(122, Math.min(h * 0.52, 165));
      const left = Math.max(10, w * 0.035);
      const top = Math.max(58, (h - islandH) * 0.55);
      const tx = left + islandW + (w - (left + islandW)) * 0.5;
      const ty = top + islandH * 0.28;
      return { compact, s, islandW, islandH, left, top, tx, ty };
    }
    const islandW = 345 * s;
    const islandH = 215 * s;
    const left = cx - 258 * s;
    const top = cy - 86 * s + scrollBias * 10;
    const tx = left + islandW + 96 * s;
    const ty = top + 58 * s;
    return { compact, s, islandW, islandH, left, top, tx, ty };
  }

  function onClick(x, _y, w, h) {
    const { islandW, left } = getSoilGeom(w, h, 0);
    const rel = (x - left) / islandW;
    if (rel >= 0 && rel <= 1) {
      augerRx = Math.max(0.14, Math.min(0.86, rel));
      spotIdx = augerRx < 0.38 ? 0 : augerRx < 0.66 ? 1 : 2;
      augerPhase = 0;
    } else {
      spotIdx = (spotIdx + 1) % spots.length;
      augerRx = [0.26, 0.52, 0.78][spotIdx];
      augerPhase = 0;
    }
  }

  function render(c, w, h, t, dt, _ptr, scrollBias) {
    const { compact, s, islandW, islandH, left, top, tx, ty } = getSoilGeom(
      w,
      h,
      scrollBias
    );
    augerPhase = (augerPhase + dt * 0.25) % 1;
    const tgt = spots[spotIdx];
    const k = Math.min(1, dt * 4.5);
    cur.ph += (tgt.ph - cur.ph) * k;
    cur.n += (tgt.n - cur.n) * k;
    cur.p += (tgt.p - cur.p) * k;
    cur.k += (tgt.k - cur.k) * k;
    cur.oc += (tgt.oc - cur.oc) * k;

    c.save();
    c.textBaseline = 'alphabetic';
    c.textAlign = 'left';
    c.setLineDash([]);

    drawSoftAura(
      c,
      left + islandW * 0.55,
      top + islandH * 0.55,
      Math.max(115, 200 * s),
      'rgba(140, 66, 39, 0.085)'
    );

    // Soft floating shadow beneath earth slice
    c.fillStyle = 'rgba(20, 34, 32, 0.1)';
    c.beginPath();
    c.ellipse(
      left + islandW * 0.5,
      top + islandH + (compact ? 14 : 22 * s),
      islandW * 0.42,
      compact ? 8 : 13 * s,
      0,
      0,
      Math.PI * 2
    );
    c.fill();

    // Organic sculpted earth island cutaway (no boxy rectangle!)
    c.save();
    c.beginPath();
    c.moveTo(left, top + islandH * 0.1);
    c.quadraticCurveTo(left + islandW * 0.26, top - 4, left + islandW * 0.52, top + 4);
    c.quadraticCurveTo(left + islandW * 0.8, top + 10, left + islandW, top + 6);
    c.bezierCurveTo(
      left + islandW + 6,
      top + islandH * 0.72,
      left + islandW * 0.82,
      top + islandH,
      left + islandW * 0.52,
      top + islandH
    );
    c.bezierCurveTo(
      left + islandW * 0.2,
      top + islandH,
      left - 5,
      top + islandH * 0.74,
      left,
      top + islandH * 0.1
    );
    c.closePath();
    c.clip();

    // Soil strata: humus topsoil -> red laterite -> groundwater seam
    c.fillStyle = '#3E281A';
    c.fillRect(left - 20, top - 20, islandW + 40, islandH * 0.34);
    c.fillStyle = '#8C4227';
    c.fillRect(left - 20, top + islandH * 0.28, islandW + 40, islandH * 0.48);
    // Subtle organic wave seam
    c.fillStyle = '#1D6268';
    c.beginPath();
    c.moveTo(left - 20, top + islandH * 0.74);
    for (let x = 0; x <= islandW + 40; x += 20) {
      c.lineTo(left - 20 + x, top + islandH * 0.74 + Math.sin(t * 2 + x * 0.06) * 3);
    }
    c.lineTo(left + islandW + 20, top + islandH + 20);
    c.lineTo(left - 20, top + islandH + 20);
    c.closePath();
    c.fill();

    // Laterite pebbles
    c.fillStyle = 'rgba(243, 224, 198, 0.24)';
    pebbles.forEach((pb) => {
      c.beginPath();
      c.ellipse(
        left + pb.rx * islandW,
        top + pb.ry * islandH,
        pb.r * Math.max(0.7, s),
        pb.r * 0.65 * Math.max(0.7, s),
        0.3,
        0,
        Math.PI * 2
      );
      c.fill();
    });

    // Crisp stratum labels centered cleanly inside each rounded layer
    c.fillStyle = 'rgba(243,238,232,0.72)';
    c.font = `700 ${compact ? 8 : Math.round(9.5 * s)}px "Plus Jakarta Sans", sans-serif`;
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('TOPSOIL', left + (compact ? 12 : 16 * s), top + islandH * 0.19);
    c.fillText('LATERITE', left + (compact ? 12 : 16 * s), top + islandH * 0.54);
    c.fillText('MOISTURE', left + (compact ? 22 : 24 * s), top + islandH * 0.86);
    c.restore();

    // Swaying green grass blades & tiny wildflower buds across topsoil crest
    const grassCount = compact ? 11 : 20;
    c.strokeStyle = '#17645F';
    c.lineCap = 'round';
    for (let i = 1; i < grassCount; i++) {
      const f = i / grassCount;
      const gx = left + f * islandW;
      const gy = top + 6 + Math.sin(f * Math.PI * 2) * 3.5;
      const gh = (compact ? 12 : 16 * s) + (i % 3) * (compact ? 5 : 9 * s);
      const sway = Math.sin(t * 2 + i * 0.8) * (compact ? 3 : 5 * s);
      c.lineWidth = compact ? 1.8 : 2.2 * s;
      c.beginPath();
      c.moveTo(gx, gy);
      c.quadraticCurveTo(gx + sway * 0.5, gy - gh * 0.6, gx + sway, gy - gh);
      c.stroke();
      if (i % 5 === 0) {
        c.fillStyle = '#FF6845';
        c.beginPath();
        c.arc(gx + sway, gy - gh, compact ? 2.4 : 3 * s, 0, Math.PI * 2);
        c.fill();
      }
    }

    // Stainless T-handle soil auger plunging cleanly (handle always stays inside viewport)
    const ax = left + augerRx * islandW;
    const plunge =
      augerPhase < 0.45
        ? Math.sin((augerPhase / 0.45) * Math.PI * 0.5)
        : augerPhase < 0.62
        ? 1
        : Math.cos(((augerPhase - 0.62) / 0.38) * Math.PI * 0.5);
    const tipY = top - 2 + plunge * islandH * 0.68;
    const shaftLen = compact ? 38 : islandH * 0.44;
    const handleY = Math.max(16, tipY - shaftLen);

    c.strokeStyle = '#64748B';
    c.lineWidth = compact ? 3.5 : 5 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(ax, handleY);
    c.lineTo(ax, tipY);
    c.stroke();
    c.strokeStyle = '#142220';
    c.lineWidth = compact ? 4 : 5.5 * s;
    c.beginPath();
    c.moveTo(ax - (compact ? 12 : 18 * s), handleY);
    c.lineTo(ax + (compact ? 12 : 18 * s), handleY);
    c.stroke();
    c.fillStyle = '#FF6845';
    c.beginPath();
    c.arc(ax, tipY, compact ? 3.6 : 4.5 * s, 0, Math.PI * 2);
    c.fill();

    // Open borderless telemetry floating cleanly on the RIGHT side on both mobile & desktop
    const gR = compact ? Math.min(28, (w - (left + islandW)) * 0.25) : 42 * s;
    c.lineWidth = compact ? 4.5 : 6.5 * s;
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(23,100,95,0.16)';
    c.beginPath();
    c.arc(tx, ty, gR, Math.PI, 0);
    c.stroke();

    const pNorm = Math.max(0, Math.min(1, (cur.ph - 5) / 3));
    const nAng = Math.PI + pNorm * Math.PI;
    c.strokeStyle = '#17645F';
    c.beginPath();
    c.arc(tx, ty, gR, Math.PI, nAng);
    c.stroke();
    c.fillStyle = '#FF6845';
    c.beginPath();
    c.arc(tx + Math.cos(nAng) * gR, ty + Math.sin(nAng) * gR, compact ? 3.5 : 4.5 * s, 0, Math.PI * 2);
    c.fill();

    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#17645F';
    c.font = `800 ${compact ? 12.5 : 18}px "Fraunces", Georgia, serif`;
    c.fillText(`pH ${cur.ph.toFixed(1)}`, tx, ty - 2);

    // Minimal floating nutrient columns (N, P, K, OC) directly on ivory
    const vials = [
      { l: 'N', v: cur.n, col: '#17645F' },
      { l: 'P', v: cur.p, col: '#FF6845' },
      { l: 'K', v: cur.k, col: '#4D7C46' },
      { l: 'OC', v: cur.oc, col: '#C98A32' },
    ];
    const barW = compact ? 8 : 12 * s;
    const barH = compact ? Math.min(62, islandH * 0.44) : 72 * s;
    const barGap = compact ? 22 : 28 * s;
    const barStartX = tx - barGap * 1.5;
    const barTop = ty + (compact ? 16 : 24 * s);

    vials.forEach((v, i) => {
      const bx = barStartX + i * barGap - barW * 0.5;
      roundRectPath(c, bx, barTop, barW, barH, barW * 0.5);
      c.fillStyle = 'rgba(23,100,95,0.12)';
      c.fill();
      const fh = barH * v.v;
      roundRectPath(c, bx, barTop + barH - fh, barW, fh, barW * 0.5);
      c.fillStyle = v.col;
      c.fill();
      c.fillStyle = '#142220';
      c.font = `800 ${compact ? 8.5 : 10}px "Plus Jakarta Sans", sans-serif`;
      c.textBaseline = 'top';
      c.fillText(v.l, bx + barW * 0.5, barTop + barH + 5);
    });

    if (!compact) {
      c.fillStyle = 'rgba(20,34,32,0.62)';
      c.font = `700 ${10.5 * s}px "Plus Jakarta Sans", sans-serif`;
      c.textBaseline = 'top';
      c.fillText(tgt.note, tx, barTop + barH + 28 * s);
    }

    c.restore();
  }

  return { render, onClick };
}

/* =========================================================================
   SCENE 05 — Sweeping Coastal Karnataka Palm Plantation & Mist Applicator
   Tap/Click any terrace row to send the service cart to revive those palms!
   ========================================================================= */
function createScene5() {
  const ROWS = 3;
  const COLS = 5;
  const palms = [];
  for (let r = 0; r < ROWS; r++) {
    for (let col = 0; col < COLS; col++) {
      palms.push({ r, col, health: 0.18 + (col % 2) * 0.08 });
    }
  }
  let targetRow = 1;
  let cartCol = 0;
  let cartDir = 1;
  const mistDrops = [];

  function onClick(_x, y, _w, h) {
    const { cy, s } = getLayout(_w, h);
    const top = cy - 42 * s;
    const rel = (y - top) / (155 * s);
    targetRow = Math.max(0, Math.min(ROWS - 1, Math.round(rel * (ROWS - 1))));
    cartCol = 0;
    cartDir = 1;
  }

  function drawPalmTree(c, x, y, scale, health, sway) {
    const trunkH = 54 * scale;
    const topX = x + sway * 10 * scale;
    const topY = y - trunkH;

    // Ground shade ring (turns richer damp brown as irrigated)
    c.fillStyle = health > 0.55 ? 'rgba(23,100,95,0.16)' : 'rgba(140,94,52,0.13)';
    c.beginPath();
    c.ellipse(x, y + 3 * scale, 18 * scale, 5.5 * scale, 0, 0, Math.PI * 2);
    c.fill();

    // Slender curved arecanut/coconut trunk
    c.strokeStyle = '#7C5438';
    c.lineWidth = 4.6 * scale;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + sway * 4 * scale, y - trunkH * 0.55, topX, topY);
    c.stroke();

    // Crown frond color morphs smoothly from dusty ochre -> deep emerald-teal
    const R = Math.round(196 + (23 - 196) * health);
    const G = Math.round(150 + (116 - 150) * health);
    const B = Math.round(84 + (95 - 84) * health);
    c.strokeStyle = `rgb(${R},${G},${B})`;
    c.lineWidth = 3.2 * scale;

    [-1.4, -0.75, -0.15, 0.45, 1.15, 2.25, 2.85].forEach((a, i) => {
      const ang = a + sway * 0.8;
      const len = (22 + (i % 2) * 5) * scale;
      const fx = topX + Math.cos(ang) * len;
      const fy = topY + Math.sin(ang) * len * 0.55 + 7 * scale;
      c.beginPath();
      c.moveTo(topX, topY);
      c.quadraticCurveTo(
        topX + Math.cos(ang) * len * 0.55,
        topY + Math.sin(ang) * len * 0.25 - 6 * scale,
        fx,
        fy
      );
      c.stroke();
    });

    if (health > 0.72) {
      c.fillStyle = '#34D399';
      c.beginPath();
      c.arc(topX + 4 * scale, topY - 4 * scale, 2.2 * scale, 0, Math.PI * 2);
      c.fill();
    }
  }

  function render(c, w, h, t, dt, _ptr, scrollBias) {
    const { cx, cy, s } = getLayout(w, h);
    const baseCy = cy + 8 * s + scrollBias * 8;

    drawSoftAura(c, cx, baseCy - 18 * s, 225 * s, 'rgba(217, 155, 56, 0.1)');

    // Soft distant Western Ghats hills fading into warm ivory sky
    c.fillStyle = 'rgba(23, 100, 95, 0.08)';
    c.beginPath();
    c.moveTo(cx - 235 * s, baseCy - 20 * s);
    c.quadraticCurveTo(cx - 120 * s, baseCy - 128 * s, cx + 10 * s, baseCy - 66 * s);
    c.quadraticCurveTo(cx + 120 * s, baseCy - 134 * s, cx + 235 * s, baseCy - 18 * s);
    c.closePath();
    c.fill();

    // Warm morning sun + soft birds gliding in open sky
    c.fillStyle = 'rgba(255, 168, 92, 0.35)';
    c.beginPath();
    c.arc(cx + 115 * s, baseCy - 124 * s, 28 * s, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(20, 34, 32, 0.32)';
    c.lineWidth = 1.5 * s;
    for (let b = 0; b < 3; b++) {
      const bx = cx - 140 * s + ((t * 20 + b * 92) % (290 * s));
      const by = baseCy - 118 * s + Math.sin(t * 2 + b) * 7 * s;
      c.beginPath();
      c.arc(bx - 5 * s, by, 5 * s, Math.PI * 1.15, Math.PI * 1.9);
      c.arc(bx + 5 * s, by, 5 * s, Math.PI * 1.1, Math.PI * 1.85);
      c.stroke();
    }

    // Soft floating hillside plantation terraces (feathered organic ground — no rectangle)
    c.fillStyle = '#E6D6BF';
    c.beginPath();
    c.ellipse(cx, baseCy + 56 * s, 226 * s, 96 * s, 0, 0, Math.PI * 2);
    c.fill();

    // Curved contour irrigation lines
    c.strokeStyle = 'rgba(32, 125, 119, 0.25)';
    c.lineWidth = 2.4 * s;
    [0.0, 0.5, 1.0].forEach((f) => {
      const ty = baseCy + (f * 106 - 2) * s;
      c.beginPath();
      c.moveTo(cx - 188 * s + f * 18 * s, ty);
      c.quadraticCurveTo(cx, ty + 14 * s, cx + 188 * s - f * 18 * s, ty);
      c.stroke();
    });

    // Advance friendly field-service mist applicator cart
    cartCol += dt * 1.15 * cartDir;
    if (cartCol > COLS - 0.6) {
      cartDir = -1;
      targetRow = (targetRow + 1) % ROWS;
    } else if (cartCol < -0.4) {
      cartDir = 1;
      targetRow = (targetRow + 1) % ROWS;
    }

    const rowY = (r) => baseCy + r * 52 * s;
    const colX = (col, r) => cx + (col - 2) * (72 + r * 6) * s;

    const cartX = colX(cartCol, targetRow);
    const cartY = rowY(targetRow) + 12 * s;

    // Emit gentle organic mist droplets around applicator
    if (Math.random() < 0.6) {
      mistDrops.push({
        x: cartX,
        y: cartY - 12 * s,
        vx: (Math.random() - 0.5) * 34,
        vy: -28 - Math.random() * 26,
        life: 0.75,
      });
    }

    // Draw rows back-to-front for natural depth
    for (let r = 0; r < ROWS; r++) {
      // Draw cart inside the row depth layer
      if (r === targetRow) {
        c.save();
        c.translate(cartX, cartY);
        // Mist halo
        const mg = c.createRadialGradient(0, -14 * s, 2, 0, -14 * s, 46 * s);
        mg.addColorStop(0, 'rgba(52, 211, 153, 0.35)');
        mg.addColorStop(1, 'rgba(52, 211, 153, 0)');
        c.fillStyle = mg;
        c.beginPath();
        c.arc(0, -14 * s, 46 * s, 0, Math.PI * 2);
        c.fill();
        // Cute coral/teal field service cart
        roundRectPath(c, -13 * s, -12 * s, 26 * s, 14 * s, 4 * s);
        c.fillStyle = '#FF6845';
        c.fill();
        c.fillStyle = '#17645F';
        roundRectPath(c, -10 * s, -19 * s, 12 * s, 8 * s, 3 * s);
        c.fill();
        c.fillStyle = '#142220';
        c.beginPath();
        c.arc(-7 * s, 3 * s, 4 * s, 0, Math.PI * 2);
        c.arc(7 * s, 3 * s, 4 * s, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      for (let col = 0; col < COLS; col++) {
        const palm = palms[r * COLS + col];
        const px = colX(col, r);
        const py = rowY(r);
        if (Math.hypot(px - cartX, py - cartY) < 62 * s) {
          palm.health = Math.min(1, palm.health + dt * 2.1);
        } else {
          palm.health = Math.max(0.22, palm.health - dt * 0.04);
        }
        drawPalmTree(c, px, py, s * (0.85 + r * 0.1), palm.health, Math.sin(t * 1.6 + col + r) * 0.25);
      }
    }

    // Mist sparkles
    for (let i = mistDrops.length - 1; i >= 0; i--) {
      const m = mistDrops[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.life -= dt * 1.2;
      if (m.life <= 0) {
        mistDrops.splice(i, 1);
        continue;
      }
      c.save();
      c.globalAlpha = m.life * 0.7;
      c.fillStyle = '#34D399';
      c.beginPath();
      c.arc(m.x, m.y, 2.2 * s, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }

  return { render, onClick };
}

/* =========================================================================
   SCENE 06 — Illustrated Coastal Karnataka Village Dispatch Map (Dakshina Kannada)
   Click/Tap any taluk node to dispatch a crew & tractor along curved roads!
   ========================================================================= */
function createScene6() {
  const nodes = [
    { name: 'Mangaluru', rx: -0.62, ry: 0.05, eta: '22 min', green: 0.4 },
    { name: 'Moodbidri', rx: -0.18, ry: -0.58, eta: '31 min', green: 0.3 },
    { name: 'Belthangady', rx: 0.56, ry: -0.54, eta: '38 min', green: 0.3 },
    { name: 'Uppinangady', rx: 0.68, ry: 0.14, eta: '18 min', green: 0.45 },
    { name: 'Puttur', rx: 0.48, ry: 0.64, eta: '24 min', green: 0.35 },
    { name: 'Bantwal', rx: -0.26, ry: 0.56, eta: '19 min', green: 0.4 },
  ];

  const dispatches = [];
  const bloomRings = [];
  let toast = { text: '', timer: 0 };

  function onClick(x, y, w, h) {
    const { cx, cy, s } = getLayout(w, h);
    const mapR = Math.min(w * 0.36, 186 * s);
    let closest = nodes[0];
    let best = Infinity;
    nodes.forEach((n) => {
      const d = Math.hypot(cx + n.rx * mapR - x, cy + n.ry * mapR - y);
      if (d < best) {
        best = d;
        closest = n;
      }
    });
    dispatches.push({ node: closest, p: 0 });
    toast = { text: `Team dispatched to ${closest.name} · ETA ${closest.eta}`, timer: 3.1 };
  }

  function render(c, w, h, t, dt, _ptr, scrollBias) {
    const { compact, cx, cy, s } = getLayout(w, h);
    const mapCy = cy + scrollBias * 8;
    const mapR = Math.min(w * 0.36, 186 * s);

    drawSoftAura(c, cx + 10 * s, mapCy, 225 * s, 'rgba(23, 100, 95, 0.08)');

    // Gentle Arabian Sea coastline wave curves on the left
    c.save();
    c.strokeStyle = 'rgba(32, 125, 119, 0.22)';
    c.lineWidth = 2 * s;
    c.lineCap = 'round';
    [-1.02, -0.92].forEach((offset, wi) => {
      c.beginPath();
      for (let k = -0.82; k <= 0.85; k += 0.08) {
        const wx = cx + (offset + Math.sin(k * 5 + t * 1.4 + wi) * 0.03) * mapR;
        const wy = mapCy + k * mapR;
        if (k === -0.82) c.moveTo(wx, wy);
        else c.lineTo(wx, wy);
      }
      c.stroke();
    });
    c.fillStyle = 'rgba(32, 125, 119, 0.42)';
    c.font = `700 ${Math.max(8, Math.round(9.5 * s))}px "Plus Jakarta Sans", sans-serif`;
    c.textAlign = 'center';
    c.save();
    c.translate(cx - 1.09 * mapR, mapCy);
    c.rotate(-Math.PI * 0.5);
    c.fillText('ARABIAN SEA', 0, 0);
    c.restore();

    // Soft Western Ghats hill contours on right side
    c.strokeStyle = 'rgba(77, 124, 70, 0.2)';
    c.lineWidth = 1.6 * s;
    [0.86, 0.96].forEach((off) => {
      c.beginPath();
      c.moveTo(cx + off * mapR - 14 * s, mapCy - 0.82 * mapR);
      c.quadraticCurveTo(cx + off * mapR + 24 * s, mapCy - 0.2 * mapR, cx + off * mapR - 6 * s, mapCy + 0.3 * mapR);
      c.quadraticCurveTo(cx + off * mapR + 18 * s, mapCy + 0.65 * mapR, cx + off * mapR - 16 * s, mapCy + 0.85 * mapR);
      c.stroke();
    });
    c.restore();

    // Soft organic coastal belt land silhouette
    c.fillStyle = 'rgba(232, 222, 205, 0.65)';
    c.beginPath();
    c.ellipse(cx + 0.04 * mapR, mapCy, mapR * 0.86, mapR * 0.82, -0.08, 0, Math.PI * 2);
    c.fill();

    // Curved rural farm roads connecting Samruddhi Hub to each taluk node
    nodes.forEach((n, i) => {
      const nx = cx + n.rx * mapR;
      const ny = mapCy + n.ry * mapR;
      const ctrlX = (cx + nx) * 0.5 + (i % 2 === 0 ? -18 : 20) * s;
      const ctrlY = (mapCy + ny) * 0.5 - 16 * s;

      c.strokeStyle = 'rgba(23, 100, 95, 0.28)';
      c.setLineDash([5 * s, 5 * s]);
      c.lineWidth = 1.8 * s;
      c.beginPath();
      c.moveTo(cx, mapCy);
      c.quadraticCurveTo(ctrlX, ctrlY, nx, ny);
      c.stroke();
      c.setLineDash([]);

      // Gently patrolling mini crew dots
      const p = (t * 0.22 + i * 0.19) % 1;
      const inv = 1 - p;
      c.fillStyle = '#207D77';
      c.beginPath();
      c.arc(
        inv * inv * cx + 2 * inv * p * ctrlX + p * p * nx,
        inv * inv * mapCy + 2 * inv * p * ctrlY + p * p * ny,
        3.2 * s,
        0,
        Math.PI * 2
      );
      c.fill();

      // Decay blooming green highlight gently
      n.green = Math.max(0.28, n.green - dt * 0.08);

      // Village node marker with living sprouting halo
      c.fillStyle = n.green > 0.55 ? '#17645F' : '#F3EEE8';
      c.strokeStyle = n.green > 0.55 ? '#34D399' : '#17645F';
      c.lineWidth = 2.4 * s;
      c.beginPath();
      c.arc(nx, ny, 8.5 * s, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      c.fillStyle = '#142220';
      c.font = `700 ${compact ? 9.5 : 12}px "Fraunces", Georgia, serif`;
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.fillText(n.name, nx, ny + 12 * s);
    });

    // Dispatched active coral crew vehicles
    for (let i = dispatches.length - 1; i >= 0; i--) {
      const d = dispatches[i];
      d.p += dt * 0.9;
      const idx = nodes.indexOf(d.node);
      const nx = cx + d.node.rx * mapR;
      const ny = mapCy + d.node.ry * mapR;
      const ctrlX = (cx + nx) * 0.5 + (idx % 2 === 0 ? -18 : 20) * s;
      const ctrlY = (mapCy + ny) * 0.5 - 16 * s;

      if (d.p >= 1) {
        d.node.green = 1;
        bloomRings.push({ x: nx, y: ny, r: 9 * s, alpha: 0.9 });
        dispatches.splice(i, 1);
        continue;
      }

      const inv = 1 - d.p;
      const px = inv * inv * cx + 2 * inv * d.p * ctrlX + d.p * d.p * nx;
      const py = inv * inv * mapCy + 2 * inv * d.p * ctrlY + d.p * d.p * ny;

      c.fillStyle = '#FF6845';
      c.beginPath();
      c.arc(px, py, 6.2 * s, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#F3EEE8';
      c.lineWidth = 2 * s;
      c.stroke();
    }

    // Arrival bloom ripples
    for (let i = bloomRings.length - 1; i >= 0; i--) {
      const r = bloomRings[i];
      r.r += dt * 44;
      r.alpha -= dt * 1.1;
      if (r.alpha <= 0) {
        bloomRings.splice(i, 1);
        continue;
      }
      c.save();
      c.globalAlpha = r.alpha;
      c.strokeStyle = '#FF6845';
      c.lineWidth = 2.4;
      c.beginPath();
      c.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    // Central Samruddhi 5-leaf emblem pin
    const pulse = 1 + Math.sin(t * 2.4) * 0.06;
    c.fillStyle = 'rgba(255, 104, 69, 0.14)';
    c.beginPath();
    c.arc(cx, mapCy, 32 * s * pulse, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#17645F';
    c.beginPath();
    c.arc(cx, mapCy, 21 * s, 0, Math.PI * 2);
    c.fill();
    drawFiveLeafEmblem(c, cx, mapCy, 22 * s, '#F3EEE8', 1.8 * s);

    if (toast.timer > 0) {
      toast.timer -= dt;
      c.save();
      c.globalAlpha = Math.min(1, toast.timer * 1.6);
      c.fillStyle = '#FF6845';
      c.font = `700 ${compact ? 10.5 : 13}px "Fraunces", Georgia, serif`;
      c.textAlign = 'center';
      c.fillText(toast.text, cx, mapCy - mapR - 14 * s);
      c.restore();
    }
  }

  return { render, onClick };
}

export function createPillarScenes({ onScene2ModeChange }) {
  return {
    1: createScene1(),
    2: createScene2(onScene2ModeChange),
    3: createScene3(),
    4: createScene4(),
    5: createScene5(),
    6: createScene6(),
  };
}
