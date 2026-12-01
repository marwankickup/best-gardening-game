// The garden's whole state: plots, coins, seeds, the calendar, the weather,
// the market orders, and what the player is holding.

import { CROPS, CROP_KEYS, GRID, SEASON_DAYS, WEATHERS } from './config.js';
import { makeRng, pick } from './rng.js';

/** A plot of soil: empty, or holding one crop at a growth stage. */
export function emptyPlot(col, row) {
  return {
    col, row,
    crop: null,        // crop key, or null when bare soil
    growth: 0,         // 0..1, 1 is ready to harvest
    moisture: 0.5,     // 0..1, crops only grow while this is above 0.15
    weed: false,
    aphid: false,
    sparkle: 0,        // seconds left of the harvest sparkle
  };
}

/** A fresh garden: 18 plots, a starter purse and a few seeds of each kind. */
export function createWorld(seed) {
  const rng = makeRng(seed);
  const plots = [];
  for (let row = 0; row < GRID.rows; row += 1) {
    for (let col = 0; col < GRID.cols; col += 1) plots.push(emptyPlot(col, row));
  }
  const seeds = {};
  for (const key of CROP_KEYS) seeds[key] = 3;
  return {
    seed,
    rng,
    plots,
    coins: 40,
    seeds,
    day: 1,
    dayTime: 0,            // seconds into the current day
    weather: 'sunny',
    weatherTomorrow: pick(rng, WEATHERS),
    orders: [newOrder(rng, 1), newOrder(rng, 1)],
    harvested: 0,
    earned: 0,
    tool: 'can',           // 'can' | 'trowel' | 'seed:<crop>'
    selectedSeed: 'lettuce',
    shopOpen: false,
    calendarOpen: false,
    messages: [],          // { text, ttl } toasts
    screen: 'title',       // 'title' | 'play' | 'summary'
    summary: null,         // { earnedToday, harvestedToday } at day end
    best: 0,
    muted: false,
  };
}

/** A market order: harvest this many of a crop before its day runs out. */
export function newOrder(rng, day) {
  const crop = pick(rng, CROP_KEYS);
  return {
    crop,
    want: 2 + Math.floor(rng() * 3),
    have: 0,
    day,
    done: false,
  };
}

/** The season index (0..3) and the day inside it (1..7) for a garden day. */
export function seasonOf(day) {
  const index = Math.floor((day - 1) / SEASON_DAYS) % 4;
  return { index, dayInSeason: ((day - 1) % SEASON_DAYS) + 1 };
}

/** How many plots currently hold a crop of the given kind. */
export function countCrop(world, crop) {
  let n = 0;
  for (const plot of world.plots) if (plot.crop === crop) n += 1;
  return n;
}

/** Coins a harvest of this plot pays (aphids halve it, rounded down). */
export function harvestValue(world, plot) {
  const crop = CROPS[plot.crop];
  if (!crop) return 0;
  return plot.aphid ? Math.floor(crop.value * 0.5) : crop.value;
}

/** Push a toast message that fades after a few seconds. */
export function say(world, text) {
  world.messages.push({ text, ttl: 3.5 });
  if (world.messages.length > 3) world.messages.shift();
}
