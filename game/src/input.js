// Mouse and keyboard: plant, water, harvest, tend, shop, and the calendar.

import { CROP_KEYS, CROPS, FIELD } from './config.js';
import { buySeed, harvest, nextDay, plant, plotAt, tend, water } from './sim.js';
import { say } from './state.js';

/** Convert a client point on the canvas to garden coordinates. */
export function toGarden(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * FIELD.width,
    y: ((clientY - rect.top) / rect.height) * FIELD.height,
  };
}

function inBox(x, y, bx, by, bw, bh) {
  return x >= bx && x <= bx + bw && y >= by && y <= by + bh;
}

/** The inventory bar's hit boxes, matching render.js exactly. */
function inventoryHit(world, x, y) {
  if (y < 652 || y > 710) return null;
  let sx = 16;
  for (const key of CROP_KEYS) {
    if (inBox(x, y, sx, 652, 118, 58)) return { kind: 'seed', key };
    sx += 128;
  }
  if (inBox(x, y, sx, 652, 128, 58)) return { kind: 'tool', id: 'can' };
  sx += 138;
  if (inBox(x, y, sx, 652, 128, 58)) return { kind: 'tool', id: 'trowel' };
  sx += 138;
  if (inBox(x, y, sx, 652, 118, 58)) return { kind: 'shop' };
  return null;
}

/** A click on the garden while playing. */
function clickPlay(world, x, y) {
  const hit = inventoryHit(world, x, y);
  if (hit) {
    if (hit.kind === 'seed') {
      world.tool = `seed:${hit.key}`;
      world.selectedSeed = hit.key;
    } else if (hit.kind === 'tool') {
      world.tool = hit.id;
    } else if (hit.kind === 'shop') {
      world.shopOpen = !world.shopOpen;
      world.calendarOpen = false;
    }
    return;
  }
  const found = plotAt(x, y);
  if (!found) return;
  const plot = world.plots[found.row * 6 + found.col];
  if (plot.crop && plot.growth >= 1) {
    harvest(world, plot);
    return;
  }
  if (world.tool === 'can') water(world, plot);
  else if (world.tool === 'trowel') tend(world, plot);
  else if (world.tool.startsWith('seed:')) plant(world, plot);
}

/** A click on the shop panel: a row buys one seed of that crop. */
function clickShop(world, x, y) {
  const panelX = (FIELD.width - 620) / 2;
  const panelY = 120;
  let rowY = panelY + 72;
  for (const key of CROP_KEYS) {
    if (inBox(x, y, panelX + 24, rowY, 620 - 48, 48)) {
      buySeed(world, key);
      return;
    }
    rowY += 54;
  }
  // A click outside the panel closes it.
  if (!inBox(x, y, panelX, panelY, 620, 440)) world.shopOpen = false;
}

/** Handle one click at garden coordinates. */
export function handleClick(world, x, y) {
  if (world.screen === 'title') {
    world.screen = 'play';
    say(world, 'Welcome to Sunnypatch! Plant a seed to begin.');
    return;
  }
  if (world.screen === 'summary') {
    nextDay(world);
    return;
  }
  if (world.shopOpen) {
    clickShop(world, x, y);
    return;
  }
  if (world.calendarOpen) {
    world.calendarOpen = false;
    return;
  }
  clickPlay(world, x, y);
}

/** Handle one key press. */
export function handleKey(world, key) {
  if (key === 'Escape') {
    world.shopOpen = false;
    world.calendarOpen = false;
    return;
  }
  if (world.screen !== 'play') return;
  const lower = key.toLowerCase();
  if (lower === 'w') world.tool = 'can';
  else if (lower === 't') world.tool = 'trowel';
  else if (lower === 'b') {
    world.shopOpen = !world.shopOpen;
    world.calendarOpen = false;
  } else if (lower === 'c') {
    world.calendarOpen = !world.calendarOpen;
    world.shopOpen = false;
  } else {
    for (const crop of CROP_KEYS) {
      if (CROPS[crop].key === key) {
        world.tool = `seed:${crop}`;
        world.selectedSeed = crop;
      }
    }
  }
}
