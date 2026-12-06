// render.js — paints the whole scene on canvas, frame by frame, with no
// image files at all: dusk sea, cottage walls, the great lamp, Maren, Wren,
// hotspot chips, the sweeping beam and the win screen.

import { CANVAS_W, CANVAS_H, FLOOR_Y, HOTSPOTS, OBJECTIVE, WIN_TITLE, WIN_TEXT } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSkyAndSea(ctx, t, lit) {
  // Dusk sky through the window, with the sea and the lighthouse tower.
  const sky = ctx.createLinearGradient(0, 70, 0, 400);
  sky.addColorStop(0, '#1c2a52');
  sky.addColorStop(0.55, '#4a4a7d');
  sky.addColorStop(0.8, '#c96a3b');
  sky.addColorStop(1, '#e8a04c');
  ctx.fillStyle = sky;
  ctx.fillRect(762, 72, 366, 328);
  // Stars.
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const stars = [[790, 100], [860, 88], [950, 110], [1040, 92], [1100, 130], [820, 150], [1000, 160]];
  for (const [sx, sy] of stars) { ctx.fillRect(sx, sy, 2, 2); }
  // Moon.
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath(); ctx.arc(1080, 120, 16, 0, Math.PI * 2); ctx.fill();
  // Sea.
  const sea = ctx.createLinearGradient(0, 250, 0, 400);
  sea.addColorStop(0, '#2a4a6e');
  sea.addColorStop(1, '#16283f');
  ctx.fillStyle = sea;
  ctx.fillRect(762, 250, 366, 150);
  ctx.strokeStyle = 'rgba(232, 160, 76, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const wy = 268 + i * 24;
    ctx.beginPath();
    for (let x = 762; x <= 1128; x += 12) {
      const yy = wy + Math.sin(x * 0.05 + t * 1.4 + i * 2) * 2.5;
      if (x === 762) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // Lighthouse tower on the point, and the ship.
  ctx.fillStyle = '#10182b';
  ctx.beginPath();
  ctx.moveTo(1010, 250); ctx.lineTo(1022, 250); ctx.lineTo(1020, 178); ctx.lineTo(1012, 178); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a8' : '#2a3550';
  ctx.fillRect(1008, 168, 16, 12);
  ctx.fillStyle = '#10182b';
  ctx.beginPath(); ctx.moveTo(1006, 168); ctx.lineTo(1026, 168); ctx.lineTo(1016, 156); ctx.closePath(); ctx.fill();
  // The Meridian, small on the water.
  const shipX = 820 + Math.sin(t * 0.12) * 8;
  ctx.fillStyle = '#0c1424';
  ctx.fillRect(shipX, 330, 46, 10);
  ctx.fillRect(shipX + 18, 306, 5, 24);
  ctx.fillStyle = lit ? '#ffe9a8' : '#3a4a66';
  ctx.fillRect(shipX + 20, 300, 4, 6);
}

function drawRoom(ctx, t, state) {
  // Back wall: warm plaster, wainscot, wooden floor.
  const wall = ctx.createLinearGradient(0, 0, 0, 520);
  wall.addColorStop(0, '#6b4a34');
  wall.addColorStop(1, '#4a3122');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_W, 520);
  ctx.fillStyle = '#3a251a';
  ctx.fillRect(0, 470, CANVAS_W, 12);
  const floor = ctx.createLinearGradient(0, 482, 0, 600);
  floor.addColorStop(0, '#7a5236');
  floor.addColorStop(1, '#5a3a26');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 482, CANVAS_W, 118);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(0, 500 + i * 18); ctx.lineTo(CANVAS_W, 496 + i * 20); ctx.stroke();
  }
  // Rug.
  ctx.fillStyle = '#7d2e2e';
  ctx.beginPath(); ctx.ellipse(640, 565, 260, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 565, 230, 20, 0, 0, Math.PI * 2); ctx.stroke();

  // Window frame (arched) around the sea view.
  ctx.fillStyle = '#2e1d12';
  roundRect(ctx, 750, 60, 390, 350, 40); ctx.fill();
  ctx.save();
  ctx.beginPath(); roundRect(ctx, 762, 72, 366, 328, 32); ctx.clip();
  drawSkyAndSea(ctx, t, state.lit);
  ctx.restore();
  ctx.strokeStyle = '#2e1d12';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(945, 72); ctx.lineTo(945, 400); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(762, 236); ctx.lineTo(1128, 236); ctx.stroke();
  // Windowsill.
  ctx.fillStyle = '#3a251a';
  ctx.fillRect(748, 400, 394, 18);
  ctx.fillStyle = '#54382a';
  ctx.fillRect(748, 400, 394, 6);
  // Cloth on the sill, until taken.
  if (!state.hasCloth) {
    ctx.fillStyle = '#7fa8c9';
    ctx.beginPath();
    ctx.moveTo(830, 400); ctx.lineTo(850, 388); ctx.lineTo(892, 390); ctx.lineTo(888, 400); ctx.closePath(); ctx.fill();
  }

  // Door, far left.
  ctx.fillStyle = '#2e1d12';
  roundRect(ctx, 22, 188, 118, 372, 46); ctx.fill();
  ctx.fillStyle = '#54382a';
  roundRect(ctx, 30, 196, 102, 364, 40); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(34, 260 + i * 70); ctx.lineTo(128, 260 + i * 70); ctx.stroke(); }
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(118, 380, 6, 0, Math.PI * 2); ctx.fill();

  // Fireplace with a living fire, behind Maren.
  ctx.fillStyle = '#4a4a52';
  ctx.fillRect(150, 330, 170, 230);
  ctx.fillStyle = '#2a2a30';
  ctx.beginPath(); ctx.arc(235, 470, 52, Math.PI, 0); ctx.fill();
  ctx.fillRect(183, 470, 104, 90);
  const flick = Math.sin(t * 9) * 4 + Math.sin(t * 23) * 2;
  ctx.fillStyle = '#e8722a';
  ctx.beginPath();
  ctx.moveTo(235, 520);
  ctx.quadraticCurveTo(205, 480 + flick, 225, 440 + flick);
  ctx.quadraticCurveTo(235, 420 + flick, 245, 440 + flick);
  ctx.quadraticCurveTo(265, 480 + flick, 235, 520);
  ctx.fill();
  ctx.fillStyle = '#ffd25e';
  ctx.beginPath();
  ctx.moveTo(235, 520);
  ctx.quadraticCurveTo(220, 495, 228, 470);
  ctx.quadraticCurveTo(235, 458, 242, 470);
  ctx.quadraticCurveTo(250, 495, 235, 520);
  ctx.fill();
  ctx.fillStyle = '#6b4a34';
  ctx.fillRect(140, 318, 190, 16);
  // Warm fire glow on the wall.
  const glow = ctx.createRadialGradient(235, 470, 10, 235, 470, 190);
  glow.addColorStop(0, 'rgba(232, 114, 42, 0.20)');
  glow.addColorStop(1, 'rgba(232, 114, 42, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(40, 280, 390, 280);

  // Cupboard, right wall.
  ctx.fillStyle = '#3a251a';
  ctx.fillRect(1142, 178, 126, 384);
  ctx.fillStyle = '#5a3a26';
  ctx.fillRect(1150, 186, 110, 368);
  ctx.strokeStyle = '#2e1d12';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1205, 186); ctx.lineTo(1205, 554); ctx.stroke();
  ctx.strokeRect(1158, 196, 40, 160);
  ctx.strokeRect(1216, 196, 36, 160);
  ctx.strokeRect(1158, 366, 40, 178);
  ctx.strokeRect(1216, 366, 36, 178);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(1198, 300, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1212, 300, 4, 0, Math.PI * 2); ctx.fill();
  // Oil can peeking out until taken.
  if (!state.hasOil) {
    ctx.fillStyle = '#8a97a5';
    ctx.fillRect(1158, 352, 18, 12);
  }

  // The table and the great lamp — the focal point.
  ctx.fillStyle = '#2e1d12';
  ctx.fillRect(486, 468, 8, 92);
  ctx.fillRect(756, 468, 8, 92);
  ctx.fillStyle = '#6b4a34';
  ctx.fillRect(470, 452, 310, 18);
  ctx.fillStyle = '#7a5236';
  ctx.fillRect(470, 452, 310, 5);
  drawLamp(ctx, t, state);
  drawLogbook(ctx);
}

