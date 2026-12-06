// main.js — boots "The Keeper's Last Light": canvas, game loop, staged
// screenshots, and Play again. The loop is plain requestAnimationFrame;
// nothing here waits on the network.

import { CANVAS_W, CANVAS_H, LINES } from './config.js';
import { freshState, setDialogue } from './state.js';
import { drawScene } from './render.js';
import { drawDialogueBar } from './dialogue.js';
import { drawInventory } from './inventory.js';
import { bindInput, updateWalk } from './input.js';
import { applyShotParam } from './shots.js';
import { playWin, audioUnlocked } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let state = freshState();
setDialogue(state, LINES.intro);
bindInput(canvas, state);
applyShotParam(state);

let last = performance.now();
let winSoundPlayed = false;

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  updateWalk(state, dt);
  drawScene(ctx, state);
  drawDialogueBar(ctx, state);
  drawInventory(ctx, state);
  if (state.won && !winSoundPlayed) {
    winSoundPlayed = true;
    if (audioUnlocked()) playWin(); // staged loads have no gesture: stay silent
  }
  requestAnimationFrame(frame);
}

// Expose the live state for automated playtests (read-only use).
window.__keeperState = () => state;

window.addEventListener('keeper:restart', () => {
  const keepShot = new URLSearchParams(window.location.search).get('shot');
  state = freshState();
  setDialogue(state, LINES.intro);
  winSoundPlayed = false;
  if (keepShot) applyShotParam(state);
  window.__keeperState = () => state;
});

requestAnimationFrame(frame);
