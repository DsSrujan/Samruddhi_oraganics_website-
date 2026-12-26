import * as THREE from 'three';
import { drawFiveLeafEmblem, roundRectPath } from './canvasHelpers';
import { SITE_CONFIG } from '../config/siteConfig';

export function createFoilMaps() {
  const sz = 512;
  const bc = document.createElement('canvas');
  bc.width = bc.height = sz;
  const bctx = bc.getContext('2d');
  const rc = document.createElement('canvas');
  rc.width = rc.height = sz;
  const rctx = rc.getContext('2d');

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, sz, sz);
  rctx.fillStyle = '#404040';
  rctx.fillRect(0, 0, sz, sz);

  // Soft metallic foil crinkle pillows
  for (let i = 0; i < 65; i++) {
    const x = Math.random() * sz;
    const y = Math.random() * sz;
    const r = 30 + Math.random() * 105;
    const g = bctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, Math.random() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)');
    g.addColorStop(1, 'rgba(128,128,128,0)');
    bctx.fillStyle = g;
    bctx.beginPath();
    bctx.arc(x, y, r, 0, Math.PI * 2);
    bctx.fill();
  }

  // Subtle crease highlights
  for (let i = 0; i < 38; i++) {
    const x1 = Math.random() * sz;
    const y1 = Math.random() * sz;
    const len = 35 + Math.random() * 115;
    const ang = (Math.random() - 0.5) * 1.4;
    bctx.strokeStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)';
    bctx.lineWidth = 2 + Math.random() * 4;
    bctx.beginPath();
    bctx.moveTo(x1, y1);
    bctx.lineTo(x1 + Math.cos(ang) * len, y1 + Math.sin(ang) * len);
    bctx.stroke();
  }

  // Top zipper heat-seal crimp ribs
  for (let y = 4; y < sz * 0.13; y += 5) {
    bctx.fillStyle = y % 10 === 0 ? 'rgba(255,255,255,0.32)' : 'rgba(0,0,0,0.3)';
    bctx.fillRect(0, y, sz, 2);
  }

  const bumpMap = new THREE.CanvasTexture(bc);
  const roughnessMap = new THREE.CanvasTexture(rc);
  return { bumpMap, roughnessMap };
}

