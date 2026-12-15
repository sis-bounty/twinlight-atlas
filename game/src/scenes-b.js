// Scenes 3-4: The Little Bakery and Festival Night (kept bright on purpose).

import { circle, ring, box, roundBox, tri, line, ellipse, skyGradient, cloud, star, text } from './paint-kit.js';

export function paintBakery(ctx, diff) {
  skyGradient(ctx, 640, 480, '#ffe3ec', '#fff6e5');
  circle(ctx, 584, 60, 30, '#ffd23f');
  cloud(ctx, 96, 54, 0.8);
  box(ctx, 0, 420, 640, 60, '#f4c48d');
  for (let i = 0; i < 8; i++) box(ctx, i * 84, 420, 4, 60, '#e2a96d');

  // shop wall + window
  roundBox(ctx, 70, 150, 500, 276, 14, '#fff1d6');
  roundBox(ctx, 96, 216, 170, 150, 10, '#bfe9ff');
  line(ctx, 181, 216, 181, 366, '#ffffff', 8);
  line(ctx, 96, 291, 266, 291, '#ffffff', 8);
  // cakes in the window
  roundBox(ctx, 112, 322, 58, 34, 6, '#ff8fab');
  roundBox(ctx, 112, 306, 58, 18, 6, '#ffffff');
  circle(ctx, 141, 300, 8, '#ef476f');
  roundBox(ctx, 196, 330, 52, 26, 6, '#8a5a33');
  roundBox(ctx, 196, 316, 52, 16, 6, '#ffd6a5');

  // striped awning
  const awn = diff.has('awning') ? '#12b5a5' : '#ef476f';
  for (let i = 0; i < 10; i++) {
    const x = 56 + i * 53;
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.lineTo(x + 53, 128);
    ctx.lineTo(x + 60, 178);
    ctx.lineTo(x - 7, 178);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? awn : '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 26, 178, 26, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? awn : '#ffffff';
    ctx.fill();
  }

  // sign board
  roundBox(ctx, 212, 66, 216, 52, 14, '#7a4a2b');
  roundBox(ctx, 220, 74, 200, 36, 10, '#fff6e5');
  text(ctx, diff.has('sign') ? 'PIE SHOP' : 'CAKE SHOP', 320, 93, 30, '#7a4a2b');

  // door
  roundBox(ctx, 452, 238, 92, 188, 40, '#118ab2');
  circle(ctx, 498, 292, 26, '#bfe9ff');
  ring(ctx, 498, 292, 26, '#ffffff', 5);
  circle(ctx, 528, 348, 6, '#ffd23f');

  // counter with treats
  roundBox(ctx, 84, 386, 330, 42, 8, '#b23a1d');
  roundBox(ctx, 84, 378, 330, 14, 7, '#e4572e');
  // big layer cake with cherries
  roundBox(ctx, 120, 330, 92, 48, 8, '#ffffff');
  roundBox(ctx, 120, 330, 92, 16, 8, '#ff8fab');
  const cherries = diff.has('cherries') ? 2 : 4;
  for (let i = 0; i < cherries; i++) circle(ctx, 138 + i * 20, 324, 8, '#d90429');
  // cupcakes
  const cupcake = (x, frosting) => {
    tri(ctx, x - 20, 378, x + 20, 378, x + 13, 344, '#f4a259');
    tri(ctx, x - 20, 378, x - 13, 344, x + 13, 344, '#f4a259');
    circle(ctx, x - 12, 342, 13, frosting);
    circle(ctx, x + 12, 342, 13, frosting);
    circle(ctx, x, 330, 14, frosting);
    circle(ctx, x, 314, 6, '#d90429');
  };
  cupcake(262, diff.has('cupcake') ? '#4cc9f0' : '#b388ff');
  cupcake(322, '#06d6a0');
  // croissants on a plate (one vanishes)
  ellipse(ctx, 386, 376, 34, 8, '#ffffff');
  const croissant = (x, y) => {
    ellipse(ctx, x, y, 22, 12, '#e8a04c', -0.3);
    ellipse(ctx, x, y - 2, 12, 9, '#f4bc6e', -0.3);
  };
  croissant(372, 362);
  if (!diff.has('croissant')) croissant(402, 356);
  // candy jar
  roundBox(ctx, 540, 318, 54, 64, 10, 'rgba(191,233,255,0.85)');
  const candy = diff.has('jar') ? '#06d6a0' : '#ef476f';
  [[556, 366], [578, 366], [567, 348], [556, 334], [578, 334]].forEach(([x, y]) => circle(ctx, x, y, 9, candy));
  roundBox(ctx, 536, 306, 62, 14, 6, '#7a4a2b');

  // shop cat with a collar
  ellipse(ctx, 486, 442, 30, 18, '#5b4632');
  circle(ctx, 458, 428, 17, '#5b4632');
  tri(ctx, 446, 416, 442, 398, 456, 410, '#5b4632');
  tri(ctx, 464, 412, 470, 396, 476, 412, '#5b4632');
  circle(ctx, 452, 428, 3, '#ffffff');
  circle(ctx, 464, 428, 3, '#ffffff');
  ctx.beginPath();
  ctx.arc(514, 430, 20, -0.4, Math.PI * 0.9);
  ctx.strokeStyle = '#5b4632';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();
  ring(ctx, 462, 442, 12, diff.has('collar') ? '#ffd23f' : '#ef476f', 6);
}

