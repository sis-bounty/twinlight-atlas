// Scenes 5-6: Coral Reef and Snowy Village.

import { circle, ring, box, roundBox, tri, line, ellipse, skyGradient, cloud, pineTree, star } from './paint-kit.js';

export function paintReef(ctx, diff) {
  skyGradient(ctx, 640, 480, '#0e7fc4', '#63d2f2');
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(70 + i * 130, 0);
    ctx.lineTo(120 + i * 130, 0);
    ctx.lineTo(80 + i * 130, 300);
    ctx.lineTo(30 + i * 130, 300);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fill();
  }
  ellipse(ctx, 320, 512, 470, 96, '#ffe3a3');
  ellipse(ctx, 120, 470, 180, 42, '#ffd98a');
  ellipse(ctx, 540, 476, 200, 44, '#ffd98a');

  // seaweed
  const weed = (x, h, c) => {
    ctx.beginPath();
    ctx.moveTo(x, 452);
    ctx.quadraticCurveTo(x - 16, 452 - h * 0.5, x + 4, 452 - h);
    ctx.quadraticCurveTo(x + 20, 452 - h * 0.5, x + 14, 452);
    ctx.closePath();
    ctx.fillStyle = c;
    ctx.fill();
  };
  weed(36, 150, '#1d9e75');
  weed(66, diff.has('seaweed') ? 84 : 196, '#25b883');
  weed(588, 170, '#1d9e75');
  weed(616, 128, '#25b883');

  // coral branches left
  const coral = (x, y, s, c) => {
    line(ctx, x, y, x, y - 54 * s, c, 13 * s);
    line(ctx, x, y - 30 * s, x - 30 * s, y - 62 * s, c, 10 * s);
    line(ctx, x, y - 40 * s, x + 30 * s, y - 74 * s, c, 10 * s);
    circle(ctx, x, y - 58 * s, 9 * s, c);
    circle(ctx, x - 32 * s, y - 66 * s, 8 * s, c);
    circle(ctx, x + 32 * s, y - 78 * s, 8 * s, c);
  };
  coral(128, 452, 1, '#ff8fab');
  if (!diff.has('coral')) coral(206, 458, 0.72, '#ff8c42');
  coral(516, 456, 0.85, '#b388ff');

  // turtle centre
  ellipse(ctx, 330, 210, 86, 58, '#2e9e6b');
  ellipse(ctx, 330, 204, 66, 44, '#43b06a');
  const spots = [[300, 186], [340, 176], [368, 204], [318, 222], [356, 230]];
  spots.forEach(([x, y], i) => {
    if (diff.has('turtle') && i === 2) return;
    circle(ctx, x, y, 13, '#1d7a4e');
  });
  ellipse(ctx, 252, 246, 26, 13, '#2e9e6b', 0.7);
  ellipse(ctx, 404, 252, 26, 13, '#2e9e6b', -0.7);
  circle(ctx, 428, 192, 24, '#7ed491');
  circle(ctx, 436, 186, 4, '#173f2c');
  ctx.beginPath();
  ctx.arc(438, 198, 8, 0.1 * Math.PI, 0.8 * Math.PI);
  ctx.strokeStyle = '#173f2c';
  ctx.lineWidth = 3;
  ctx.stroke();
  circle(ctx, 420, 202, 6, '#ffb3c1');

  // fish school
  const fish = (x, y, s, c, flip = 1) => {
    ellipse(ctx, x, y, 30 * s, 17 * s, c);
    tri(ctx, x - 26 * s * flip, y, x - 46 * s * flip, y - 16 * s, x - 46 * s * flip, y + 16 * s, c);
    tri(ctx, x, y - 14 * s, x + 12 * s * flip, y - 26 * s, x + 16 * s * flip, y - 12 * s, c);
    circle(ctx, x + 16 * s * flip, y - 3 * s, 3.6 * s, '#173f2c');
    ctx.beginPath();
    ctx.arc(x + 4 * s * flip, y, 13 * s, -1.1, 1.1);
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 3 * s;
    ctx.stroke();
  };
  fish(140, 120, 1, '#ffd23f');
  fish(226, 82, 0.8, diff.has('fish') ? '#06d6a0' : '#ff8c42');
  fish(520, 104, 0.95, '#4cc9f0', -1);
  fish(448, 330, 0.75, '#ff8fab', -1);
  fish(150, 300, 0.7, '#b388ff');

  // bubbles rising from the turtle
  const bubbles = [[452, 150, 9], [470, 118, 12], [458, 82, 8], [484, 52, 13]];
  bubbles.forEach(([x, y, r], i) => {
    if (diff.has('bubbles') && i >= 2) return;
    ring(ctx, x, y, r, 'rgba(255,255,255,0.9)', 3);
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  });

  // treasure chest
  roundBox(ctx, 268, 398, 104, 56, 8, '#8a5a33');
  box(ctx, 268, 422, 104, 8, '#6e4525');
  if (diff.has('chest')) {
    ctx.save();
    ctx.translate(268, 398);
    ctx.rotate(-0.62);
    roundBox(ctx, 0, -34, 104, 36, 16, '#a06a3b');
    ctx.restore();
    circle(ctx, 300, 392, 10, '#ffd23f');
    circle(ctx, 328, 386, 11, '#ffe66d');
    circle(ctx, 352, 394, 9, '#ffd23f');
  } else {
    roundBox(ctx, 268, 364, 104, 38, 16, '#a06a3b');
  }
  roundBox(ctx, 308, 398, 24, 30, 6, '#ffd23f');
  circle(ctx, 320, 410, 6, '#7a4a12');

  // starfish + shells
  star(ctx, 452, 440, 26, diff.has('starfish') ? '#4cc9f0' : '#ff8c42');
  circle(ctx, 452, 440, 5, '#ffffff');
  ellipse(ctx, 96, 448, 20, 13, '#ffb3c1');
  line(ctx, 96, 448, 82, 438, '#ef8fab', 3);
  line(ctx, 96, 448, 96, 436, '#ef8fab', 3);
  line(ctx, 96, 448, 110, 438, '#ef8fab', 3);
}

