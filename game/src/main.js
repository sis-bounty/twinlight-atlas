// Twinlight Atlas — a spot-the-difference hunt across eight bright scenes.
// Click a difference on either panel (or move the reticle with the arrow keys
// and press Enter). Find all seven before the clock runs out.

import { SCENES, SCENE_W, SCENE_H, TOTAL_DIFFS } from './scenes.js';
import { playFound, playWrong, playHint, playWin, playTick, toggleMute, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('panel-left');
const rightCanvas = $('panel-right');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  sceneScore: 0,
  mistakes: 0,
  hintsLeft: 3,
  timeLeft: SCENES[0].seconds,
  playing: false,
  finished: false,
  combo: 0,
  lastFindAt: 0,
  hint: null,
  wrongMark: null,
  foundFx: [],
  confetti: [],
  reticle: { panel: 0, x: SCENE_W / 2, y: SCENE_H / 2, visible: false },
  completed: new Set(),
  stars: {},
  message: '',
  messageUntil: 0,
};

function scene() {
  return SCENES[state.sceneIndex];
}

function remaining() {
  return scene().diffs.length - state.found.size;
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function say(msg, ms = 2600) {
  state.message = msg;
  state.messageUntil = performance.now() + ms;
  $('message').textContent = msg;
}

function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.timeLeft = scene().seconds;
  state.playing = true;
  state.finished = false;
  state.combo = 0;
  state.hint = null;
  state.wrongMark = null;
  state.foundFx = [];
  state.confetti = [];
  state.sceneScore = 0;
  if (!keepScore) state.score = 0;
  $('overlay').classList.add('hidden');
  say(`${scene().name} — find ${scene().diffs.length} differences!`);
  syncHud();
}

function starsFor() {
  if (state.mistakes === 0 && state.hintsLeft === 3) return 3;
  if (state.mistakes <= 2 && state.hintsLeft >= 1) return 2;
  return 1;
}

function finishScene(won) {
  state.playing = false;
  state.finished = true;
  const ov = $('overlay');
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    state.sceneScore += bonus;
    state.completed.add(scene().id);
    state.stars[scene().id] = Math.max(state.stars[scene().id] || 0, starsFor());
    playWin();
    burstConfetti();
    const allDone = state.completed.size === SCENES.length;
    $('overlay-title').textContent = allDone ? 'ATLAS COMPLETE!' : 'SCENE COMPLETE!';
    $('overlay-body').innerHTML =
      `${'★'.repeat(starsFor())}${'☆'.repeat(3 - starsFor())}<br>` +
      `Time bonus +${bonus} · Scene score ${state.sceneScore}<br>` +
      (allDone
        ? `You found all ${TOTAL_DIFFS} differences. Total score <b>${state.score}</b>`
        : `${state.completed.size} of ${SCENES.length} scenes done · Total score <b>${state.score}</b>`);
    $('overlay-next').textContent = allDone ? 'Play again' : 'Next scene ▶';
  } else {
    $('overlay-title').textContent = 'TIME UP!';
    $('overlay-body').innerHTML =
      `You found ${state.found.size} of ${scene().diffs.length} in ${scene().name}.<br>` +
      `The unfound ones are ringed in blue — study them, then retry!`;
    $('overlay-next').textContent = 'Retry scene ↻';
    state.hint = null;
  }
  ov.classList.remove('hidden');
  syncHud();
}

function burstConfetti() {
  const cols = ['#ef476f', '#ffd23f', '#06d6a0', '#4cc9f0', '#ff8c42', '#b388ff'];
  for (let i = 0; i < 130; i++) {
    state.confetti.push({
      panel: i % 2,
      x: Math.random() * SCENE_W,
      y: -20 - Math.random() * 160,
      vx: (Math.random() - 0.5) * 60,
      vy: 90 + Math.random() * 130,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      col: cols[i % cols.length],
    });
  }
}

