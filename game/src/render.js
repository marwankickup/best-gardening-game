// Every pixel of Sunnypatch Garden: the sky, the beds, the crops at each stage,
// the watering can in hand, the seed and harvest inventory, and the season's calendar.

import { CROPS, CROP_KEYS, DAY_SECONDS, FIELD, GRID, PALETTE, SEASONS, SEASON_DAYS } from './config.js';
import { seasonOf } from './state.js';

const TAU = Math.PI * 2;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, colour, align = 'left', weight = '600') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

/** A crop drawn at growth `g` (0..1) inside a plot of `w` by `h`. `iconScale` shrinks it for small slots. */
export function drawCrop(ctx, crop, g, x, y, w, h, t, iconScale = 1) {
  const cx = x + w / 2;
  const ground = y + h - 16;
  const size = (0.45 + 0.55 * g) * iconScale;
  ctx.save();
  ctx.translate(cx, ground);
  ctx.scale(size, size);
  if (crop === 'lettuce') {
    ctx.fillStyle = '#4d9c33';
    for (const [dx, dy, r] of [[-14, -10, 13], [12, -12, 12], [0, -20, 14], [-6, -6, 12], [8, -6, 11]]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#8fe06a';
    ctx.beginPath(); ctx.arc(-4, -14, 8, 0, TAU); ctx.arc(6, -10, 7, 0, TAU); ctx.fill();
  } else if (crop === 'carrot') {
    ctx.fillStyle = '#3f8f2f';
    for (const a of [-0.5, 0, 0.5]) {
      ctx.save(); ctx.rotate(a); ctx.fillRect(-3, -34, 6, 26); ctx.restore();
    }
    ctx.fillStyle = '#e8862e';
    ctx.beginPath(); ctx.moveTo(-13, -8); ctx.lineTo(13, -8); ctx.lineTo(0, 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f5a623';
    ctx.beginPath(); ctx.ellipse(0, -8, 13, 5, 0, 0, TAU); ctx.fill();
  } else if (crop === 'tomato') {
    ctx.fillStyle = '#3f8f2f';
    for (const [dx, dy, r] of [[-16, -12, 12], [14, -14, 12], [0, -22, 13], [-6, -6, 12], [8, -6, 11]]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#ef4b3f';
    const bob = Math.sin(t * 2) * 1;
    for (const [dx, dy] of [[-12, -8], [10, -14], [2, -2]]) {
      ctx.beginPath(); ctx.arc(dx, dy + bob, 7, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#ffd9d4';
    ctx.beginPath(); ctx.arc(-14, -10, 2, 0, TAU); ctx.arc(8, -16, 2, 0, TAU); ctx.fill();
  } else if (crop === 'strawberry') {
    ctx.fillStyle = '#2f7d32';
    for (const [dx, dy, r] of [[-15, -8, 10], [13, -10, 10], [0, -16, 11]]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#ff5c8a';
    for (const [dx, dy] of [[-12, 0], [10, -4], [0, 6]]) {
      ctx.beginPath(); ctx.moveTo(dx, dy + 7); ctx.quadraticCurveTo(dx - 7, dy - 2, dx, dy - 6);
      ctx.quadraticCurveTo(dx + 7, dy - 2, dx, dy + 7); ctx.fill();
    }
    ctx.fillStyle = '#ffe9f1';
    ctx.fillRect(-13, -3, 2, 2); ctx.fillRect(9, -7, 2, 2);
  } else if (crop === 'sunflower') {
    ctx.strokeStyle = '#3f8f2f'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -46); ctx.stroke();
    ctx.fillStyle = '#3f8f2f';
    ctx.beginPath(); ctx.ellipse(-12, -18, 10, 5, -0.6, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, -26, 10, 5, 0.6, 0, TAU); ctx.fill();
    const cx0 = 0, cy0 = -56;
    ctx.fillStyle = '#ffd94d';
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * TAU;
      ctx.save(); ctx.translate(cx0, cy0); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(14, 0, 10, 5, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = '#6b4a1f';
    ctx.beginPath(); ctx.arc(cx0, cy0, 11, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8a6530';
    ctx.beginPath(); ctx.arc(cx0 - 3, cy0 - 3, 2, 0, TAU); ctx.arc(cx0 + 4, cy0 + 2, 2, 0, TAU); ctx.fill();
  } else if (crop === 'pumpkin') {
    ctx.fillStyle = '#e07b1f';
    ctx.beginPath(); ctx.ellipse(0, -12, 26, 18, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#b85c10'; ctx.lineWidth = 2;
    for (const dx of [-12, 0, 12]) {
      ctx.beginPath(); ctx.ellipse(dx * 0.6, -12, 8, 18, 0, 0, TAU); ctx.stroke();
    }
    ctx.strokeStyle = '#3f8f2f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -28); ctx.quadraticCurveTo(4, -36, 10, -34); ctx.stroke();
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath(); ctx.arc(-8, -16, 2, 0, TAU); ctx.arc(8, -14, 2, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/** One plot of soil with its crop, weeds, aphids and water state. */
function drawPlot(ctx, plot, world, t) {
  const x = GRID.x + plot.col * (GRID.plotW + GRID.gapX);
  const y = GRID.y + plot.row * (GRID.plotH + GRID.gapY);
  const w = GRID.plotW, h = GRID.plotH;
  const dry = plot.moisture < 0.25;
  ctx.fillStyle = dry ? '#9a6b3f' : plot.moisture > 0.7 ? '#5d3d22' : '#7d4f2c';
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.stroke();
  // Furrows.
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath(); ctx.moveTo(x + 8, y + (h / 4) * i); ctx.lineTo(x + w - 8, y + (h / 4) * i); ctx.stroke();
  }
  if (dry) {
    ctx.strokeStyle = 'rgba(60,30,10,0.5)';
    ctx.beginPath(); ctx.moveTo(x + 30, y + 20); ctx.lineTo(x + 44, y + 40);
    ctx.moveTo(x + 100, y + 70); ctx.lineTo(x + 86, y + 92); ctx.stroke();
    text(ctx, '💧', x + w - 26, y + 24, 18, '#fff');
  }
  if (plot.crop) {
    drawCrop(ctx, plot.crop, plot.growth, x + 14, y + 10, w - 28, h - 30, t);
    if (plot.growth >= 1) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 4);
      ctx.fillStyle = `rgba(255, 215, 90, ${0.25 + 0.3 * pulse})`;
      roundRect(ctx, x + 3, y + 3, w - 6, h - 6, 10);
      ctx.stroke();
      ctx.strokeStyle = '#ffd75a'; ctx.lineWidth = 2; ctx.stroke();
      text(ctx, 'READY', x + w / 2, y + 14, 13, '#ffe9a8', 'center', '800');
    } else {
      // Growth bar.
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      roundRect(ctx, x + 14, y + h - 14, w - 28, 7, 3); ctx.fill();
      ctx.fillStyle = '#8fe06a';
      roundRect(ctx, x + 14, y + h - 14, (w - 28) * plot.growth, 7, 3); ctx.fill();
    }
  }
  if (plot.weed) {
    ctx.strokeStyle = '#2c5d1e'; ctx.lineWidth = 3;
    for (const [dx, dy] of [[14, 18], [22, 14], [30, 20]]) {
      ctx.beginPath(); ctx.moveTo(x + dx, y + h - 12); ctx.lineTo(x + dx + 3, y + h - dy); ctx.stroke();
    }
  }
  if (plot.aphid) {
    ctx.fillStyle = '#222';
    for (const [dx, dy] of [[w - 34, 26], [w - 22, 34], [w - 30, 44]]) {
      ctx.beginPath(); ctx.arc(x + dx, y + dy, 3.5, 0, TAU); ctx.fill();
    }
    text(ctx, '🐛', x + w - 24, y + 52, 14, '#fff');
  }
  if (plot.sparkle > 0) {
    ctx.fillStyle = `rgba(255, 240, 150, ${Math.min(1, plot.sparkle)})`;
    for (const [dx, dy] of [[30, 40], [w - 30, 60], [w / 2, 30]]) {
      ctx.beginPath(); ctx.arc(x + dx, y + dy, 3, 0, TAU); ctx.fill();
    }
  }
}

function drawSky(ctx, world, t) {
  const { index } = seasonOf(world.day);
  const season = SEASONS[index];
  const g = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  g.addColorStop(0, season.sky);
  g.addColorStop(0.6, season.grass);
  g.addColorStop(1, '#3d2c17');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  // The sun crosses the sky through the day.
  const progress = world.dayTime / DAY_SECONDS;
  const sunX = 120 + progress * 1040;
  const sunY = 60 + Math.sin(progress * Math.PI) * -18;
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255, 217, 77, 0.25)';
  ctx.beginPath(); ctx.arc(sunX, sunY, 40, 0, TAU); ctx.fill();
  // Clouds drift; rain streaks when the weather says so.
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 3; i += 1) {
    const cx = ((t * 12 + i * 420) % 1400) - 60;
    const cy = 40 + i * 26;
    ctx.beginPath(); ctx.ellipse(cx, cy, 52, 16, 0, 0, TAU); ctx.ellipse(cx + 34, cy + 6, 38, 13, 0, 0, TAU); ctx.fill();
  }
  if (world.weather === 'rain' || world.weather === 'storm') {
    ctx.strokeStyle = world.weather === 'storm' ? 'rgba(180,200,230,0.7)' : 'rgba(120,170,220,0.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 40; i += 1) {
      const rx = (i * 97 + t * 260) % 1300;
      const ry = (i * 53 + t * 420) % 720;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 16); ctx.stroke();
    }
    if (world.weather === 'storm') {
      ctx.fillStyle = 'rgba(40,50,80,0.18)';
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    }
  }
}

function drawHud(ctx, world) {
  const { index, dayInSeason } = seasonOf(world.day);
  const season = SEASONS[index];
  ctx.fillStyle = 'rgba(20,16,8,0.55)';
  ctx.fillRect(0, 0, FIELD.width, 52);
  text(ctx, '🌻 Sunnypatch Garden', 16, 27, 22, PALETTE.text, 'left', '800');
  // The season's calendar strip: seven day cells, today lit.
  const calX = 430, calY = 10, cell = 34;
  text(ctx, season.name, calX - 8, 27, 15, PALETTE.gold, 'right', '700');
  for (let d = 1; d <= SEASON_DAYS; d += 1) {
    const x = calX + (d - 1) * (cell + 4);
    const today = d === dayInSeason;
    ctx.fillStyle = today ? PALETTE.gold : 'rgba(255,255,255,0.16)';
    roundRect(ctx, x, calY, cell, cell, 7); ctx.fill();
    text(ctx, String(d), x + cell / 2, calY + cell / 2 + 1, 14, today ? '#3d2c17' : PALETTE.text, 'center', '700');
  }
  const weatherIcon = { sunny: '☀️', cloudy: '☁️', rain: '🌧️', storm: '⛈️' }[world.weather];
  text(ctx, `${weatherIcon} ${world.weather}`, 700, 27, 15, PALETTE.text, 'left', '600');
  text(ctx, `Day ${world.day}`, 830, 27, 15, PALETTE.text, 'left', '600');
  text(ctx, `🪙 ${world.coins}`, 1000, 27, 18, PALETTE.gold, 'left', '800');
  text(ctx, `🌾 ${world.harvested}`, 1150, 27, 15, PALETTE.text, 'left', '600');
}

function drawOrders(ctx, world) {
  ctx.fillStyle = 'rgba(20,16,8,0.55)';
  roundRect(ctx, 8, 110, 154, 280, 12); ctx.fill();
  text(ctx, '📋 Market orders', 16, 132, 14, PALETTE.gold, 'left', '700');
  let y = 162;
  for (const order of world.orders) {
    const crop = CROPS[order.crop];
    text(ctx, `${crop.name} ${order.have}/${order.want}`, 16, y, 14, order.done ? '#8fe06a' : PALETTE.text);
    text(ctx, order.done ? '✓ done' : `+${crop.value * order.want + 12} coins`, 16, y + 18, 12, PALETTE.muted);
    y += 52;
  }
  text(ctx, 'Harvest crops to fill', 16, y + 8, 12, PALETTE.muted);
  text(ctx, 'orders and earn bonuses.', 16, y + 26, 12, PALETTE.muted);
  text(ctx, 'Keys 1-6 pick seeds,', 16, y + 52, 12, PALETTE.muted);
  text(ctx, 'B opens the shop,', 16, y + 70, 12, PALETTE.muted);
  text(ctx, 'C the calendar.', 16, y + 88, 12, PALETTE.muted);
}

function drawInventory(ctx, world, mouse) {
  const y = 622;
  ctx.fillStyle = 'rgba(20,16,8,0.6)';
  ctx.fillRect(0, y, FIELD.width, 98);
  text(ctx, 'Seeds', 16, y + 20, 13, PALETTE.muted, 'left', '700');
  let x = 16;
  for (const key of CROP_KEYS) {
    const crop = CROPS[key];
    const selected = world.tool === `seed:${key}`;
    const w = 118;
    ctx.fillStyle = selected ? '#f2c230' : 'rgba(255,255,255,0.12)';
    roundRect(ctx, x, y + 30, w, 58, 10); ctx.fill();
    if (selected) {
      ctx.strokeStyle = '#3d2c17'; ctx.lineWidth = 2; ctx.stroke();
    }
    drawCrop(ctx, key, 1, x + 6, y + 34, 40, 50, 0, 0.55);
    text(ctx, crop.name, x + 50, y + 48, 13, selected ? '#3d2c17' : PALETTE.text, 'left', '700');
    text(ctx, `×${world.seeds[key]}  [${crop.key}]`, x + 50, y + 68, 12, selected ? '#3d2c17' : PALETTE.muted);
    x += w + 10;
  }
  // Tools: watering can and trowel.
  const tools = [
    { id: 'can', label: 'Watering can', icon: '🚿', hint: '[W]' },
    { id: 'trowel', label: 'Trowel', icon: '🪏', hint: '[T]' },
  ];
  for (const tool of tools) {
    const selected = world.tool === tool.id;
    const w = 128;
    ctx.fillStyle = selected ? '#4db2e8' : 'rgba(255,255,255,0.12)';
    roundRect(ctx, x, y + 30, w, 58, 10); ctx.fill();
    text(ctx, `${tool.icon} ${tool.label}`, x + 12, y + 52, 13, selected ? '#0d2c40' : PALETTE.text, 'left', '700');
    text(ctx, tool.hint, x + 12, y + 70, 11, selected ? '#0d2c40' : PALETTE.muted);
    x += w + 10;
  }
  // Shop button.
  ctx.fillStyle = '#f2c230';
  roundRect(ctx, x, y + 30, 118, 58, 10); ctx.fill();
  text(ctx, '🛒 Seed shop', x + 59, y + 52, 14, '#3d2c17', 'center', '800');
  text(ctx, '[B]', x + 59, y + 70, 11, '#3d2c17', 'center');
}

function drawShop(ctx, world) {
  ctx.fillStyle = 'rgba(10,8,4,0.6)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  const w = 620, h = 440, x = (FIELD.width - w) / 2, y = 120;
  ctx.fillStyle = '#2c2417';
  roundRect(ctx, x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, '🛒 Seed shop', x + 24, y + 36, 22, PALETTE.gold, 'left', '800');
  text(ctx, `Your coins: ${world.coins}`, x + w - 24, y + 36, 16, PALETTE.text, 'right', '700');
  let rowY = y + 72;
  for (const key of CROP_KEYS) {
    const crop = CROPS[key];
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    roundRect(ctx, x + 24, rowY, w - 48, 48, 10); ctx.fill();
    drawCrop(ctx, key, 1, x + 30, rowY + 2, 40, 44, 0, 0.55);
    text(ctx, crop.name, x + 84, rowY + 16, 15, PALETTE.text, 'left', '700');
    text(ctx, `grows in ${crop.growDays} days · sells for ${crop.value} coins`, x + 84, rowY + 34, 12, PALETTE.muted);
    text(ctx, `×${world.seeds[key]} owned`, x + w - 170, rowY + 16, 13, PALETTE.text, 'right');
    text(ctx, `${crop.seedCost} coins`, x + w - 170, rowY + 34, 13, PALETTE.gold, 'right', '700');
    rowY += 54;
  }
  text(ctx, 'Click a row to buy one seed · press B or Esc to close', x + w / 2, y + h - 20, 13, PALETTE.muted, 'center');
}

function drawCalendar(ctx, world) {
  ctx.fillStyle = 'rgba(10,8,4,0.6)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  const w = 640, h = 400, x = (FIELD.width - w) / 2, y = 130;
  ctx.fillStyle = '#2c2417';
  roundRect(ctx, x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, '📅 Season calendar', x + 24, y + 36, 22, PALETTE.gold, 'left', '800');
  text(ctx, `Today is Day ${world.day}`, x + w - 24, y + 36, 15, PALETTE.text, 'right', '700');
  const { index, dayInSeason } = seasonOf(world.day);
  let rowY = y + 80;
  SEASONS.forEach((season, s) => {
    text(ctx, season.name, x + 24, rowY + 14, 16, s === index ? PALETTE.gold : PALETTE.text, 'left', '700');
    text(ctx, `growth ×${season.growth}`, x + 150, rowY + 14, 13, PALETTE.muted);
    for (let d = 1; d <= SEASON_DAYS; d += 1) {
      const cx = x + 250 + (d - 1) * 48;
      const today = s === index && d === dayInSeason;
      ctx.fillStyle = today ? PALETTE.gold : 'rgba(255,255,255,0.12)';
      roundRect(ctx, cx, rowY, 40, 32, 7); ctx.fill();
      text(ctx, String(d), cx + 20, rowY + 17, 14, today ? '#3d2c17' : PALETTE.text, 'center', '700');
    }
    rowY += 52;
  });
  text(ctx, 'Each season lasts 7 days. Spring grows fastest, winter slowest.', x + w / 2, y + h - 44, 13, PALETTE.muted, 'center');
  text(ctx, 'Rain waters every plot for free — storms bring aphids.', x + w / 2, y + h - 22, 13, PALETTE.muted, 'center');
}

function drawTitle(ctx, world, t) {
  drawSky(ctx, world, t);
  for (const plot of world.plots) drawPlot(ctx, plot, world, t);
  ctx.fillStyle = 'rgba(10,8,4,0.55)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  text(ctx, '🌻', FIELD.width / 2, 150, 90, '#fff', 'center');
  text(ctx, 'Sunnypatch Garden', FIELD.width / 2, 250, 64, PALETTE.text, 'center', '800');
  text(ctx, 'Plant seeds, water them, chase the aphids away — and sell a fine harvest.', FIELD.width / 2, 300, 20, PALETTE.muted, 'center');
  const pulse = 0.6 + 0.4 * Math.sin(t * 3);
  ctx.fillStyle = `rgba(242,194,48,${0.85 + 0.15 * pulse})`;
  roundRect(ctx, FIELD.width / 2 - 170, 350, 340, 62, 14); ctx.fill();
  text(ctx, 'Click to start gardening', FIELD.width / 2, 382, 20, '#3d2c17', 'center', '800');
  text(ctx, 'Keys 1-6 pick seeds · W watering can · T trowel · B shop · C calendar', FIELD.width / 2, 450, 15, PALETTE.text, 'center');
  text(ctx, 'Click a plot to plant or water · click a ripe crop to harvest it', FIELD.width / 2, 476, 15, PALETTE.text, 'center');
  text(ctx, 'A day lasts 60 seconds · fill market orders for bonus coins', FIELD.width / 2, 502, 15, PALETTE.text, 'center');
}

function drawSummary(ctx, world) {
  drawSky(ctx, world, 0);
  for (const plot of world.plots) drawPlot(ctx, plot, world, 0);
  ctx.fillStyle = 'rgba(10,8,4,0.6)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  const w = 520, h = 330, x = (FIELD.width - w) / 2, y = 170;
  ctx.fillStyle = '#2c2417';
  roundRect(ctx, x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, `Day ${world.day - 1} is done`, x + w / 2, y + 46, 26, PALETTE.gold, 'center', '800');
  const s = world.summary || { earnedToday: 0, harvestedToday: 0 };
  text(ctx, `🌾 Harvested: ${s.harvestedToday} crops`, x + w / 2, y + 110, 18, PALETTE.text, 'center');
  text(ctx, `🪙 Earned today: ${s.earnedToday} coins`, x + w / 2, y + 148, 18, PALETTE.text, 'center');
  text(ctx, `Total coins: ${world.coins}  ·  Total harvest: ${world.harvested}`, x + w / 2, y + 186, 16, PALETTE.muted, 'center');
  const { index } = seasonOf(world.day);
  text(ctx, `Tomorrow: Day ${world.day} of ${SEASONS[index].name} — ${world.weatherTomorrow}`, x + w / 2, y + 224, 15, PALETTE.text, 'center');
  text(ctx, 'Click to start the next day', x + w / 2, y + 272, 18, PALETTE.gold, 'center', '700');
}

function drawToasts(ctx, world) {
  let y = 606;
  for (const message of world.messages) {
    ctx.globalAlpha = Math.min(1, message.ttl);
    text(ctx, message.text, FIELD.width / 2, y, 15, '#fff', 'center', '600');
    ctx.globalAlpha = 1;
    y -= 24;
  }
}

/** The watering can (or seed packet, or trowel) that follows the mouse. */
function drawCursor(ctx, world, mouse) {
  if (!mouse) return;
  const { x, y } = mouse;
  if (world.tool === 'can') {
    ctx.fillStyle = '#4db2e8';
    roundRect(ctx, x - 14, y - 10, 30, 20, 5); ctx.fill();
    ctx.fillRect(x + 14, y - 14, 18, 6);
    ctx.fillStyle = '#2b7fb8';
    ctx.fillRect(x - 18, y - 14, 8, 6);
    ctx.fillStyle = '#9fd8f5';
    for (const [dx, dy] of [[26, 2], [30, 10], [24, 14]]) {
      ctx.beginPath(); ctx.arc(x + dx, y + dy, 2.5, 0, TAU); ctx.fill();
    }
  } else if (world.tool.startsWith('seed:')) {
    const crop = CROPS[world.tool.slice(5)];
    ctx.fillStyle = '#f5e6c8';
    roundRect(ctx, x - 12, y - 16, 24, 32, 4); ctx.fill();
    ctx.fillStyle = crop.colour;
    ctx.beginPath(); ctx.arc(x, y - 4, 6, 0, TAU); ctx.fill();
    text(ctx, crop.name, x, y + 28, 11, '#fff', 'center', '700');
  } else if (world.tool === 'trowel') {
    ctx.fillStyle = '#c9c9c9';
    ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.lineTo(x + 10, y + 4); ctx.lineTo(x - 10, y + 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a5a33';
    ctx.fillRect(x - 3, y + 4, 6, 14);
  }
}

/** Draw one frame of the garden. `t` is seconds since boot, `mouse` the pointer. */
export function draw(ctx, world, t, mouse) {
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);
  if (world.screen === 'title') {
    drawTitle(ctx, world, t);
    return;
  }
  drawSky(ctx, world, t);
  for (const plot of world.plots) drawPlot(ctx, plot, world, t);
  drawHud(ctx, world);
  drawOrders(ctx, world);
  drawInventory(ctx, world, mouse);
  drawToasts(ctx, world);
  if (world.screen === 'summary') drawSummary(ctx, world);
  else if (world.shopOpen) drawShop(ctx, world);
  else if (world.calendarOpen) drawCalendar(ctx, world);
  else drawCursor(ctx, world, mouse);
}
