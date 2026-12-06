// world.js — what happens when Wren reaches a hotspot, and what each
// inventory item does when used on one. The puzzle chain lives here:
// talk → oil → (cloth) → clean lens → light. Wrong order gets a teaching
// line from Maren instead of a dead end.

import { LINES, ITEMS } from './config.js';
import { addItem, setDialogue, lampReady } from './state.js';
import { playPickup, playPour, playWipe, playStrike, playHorn, playBlip } from './audio.js';

function talkToMaren(state) {
  if (state.stage === 0) {
    state.talked = true;
    state.stage = 1;
    setDialogue(state, LINES.afterTalk);
  } else if (state.stage === 1 && !state.hasOil) {
    setDialogue(state, LINES.afterTalk);
  } else if (state.stage === 1 && state.hasOil && !state.oilPoured) {
    setDialogue(state, LINES.oilFound);
  } else if (state.oilPoured && !state.lensCleaned) {
    setDialogue(state, LINES.warnDustyLens);
  } else if (state.lensCleaned && !state.lit) {
    setDialogue(state, LINES.lensCleaned);
  } else if (state.lit) {
    setDialogue(state, LINES.lampLit);
  }
  playBlip();
}

function openCupboard(state) {
  if (!state.talked) { setDialogue(state, LINES.cupboardBeforeTalk); playBlip(); return; }
  if (state.hasOil) { setDialogue(state, LINES.cupboardEmpty); playBlip(); return; }
  state.hasOil = true;
  addItem(state, ITEMS.oil.id);
  setDialogue(state, LINES.oilFound);
  playPickup();
}

function takeCloth(state) {
  if (!state.talked) { setDialogue(state, LINES.cupboardBeforeTalk); playBlip(); return; }
  if (state.hasCloth) { setDialogue(state, LINES.sillEmpty); playBlip(); return; }
  state.hasCloth = true;
  addItem(state, ITEMS.cloth.id);
  setDialogue(state, LINES.clothFound);
  playPickup();
}

function pourOil(state) {
  if (state.oilPoured) { setDialogue(state, LINES.lampOiled); playBlip(); return; }
  state.oilPoured = true;
  if (state.stage === 1) state.stage = 2;
  setDialogue(state, LINES.useOilOnLamp);
  playPour();
}

function cleanLens(state) {
  if (state.lensCleaned) { setDialogue(state, LINES.lensCleaned); playBlip(); return; }
  state.lensCleaned = true;
  if (state.stage === 2) state.stage = 3;
  setDialogue(state, LINES.useClothOnLamp);
  playWipe();
}

function strikeMatch(state) {
  if (state.lit) { setDialogue(state, LINES.lampLit); return; }
  if (!state.oilPoured) { setDialogue(state, LINES.warnNoOil); playBlip(); return; }
  if (!state.lensCleaned) { setDialogue(state, LINES.warnDustyLens); playBlip(); return; }
  state.lit = true;
  state.won = true;
  state.stage = 4;
  setDialogue(state, LINES.useMatchesOnLamp);
  playStrike();
  setTimeout(() => { setDialogue(state, LINES.lampLit); playHorn(); }, 900);
}

function useLamp(state, sel) {
  if (sel === ITEMS.oil.id) { pourOil(state); return; }
  if (sel === ITEMS.cloth.id) { cleanLens(state); return; }
  if (sel === ITEMS.matches.id) { strikeMatch(state); return; }
  if (sel) { setDialogue(state, LINES.wrongItem); playBlip(); return; }
  // No item selected: do the obvious next step, so a plain click still plays.
  if (!state.oilPoured && state.hasOil) { pourOil(state); return; }
  if (state.oilPoured && !state.lensCleaned && state.hasCloth) { cleanLens(state); return; }
  if (lampReady(state)) { strikeMatch(state); return; }
  if (!state.oilPoured) { strikeMatch(state); return; } // warns: no oil yet
  setDialogue(state, LINES.lampOiled);
  playBlip();
}

// Default action for a hotspot, run the moment Wren arrives.
export function activateHotspot(state, id) {
  const sel = state.selectedItem;
  state.selectedItem = null;
  if (id === 'maren') talkToMaren(state);
  else if (id === 'cupboard') openCupboard(state);
  else if (id === 'windowsill') takeCloth(state);
  else if (id === 'lamp') useLamp(state, sel);
  else if (id === 'logbook') { setDialogue(state, LINES.logbook); playBlip(); }
  else if (id === 'door') { setDialogue(state, LINES.door); playBlip(); }
}

// Using a selected inventory item on a hotspot (item first, then hotspot).
export function useItemOnHotspot(state, itemId, hotspotId) {
  if (hotspotId === 'lamp') { useLamp(state, itemId); return; }
  setDialogue(state, LINES.wrongItem);
  playBlip();
}
