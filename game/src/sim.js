// The garden's rules: crops grow when watered, soil dries, the weather turns,
// weeds and aphids appear, and each day ends with a summary.

import { CROPS, CROP_KEYS, DAY_SECONDS, GRID, PEST, SEASONS, WEATHERS } from './config.js';
import { harvestValue, newOrder, say, seasonOf } from './state.js';
import { pick } from './rng.js';

/** Advance the world by `dt` seconds of real play. */
export function step(world, dt) {
  if (world.screen !== 'play') return;
  world.dayTime += dt;
  const season = SEASONS[seasonOf(world.day).index];

  // Growth and drying happen on a per-day rate, scaled by the season.
  const rate = (dt / DAY_SECONDS) * season.growth;
  for (const plot of world.plots) {
    if (plot.sparkle > 0) plot.sparkle -= dt;
    if (!plot.crop) continue;
    const crop = CROPS[plot.crop];
    plot.moisture = Math.max(0, plot.moisture - (crop.waterNeed * rate) / crop.growDays);
    if (plot.moisture > 0.15 && !plot.weed) {
      plot.growth = Math.min(1, plot.growth + rate / crop.growDays);
    }
  }

  // Rain waters every plot a little; a storm also invites aphids.
  if (world.weather === 'rain') {
    for (const plot of world.plots) plot.moisture = Math.min(1, plot.moisture + (dt / DAY_SECONDS) * 0.6);
  }

  // Toasts fade.
  for (const message of world.messages) message.ttl -= dt;
  world.messages = world.messages.filter((m) => m.ttl > 0);

  if (world.dayTime >= DAY_SECONDS) endDay(world);
}

/** Plant the selected seed in an empty plot. */
export function plant(world, plot) {
  if (plot.crop) return;
  const seed = world.selectedSeed;
  if (world.seeds[seed] <= 0) {
    say(world, `No ${CROPS[seed].name} seeds left — buy more at the shop (B).`);
    return;
  }
  world.seeds[seed] -= 1;
  plot.crop = seed;
  plot.growth = 0;
  plot.moisture = Math.max(plot.moisture, 0.4);
  say(world, `${CROPS[seed].name} planted.`);
}

/** Pour the can on a plot: soil drinks it at once. */
export function water(world, plot) {
  plot.moisture = 1;
  if (plot.weed) {
    plot.weed = false;
    say(world, 'Weeds washed away.');
  }
}

/** Pick a ripe crop: coins in, orders filled, a sparkle left behind. */
export function harvest(world, plot) {
  if (!plot.crop || plot.growth < 1) return;
  const value = harvestValue(world, plot);
  const crop = CROPS[plot.crop];
  world.coins += value;
  world.earned += value;
  world.harvested += 1;
  world.summary = world.summary || { earnedToday: 0, harvestedToday: 0 };
  world.summary.earnedToday += value;
  world.summary.harvestedToday += 1;
  for (const order of world.orders) {
    if (!order.done && order.crop === plot.crop) {
      order.have += 1;
      if (order.have >= order.want) {
        order.done = true;
        world.coins += 12;
        world.earned += 12;
        say(world, `Order done! +12 coins bonus.`);
      }
    }
  }
  plot.crop = null;
  plot.growth = 0;
  plot.aphid = false;
  plot.sparkle = 1.2;
  say(world, `Harvested a ${crop.name} (+${value} coins).`);
}

/** Clear a weed or shoo the aphids off a plot with the trowel. */
export function tend(world, plot) {
  if (plot.weed) {
    plot.weed = false;
    say(world, 'Weed pulled.');
    return;
  }
  if (plot.aphid) {
    plot.aphid = false;
    say(world, 'Aphids shooed away.');
  }
}

/** Buy one seed of a crop, if the purse allows. */
export function buySeed(world, crop) {
  const price = CROPS[crop].seedCost;
  if (world.coins < price) {
    say(world, `Not enough coins for ${CROPS[crop].name} seeds.`);
    return;
  }
  world.coins -= price;
  world.seeds[crop] += 1;
  say(world, `Bought a ${CROPS[crop].name} seed.`);
}

/** Roll the weather, the pests and the orders for a new day, then show the summary. */
export function endDay(world) {
  const earned = world.summary ? world.summary.earnedToday : 0;
  const picked = world.summary ? world.summary.harvestedToday : 0;
  world.summary = { earnedToday: earned, harvestedToday: picked };
  world.day += 1;
  world.dayTime = 0;
  world.weather = world.weatherTomorrow;
  world.weatherTomorrow = pick(world.rng, WEATHERS);

  // A new day brings new troubles: weeds and aphids on random planted plots.
  const planted = world.plots.filter((p) => p.crop);
  if (planted.length > 0) {
    if (world.rng() < PEST.weedChancePerDay) {
      const plot = planted[Math.floor(world.rng() * planted.length)];
      plot.weed = true;
    }
    if (world.rng() < PEST.aphidChancePerDay || world.weather === 'storm') {
      const plot = planted[Math.floor(world.rng() * planted.length)];
      plot.aphid = true;
    }
  }
  // Stale orders leave; fresh ones arrive.
  world.orders = world.orders.filter((o) => !o.done);
  while (world.orders.length < 2) world.orders.push(newOrder(world.rng, world.day));
  world.screen = 'summary';
}

/** Start the next day after the summary. */
export function nextDay(world) {
  world.summary = { earnedToday: 0, harvestedToday: 0 };
  world.screen = 'play';
}

/** The plot under a point in garden coordinates, or null. */
export function plotAt(x, y) {
  const col = Math.floor((x - GRID.x) / (GRID.plotW + GRID.gapX));
  const row = Math.floor((y - GRID.y) / (GRID.plotH + GRID.gapY));
  if (col < 0 || col >= GRID.cols || row < 0 || row >= GRID.rows) return null;
  const px = GRID.x + col * (GRID.plotW + GRID.gapX);
  const py = GRID.y + row * (GRID.plotH + GRID.gapY);
  if (x > px + GRID.plotW || y > py + GRID.plotH) return null;
  return { col, row };
}
