// The screenshot scenes behind ?shot=garden|shop|harvest|season. Each one sets the
// world to a fixed, deterministic state and returns the mouse position to draw,
// so the frame is what real play looks like and the same seed always gives the same frame.

import { CROPS } from './config.js';
import { say } from './state.js';

/** Plant a crop at a stage in a plot: growth 0..1, moisture 0..1. */
function setPlot(world, col, row, crop, growth, moisture) {
  const plot = world.plots[row * 6 + col];
  plot.crop = crop;
  plot.growth = growth;
  plot.moisture = moisture;
  return plot;
}

/** The cover: a mid-game garden with crops at several stages and the can in hand. */
function stageGarden(world) {
  world.screen = 'play';
  world.day = 4;
  world.dayTime = 30;
  world.weather = 'sunny';
  world.coins = 86;
  world.harvested = 12;
  world.earned = 132;
  world.tool = 'can';
  setPlot(world, 0, 0, 'lettuce', 0.2, 0.9);
  setPlot(world, 1, 0, 'carrot', 0.55, 0.7);
  setPlot(world, 2, 0, 'tomato', 0.8, 0.6);
  setPlot(world, 3, 0, 'strawberry', 1, 0.5);
  setPlot(world, 4, 0, 'sunflower', 0.65, 0.75);
  setPlot(world, 5, 0, 'pumpkin', 0.35, 0.85);
  setPlot(world, 0, 1, 'tomato', 1, 0.4);
  setPlot(world, 1, 1, 'lettuce', 0.9, 0.6);
  setPlot(world, 2, 1, 'carrot', 0.15, 0.95);
  setPlot(world, 3, 1, 'pumpkin', 1, 0.5);
  setPlot(world, 4, 1, 'sunflower', 0.3, 0.8);
  setPlot(world, 5, 1, 'strawberry', 0.7, 0.65);
  setPlot(world, 0, 2, 'carrot', 1, 0.45);
  setPlot(world, 1, 2, 'tomato', 0.45, 0.7);
  setPlot(world, 2, 2, 'lettuce', 0.6, 0.55);
  setPlot(world, 3, 2, 'sunflower', 1, 0.5);
  setPlot(world, 4, 2, 'strawberry', 0.25, 0.9);
  setPlot(world, 5, 2, 'pumpkin', 0.85, 0.6);
  world.plots[1 * 6 + 2].weed = true;
  world.plots[0 * 6 + 4].aphid = true;
  world.orders = [
    { crop: 'tomato', want: 4, have: 2, day: 4, done: false },
    { crop: 'pumpkin', want: 2, have: 0, day: 4, done: false },
  ];
  say(world, 'Tomato is ready — click it to harvest!');
  return { x: 890, y: 310 };
}

/** The shop open over the garden, with a healthy purse. */
function stageShop(world) {
  stageGarden(world);
  world.coins = 64;
  world.shopOpen = true;
  return { x: 640, y: 360 };
}

/** Harvest time: ripe crops everywhere, a sparkle, and a full purse. */
function stageHarvest(world) {
  world.screen = 'play';
  world.day = 6;
  world.dayTime = 42;
  world.weather = 'cloudy';
  world.coins = 132;
  world.harvested = 21;
  world.earned = 248;
  world.tool = 'seed:tomato';
  world.selectedSeed = 'tomato';
  setPlot(world, 0, 0, 'pumpkin', 1, 0.5);
  setPlot(world, 1, 0, 'tomato', 1, 0.45);
  setPlot(world, 2, 0, 'strawberry', 1, 0.5);
  setPlot(world, 3, 0, 'tomato', 0.95, 0.6);
  setPlot(world, 4, 0, 'sunflower', 1, 0.5);
  setPlot(world, 5, 0, 'carrot', 1, 0.4);
  setPlot(world, 0, 1, 'lettuce', 1, 0.5);
  setPlot(world, 1, 1, 'pumpkin', 0.9, 0.55);
  setPlot(world, 2, 1, 'tomato', 1, 0.45);
  setPlot(world, 3, 1, 'carrot', 0.7, 0.7);
  setPlot(world, 4, 1, 'strawberry', 1, 0.5);
  setPlot(world, 5, 1, 'sunflower', 0.85, 0.6);
  setPlot(world, 0, 2, 'tomato', 0.6, 0.65);
  setPlot(world, 1, 2, 'carrot', 1, 0.4);
  setPlot(world, 2, 2, 'lettuce', 0.35, 0.8);
  setPlot(world, 3, 2, 'pumpkin', 1, 0.5);
  setPlot(world, 4, 2, 'tomato', 0.2, 0.9);
  setPlot(world, 5, 2, 'sunflower', 1, 0.5);
  world.plots[0].sparkle = 1;
  world.orders = [
    { crop: 'tomato', want: 4, have: 4, day: 6, done: true },
    { crop: 'pumpkin', want: 2, have: 1, day: 6, done: false },
  ];
  say(world, 'Harvested a Pumpkin (+26 coins).');
  return { x: 380, y: 250 };
}

/** Late autumn: the calendar open over a pumpkin patch. */
function stageSeason(world) {
  world.screen = 'play';
  world.day = 16;
  world.dayTime = 24;
  world.weather = 'cloudy';
  world.coins = 104;
  world.harvested = 34;
  world.earned = 310;
  world.tool = 'can';
  setPlot(world, 0, 0, 'pumpkin', 1, 0.5);
  setPlot(world, 1, 0, 'pumpkin', 0.9, 0.55);
  setPlot(world, 2, 0, 'pumpkin', 1, 0.45);
  setPlot(world, 3, 0, 'sunflower', 0.8, 0.6);
  setPlot(world, 4, 0, 'carrot', 1, 0.4);
  setPlot(world, 5, 0, 'lettuce', 0.5, 0.7);
  setPlot(world, 0, 1, 'tomato', 0.7, 0.6);
  setPlot(world, 1, 1, 'pumpkin', 1, 0.5);
  setPlot(world, 2, 1, 'strawberry', 0.85, 0.55);
  setPlot(world, 3, 1, 'pumpkin', 0.6, 0.65);
  setPlot(world, 4, 1, 'carrot', 0.4, 0.8);
  setPlot(world, 5, 1, 'sunflower', 1, 0.5);
  setPlot(world, 0, 2, 'lettuce', 0.9, 0.55);
  setPlot(world, 1, 2, 'tomato', 1, 0.45);
  setPlot(world, 2, 2, 'pumpkin', 0.75, 0.6);
  setPlot(world, 3, 2, 'carrot', 1, 0.4);
  setPlot(world, 4, 2, 'strawberry', 0.3, 0.85);
  setPlot(world, 5, 2, 'sunflower', 0.9, 0.55);
  world.calendarOpen = true;
  world.orders = [
    { crop: 'pumpkin', want: 3, have: 1, day: 16, done: false },
    { crop: 'carrot', want: 4, have: 3, day: 16, done: false },
  ];
  return { x: 640, y: 360 };
}

/** Set the world to the named scene and return the mouse position to draw. */
export function stageShot(name, world) {
  if (name === 'shop') return stageShop(world);
  if (name === 'harvest') return stageHarvest(world);
  if (name === 'season') return stageSeason(world);
  return stageGarden(world);
}

// Keep the import used: crop names feed the shop and order text.
export const CROP_NAMES = Object.values(CROPS).map((c) => c.name);