function drawLamp(ctx, t, state) {
  const cx = 610, baseY = 452;
  // Brass base and stem.
  ctx.fillStyle = '#8a6d2f';
  ctx.fillRect(cx - 34, baseY - 10, 68, 10);
  ctx.fillRect(cx - 6, baseY - 58, 12, 48);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(cx - 34, baseY - 12, 68, 3);
  // Glass chamber.
  ctx.fillStyle = state.lensCleaned || state.lit ? 'rgba(255, 233, 168, 0.85)' : 'rgba(160, 160, 150, 0.75)';
  ctx.beginPath();
  ctx.moveTo(cx - 26, baseY - 58);
  ctx.quadraticCurveTo(cx - 34, baseY - 108, cx - 18, baseY - 118);
  ctx.lineTo(cx + 18, baseY - 118);
  ctx.quadraticCurveTo(cx + 34, baseY - 108, cx + 26, baseY - 58);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Dust specks on a dirty lens.
  if (!state.lensCleaned && !state.lit) {
    ctx.fillStyle = 'rgba(90, 80, 60, 0.9)';
    for (const [dx, dy] of [[-14, -80], [8, -95], [0, -70], [16, -84], [-6, -105]]) {
      ctx.fillRect(cx + dx, baseY + dy, 3, 3);
    }
  }
  // Chimney and cap.
  ctx.fillStyle = '#3a3a40';
  ctx.fillRect(cx - 10, baseY - 140, 20, 24);
  ctx.fillStyle = '#8a6d2f';
  ctx.beginPath(); ctx.moveTo(cx - 16, baseY - 140); ctx.lineTo(cx + 16, baseY - 140); ctx.lineTo(cx + 10, baseY - 152); ctx.lineTo(cx - 10, baseY - 152); ctx.closePath(); ctx.fill();
  // Flame + glow when lit.
  if (state.lit) {
    const fl = Math.sin(t * 11) * 3;
    const g = ctx.createRadialGradient(cx, baseY - 90, 6, cx, baseY - 90, 150);
    g.addColorStop(0, 'rgba(255, 210, 94, 0.55)');
    g.addColorStop(1, 'rgba(255, 210, 94, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - 160, baseY - 250, 320, 300);
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.moveTo(cx, baseY - 62);
    ctx.quadraticCurveTo(cx - 12, baseY - 88 + fl, cx, baseY - 108 + fl);
    ctx.quadraticCurveTo(cx + 12, baseY - 88 + fl, cx, baseY - 62);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(cx, baseY - 66);
    ctx.quadraticCurveTo(cx - 6, baseY - 84, cx, baseY - 98);
    ctx.quadraticCurveTo(cx + 6, baseY - 84, cx, baseY - 66);
    ctx.fill();
  }
}

function drawLogbook(ctx) {
  ctx.fillStyle = '#5e2f26';
  ctx.save();
  ctx.translate(726, 448);
  ctx.rotate(-0.06);
  ctx.fillRect(-28, -8, 56, 14);
  ctx.fillStyle = '#f4ecd8';
  ctx.fillRect(-26, -6, 52, 10);
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-20, -1); ctx.lineTo(18, -1); ctx.moveTo(-20, 3); ctx.lineTo(10, 3); ctx.stroke();
  ctx.restore();
}

