// shots.js — staged states for screenshots, driven by ?shot= in the URL.
// ?shot=start  the opening: Wren has just arrived, Maren's first line.
// ?shot=oil    mid-game: oil can found, Maren's line after the find.
// ?shot=lit    the win: lamp lit, beam sweeping, Maren's thanks, win screen.
// No parameter means a plain fresh game.

import { LINES } from './config.js';
import { setDialogue } from './state.js';

export function applyShotParam(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot === 'start') {
    setDialogue(state, LINES.intro);
    state.wren.x = 640;
  } else if (shot === 'oil') {
    state.talked = true;
    state.stage = 1;
    state.hasOil = true;
    if (!state.inventory.includes('oil')) state.inventory.push('oil');
    state.wren.x = 1050;
    state.wren.facing = -1;
    setDialogue(state, LINES.oilFound);
  } else if (shot === 'lit') {
    state.talked = true;
    state.stage = 4;
    state.hasOil = true;
    state.hasCloth = true;
    state.oilPoured = true;
    state.lensCleaned = true;
    state.lit = true;
    state.won = true;
    if (!state.inventory.includes('oil')) state.inventory.push('oil');
    if (!state.inventory.includes('cloth')) state.inventory.push('cloth');
    state.wren.x = 700;
    state.wren.facing = 1;
    setDialogue(state, LINES.lampLit);
  }
  return shot;
}
