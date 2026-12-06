// inventory.js — the inventory strip: every carried object drawn as a small
// painted icon with its name beneath. Click an item to pick it up (gold
// outline), click again to put it down, then click a hotspot to use it on.

import { INVENTORY_Y, ITEMS } from './config.js';

const SLOT_W = 92;
const SLOT_H = 52;

export function inventorySlots(state) {
  // Slots laid out from the left; returns { id, x, y, w, h } per item.
  return state.inventory.map((id, i) => ({
    id,
    x: 16 + i * (SLOT_W + 8),
    y: INVENTORY_Y + 4,
    w: SLOT_W,
    h: SLOT_H,
  }));
}

export function slotAt(state, px, py) {
  return inventorySlots(state).find((s) => px >= s.x && px <= s.x + s.w && py >= s.y && py <= s.y + s.h) || null;
}

function drawLetterIcon(ctx, cx, cy) {
  ctx.fillStyle = '#f4ecd8';
  ctx.fillRect(cx - 16, cy - 10, 32, 20);
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 16, cy - 10); ctx.lineTo(cx, cy + 2); ctx.lineTo(cx + 16, cy - 10);
  ctx.stroke();
  ctx.strokeStyle = '#b0483e';
  ctx.beginPath(); ctx.moveTo(cx - 8, cy - 2); ctx.lineTo(cx + 4, cy + 6); ctx.stroke();
  ctx.fillStyle = '#b0483e';
  ctx.fillRect(cx + 2, cy + 4, 5, 5);
}

function drawMatchesIcon(ctx, cx, cy) {
  ctx.fillStyle = '#a33327';
  ctx.fillRect(cx - 15, cy - 8, 30, 16);
  ctx.fillStyle = '#e8c85a';
  ctx.fillRect(cx - 15, cy - 8, 30, 4);
  ctx.fillStyle = '#f4ecd8';
  ctx.font = 'bold 9px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MATCHES', cx, cy + 5);
}

function drawOilIcon(ctx, cx, cy) {
  ctx.fillStyle = '#6f7d8c';
  ctx.beginPath();
  ctx.moveTo(cx - 12, cy - 12); ctx.lineTo(cx + 6, cy - 12); ctx.lineTo(cx + 12, cy - 2);
  ctx.lineTo(cx + 12, cy + 12); ctx.lineTo(cx - 12, cy + 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a5560';
  ctx.fillRect(cx - 12, cy - 16, 10, 5);
  ctx.strokeStyle = '#3a4550';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx + 6, cy - 12); ctx.quadraticCurveTo(cx + 20, cy - 14, cx + 18, cy - 2); ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(cx - 8, cy - 2, 12, 8);
}

function drawClothIcon(ctx, cx, cy) {
  ctx.fillStyle = '#7fa8c9';
  ctx.beginPath();
  ctx.moveTo(cx - 15, cy - 6); ctx.lineTo(cx - 6, cy - 13); ctx.lineTo(cx + 15, cy - 10);
  ctx.lineTo(cx + 12, cy + 10); ctx.lineTo(cx - 10, cy + 12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5a7f9e';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(cx - 8, cy - 4); ctx.lineTo(cx + 8, cy - 6); ctx.moveTo(cx - 6, cy + 4); ctx.lineTo(cx + 10, cy + 2); ctx.stroke();
}

const ICONS = { letter: drawLetterIcon, matches: drawMatchesIcon, oil: drawOilIcon, cloth: drawClothIcon };

export function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(10, 8, 16, 0.96)';
  ctx.fillRect(0, INVENTORY_Y, 1280, 720 - INVENTORY_Y);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(0, INVENTORY_Y, 1280, 2);
  for (const slot of inventorySlots(state)) {
    const item = ITEMS[slot.id];
    const selected = state.selectedItem === slot.id;
    ctx.fillStyle = selected ? 'rgba(201, 162, 39, 0.28)' : 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
    ctx.strokeStyle = selected ? '#e8c85a' : '#5a4f3a';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.strokeRect(slot.x, slot.y, slot.w, slot.h);
    const draw = ICONS[slot.id];
    if (draw) draw(ctx, slot.x + slot.w / 2, slot.y + 20);
    ctx.font = '11px Georgia, serif';
    ctx.fillStyle = selected ? '#e8c85a' : '#d8cdb4';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, slot.x + slot.w / 2, slot.y + 38);
  }
  // Hint on the right side of the strip.
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillStyle = '#8a7a5a';
  ctx.textAlign = 'right';
  ctx.fillText(state.selectedItem ? 'Now click something in the room to use it.' : 'Click an object, then click the room to use it.', 1264, INVENTORY_Y + 24);
}
