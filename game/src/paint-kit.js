// Shared drawing helpers for every Twinlight Atlas scene.
// Scenes are painted twice from the same code: once plain, once with a set of
// difference ids switched on, so the two panels can never drift apart.

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function box(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundBox(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function skyGradient(ctx, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function cloud(ctx, x, y, s, fill = '#ffffff') {
  ellipse(ctx, x, y, 42 * s, 20 * s, fill);
  ellipse(ctx, x - 30 * s, y + 6 * s, 30 * s, 15 * s, fill);
  ellipse(ctx, x + 32 * s, y + 6 * s, 32 * s, 16 * s, fill);
  ellipse(ctx, x + 2 * s, y - 12 * s, 28 * s, 18 * s, fill);
}

export function sun(ctx, x, y, r, core, ray) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(Math.PI / 6);
    tri(ctx, r + 4, -6, r + 4, 6, r + 24, 0, ray);
  }
  ctx.restore();
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.32, y - r * 0.1, 3.4, '#7a4a12');
  circle(ctx, x + r * 0.32, y - r * 0.1, 3.4, '#7a4a12');
  ctx.beginPath();
  ctx.arc(x, y + r * 0.12, r * 0.42, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#7a4a12';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function bird(ctx, x, y, s, stroke = '#33526e') {
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3.2 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function pineTree(ctx, x, y, s, green = '#2e8b57', trunk = '#7a4a2b') {
  box(ctx, x - 5 * s, y - 26 * s, 10 * s, 28 * s, trunk);
  tri(ctx, x, y - 150 * s, x - 42 * s, y - 78 * s, x + 42 * s, y - 78 * s, green);
  tri(ctx, x, y - 118 * s, x - 52 * s, y - 42 * s, x + 52 * s, y - 42 * s, green);
  tri(ctx, x, y - 84 * s, x - 60 * s, y - 6 * s, x + 60 * s, y - 6 * s, green);
}

export function roundTree(ctx, x, y, s, leaf = '#43b06a') {
  box(ctx, x - 7 * s, y - 70 * s, 14 * s, 72 * s, '#8a5a33');
  circle(ctx, x, y - 118 * s, 52 * s, leaf);
  circle(ctx, x - 44 * s, y - 88 * s, 36 * s, leaf);
  circle(ctx, x + 44 * s, y - 88 * s, 36 * s, leaf);
}

export function flower(ctx, x, y, s, petal, center = '#ffd23f') {
  line(ctx, x, y, x, y - 26 * s, '#2e8b57', 3.4 * s);
  ellipse(ctx, x + 8 * s, y - 12 * s, 9 * s, 4.4 * s, '#43b06a', -0.5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 10 * s, y - 34 * s + Math.sin(a) * 10 * s, 8 * s, petal);
  }
  circle(ctx, x, y - 34 * s, 7 * s, center);
}

export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function flag(ctx, x, y, w, h, fill) {
  line(ctx, x, y, x, y + h + 26, '#5b4632', 4);
  tri(ctx, x, y, x, y + h, x + w, y + h / 2, fill);
}

export function text(ctx, str, x, y, size, fill, align = 'center', weight = 800) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fill;
  ctx.fillText(str, x, y);
}
