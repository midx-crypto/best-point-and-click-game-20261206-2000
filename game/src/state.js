// state.js — the whole game state in one small object, plus the stage rules.
// Stages: 0 intro (talk to Maren) → 1 needs oil → 2 oil poured → 3 lens cleaned
// → 4 lamp lit (win). Oil and cloth can be collected in either order once talked.

import { ITEMS } from './config.js';

export function freshState() {
  return {
    stage: 0,               // puzzle progress, see above
    talked: false,
    hasOil: false,          // oil can in inventory
    oilPoured: false,
    hasCloth: false,        // cloth in inventory
    lensCleaned: false,
    lit: false,
    won: false,
    wren: { x: 640, y: 575, targetX: null, walking: false, facing: 1, bob: 0 },
    selectedItem: null,     // inventory id currently picked up, or null
    inventory: [ITEMS.letter.id, ITEMS.matches.id],
    dialogue: null,         // { speaker, text } shown in the dialogue bar
    hover: null,            // hotspot id under the mouse, or null
    mouse: { x: -1, y: -1 },
    beamAngle: 0.6,         // sweeping lamp beam once lit
    time: 0,
  };
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((i) => i !== id);
}

export function setDialogue(state, line) {
  state.dialogue = { speaker: line.speaker, text: line.text };
}

// The lamp is ready to light only when it has oil and a clean lens.
export function lampReady(state) {
  return state.oilPoured && state.lensCleaned;
}
