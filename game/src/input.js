// input.js — mouse and keyboard: hover highlights, the cursor that says what
// answers back, click-to-walk, and click-to-use. Every click answers at
// once: Wren starts walking immediately, and the action runs on arrival.

import { HOTSPOTS, FLOOR_Y, DIALOGUE_Y, INVENTORY_Y, WALK_SPEED } from './config.js';
import { activateHotspot } from './world.js';
import { slotAt } from './inventory.js';
import { unlockAudio, playStep } from './audio.js';

export function hotspotAt(px, py) {
  return HOTSPOTS.find((h) => px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) || null;
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return { x: (event.clientX - rect.left) * scaleX, y: (event.clientY - rect.top) * scaleY };
}

export function bindInput(canvas, state) {
  canvas.addEventListener('mousemove', (event) => {
    const p = canvasPoint(canvas, event);
    state.mouse = p;
    const h = hotspotAt(p.x, p.y);
    state.hover = h ? h.id : null;
    const slot = p.y >= INVENTORY_Y ? slotAt(state, p.x, p.y) : null;
    if (state.won && state.winButton && p.x >= state.winButton.x && p.x <= state.winButton.x + state.winButton.w
        && p.y >= state.winButton.y && p.y <= state.winButton.y + state.winButton.h) {
      canvas.style.cursor = 'pointer';
    } else if (slot) {
      canvas.style.cursor = 'pointer';
    } else if (h) {
      canvas.style.cursor = 'pointer';
    } else if (p.y < DIALOGUE_Y) {
      canvas.style.cursor = 'crosshair'; // walkable floor / room
    } else {
      canvas.style.cursor = 'default';
    }
  });

  canvas.addEventListener('click', (event) => {
    unlockAudio();
    const p = canvasPoint(canvas, event);
    if (state.won && state.winButton && p.x >= state.winButton.x && p.x <= state.winButton.x + state.winButton.w
        && p.y >= state.winButton.y && p.y <= state.winButton.y + state.winButton.h) {
      window.dispatchEvent(new CustomEvent('keeper:restart'));
      return;
    }
    if (p.y >= INVENTORY_Y) {
      const slot = slotAt(state, p.x, p.y);
      if (slot) {
        state.selectedItem = state.selectedItem === slot.id ? null : slot.id;
        playStep();
      }
      return;
    }
    if (p.y >= DIALOGUE_Y) return; // dialogue bar is not clickable
    const h = hotspotAt(p.x, p.y);
    const targetX = h ? h.approachX : Math.max(60, Math.min(1220, p.x));
    // Walk at once, then act on arrival.
    state.wren.targetX = targetX;
    state.wren.walking = true;
    state.wren.pendingHotspot = h ? h.id : null;
    playStep();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') state.selectedItem = null;
    if (event.key === ' ' || event.key === 'Enter') {
      unlockAudio();
      const h = state.hover ? HOTSPOTS.find((x) => x.id === state.hover) : null;
      if (h) {
        state.wren.targetX = h.approachX;
        state.wren.walking = true;
        state.wren.pendingHotspot = h.id;
      }
    }
  });
}

// Advance Wren toward her target each frame; run the queued action on arrival.
export function updateWalk(state, dt) {
  const w = state.wren;
  if (!w.walking || w.targetX === null) return;
  const dx = w.targetX - w.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    w.x = w.targetX;
    w.walking = false;
    w.targetX = null;
    const pending = w.pendingHotspot;
    w.pendingHotspot = null;
    if (pending) activateHotspot(state, pending);
    return;
  }
  w.facing = dx > 0 ? 1 : -1;
  w.x += Math.sign(dx) * step;
  w.bob += dt * 14;
}
