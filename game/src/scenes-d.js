// Scenes 7-8 (polish round): Autumn Market and Rocket Picnic.
// Same contract as the other scenes: paint(ctx, diff) draws the plain
// picture for an empty set and the altered twin for the diff id set.

import { circle, ring, box, roundBox, tri, line, ellipse, skyGradient, cloud, sun, bird, star, flag, text } from './paint-kit.js';

export function paintMarket(ctx, diff) {
  skyGradient(ctx, 640, 480, '#ffd9a0', '#fff3d6');
  sun(ctx, 66, 62, 30, '#ffd23f', '#ffb703');
  cloud(ctx, 250, 54, 0.85);
  cloud(ctx, 520, 46, 0.7);
  bird(ctx, 360, 92, 0.8);
  bird(ctx, 150, 116, 0.65);

  // bunting strung across the market
  ctx.beginPath();
  ctx.moveTo(0, 108);
  ctx.quadraticCurveTo(320, 168, 640, 108);
  ctx.strokeStyle = '#8a5a33';
  ctx.lineWidth = 3;
  ctx.stroke();
  const buntCols = ['#ef476f', '#ffd23f', '#06d6a0', '#4cc9f0', '#ff8c42', '#b388ff', '#ef476f', '#ffd23f', '#06d6a0'];
  buntCols.forEach((c, i) => {
    const x = 52 + i * 67;
    const y = 118 + Math.sin((i / (buntCols.length - 1)) * Math.PI) * 26;
    const col = diff.has('bunting') && i === 4 ? '#f1e3c8' : c;
    tri(ctx, x - 17, y, x + 17, y, x, y + 34, col);
  });

  // cobbled ground
  box(ctx, 0, 396, 640, 84, '#e8b07d');
  box(ctx, 0, 396, 640, 10, '#d99a5b');
  for (let i = 0; i < 12; i++) {
    ellipse(ctx, 30 + i * 54, 430 + (i % 2) * 26, 22, 8, 'rgba(160,100,50,0.35)');
  }

  // left stall: sign, striped awning, apple crates
  roundBox(ctx, 84, 150, 152, 40, 10, '#8a5a33');
  text(ctx, diff.has('sign') ? 'SWEET!' : 'FRESH!', 160, 171, 27, '#ffe66d');
  const awning = diff.has('awning') ? '#12b5a5' : '#ef476f';
  for (let i = 0; i < 6; i++) {
    const x = 52 + i * 36;
    ctx.beginPath();
    ctx.moveTo(x, 196);
    ctx.lineTo(x + 36, 196);
    ctx.lineTo(x + 30, 238);
    ctx.lineTo(x + 6, 238);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? awning : '#ffffff';
    ctx.fill();
    circle(ctx, x + 18, 238, 11, i % 2 === 0 ? awning : '#ffffff');
  }
  box(ctx, 66, 238, 10, 162, '#7a4a2b');
  box(ctx, 244, 238, 10, 162, '#7a4a2b');
  roundBox(ctx, 56, 316, 208, 26, 8, '#a9713f');
  box(ctx, 66, 342, 188, 58, '#8a5a33');
  // apple crate on the counter
  roundBox(ctx, 76, 282, 96, 38, 6, '#c98a4b');
  const apple = diff.has('apples') ? '#ffd23f' : '#ef476f';
  [[94, 282], [120, 274], [146, 282], [107, 264], [134, 264]].forEach(([ax, ay]) => {
    circle(ctx, ax, ay, 13, apple);
    line(ctx, ax, ay - 12, ax + 3, ay - 20, '#7a4a2b', 3);
    ellipse(ctx, ax + 9, ay - 16, 8, 4, '#43b06a', -0.5);
  });
  // bread loaves beside the crate
  [[196, 300], [228, 300], [212, 282]].forEach(([bx, by]) => {
    ellipse(ctx, bx, by, 20, 13, '#e0a458');
    line(ctx, bx - 8, by - 6, bx - 2, by - 1, '#b97c33', 3);
    line(ctx, bx + 2, by - 7, bx + 8, by - 2, '#b97c33', 3);
  });

  // right stall: purple awning, pumpkins and jars
  for (let i = 0; i < 6; i++) {
    const x = 376 + i * 36;
    ctx.beginPath();
    ctx.moveTo(x, 196);
    ctx.lineTo(x + 36, 196);
    ctx.lineTo(x + 30, 238);
    ctx.lineTo(x + 6, 238);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? '#7b2ff7' : '#ffffff';
    ctx.fill();
    circle(ctx, x + 18, 238, 11, i % 2 === 0 ? '#7b2ff7' : '#ffffff');
  }
  box(ctx, 390, 238, 10, 162, '#7a4a2b');
  box(ctx, 568, 238, 10, 162, '#7a4a2b');
  roundBox(ctx, 380, 316, 208, 26, 8, '#a9713f');
  box(ctx, 390, 342, 188, 58, '#8a5a33');
  const pumpkin = (x, y, s) => {
    ellipse(ctx, x, y, 24 * s, 19 * s, '#ff8c42');
    ellipse(ctx, x, y, 13 * s, 19 * s, '#f47b20');
    box(ctx, x - 3 * s, y - 26 * s, 6 * s, 9 * s, '#2e8b57');
    circle(ctx, x - 8 * s, y - 3 * s, 2.6 * s, '#7a3c08');
    circle(ctx, x + 8 * s, y - 3 * s, 2.6 * s, '#7a3c08');
  };
  pumpkin(424, 296, 1);
  pumpkin(478, 300, 0.85);
  if (!diff.has('pumpkins')) pumpkin(528, 294, 1.05);
  // jam jars
  [[420, 368, '#ef476f'], [458, 368, '#ffd23f'], [496, 368, '#b388ff'], [534, 368, '#06d6a0']].forEach(([jx, jy, c]) => {
    roundBox(ctx, jx - 13, jy - 18, 26, 36, 6, c);
    box(ctx, jx - 14, jy - 24, 28, 8, '#8a5a33');
    circle(ctx, jx - 5, jy - 6, 4, 'rgba(255,255,255,0.7)');
  });

  // lamp post between the stalls
  line(ctx, 320, 252, 320, 400, '#33475b', 7);
  roundBox(ctx, 300, 206, 40, 46, 10, '#33475b');
  circle(ctx, 320, 229, 15, diff.has('lamp') ? '#5b6b7a' : '#ffe66d');
  if (!diff.has('lamp')) ring(ctx, 320, 229, 24, 'rgba(255,214,64,0.55)', 6);
  tri(ctx, 320, 188, 294, 210, 346, 210, '#33475b');
  ellipse(ctx, 320, 404, 26, 7, '#33475b');

  // balloon bunch tied to the right stall
  line(ctx, 592, 238, 584, 176, '#8a5a33', 2.5);
  line(ctx, 592, 238, 612, 168, '#8a5a33', 2.5);
  ellipse(ctx, 582, 152, 21, 26, '#ef476f');
  ellipse(ctx, 614, 144, 21, 26, '#4cc9f0');
  if (!diff.has('balloon')) {
    line(ctx, 592, 238, 598, 196, '#8a5a33', 2.5);
    ellipse(ctx, 599, 172, 20, 25, '#ffd23f');
  }
  circle(ctx, 574, 142, 5, 'rgba(255,255,255,0.75)');

  // market cat watching from the cobbles
  ellipse(ctx, 320, 440, 30, 20, '#f4a261');
  circle(ctx, 320, 414, 19, '#f4a261');
  tri(ctx, 306, 402, 302, 384, 318, 396, '#f4a261');
  tri(ctx, 334, 402, 338, 384, 322, 396, '#f4a261');
  circle(ctx, 313, 412, 3, '#33475b');
  circle(ctx, 327, 412, 3, '#33475b');
  ctx.beginPath();
  ctx.arc(320, 420, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#33475b';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(352, 438, 18, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = '#f4a261';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function paintRocket(ctx, diff) {
  skyGradient(ctx, 640, 480, '#1b2a6b', '#4a3aff');
  // starfield
  const stars = [[40, 40], [180, 30], [260, 80], [420, 36], [560, 120], [600, 40], [90, 180], [300, 150], [620, 210], [30, 280], [540, 250]];
  stars.forEach(([sx, sy], i) => star(ctx, sx, sy, i % 3 === 0 ? 7 : 5, '#ffffff'));
  if (!diff.has('bigstar')) star(ctx, 338, 58, 17, '#ffd23f');

  // ringed planet, top left
  const planet = diff.has('planet') ? '#06d6a0' : '#ff8fab';
  circle(ctx, 112, 104, 46, planet);
  ellipse(ctx, 94, 88, 16, 10, 'rgba(255,255,255,0.45)', -0.4);
  circle(ctx, 128, 122, 9, 'rgba(0,0,0,0.14)');
  circle(ctx, 96, 126, 6, 'rgba(0,0,0,0.14)');
  ctx.save();
  ctx.translate(112, 104);
  ctx.rotate(-0.32);
  ctx.beginPath();
  ctx.ellipse(0, 0, 78, 20, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd23f';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.restore();
  circle(ctx, 96, 98, 3.6, '#5b2340');
  circle(ctx, 126, 98, 3.6, '#5b2340');
  ctx.beginPath();
  ctx.arc(111, 108, 11, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#5b2340';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // comet streaking top right
  if (!diff.has('comet')) {
    circle(ctx, 516, 78, 15, '#aef3ff');
    circle(ctx, 510, 72, 5, '#ffffff');
    for (let i = 0; i < 4; i++) {
      line(ctx, 528 + i * 4, 66 + i * 9, 596 + i * 6, 34 + i * 10, 'rgba(140,230,255,0.8)', 5 - i);
    }
  }

  // moon surface
  ellipse(ctx, 320, 560, 520, 190, '#cfd8e3');
  ellipse(ctx, 320, 548, 520, 190, '#e6edf5');
  ellipse(ctx, 90, 440, 44, 13, '#b9c6d4');
  ellipse(ctx, 250, 462, 30, 9, '#b9c6d4');
  if (!diff.has('crater')) {
    ellipse(ctx, 556, 446, 48, 15, '#aebfd0');
    ellipse(ctx, 556, 443, 36, 10, '#93a9bd');
  }

  // rocket, centre left
  const stripe = diff.has('rocket') ? '#06d6a0' : '#ef476f';
  ellipse(ctx, 196, 268, 52, 104, '#ffffff');
  tri(ctx, 196, 128, 158, 196, 234, 196, stripe);
  box(ctx, 144, 300, 104, 22, stripe);
  circle(ctx, 196, 238, 27, '#4cc9f0');
  ring(ctx, 196, 238, 27, '#33475b', 6);
  circle(ctx, 186, 228, 8, 'rgba(255,255,255,0.85)');
  tri(ctx, 148, 300, 104, 384, 152, 372, stripe);
  tri(ctx, 244, 300, 288, 384, 240, 372, stripe);
  roundBox(ctx, 172, 360, 48, 26, 8, '#33475b');
  tri(ctx, 196, 438, 172, 388, 220, 388, '#ffd23f');
  tri(ctx, 196, 416, 182, 388, 210, 388, '#ff8c42');
  star(ctx, 196, 336, 12, '#ffd23f');

  // astronaut with a flag
  circle(ctx, 404, 300, 30, '#ffffff');
  circle(ctx, 404, 302, 21, '#ffd6a5');
  circle(ctx, 397, 300, 3.2, '#33475b');
  circle(ctx, 411, 300, 3.2, '#33475b');
  ctx.beginPath();
  ctx.arc(404, 308, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#33475b';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.stroke();
  ring(ctx, 404, 300, 30, '#b9c6d4', 5);
  roundBox(ctx, 376, 330, 56, 62, 16, '#ffffff');
  roundBox(ctx, 390, 344, 28, 24, 6, '#ef476f');
  circle(ctx, 398, 352, 4, '#ffd23f');
  circle(ctx, 410, 352, 4, '#06d6a0');
  line(ctx, 380, 344, 348, 376, '#ffffff', 15);
  line(ctx, 428, 344, 458, 318, '#ffffff', 15);
  roundBox(ctx, 382, 390, 18, 34, 8, '#ffffff');
  roundBox(ctx, 408, 390, 18, 34, 8, '#ffffff');
  ellipse(ctx, 390, 428, 15, 7, '#ef476f');
  ellipse(ctx, 418, 428, 15, 7, '#ef476f');
  flag(ctx, 462, 252, 52, 28, diff.has('flag') ? '#06d6a0' : '#ffd23f');
  star(ctx, 480, 266, 8, '#ef476f');

  // picnic blanket with a birthday cake
  ctx.beginPath();
  ctx.moveTo(452, 452);
  ctx.lineTo(624, 452);
  ctx.lineTo(600, 408);
  ctx.lineTo(476, 408);
  ctx.closePath();
  ctx.fillStyle = '#ef476f';
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    line(ctx, 486 + i * 38, 410, 472 + i * 40, 450, 'rgba(255,255,255,0.65)', 7);
  }
  roundBox(ctx, 508, 372, 66, 34, 8, '#ff8fab');
  roundBox(ctx, 518, 348, 46, 28, 8, '#ffffff');
  const candles = diff.has('cake') ? 2 : 3;
  for (let i = 0; i < candles; i++) {
    const cx = 528 + i * 14;
    box(ctx, cx - 2.5, 326, 5, 22, '#4cc9f0');
    ellipse(ctx, cx, 318, 5, 8, '#ffd23f');
    ellipse(ctx, cx, 320, 2.4, 4, '#ff8c42');
  }
  circle(ctx, 524, 390, 5, '#ffffff');
  circle(ctx, 542, 390, 5, '#ffffff');
  circle(ctx, 560, 390, 5, '#ffffff');
  // little alien guest waving from the blanket
  circle(ctx, 486, 386, 15, '#7bf1a8');
  ellipse(ctx, 480, 384, 4.4, 6.4, '#17301f');
  ellipse(ctx, 493, 384, 4.4, 6.4, '#17301f');
  line(ctx, 486, 372, 478, 356, '#7bf1a8', 3.4);
  circle(ctx, 477, 353, 5, '#ffd23f');
  line(ctx, 498, 394, 514, 378, '#7bf1a8', 7);
}
