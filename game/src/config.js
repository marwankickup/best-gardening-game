// Sunnypatch Garden — every tuning number and colour in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to the
// window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** One garden day lasts this long in real seconds. */
export const DAY_SECONDS = 60;

/** Days in each season; the year cycles Spring, Summer, Autumn, Winter. */
export const SEASON_DAYS = 7;
export const SEASONS = [
  { name: 'Spring', growth: 1.2, sky: '#aee3f5', grass: '#7ec850', soil: '#8a5a33' },
  { name: 'Summer', growth: 1.0, sky: '#8fd4ff', grass: '#5fb53a', soil: '#7d4f2c' },
  { name: 'Autumn', growth: 0.8, sky: '#f5c98a', grass: '#c98f3d', soil: '#6e4526' },
  { name: 'Winter', growth: 0.5, sky: '#dfe9f2', grass: '#a8b89a', soil: '#5d3d22' },
];

/** The garden bed grid: 6 columns by 3 rows of plots. */
export const GRID = {
  cols: 6,
  rows: 3,
  x: 170,
  y: 118,
  plotW: 148,
  plotH: 138,
  gapX: 14,
  gapY: 16,
};

/**
 * Crops. growDays is in garden days at growth 1.0; waterNeed is how much moisture a
 * plot loses per day while the crop grows; value is the coins one harvest pays.
 */
export const CROPS = {
  lettuce:   { name: 'Lettuce',   key: '1', seedCost: 3,  growDays: 2, waterNeed: 0.30, value: 6,  colour: '#69c24a', fruit: '#8fe06a' },
  carrot:    { name: 'Carrot',    key: '2', seedCost: 4,  growDays: 3, waterNeed: 0.35, value: 9,  colour: '#e8862e', fruit: '#f5a623' },
  tomato:    { name: 'Tomato',    key: '3', seedCost: 6,  growDays: 4, waterNeed: 0.45, value: 14, colour: '#d9382b', fruit: '#ef4b3f' },
  strawberry:{ name: 'Strawberry',key: '4', seedCost: 8,  growDays: 4, waterNeed: 0.45, value: 18, colour: '#e83a6b', fruit: '#ff5c8a' },
  sunflower: { name: 'Sunflower', key: '5', seedCost: 7,  growDays: 5, waterNeed: 0.40, value: 16, colour: '#f2c230', fruit: '#ffd94d' },
  pumpkin:   { name: 'Pumpkin',   key: '6', seedCost: 10, growDays: 6, waterNeed: 0.55, value: 26, colour: '#e07b1f', fruit: '#f08c1e' },
};
export const CROP_KEYS = Object.keys(CROPS);

/** Market orders pay this bonus on top of the crops' own value. */
export const ORDER_BONUS = 12;

/** Weeds and aphids: how often they appear, and what they cost if ignored. */
export const PEST = {
  weedChancePerDay: 0.22,
  aphidChancePerDay: 0.18,
  aphidYieldLoss: 0.5,
};

/** Weather for a day: rain waters every plot, storm brings pests, sun is plain. */
export const WEATHERS = ['sunny', 'cloudy', 'rain', 'storm'];

export const PALETTE = {
  panel: '#2c2417',
  panelEdge: '#4a3a22',
  text: '#fdf6e3',
  muted: '#cbb98a',
  gold: '#f2c230',
  water: '#4db2e8',
  heart: '#ef6a7a',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