// Maren: tall silhouette, grey bun, teal shawl, cane. She reads by outline.
function drawMaren(ctx, t, state) {
  const x = 345, feet = FLOOR_Y, sway = Math.sin(t * 0.8) * 1.5;
  ctx.save();
  ctx.translate(x + sway, 0);
  // Skirt.
  ctx.fillStyle = '#3d5a5a';
  ctx.beginPath();
  ctx.moveTo(-26, feet); ctx.lineTo(-20, feet - 130); ctx.lineTo(20, feet - 130); ctx.lineTo(26, feet); ctx.closePath(); ctx.fill();
  // Shawl and shoulders.
  ctx.fillStyle = '#2e6b6b';
  ctx.beginPath();
  ctx.moveTo(-24, feet - 128); ctx.quadraticCurveTo(-30, feet - 168, 0, feet - 172); ctx.quadraticCurveTo(30, feet - 168, 24, feet - 128); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-22, feet - 132); ctx.quadraticCurveTo(0, feet - 118, 22, feet - 132); ctx.stroke();
  // Head, bun, face.
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(0, feet - 188, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath(); ctx.arc(0, feet - 196, 14, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(0, feet - 208, 7, 0, Math.PI * 2); ctx.fill();
  // Cane.
  ctx.strokeStyle = '#6b4a34';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(30, feet - 130); ctx.lineTo(34, feet - 2); ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(30, feet - 132, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // A soft glow ring when she is the hovered hotspot.
  if (state.hover === 'maren') {
    ctx.strokeStyle = 'rgba(232, 200, 90, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, feet - 100, 46, 108, 0, 0, Math.PI * 2); ctx.stroke();
  }
}

// Wren: small, quick silhouette — brown hair, red scarf, satchel.
function drawWren(ctx, state) {
  const w = state.wren;
  const bobY = w.walking ? Math.abs(Math.sin(w.bob)) * -4 : 0;
  const x = w.x, feet = FLOOR_Y + bobY;
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(w.facing, 1);
  // Legs.
  ctx.strokeStyle = '#3a2e28';
  ctx.lineWidth = 7;
  const step = w.walking ? Math.sin(w.bob) * 8 : 0;
  ctx.beginPath(); ctx.moveTo(0, feet - 52); ctx.lineTo(-6 + step, feet); ctx.moveTo(0, feet - 52); ctx.lineTo(6 - step, feet); ctx.stroke();
  // Coat.
  ctx.fillStyle = '#4a6b8a';
  ctx.beginPath();
  ctx.moveTo(-13, feet - 52); ctx.lineTo(-10, feet - 104); ctx.lineTo(10, feet - 104); ctx.lineTo(13, feet - 52); ctx.closePath(); ctx.fill();
  // Red scarf, fluttering.
  ctx.fillStyle = '#b0483e';
  ctx.fillRect(-11, feet - 108, 22, 9);
  ctx.beginPath();
  ctx.moveTo(8, feet - 104); ctx.lineTo(24 + Math.sin(state.time * 5) * 3, feet - 96); ctx.lineTo(8, feet - 96); ctx.closePath(); ctx.fill();
  // Satchel.
  ctx.fillStyle = '#6b4a34';
  ctx.fillRect(-20, feet - 82, 12, 16);
  // Head and hair.
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(0, feet - 122, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3122';
  ctx.beginPath(); ctx.arc(0, feet - 126, 13, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillRect(-13, feet - 126, 6, 16);
  // Eye.
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath(); ctx.arc(6, feet - 122, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawHotspotChips(ctx, state) {
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const h of HOTSPOTS) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h + 12;
    if (cy > 596) continue; // keep chips off the dialogue bar
    const label = h.label;
    const tw = ctx.measureText(label).width + 18;
    const hovered = state.hover === h.id;
    const pulse = hovered ? 1 : 0.55 + Math.sin(state.time * 2 + h.x) * 0.12;
    ctx.globalAlpha = pulse;
    ctx.fillStyle = hovered ? 'rgba(201, 162, 39, 0.95)' : 'rgba(20, 16, 28, 0.85)';
    roundRect(ctx, cx - tw / 2, cy - 10, tw, 20, 10); ctx.fill();
    ctx.strokeStyle = hovered ? '#ffe9a8' : 'rgba(201, 162, 39, 0.7)';
    ctx.lineWidth = hovered ? 2 : 1;
    roundRect(ctx, cx - tw / 2, cy - 10, tw, 20, 10); ctx.stroke();
    ctx.fillStyle = hovered ? '#1a1408' : '#e8c85a';
    ctx.fillText(label, cx, cy + 0.5);
    ctx.globalAlpha = 1;
  }
}

function drawObjective(ctx) {
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const tw = ctx.measureText(OBJECTIVE).width + 28;
  ctx.fillStyle = 'rgba(16, 12, 24, 0.75)';
  roundRect(ctx, 14, 12, tw, 28, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(201, 162, 39, 0.6)';
  ctx.lineWidth = 1;
  roundRect(ctx, 14, 12, tw, 28, 8); ctx.stroke();
  ctx.fillStyle = '#e8c85a';
  ctx.fillText('✦ ' + OBJECTIVE, 26, 19);
}

function drawBeam(ctx, state) {
  if (!state.lit) return;
  // The beam sweeps out of the lamp window across the sea.
  const angle = Math.sin(state.time * 0.35) * 0.35;
  const ox = 945, oy = 235;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.rotate(angle);
  const beam = ctx.createLinearGradient(0, 0, 200, 0);
  beam.addColorStop(0, 'rgba(255, 233, 168, 0.65)');
  beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -10); ctx.lineTo(200, -58); ctx.lineTo(200, 58); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
  ctx.restore();
  // Light spill on the room wall.
  const spill = ctx.createRadialGradient(945, 235, 10, 945, 235, 260);
  spill.addColorStop(0, 'rgba(255, 210, 94, 0.18)');
  spill.addColorStop(1, 'rgba(255, 210, 94, 0)');
  ctx.fillStyle = spill;
  ctx.fillRect(700, 60, 500, 340);
}

function drawWinOverlay(ctx, state) {
  if (!state.won) return;
  ctx.fillStyle = 'rgba(8, 6, 16, 0.55)';
  ctx.fillRect(0, 0, CANVAS_W, 600);
  ctx.fillStyle = 'rgba(16, 12, 24, 0.95)';
  roundRect(ctx, 340, 150, 600, 260, 16); ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  roundRect(ctx, 340, 150, 600, 260, 16); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e8c85a';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(WIN_TITLE, 640, 185);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '17px Georgia, serif';
  const words = WIN_TEXT.split(' ');
  const lines = [];
  let line = '';
  const tmp = ctx;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (tmp.measureText(test).width > 520 && line) { lines.push(line); line = word; } else { line = test; }
  }
  if (line) lines.push(line);
  lines.forEach((ln, i) => ctx.fillText(ln, 640, 235 + i * 24));
  // Play again button.
  const bx = 540, by = 340, bw = 200, bh = 44;
  ctx.fillStyle = '#c9a227';
  roundRect(ctx, bx, by, bw, bh, 10); ctx.fill();
  ctx.fillStyle = '#1a1408';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('Play again', 640, by + 22);
  state.winButton = { x: bx, y: by, w: bw, h: bh };
}

export function drawScene(ctx, state) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  drawRoom(ctx, state.time, state);
  drawBeam(ctx, state);
  drawMaren(ctx, state.time, state);
  drawWren(ctx, state);
  drawHotspotChips(ctx, state);
  drawObjective(ctx);
  drawWinOverlay(ctx, state);
}