function markAt(panel, x, y) {
  if (!state.playing) return;
  const hit = scene().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  const now = performance.now();
  if (hit) {
    state.found.add(hit.id);
    state.combo = now - state.lastFindAt < 6000 ? state.combo + 1 : 0;
    state.lastFindAt = now;
    const gain = 100 + state.combo * 25;
    state.score += gain;
    state.sceneScore += gain;
    state.foundFx.push({ x: hit.x, y: hit.y, r: hit.r, at: now });
    if (state.hint && state.hint.id === hit.id) state.hint = null;
    playFound(state.combo);
    say(remaining() > 0 ? `✔ ${hit.label}  (+${gain})` : `✔ ${hit.label}  (+${gain})`);
    if (remaining() === 0) finishScene(true);
  } else {
    const already = scene().diffs.some(
      (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
    );
    if (already) {
      say('Already found that one!');
      return;
    }
    state.mistakes += 1;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMark = { panel, x, y, at: now };
    playWrong();
    say('✘ Not there — minus 5 seconds!');
    if (state.timeLeft <= 0) finishScene(false);
  }
  syncHud();
}

function useHint() {
  if (!state.playing || state.hintsLeft <= 0) {
    if (state.playing) say('No hints left in this scene!');
    return;
  }
  const unfound = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hint = { id: pick.id, x: pick.x, y: pick.y, r: pick.r, until: performance.now() + 3200 };
  playHint();
  say('💡 Hint: watch the pulsing ring (−50)');
  syncHud();
}

function syncHud() {
  $('scene-name').textContent = `${state.sceneIndex + 1}/${SCENES.length} · ${scene().name}`;
  $('scene-tag').textContent = scene().tagline;
  $('counter').textContent = remaining();
  $('counter-label').textContent = remaining() === 1 ? 'difference left' : 'differences left';
  $('timer').textContent = fmtTime(state.timeLeft);
  $('timer').classList.toggle('danger', state.timeLeft <= 30 && state.playing);
  $('score').textContent = state.score;
  $('hints').textContent = '💡'.repeat(state.hintsLeft) || '—';
  $('pips').innerHTML = scene().diffs
    .map((d) => `<span class="pip${state.found.has(d.id) ? ' on' : ''}"></span>`)
    .join('');
  $('scene-dots').innerHTML = SCENES.map((s, i) => {
    const cls = ['dot', i === state.sceneIndex ? 'active' : '', state.completed.has(s.id) ? 'done' : ''].join(' ');
    return `<button class="${cls}" data-scene="${i}" title="${s.name}">${state.completed.has(s.id) ? '★' : i + 1}</button>`;
  }).join('');
  document.querySelectorAll('#scene-dots .dot').forEach((b) => {
    b.addEventListener('click', () => startScene(Number(b.dataset.scene)));
  });
}

// ---------- rendering ----------

function drawMarker(ctx, d, now) {
  const fx = state.foundFx.find((f) => f.x === d.x && f.y === d.y);
  const age = fx ? (now - fx.at) / 450 : 1;
  const pop = age < 1 ? 1 + Math.sin(age * Math.PI) * 0.35 : 1;
  const r = Math.max(30, d.r * 0.82) * pop;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#06d6a0';
  ctx.lineWidth = 5.5;
  ctx.stroke();
  // check badge
  const bx = d.x + r * 0.72;
  const by = d.y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#06d6a0';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 7, by);
  ctx.lineTo(bx - 2, by + 6);
  ctx.lineTo(bx + 8, by - 6);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function drawPanel(canvas, panel, now) {
  const ctx = canvas.getContext('2d');
  const diffSet = panel === 1 ? new Set(scene().diffs.map((d) => d.id)) : new Set();
  scene().paint(ctx, diffSet);

  // hint pulse on both panels
  if (state.hint && now < state.hint.until) {
    const t = (now % 900) / 900;
    for (const [r, a] of [[state.hint.r * (0.7 + t * 0.6), 1 - t], [state.hint.r * 0.85, 0.95]]) {
      ctx.beginPath();
      ctx.arc(state.hint.x, state.hint.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,183,3,${a})`;
      ctx.lineWidth = 6;
      ctx.stroke();
    }
  }

  // found markers on both panels
  for (const d of scene().diffs) {
    if (state.found.has(d.id)) drawMarker(ctx, d, now);
  }

  // reveal unfound after time up
  if (state.finished && remaining() > 0) {
    for (const d of scene().diffs) {
      if (state.found.has(d.id)) continue;
      ctx.beginPath();
      ctx.arc(d.x, d.y, Math.max(30, d.r * 0.82), 0, Math.PI * 2);
      ctx.strokeStyle = '#118ab2';
      ctx.lineWidth = 5;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // wrong-click X
  if (state.wrongMark && state.wrongMark.panel === panel && now - state.wrongMark.at < 650) {
    const { x, y } = state.wrongMark;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    for (const [x1, y1, x2, y2] of [[x - 16, y - 16, x + 16, y + 16], [x + 16, y - 16, x - 16, y + 16]]) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.strokeStyle = '#ef476f';
    ctx.lineWidth = 6.5;
    for (const [x1, y1, x2, y2] of [[x - 16, y - 16, x + 16, y + 16], [x + 16, y - 16, x - 16, y + 16]]) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
  }

  // keyboard reticle
  if (state.reticle.visible && state.reticle.panel === panel && state.playing) {
    const { x, y } = state.reticle;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = '#7b2ff7';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#7b2ff7';
    ctx.fill();
  }

  // confetti
  for (const c of state.confetti) {
    if (c.panel !== panel) continue;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.fillStyle = c.col;
    ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
    ctx.restore();
  }
}

let lastFrame = performance.now();
let lastWholeSecond = -1;
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !shot) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      $('timer').textContent = fmtTime(state.timeLeft);
      $('timer').classList.toggle('danger', state.timeLeft <= 30);
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishScene(false);
    }
  }
  for (const c of state.confetti) {
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.rot += dt * 4;
  }
  state.confetti = state.confetti.filter((c) => c.y < SCENE_H + 30);
  if (state.message && now > state.messageUntil && !shot) {
    state.message = '';
    $('message').textContent = state.playing ? 'Click a difference on either picture!' : '';
  }
  drawPanel(leftCanvas, 0, now);
  drawPanel(rightCanvas, 1, now);
  requestAnimationFrame(frame);
}

// ---------- input ----------

function canvasPoint(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((ev.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

[leftCanvas, rightCanvas].forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (ev) => {
    const p = canvasPoint(canvas, ev);
    state.reticle = { panel, x: p.x, y: p.y, visible: false };
    markAt(panel, p.x, p.y);
  });
});

$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => startScene(state.sceneIndex));
$('btn-next').addEventListener('click', () => startScene((state.sceneIndex + 1) % SCENES.length));
$('btn-sound').addEventListener('click', () => {
  $('btn-sound').textContent = toggleMute() ? '🔇 Sound off' : '🔊 Sound on';
});
$('overlay-next').addEventListener('click', () => {
  if (state.completed.size === SCENES.length && remaining() === 0) {
    state.completed.clear();
    state.stars = {};
    startScene(0, false);
  } else if (remaining() === 0) {
    startScene((state.sceneIndex + 1) % SCENES.length);
  } else {
    startScene(state.sceneIndex);
  }
});
$('overlay-replay').addEventListener('click', () => startScene(state.sceneIndex));

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  const step = ev.shiftKey ? 42 : 16;
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
  if (k === 'arrowleft') { state.reticle.x = Math.max(0, state.reticle.x - step); state.reticle.visible = true; }
  else if (k === 'arrowright') { state.reticle.x = Math.min(SCENE_W, state.reticle.x + step); state.reticle.visible = true; }
  else if (k === 'arrowup') { state.reticle.y = Math.max(0, state.reticle.y - step); state.reticle.visible = true; }
  else if (k === 'arrowdown') { state.reticle.y = Math.min(SCENE_H, state.reticle.y + step); state.reticle.visible = true; }
  else if (k === 'a') { state.reticle.panel = 0; state.reticle.visible = true; }
  else if (k === 'd') { state.reticle.panel = 1; state.reticle.visible = true; }
  else if (k === 'enter' || k === ' ') {
    if (state.finished) $('overlay-next').click();
    else markAt(state.reticle.panel, state.reticle.x, state.reticle.y);
  }
  else if (k === 'h') useHint();
  else if (k === 'r') startScene(state.sceneIndex);
  else if (k === 'n') startScene((state.sceneIndex + 1) % SCENES.length);
  else if (k >= '1' && k <= '8') startScene(Number(k) - 1);
  else if (k === 'm') $('btn-sound').click();
});

// ---------- screenshot staging (?shot=...) ----------
// Stages a real mid-game state so screenshots show markers, unfound
// differences and the counter exactly as a player sees them.

function stageShot() {
  const stage = (sceneIdx, foundIds, opts = {}) => {
    startScene(sceneIdx, false);
    for (const id of foundIds) {
      const d = scene().diffs.find((x) => x.id === id);
      state.found.add(id);
      state.foundFx.push({ x: d.x, y: d.y, r: d.r, at: 0 });
    }
    state.score = opts.score ?? foundIds.length * 125;
    state.sceneScore = state.score;
    state.timeLeft = opts.time ?? 161;
    state.hintsLeft = opts.hints ?? 2;
    if (opts.hintId) {
      const d = scene().diffs.find((x) => x.id === opts.hintId);
      state.hint = { id: d.id, x: d.x, y: d.y, r: d.r, until: Number.MAX_SAFE_INTEGER };
    }
    if (opts.reticle) state.reticle = { ...opts.reticle, visible: true };
    say(opts.message || 'Click a difference on either picture!', Number.MAX_SAFE_INTEGER);
    syncHud();
  };
  if (shot === 'cover') {
    stage(0, ['sun', 'lighthouse', 'sail'], { score: 375, time: 161, message: '✔ The big sail turned pink  (+150)' });
  } else if (shot === 'garden') {
    stage(1, ['sunflower', 'can'], { score: 250, time: 138, hintId: 'butterfly', message: '💡 Hint: watch the pulsing ring (−50)' });
  } else if (shot === 'festival') {
    stage(3, ['moon', 'tent', 'cabin', 'popcorn'], { score: 575, time: 104, hints: 3, message: '✔ The popcorn cart changed stripes  (+175)' });
  } else if (shot === 'reef') {
    stage(4, ['turtle', 'chest', 'fish'], { score: 425, time: 187, reticle: { panel: 1, x: 452, y: 440 }, message: '✔ The treasure chest opened  (+150)' });
  } else if (shot === 'market') {
    stage(6, ['awning', 'apples', 'pumpkins'], { score: 425, time: 173, message: '✔ A pumpkin was sold  (+150)' });
  } else if (shot === 'rocket') {
    stage(7, ['planet', 'rocket', 'cake'], { score: 425, time: 199, message: '✔ A candle was blown out  (+150)' });
  }
}

if (shot) stageShot();
else startScene(0, false);
syncHud();
requestAnimationFrame(frame);

// exposed for automated play-testing
window.__twinlight = { state, SCENES, startScene, markAt, useHint, remaining };
