export function roundRectPath(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

/**
 * Exact 5-leaf outline emblem (1 vertical top leaf + 2 symmetrical leaf pairs below)
 * centered at (cx, cy) — strictly icon-only, no text inside mark.
 */
export function drawFiveLeafEmblem(c, cx, cy, size, color, lineW) {
  c.save();
  c.translate(cx, cy);
  const sc = size / 44;
  c.scale(sc, sc);
  c.translate(-18, -22);
  c.strokeStyle = color;
  c.lineWidth = lineW / sc;
  c.lineCap = 'round';
  c.lineJoin = 'round';

  // Top vertical leaf
  c.beginPath();
  c.moveTo(18, 3);
  c.bezierCurveTo(22.8, 8.2, 22.8, 14.5, 18, 19.2);
  c.bezierCurveTo(13.2, 14.5, 13.2, 8.2, 18, 3);
  c.stroke();

  // Middle left leaf
  c.beginPath();
  c.moveTo(15.8, 29);
  c.bezierCurveTo(8.5, 29, 4.5, 24, 4.5, 17.2);
  c.bezierCurveTo(11.2, 17.2, 15.8, 21.8, 15.8, 29);
  c.stroke();

  // Middle right leaf
  c.beginPath();
  c.moveTo(20.2, 29);
  c.bezierCurveTo(27.5, 29, 31.5, 24, 31.5, 17.2);
  c.bezierCurveTo(24.8, 17.2, 20.2, 21.8, 20.2, 29);
  c.stroke();

  // Bottom left leaf
  c.beginPath();
  c.moveTo(15.8, 40.5);
  c.bezierCurveTo(8.5, 40.5, 4.5, 35.5, 4.5, 28.7);
  c.bezierCurveTo(11.2, 28.7, 15.8, 33.3, 15.8, 40.5);
  c.stroke();

  // Bottom right leaf
  c.beginPath();
  c.moveTo(20.2, 40.5);
  c.bezierCurveTo(27.5, 40.5, 31.5, 35.5, 31.5, 28.7);
  c.bezierCurveTo(24.8, 28.7, 20.2, 33.3, 20.2, 40.5);
  c.stroke();

  c.restore();
}