export function createFrontLabelTexture(renderer) {
  const W = 1024;
  const H = 1280;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  ctx.save();
  roundRectPath(ctx, 0, 0, W, H, 28);
  ctx.clip();

  // Warm Cream Kraft Base + Subtle Polka-Dot Texture
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#F5E9D4');
  bg.addColorStop(0.5, '#F0E0C6');
  bg.addColorStop(1, '#E6D2B0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(150, 118, 76, 0.14)';
  for (let y = 16; y < H * 0.72; y += 22) {
    for (let x = 16; x < W; x += 22) {
      const d = Math.hypot((x - W / 2) / (W / 2), (y - H * 0.3) / (H * 0.4));
      ctx.beginPath();
      ctx.arc(x, y, Math.max(1.5, 5 * (1 - d * 0.5)), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Soft outer editorial hairline frame
  roundRectPath(ctx, 26, 26, W - 52, H - 52, 18);
  ctx.strokeStyle = 'rgba(23, 100, 95, 0.18)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Exact 5-Leaf Outline Emblem (icon only — no text inside mark)
  drawFiveLeafEmblem(ctx, W / 2, 82, 82, '#142220', 4.6);

  ctx.fillStyle = '#1F2E2B';
  ctx.font = '700 22px "Fraunces", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(SITE_CONFIG.packagingBrand, W / 2, 158);

  // Stacked Deep Teal Title
  ctx.fillStyle = '#17645F';
  ctx.font = '800 108px "Fraunces", Georgia, serif';
  ctx.fillText('SAMRUDDHI', W / 2, 268);
  ctx.font = '800 88px "Fraunces", Georgia, serif';
  ctx.fillText('GARDEN CARE', W / 2, 352);

  // Tagline & Student Startup Initiative
  ctx.fillStyle = '#142220';
  ctx.font = '700 27px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Magic for Your Indoor & Outdoor Plants', W / 2, 398);

  ctx.strokeStyle = 'rgba(20, 34, 32, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(110, 412);
  ctx.lineTo(W - 110, 412);
  ctx.stroke();

  ctx.fillStyle = '#2E3F3B';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('- A Student Startup Initiative -', W / 2, 442);

  // Two-Column Highlights
  ctx.strokeStyle = 'rgba(20, 34, 32, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2, 476);
  ctx.lineTo(W / 2, 598);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#142220';
  ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Boosts Growth', W * 0.31, 502);
  ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#253632';
  ctx.fillText('Stronger Roots', W * 0.31, 536);
  ctx.fillText('Healthier Plants', W * 0.31, 570);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#142220';
  ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Suitable For', W * 0.55, 502);
  ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#253632';
  ctx.fillText('• Indoor Plants', W * 0.55, 530);
  ctx.fillText('• Outdoor Plants', W * 0.55, 555);
  ctx.fillText('• Kitchen Gardens', W * 0.55, 580);
  ctx.fillText('• Nurseries', W * 0.55, 605);

  // Green INGREDIENTS Badge
  roundRectPath(ctx, W / 2 - 135, 628, 270, 38, 19);
  ctx.fillStyle = '#1E7250';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F3EEE8';
  ctx.font = '800 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('INGREDIENTS', W / 2, 654);

  ctx.fillStyle = '#142220';
  ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Blend of Natural Nutrients:', W / 2, 696);
  ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#17645F';
  ctx.fillText('Panchagavya • Neem • Seaweed • Vermicompost', W / 2, 724);

  // Easy Usage Instructions
  ctx.fillStyle = '#142220';
  ctx.font = '800 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Easy Usage Instructions', W / 2, 768);
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#263632';
  ctx.fillText('• Mix with soil and apply near the root zone once a month.', W / 2, 798);
  ctx.fillText('• For large plants: 2–3 spoonfuls once a month.', W / 2, 822);
  ctx.fillText('• For spray: dissolve in 1L water, mix well & use immediately.', W / 2, 846);

  // Illustrated Garden Scene (Clouds, Fence, Trees, Windmill, Gardener, Mound & Sprout)
  const drawCloud = (cx, cy, sc) => {
    ctx.fillStyle = 'rgba(255,252,245,0.78)';
    ctx.beginPath();
    ctx.arc(cx, cy, 24 * sc, 0, Math.PI * 2);
    ctx.arc(cx + 23 * sc, cy - 8 * sc, 29 * sc, 0, Math.PI * 2);
    ctx.arc(cx + 48 * sc, cy, 22 * sc, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(95, 488, 1.1);
  drawCloud(800, 482, 1.05);

  // Soft horizon meadow behind fence
  ctx.fillStyle = 'rgba(32, 125, 119, 0.14)';
  ctx.beginPath();
  ctx.ellipse(W * 0.5, 1020, W * 0.62, 115, 0, Math.PI, 0);
  ctx.fill();

  // Wooden Picket Fence
  const fy = 930;
  ctx.fillStyle = '#B86B2E';
  ctx.fillRect(40, fy + 30, W - 80, 14);
  ctx.fillRect(40, fy + 88, W - 80, 14);
  for (let fx = 55; fx < W - 60; fx += 61) {
    ctx.fillStyle = '#CC7B38';
    ctx.beginPath();
    ctx.moveTo(fx, fy + 130);
    ctx.lineTo(fx, fy + 18);
    ctx.lineTo(fx + 22, fy - 12);
    ctx.lineTo(fx + 44, fy + 18);
    ctx.lineTo(fx + 44, fy + 130);
    ctx.closePath();
    ctx.fill();
  }

  // Left & Right Trees
  const drawFoliage = (arr, col) => {
    ctx.fillStyle = col;
    arr.forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
  };
  ctx.fillStyle = '#5B3219';
  ctx.fillRect(-5, 630, 72, 460);
  drawFoliage(
    [
      [20, 590, 88],
      [100, 610, 72],
      [155, 655, 55],
      [40, 670, 68],
    ],
    '#134A34'
  );
  drawFoliage(
    [
      [5, 575, 70],
      [88, 595, 58],
      [138, 642, 42],
    ],
    '#1F7450'
  );

  ctx.fillStyle = '#5B3219';
  ctx.fillRect(W - 75, 610, 80, 480);
  drawFoliage(
    [
      [W - 20, 570, 105],
      [W - 115, 605, 80],
      [W - 165, 655, 58],
      [W - 60, 675, 75],
    ],
    '#134A34'
  );
  drawFoliage(
    [
      [W - 10, 555, 82],
      [W - 102, 592, 62],
      [W - 148, 642, 45],
    ],
    '#227D55'
  );

  // Windmill
  ctx.save();
  ctx.fillStyle = '#6E351A';
  ctx.beginPath();
  ctx.moveTo(158, 1095);
  ctx.lineTo(172, 845);
  ctx.lineTo(188, 845);
  ctx.lineTo(205, 1095);
  ctx.closePath();
  ctx.fill();
  ctx.translate(180, 845);
  for (let b = 0; b < 3; b++) {
    ctx.rotate((Math.PI * 2) / 3);
    ctx.fillStyle = '#E5632B';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-11, -80);
    ctx.lineTo(0, -108);
    ctx.lineTo(11, -80);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#3E1E0F';
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Gardener with Blue Watering Can
  ctx.save();
  ctx.translate(842, 868);
  ctx.fillStyle = '#B93D28';
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-26, 0, 52, 44);
  ctx.fillStyle = '#F4BE94';
  ctx.beginPath();
  ctx.arc(0, 6, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#EAB308';
  roundRectPath(ctx, -29, 30, 58, 60, 12);
  ctx.fill();
  ctx.fillStyle = '#2A5730';
  ctx.fillRect(-23, 55, 46, 88);
  ctx.fillRect(-22, 140, 18, 75);
  ctx.fillRect(4, 140, 18, 75);
  ctx.save();
  ctx.translate(-42, 105);
  ctx.rotate(-0.35);
  ctx.fillStyle = '#49A8DE';
  roundRectPath(ctx, -28, -21, 55, 44, 8);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-28, 5);
  ctx.lineTo(-68, -19);
  ctx.lineTo(-62, -29);
  ctx.lineTo(-22, -6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.restore();

  // Soil Mound & Twin-Leaf Sprout
  ctx.fillStyle = '#7D3E1C';
  ctx.fillRect(0, 1040, W, 90);
  ctx.fillStyle = '#4A2A17';
  ctx.beginPath();
  ctx.ellipse(W / 2, 1118, 172, 88, 0, Math.PI, 0);
  ctx.fill();

  ctx.save();
  ctx.translate(W / 2, 1055);
  ctx.strokeStyle = '#5DA82B';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.quadraticCurveTo(-4, -55, 2, -100);
  ctx.stroke();
  ctx.fillStyle = '#6BB536';
  ctx.beginPath();
  ctx.moveTo(-2, -72);
  ctx.quadraticCurveTo(-105, -85, -128, -178);
  ctx.quadraticCurveTo(-32, -175, -2, -72);
  ctx.fill();
  ctx.fillStyle = '#82C93F';
  ctx.beginPath();
  ctx.moveTo(2, -85);
  ctx.quadraticCurveTo(108, -95, 135, -198);
  ctx.quadraticCurveTo(35, -192, 2, -85);
  ctx.fill();
  ctx.restore();

  // Dark Rich Soil Footer Band
  ctx.fillStyle = '#331C0F';
  ctx.fillRect(0, 1108, W, 172);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F3EEE8';
  ctx.font = '800 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`MANUFACTURED BY: ${SITE_CONFIG.packagingBrand}`, W / 2, 1155);
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(243,238,232,0.85)';
  ctx.fillText('Student Startup | Sustainable Agriculture Solutions', W / 2, 1188);
  ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#F3EEE8';
  ctx.fillText(SITE_CONFIG.regionShort, W / 2, 1220);

  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

export function createBackLabelTexture(renderer) {
  const W = 1024;
  const H = 1280;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  ctx.save();
  roundRectPath(ctx, 0, 0, W, H, 28);
  ctx.clip();

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#F5E9D4');
  bg.addColorStop(1, '#E6D2B0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawFiveLeafEmblem(ctx, W / 2, 86, 68, '#17645F', 4.2);

  ctx.fillStyle = '#17645F';
  ctx.font = '800 46px "Fraunces", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('GUARANTEED ORGANIC', W / 2, 178);

  ctx.fillStyle = '#FF6845';
  ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SAMRUDDHI GARDEN CARE • COMPOSITION', W / 2, 214);

  const bars = [
    { name: 'Panchagavya Bio-Enhancer', pct: 30, color: '#D99B38' },
    { name: 'Cold-Pressed Neem Cake', pct: 25, color: '#4D7C46' },
    { name: 'Marine Seaweed Extract', pct: 20, color: '#17645F' },
    { name: 'Enriched Vermicompost', pct: 25, color: '#5C3A21' },
  ];
  let y = 285;
  bars.forEach((b) => {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#142220';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(b.name, 95, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#17645F';
    ctx.font = '800 23px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${b.pct}%`, W - 95, y);

    roundRectPath(ctx, 95, y + 12, W - 190, 18, 9);
    ctx.fillStyle = 'rgba(23,100,95,0.14)';
    ctx.fill();
    roundRectPath(ctx, 95, y + 12, (W - 190) * (b.pct / 50), 18, 9);
    ctx.fillStyle = b.color;
    ctx.fill();
    y += 86;
  });

  // Dosage Guide Card
  roundRectPath(ctx, 85, 635, W - 170, 210, 20);
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(23,100,95,0.2)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#17645F';
  ctx.font = '800 24px "Fraunces", Georgia, serif';
  ctx.fillText('Easy Dosage Guide', 118, 682);
  ctx.fillStyle = '#253632';
  ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('• Indoor Pots (6–10"): 2–3 tbsp every 15 days', 118, 724);
  ctx.fillText('• Terrace & Kitchen Beds: 100g / sq.m monthly', 118, 760);
  ctx.fillText('• Farms & Nurseries: Custom NPK soil-test plan', 118, 796);

  // Net Weight & Origin Card
  roundRectPath(ctx, 85, 885, W - 170, 165, 20);
  ctx.fillStyle = '#142220';
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FF6845';
  ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PACK VARIANTS', 122, 938);
  ctx.fillStyle = '#F3EEE8';
  ctx.font = '800 50px "Fraunces", Georgia, serif';
  ctx.fillText('500g · 1kg · 5kg', 122, 1006);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(243,238,232,0.75)';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BATCH: KA-26-SO', W - 122, 945);
  ctx.fillText('100% CHEMICAL FREE', W - 122, 978);
  ctx.fillStyle = '#FF6845';
  ctx.fillText('ORIGIN: KARNATAKA, INDIA', W - 122, 1011);

  ctx.fillStyle = '#331C0F';
  ctx.fillRect(0, 1108, W, 172);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F3EEE8';
  ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SAMRUDDHI ORGANICS • INTEGRATED AGRI SOLUTIONS', W / 2, 1172);
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(243,238,232,0.8)';
  ctx.fillText(`${SITE_CONFIG.email}  |  ${SITE_CONFIG.regionShort}`, W / 2, 1210);

  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}
