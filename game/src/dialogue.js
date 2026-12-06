// dialogue.js — the dialogue bar at the bottom of the screen: speaker name
// in gold, wrapped text in white, always on screen so every screenshot
// shows a line being said.

import { DIALOGUE_Y, INVENTORY_Y } from './config.js';

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawDialogueBar(ctx, state) {
  const x = 0, y = DIALOGUE_Y, w = 1280, h = INVENTORY_Y - DIALOGUE_Y;
  ctx.fillStyle = 'rgba(16, 12, 24, 0.92)';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(x, y, w, 2);
  const d = state.dialogue;
  if (!d) return;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#e8c85a';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(d.speaker + ':', 24, y + 9);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#f2ead8';
  const lines = wrapText(ctx, d.text, w - 48);
  lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 24, y + 28 + i * 19));
}