export function paintFestival(ctx, diff) {
  skyGradient(ctx, 640, 480, '#3a5fcd', '#8ec9ff');
  // moon + stars
  circle(ctx, 72, 66, 30, '#fff3b0');
  if (!diff.has('moon')) circle(ctx, 88, 58, 26, '#3a5fcd');
  [[150, 44], [250, 70], [360, 38], [470, 58], [560, 120], [200, 120], [420, 104]].forEach(([x, y], i) => {
    star(ctx, x, y, i % 2 ? 8 : 11, '#ffe66d');
  });
  box(ctx, 0, 408, 640, 72, '#2e7d5b');
  ellipse(ctx, 320, 492, 460, 90, '#359268');

  // ferris wheel
  const cx = 196;
  const cy = 216;
  const R = 128;
  line(ctx, cx, cy, cx - 74, 414, '#e8eef2', 10);
  line(ctx, cx, cy, cx + 74, 414, '#e8eef2', 10);
  ring(ctx, cx, cy, R, '#ffffff', 7);
  ring(ctx, cx, cy, R * 0.62, 'rgba(255,255,255,0.65)', 4);
  const cabinCols = ['#ef476f', '#ffd23f', '#06d6a0', '#ff8c42', '#b388ff', '#4cc9f0', '#ff8fab', '#8ac926'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const x = cx + Math.cos(a) * R;
    const y = cy + Math.sin(a) * R;
    line(ctx, cx, cy, x, y, 'rgba(255,255,255,0.8)', 3.4);
    circle(ctx, x, y, 6, '#ffe66d');
    const col = diff.has('cabin') && i === 1 ? '#ffffff' : cabinCols[i];
    roundBox(ctx, x - 19, y + 4, 38, 28, 9, col);
    roundBox(ctx, x - 12, y + 10, 24, 13, 5, '#dff6ff');
  }
  circle(ctx, cx, cy, 17, '#ffd23f');
  if (!diff.has('wheelstar')) star(ctx, cx, cy, 12, '#ef476f');

  // striped tent
  const tent = diff.has('tent') ? '#118ab2' : '#ef476f';
  for (let i = 0; i < 6; i++) {
    const x0 = 392 + i * 36;
    tri(ctx, 500, 196, x0, 408, x0 + 36, 408, i % 2 === 0 ? tent : '#ffffff');
  }
  tri(ctx, 468, 408, 500, 318, 532, 408, '#33475b');
  tri(ctx, 482, 408, 500, 348, 518, 408, '#ffd23f');
  if (!diff.has('tentflag')) {
    line(ctx, 500, 196, 500, 158, '#ffffff', 4);
    tri(ctx, 500, 158, 500, 180, 536, 169, '#ffd23f');
  }

  // bunting across the top
  const buntCols = ['#ef476f', '#ffd23f', '#06d6a0', '#4cc9f0', '#ff8c42', '#b388ff'];
  ctx.beginPath();
  ctx.moveTo(0, 96);
  ctx.quadraticCurveTo(320, 176, 640, 92);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const t = (i + 0.5) / 12;
    const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 320 + t * t * 640;
    const y = (1 - t) * (1 - t) * 96 + 2 * (1 - t) * t * 176 + t * t * 92;
    const col = diff.has('bunting') && i === 5 ? '#ffffff' : buntCols[i % 6];
    tri(ctx, x - 15, y, x + 15, y, x, y + 34, col);
  }

  // balloon bunch left
  const balloon = (x, y, c) => {
    ellipse(ctx, x, y, 21, 26, c);
    tri(ctx, x - 5, y + 25, x + 5, y + 25, x, y + 34, c);
    ellipse(ctx, x - 7, y - 9, 6, 10, 'rgba(255,255,255,0.55)', -0.4);
    line(ctx, x, y + 34, 66, 430, 'rgba(255,255,255,0.8)', 2);
  };
  balloon(48, 300, '#ef476f');
  balloon(92, 282, diff.has('balloon') ? '#06d6a0' : '#ffd23f');
  balloon(66, 342, '#4cc9f0');
  if (!diff.has('ballooncount')) balloon(112, 330, '#b388ff');

  // popcorn cart right
  roundBox(ctx, 548, 356, 76, 52, 8, '#ffffff');
  for (let i = 0; i < 4; i++) box(ctx, 556 + i * 18, 356, 9, 52, diff.has('popcorn') ? '#118ab2' : '#ef476f');
  circle(ctx, 566, 416, 13, '#33475b');
  circle(ctx, 608, 416, 13, '#33475b');
  [[562, 348], [584, 340], [606, 348], [574, 330], [596, 330]].forEach(([x, y]) => circle(ctx, x, y, 13, '#fff6e5'));
  text(ctx, 'POP', 586, 382, 17, '#33475b');
}
