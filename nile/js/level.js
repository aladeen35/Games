/* Level data built with small helpers. Rows 0..13, ground surface on row 11. */
(function () {
  const E = 0, GROUND = 1, STONE = 2, BRICK = 3, BOX = 4, USED = 5, PALM = 6, BRIDGE = 7, WATER = 8, FAKE = 9;
  const TILE = { E, GROUND, STONE, BRICK, BOX, USED, PALM, BRIDGE, WATER, FAKE };

  function khartoum() {
    const W = 216, H = 14, GR = 11;
    const g = new Uint8Array(W * H);
    const boxes = {};
    const ents = [];
    const at = (x, y) => x + y * W;
    const set = (x, y, v) => { if (x >= 0 && x < W && y >= 0 && y < H) g[at(x, y)] = v; };
    const fill = (x0, x1, y0, y1, v) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) set(x, y, v); };
    const ground = (x0, x1, top) => fill(x0, x1, top == null ? GR : top, H - 1, GROUND);
    const water = (x0, x1) => { for (let x = x0; x <= x1; x++) for (let y = GR; y < H; y++) if (!g[at(x, y)]) set(x, y, WATER); };
    const box = (x, y, what) => { set(x, y, BOX); boxes[at(x, y)] = what; };
    const bead = (x, y) => ents.push({ t: 'bead', x, y });
    const beads = (x0, x1, y) => { for (let x = x0; x <= x1; x++) bead(x, y); };
    const arc = (x0, n, y, h) => { for (let i = 0; i < n; i++) ents.push({ t: 'bead', x: x0 + i, y: y - Math.sin((i + 0.5) / n * Math.PI) * h }); };
    const e = (t, x, y, o) => ents.push(Object.assign({ t, x, y }, o || {}));

    // A — start bank
    ground(0, 32);
    e('start', 2, GR);
    e('sign', 4, GR, { hint: 'move' });
    beads(7, 9, 9.5);
    e('sign', 11, GR, { hint: 'high' });
    fill(14, 15, 9, 10, STONE); fill(15, 15, 8, 8, STONE);
    beads(14, 15, 7.5); bead(15, 6.5);

    // B — first Nile boxes
    e('sign', 18, GR, { hint: 'box' });
    box(20, 7, 'bead'); set(21, 7, BRICK); box(22, 7, 'beads'); set(23, 7, BRICK); box(24, 7, 'bead');
    box(22, 3, 'bead');
    e('sign', 26, GR, { hint: 'stomp' });
    e('mist', 30, GR);

    // C — first water gap
    water(33, 35);
    arc(32, 5, 9.5, 2);
    e('sign', 31.2, GR, { hint: 'water' });

    // D — pillars and sand bugs
    ground(36, 50);
    fill(39, 39, 9, 10, STONE); fill(44, 44, 8, 10, STONE); fill(48, 48, 9, 10, STONE);
    bead(39, 8); bead(44, 7); bead(48, 8);
    e('bug', 41.5, GR); e('bug', 46.5, GR);
    e('sign', 49.5, GR, { hint: 'run' });

    // E — river crossing with a boat and palm fronds
    water(51, 65);
    e('boat', 52, GR, { w: 3 });
    fill(57, 58, 8, 8, PALM); fill(61, 62, 7, 7, PALM);
    beads(57, 58, 7); beads(61, 62, 6);

    // F — checkpoint and staircase to the first city symbol
    ground(66, 84);
    e('check', 68, GR);
    fill(72, 75, 10, 10, STONE); fill(73, 75, 9, 9, STONE); fill(74, 75, 8, 8, STONE); fill(75, 75, 7, 7, STONE);
    fill(77, 81, 5, 5, BRIDGE);
    e('token', 80, 4);
    beads(77, 79, 4);
    e('fly', 80, 8.6, { range: 3 });
    e('mist', 83, GR);

    // G — the confluence: bridge over White and Blue Nile
    water(85, 103);
    e('nileSplit', 94);
    fill(86, 91, 8, 8, BRIDGE); fill(94, 96, 8, 8, BRIDGE); fill(98, 102, 8, 8, BRIDGE);
    fill(89, 89, 9, 13, STONE); fill(95, 95, 9, 13, STONE); fill(100, 100, 9, 13, STONE);
    e('mist', 88, 8); e('mist', 100.5, 8);
    beads(86, 91, 7); arc(91, 4, 7.5, 1.2); beads(98, 102, 7);
    e('boat', 90, GR, { w: 3 });
    e('boat', 96, GR, { w: 3 });
    e('token', 97.5, 9.1);

    // H — the market and the secret room
    ground(104, 150);
    fill(108, 114, 7, 7, BRICK); box(110, 7, 'beads'); box(112, 7, 'heart');
    beads(108, 114, 6);
    e('bug', 110, GR); e('bug', 115.5, GR);
    e('buddy', 105.5, GR); e('sign', 104.6, GR, { hint: 'buddy' });
    e('sign', 116.6, GR, { hint: 'secret' });
    set(118, 10, STONE);
    fill(120, 125, 7, 10, STONE);
    fill(121, 124, 9, 10, E); set(120, 9, FAKE); set(120, 10, FAKE);
    e('star', 122.5, 9.6); beads(121, 124, 9.2); e('secret', 120, 9, { w: 5, h: 2 });
    beads(120, 125, 6);

    // I — pits after the wall
    water(131, 133); water(139, 142);
    fill(140, 141, 8, 8, PALM);
    box(135, 7, 'heart'); set(134, 7, BRICK); set(136, 7, BRICK);
    e('bug', 128, GR); e('bug', 137, GR); e('mist', 145, GR);
    e('fly', 140.5, 6.2, { range: 2.5 });
    arc(130, 5, 9.5, 2); beads(140, 141, 7);
    e('check', 148, GR);

    // J — guardian arena
    ground(151, 215);
    e('sign', 152.5, GR, { hint: 'guard' });
    e('valve', 157, GR);
    fill(160, 161, 9, 9, PALM);
    fill(163, 165, 7, 7, STONE);
    e('valve', 164, 7);
    fill(172, 173, 8, 8, PALM);
    fill(176, 179, 6, 6, STONE);
    e('valve', 178, 6);
    e('token', 169, 3.6);
    beads(163, 165, 6); beads(176, 177, 5);
    e('guardian', 168, GR, { x0: 153, x1: 185 });
    e('gate', 187, 3, { h: 8 });

    // K — final stretch to the lighthouse
    e('sign', 190.5, GR, { hint: 'light' });
    fill(193, 194, 10, 10, STONE); fill(194, 194, 9, 9, STONE);
    e('shard', 197, 9.4);
    beads(198, 201, 9.5);
    e('lighthouse', 206, GR);
    fill(214, 215, 0, 10, STONE);

    return { W, H, GR, g, boxes, ents, name: 'khartoum' };
  }

  window.LEVELS = { TILE, khartoum };
})();
