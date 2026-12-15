// Scenes 1-2: Sunny Harbor and Bloom Garden.
// paint(ctx, diff) draws the plain picture when diff is an empty set, and the
// altered twin when diff holds the scene's difference ids.

import { circle, ring, box, roundBox, tri, line, ellipse, skyGradient, cloud, sun, bird, roundTree, flower, flag } from './paint-kit.js';

export function paintHarbor(ctx, diff) {
  skyGradient(ctx, 640, 480, '#7fd4ff', '#dff6ff');
  sun(ctx, 556, 72, 34, diff.has('sun') ? '#ff8c42' : '#ffd23f', diff.has('sun') ? '#ff6b9d' : '#ffb703');
  cloud(ctx, 150, 66, 1);
  if (!diff.has('cloud')) cloud(ctx, 330, 48, 0.8);
  cloud(ctx, 452, 120, 0.62);
  bird(ctx, 250, 118, 1);
  bird(ctx, 300, 96, 0.8);
  if (!diff.has('gull')) bird(ctx, 428, 84, 0.9);

  // distant hills + sea
  ellipse(ctx, 90, 318, 220, 62, '#8fd6a0');
  ellipse(ctx, 560, 322, 240, 58, '#7cc98f');
  box(ctx, 0, 318, 640, 162, '#1b9bd8');
  box(ctx, 0, 318, 640, 12, '#57c4ec');
  for (let i = 0; i < 9; i++) {
    const wx = 36 + i * 72;
    const wy = 356 + (i % 3) * 34;
    ctx.beginPath();
    ctx.arc(wx, wy, 17, Math.PI * 1.05, Math.PI * 1.95);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // lighthouse on its rock
  ellipse(ctx, 96, 348, 74, 30, '#9aa7b4');
  ellipse(ctx, 96, 338, 56, 24, '#b7c3cf');
  const stripe = diff.has('lighthouse') ? '#12b5a5' : '#ef476f';
  for (let i = 0; i < 4; i++) {
    const wTop = 30 - i * 3;
    const wBot = 33 - i * 3;
    const yTop = 196 + i * 34;
    ctx.beginPath();
    ctx.moveTo(96 - wBot, yTop + 34);
    ctx.lineTo(96 - wTop, yTop);
    ctx.lineTo(96 + wTop, yTop);
    ctx.lineTo(96 + wBot, yTop + 34);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? stripe : '#ffffff';
    ctx.fill();
  }
  roundBox(ctx, 72, 168, 48, 30, 6, '#33475b');
  circle(ctx, 96, 183, 10, '#ffe66d');
  tri(ctx, 96, 140, 66, 170, 126, 170, '#33475b');
  roundBox(ctx, 86, 286, 20, 34, 8, '#33475b');

  // sailboat centre
  line(ctx, 318, 268, 318, 372, '#7a4a2b', 6);
  tri(ctx, 324, 274, 324, 360, 392, 360, diff.has('sail') ? '#ff8fab' : '#ffffff');
  tri(ctx, 312, 286, 312, 360, 258, 360, '#ffe66d');
  ctx.beginPath();
  ctx.moveTo(238, 372);
  ctx.lineTo(404, 372);
  ctx.lineTo(378, 408);
  ctx.lineTo(264, 408);
  ctx.closePath();
  ctx.fillStyle = '#e4572e';
  ctx.fill();
  box(ctx, 238, 372, 166, 9, '#b23a1d');
  circle(ctx, 292, 390, 8, '#ffffff');
  circle(ctx, 322, 390, 8, '#ffffff');
  circle(ctx, 352, 390, 8, '#ffffff');

  // little fishing boat right, with its mast flag
  line(ctx, 512, 300, 512, 386, '#7a4a2b', 5);
  if (!diff.has('flag')) flag(ctx, 512, 296, 40, 20, '#06d6a0');
  ctx.beginPath();
  ctx.moveTo(452, 388);
  ctx.lineTo(580, 388);
  ctx.lineTo(556, 418);
  ctx.lineTo(476, 418);
  ctx.closePath();
  ctx.fillStyle = '#118ab2';
  ctx.fill();
  circle(ctx, 492, 368, 13, '#ffd6a5');
  roundBox(ctx, 478, 378, 28, 16, 6, '#ef476f');
  tri(ctx, 492, 348, 472, 364, 512, 364, '#ffd23f');

  // buoy left of the sailboat
  const buoy = diff.has('buoy') ? '#06d6a0' : '#ef476f';
  tri(ctx, 176, 398, 158, 436, 194, 436, buoy);
  box(ctx, 162, 418, 28, 8, '#ffffff');
  circle(ctx, 176, 394, 7, buoy);
  ellipse(ctx, 176, 444, 30, 7, 'rgba(255,255,255,0.55)');
}

export function paintGarden(ctx, diff) {
  skyGradient(ctx, 640, 480, '#8fe3ff', '#eaffea');
  sun(ctx, 74, 70, 32, '#ffd23f', '#ffb703');
  cloud(ctx, 250, 58, 0.9);
  cloud(ctx, 500, 84, 1.05);
  bird(ctx, 392, 130, 0.85);

  // rolling lawn
  ellipse(ctx, 120, 520, 420, 190, '#5ec96e');
  ellipse(ctx, 540, 530, 430, 200, '#4cb85e');
  box(ctx, 0, 404, 640, 76, '#57c465');

  // picket fence
  for (let i = 0; i < 13; i++) {
    const x = 14 + i * 50;
    if (diff.has('picket') && i === 8) continue;
    roundBox(ctx, x, 252, 22, 92, 8, '#ffffff');
    tri(ctx, x, 258, x + 22, 258, x + 11, 238, '#ffffff');
  }
  box(ctx, 0, 282, 640, 10, '#e8eef2');
  box(ctx, 0, 318, 640, 10, '#e8eef2');

  // apple tree
  roundTree(ctx, 118, 356, 1.15, '#3fae5f');
  const apples = [[84, 232], [128, 208], [162, 248], [104, 272], [148, 286]];
  apples.forEach(([ax, ay], i) => {
    if (diff.has('apples') && i >= 3) return;
    circle(ctx, ax, ay, 10, '#ef476f');
    line(ctx, ax, ay - 9, ax + 3, ay - 16, '#7a4a2b', 3);
  });

  // sunflower pair right
  const sunflower = (x, y, s, centre) => {
    line(ctx, x, y, x, y - 92 * s, '#2e8b57', 6 * s);
    ellipse(ctx, x + 20 * s, y - 44 * s, 20 * s, 8 * s, '#43b06a', -0.5);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 30 * s, y - 108 * s + Math.sin(a) * 30 * s, 15 * s, 8 * s, '#ffd23f', a);
    }
    circle(ctx, x, y - 108 * s, 24 * s, centre);
    circle(ctx, x - 8 * s, y - 112 * s, 3 * s, '#4a2f16');
    circle(ctx, x + 8 * s, y - 112 * s, 3 * s, '#4a2f16');
  };
  sunflower(548, 420, 1, diff.has('sunflower') ? '#e4572e' : '#8a5a33');
  sunflower(468, 438, 0.72, '#8a5a33');

  // tulip row
  const tulips = ['#ef476f', '#ff8fab', '#ffd23f', '#b388ff', '#ff8c42', '#ef476f'];
  tulips.forEach((c, i) => {
    const x = 196 + i * 44;
    const col = diff.has('tulip') && i === 2 ? '#4cc9f0' : c;
    line(ctx, x, 452, x, 416, '#2e8b57', 4);
    ellipse(ctx, x, 404, 13, 17, col);
    tri(ctx, x - 13, 400, x - 4, 382, x, 400, col);
    tri(ctx, x + 13, 400, x + 4, 382, x, 400, col);
  });

  // watering can
  const can = diff.has('can') ? '#b388ff' : '#118ab2';
  roundBox(ctx, 300, 330, 62, 48, 10, can);
  tri(ctx, 300, 344, 262, 318, 300, 366, can);
  circle(ctx, 258, 314, 10, can);
  ctx.beginPath();
  ctx.arc(362, 354, 20, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = can;
  ctx.lineWidth = 9;
  ctx.stroke();
  ring(ctx, 331, 354, 13, '#ffffff', 4);

  // butterflies + bee
  const butterfly = (x, y, c) => {
    ellipse(ctx, x - 13, y - 6, 14, 9, c, -0.6);
    ellipse(ctx, x + 13, y - 6, 14, 9, c, 0.6);
    ellipse(ctx, x - 11, y + 8, 11, 7, c, 0.6);
    ellipse(ctx, x + 11, y + 8, 11, 7, c, -0.6);
    ellipse(ctx, x, y, 4, 13, '#33475b');
  };
  butterfly(268, 168, '#ff8fab');
  if (!diff.has('butterfly')) butterfly(430, 150, '#4cc9f0');
  const bee = (x, y) => {
    ellipse(ctx, x, y, 17, 12, '#ffd23f');
    box(ctx, x - 8, y - 11, 6, 22, '#33475b');
    box(ctx, x + 3, y - 11, 6, 22, '#33475b');
    ellipse(ctx, x - 2, y - 17, 12, 7, 'rgba(255,255,255,0.85)', -0.4);
    circle(ctx, x + 15, y - 2, 2.6, '#33475b');
  };
  bee(196, 300);
  if (!diff.has('bee')) bee(402, 262);

  // small flowers sprinkled on the lawn
  flower(ctx, 60, 452, 0.8, '#ff8fab');
  flower(ctx, 120, 466, 0.65, '#ffffff');
  flower(ctx, 596, 462, 0.75, '#b388ff');
  flower(ctx, 420, 466, 0.6, '#ffd23f');
}