export function paintSnowy(ctx, diff) {
  skyGradient(ctx, 640, 480, '#a8d8ff', '#eef7ff');
  circle(ctx, 566, 64, 30, '#fff3b0');
  if (!diff.has('moon')) circle(ctx, 582, 56, 25, '#a8d8ff');
  cloud(ctx, 140, 56, 0.9);
  cloud(ctx, 360, 84, 0.75);
  ellipse(ctx, 110, 520, 430, 180, '#ffffff');
  ellipse(ctx, 560, 530, 440, 190, '#f2f8ff');
  box(ctx, 0, 420, 640, 60, '#ffffff');

  // cottage left
  roundBox(ctx, 66, 268, 176, 150, 8, '#ffe3b3');
  const roof = diff.has('roof') ? '#118ab2' : '#e4572e';
  tri(ctx, 154, 178, 44, 276, 264, 276, roof);
  tri(ctx, 154, 178, 44, 276, 264, 276, 'rgba(255,255,255,0.0)');
  line(ctx, 58, 266, 154, 190, '#ffffff', 13);
  line(ctx, 250, 266, 154, 190, '#ffffff', 13);
  roundBox(ctx, 206, 196, 30, 58, 5, '#9aa7b4');
  const puffs = diff.has('smoke') ? 1 : 3;
  for (let i = 0; i < puffs; i++) circle(ctx, 224 + i * 14, 176 - i * 26, 13 + i * 4, 'rgba(255,255,255,0.95)');
  roundBox(ctx, 132, 332, 46, 86, 18, '#7a4a2b');
  circle(ctx, 166, 378, 5, '#ffd23f');
  const win = (x, y, lit) => {
    roundBox(ctx, x, y, 38, 38, 6, lit ? '#ffe66d' : '#9fc6e8');
    line(ctx, x + 19, y, x + 19, y + 38, '#ffffff', 4);
    line(ctx, x, y + 19, x + 38, y + 19, '#ffffff', 4);
  };
  win(84, 296, true);
  win(192, 296, !diff.has('window'));

  // big pine with baubles and a star
  pineTree(ctx, 372, 428, 1.5, '#1d7a4e');
  [[372, 268], [340, 318], [404, 318], [322, 372], [372, 356], [422, 372]].forEach(([x, y], i) => {
    circle(ctx, x, y, 9, ['#ef476f', '#ffd23f', '#4cc9f0'][i % 3]);
  });
  if (!diff.has('treestar')) star(ctx, 372, 196, 20, '#ffd23f');
  pineTree(ctx, 292, 430, 0.85, '#2e8b57');
  pineTree(ctx, 478, 432, 0.95, '#2e8b57');

  // snowman right
  circle(ctx, 562, 398, 42, '#ffffff');
  ring(ctx, 562, 398, 42, '#d7e6f5', 3);
  circle(ctx, 562, 326, 30, '#ffffff');
  ring(ctx, 562, 326, 30, '#d7e6f5', 3);
  circle(ctx, 562, 272, 23, '#ffffff');
  ring(ctx, 562, 272, 23, '#d7e6f5', 3);
  circle(ctx, 554, 266, 3.4, '#33475b');
  circle(ctx, 570, 266, 3.4, '#33475b');
  tri(ctx, 562, 272, 562, 280, 590, 276, '#ff8c42');
  const scarf = diff.has('scarf') ? '#06d6a0' : '#ef476f';
  roundBox(ctx, 536, 288, 52, 15, 7, scarf);
  roundBox(ctx, 572, 300, 15, 40, 7, scarf);
  circle(ctx, 562, 322, 4.6, '#33475b');
  circle(ctx, 562, 342, 4.6, '#33475b');
  line(ctx, 534, 322, 498, 292, '#7a4a2b', 6);
  line(ctx, 590, 322, 622, 296, '#7a4a2b', 6);
  roundBox(ctx, 540, 236, 44, 10, 5, '#33475b');
  roundBox(ctx, 548, 208, 28, 30, 5, '#33475b');

  // sled + gifts
  const sled = diff.has('sled') ? '#b388ff' : '#e4572e';
  roundBox(ctx, 96, 446, 104, 12, 6, sled);
  line(ctx, 104, 462, 196, 462, '#7a4a2b', 6);
  line(ctx, 116, 458, 116, 462, '#7a4a2b', 5);
  line(ctx, 184, 458, 184, 462, '#7a4a2b', 5);
  ctx.beginPath();
  ctx.arc(200, 456, 10, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = '#7a4a2b';
  ctx.lineWidth = 6;
  ctx.stroke();
  roundBox(ctx, 122, 414, 34, 32, 4, '#06d6a0');
  box(ctx, 135, 414, 8, 32, '#ffd23f');
  box(ctx, 122, 426, 34, 8, '#ffd23f');
  roundBox(ctx, 162, 424, 28, 22, 4, '#ef476f');
  box(ctx, 172, 424, 7, 22, '#ffffff');

  // falling snow
  const flakes = [[40, 120], [120, 160], [220, 110], [300, 150], [430, 120], [510, 170], [600, 140], [70, 220], [470, 220], [330, 60]];
  flakes.forEach(([x, y]) => circle(ctx, x, y, 4.4, '#ffffff'));
  // warm lamplight spilling from the cottage door
  ellipse(ctx, 154, 428, 52, 10, 'rgba(255,214,120,0.55)');
}
