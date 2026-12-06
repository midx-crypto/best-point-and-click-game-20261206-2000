// config.js — fixed numbers, hotspot layout, dialogue lines and item data
// for "The Keeper's Last Light". Nothing here changes at runtime.

export const CANVAS_W = 1280;
export const CANVAS_H = 720;
export const FLOOR_Y = 575;          // where Wren's feet stand
export const WALK_SPEED = 430;       // px per second, brisk on purpose
export const DIALOGUE_Y = 600;       // dialogue bar top
export const INVENTORY_Y = 660;      // inventory strip top

// Hotspots: id, rect in canvas px, label shown on the chip, approach x for walking.
export const HOTSPOTS = [
  { id: 'door',       x: 25,   y: 190, w: 112, h: 370, label: 'Door',       approachX: 95 },
  { id: 'maren',      x: 290,  y: 295, w: 115, h: 280, label: 'Maren',      approachX: 400 },
  { id: 'lamp',       x: 540,  y: 335, w: 140, h: 145, label: 'Lamp',       approachX: 610 },
  { id: 'logbook',    x: 685,  y: 438, w: 88,  h: 36,  label: 'Logbook',    approachX: 700 },
  { id: 'windowsill', x: 778,  y: 388, w: 336, h: 44,  label: 'Windowsill', approachX: 900 },
  { id: 'cupboard',   x: 1145, y: 180, w: 122, h: 380, label: 'Cupboard',   approachX: 1110 },
];

export const ITEMS = {
  letter:  { id: 'letter',  name: 'Torn letter',  blurb: 'A letter, torn at the seal. It can wait.' },
  matches: { id: 'matches', name: 'Matches',      blurb: 'A box of matches. Dry, thank the sea.' },
  oil:     { id: 'oil',     name: 'Oil can',      blurb: 'Half full of lamp oil. Heavy.' },
  cloth:   { id: 'cloth',   name: 'Soft cloth',   blurb: 'Smells faintly of beeswax.' },
};

// What Maren says. She remembers every step, so each stage has its own line.
export const LINES = {
  intro: {
    speaker: 'Maren',
    text: 'You\'re the messenger? The letter can wait, child. The lamp must burn before the ship rounds the point — and my old knees won\'t climb the stairs tonight.',
  },
  afterTalk: {
    speaker: 'Maren',
    text: 'The lamp is dry as bone. There is an oil can in the cupboard, if my memory still serves. Fetch it, and mind the stairs.',
  },
  oilFound: {
    speaker: 'Wren',
    text: 'Found it — the oil can, still half full. Maren was right, as always.',
  },
  oilPoured: {
    speaker: 'Wren',
    text: 'Oil glugs into the lamp. Now it needs a flame — and a clean lens, or the light will be no brighter than a candle.',
  },
  warnNoOil: {
    speaker: 'Maren',
    text: 'No flame yet! Fill her with oil first, or you will only singe the wick. The cupboard, child.',
  },
  warnDustyLens: {
    speaker: 'Maren',
    text: 'The lens is clouded with salt and dust. A flame behind dirty glass is no light at all — wipe it with the cloth on the sill.',
  },
  clothFound: {
    speaker: 'Wren',
    text: 'A soft cloth, smelling faintly of beeswax. This will shine the lens right up.',
  },
  lensCleaned: {
    speaker: 'Maren',
    text: 'Clear as a summer morning! Now strike a match, Wren — the ship is nearly at the point.',
  },
  lampLit: {
    speaker: 'Maren',
    text: 'There she burns! The Meridian will see us home. You did well, messenger — better than well.',
  },
  logbook: {
    speaker: 'Wren',
    text: 'Maren\'s logbook... "Storm coming. Light the lamp. Trust the sea." Every page says the same, in different weather.',
  },
  door: {
    speaker: 'Wren',
    text: 'The door to the cliff path. The wind howls outside — best stay and finish the lamp.',
  },
  cupboardEmpty: {
    speaker: 'Wren',
    text: 'Empty now, just dust and old candles. The oil can is already in my pack.',
  },
  sillEmpty: {
    speaker: 'Wren',
    text: 'Just sea salt on the sill, and a view of the point. The cloth is already in my pack.',
  },
  cupboardBeforeTalk: {
    speaker: 'Wren',
    text: 'A cupboard, shut tight. I should speak to Maren first — it is her house, after all.',
  },
  lampEmpty: {
    speaker: 'Wren',
    text: 'The great lamp, cold and dark. It needs oil, a clean lens, and a flame — in that order.',
  },
  lampOiled: {
    speaker: 'Wren',
    text: 'The lamp is full of oil, but the lens is still dusty. A flame now would only smoke.',
  },
  useOilOnLamp: {
    speaker: 'Wren',
    text: 'Oil glugs into the lamp. Now it needs a flame — and a clean lens.',
  },
  useClothOnLamp: {
    speaker: 'Wren',
    text: 'Round and round, until the glass shines like new.',
  },
  useMatchesOnLamp: {
    speaker: 'Wren',
    text: 'The match flares... and the lamp catches!',
  },
  wrongItem: {
    speaker: 'Wren',
    text: 'That won\'t help here.',
  },
};

export const OBJECTIVE = 'Light the lamp before the ship rounds the point.';
export const WIN_TITLE = 'THE LIGHT IS LIT';
export const WIN_TEXT = 'The beam sweeps the sea, and far below, the Meridian answers with her horn. Maren laughs like a girl of twenty. The letter can wait — the night is saved.';
