/* Level data built with small helpers. Rows 0..13, ground surface on row 11. */
(function () {
  const E = 0, GROUND = 1, STONE = 2, BRICK = 3, BOX = 4, USED = 5, PALM = 6, BRIDGE = 7, WATER = 8, FAKE = 9;
  const TILE = { E, GROUND, STONE, BRICK, BOX, USED, PALM, BRIDGE, WATER, FAKE };

  function builder(W, H, GR) {
    H = H || 14; GR = GR || 11;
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
    // open sea: a seabed from row `bed` down, water above it up to the surface
    const sea = (x0, x1, bed) => { ground(x0, x1, bed); water(x0, x1); };
    const done = name => ({ W, H, GR, g, boxes, ents, name });
    return { W, H, GR, set, fill, ground, water, sea, box, bead, beads, arc, e, done };
  }

  function khartoum() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(216);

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

    return done('khartoum');
  }

  /* Omdurman — the market of tales: rooftops, swinging fabrics, three hidden drum symbols and the Mist Drummer. */
  function omdurman() {
    const { GR, set, fill, ground, box, bead, beads, arc, e, done } = builder(220);

    // A — the Wind Scarf and the first wide alley
    ground(0, 24);
    e('start', 2, GR);
    e('sign', 4, GR, { hint: 'scarf' });
    e('power', 7, 9.4, { kind: 'scarf' });
    box(10, 7, 'bead'); set(11, 7, BRICK); box(12, 7, 'vest'); set(13, 7, BRICK);
    beads(10, 13, 6);
    e('sign', 17, GR, { hint: 'dash' });
    e('mist', 21, GR);
    arc(25, 9, 9.6, 2.4);                         // 25..33 is an open alley: run, jump, then dash

    // B — rooftops above the market street
    ground(34, 80);
    e('sign', 35.5, GR, { hint: 'roof' });
    fill(38, 42, 8, 10, STONE); beads(38, 42, 7);
    fill(45, 48, 6, 10, STONE); beads(45, 46, 5);
    e('token', 47.5, 4.2, { hidden: true });
    fill(51, 55, 7, 10, STONE); beads(51, 55, 6);
    fill(58, 64, 7, 7, BRICK); box(61, 7, 'rhythm'); box(59, 7, 'beads');
    e('bug', 50, GR); e('bug', 57, GR); e('bug', 66, GR);
    fill(68, 70, 9, 10, STONE); fill(69, 70, 8, 8, STONE);
    e('fly', 66, 6.2, { range: 3 });
    e('check', 72, GR);
    box(75, 7, 'compass'); set(74, 7, BRICK); set(76, 7, BRICK);
    e('sign', 79, GR, { hint: 'fabric' });

    // C — the fabric market over a deep courtyard
    e('fabric', 85, 0.4, { len: 7.6, amp: 0.30, w: 2, ph: 0, col: 0 });
    e('fabric', 91.5, 0.4, { len: 7.3, amp: 0.34, w: 2, ph: 1.6, col: 1 });
    fill(96, 97, 8, 13, STONE); beads(96, 97, 7);
    e('token', 96.5, 5.4, { hidden: true });
    e('fabric', 102, 0.4, { len: 7.5, amp: 0.36, w: 2, ph: 3.1, col: 2 });
    e('fabric', 108.5, 0.4, { len: 7.4, amp: 0.32, w: 2, ph: 0.8, col: 3 });
    e('fly', 99.5, 4.2, { range: 2.5 });
    beads(84, 86, 6.8); beads(90, 92, 6.6); beads(101, 103, 6.7); beads(107, 109, 6.8);

    // D — the long street and the high ledge (dash needed)
    ground(113, 150);
    e('check', 115, GR);
    e('mist', 122, GR); e('bug', 126, GR);
    fill(128, 129, 8, 10, STONE);
    fill(135, 139, 4, 4, BRIDGE);
    e('token', 137.5, 3, { hidden: true });
    beads(135, 139, 2.6);
    fill(142, 146, 7, 7, BRICK); box(144, 7, 'heart');
    e('star', 145.5, 3.2); fill(145, 146, 4, 4, BRIDGE);
    e('mist', 141, GR); e('bug', 148, GR);

    // E — the Mist Drummer's square
    ground(151, 219);
    e('sign', 153.5, GR, { hint: 'drums' });
    e('drum', 160, GR); e('drum', 170, GR); e('drum', 180, GR);
    fill(164, 166, 7, 7, BRIDGE); fill(174, 176, 7, 7, BRIDGE);
    beads(164, 166, 6); beads(174, 176, 6);
    e('drummer', 170, GR - 5.8, { x0: 156, x1: 185 });
    e('gate', 189, 3, { h: 8 });

    // F — to the beacon
    e('sign', 192.5, GR, { hint: 'light' });
    fill(195, 196, 10, 10, STONE);
    e('shard', 199, 9.4);
    beads(200, 203, 9.5);
    e('lighthouse', 210, GR);
    fill(218, 219, 0, 10, STONE);
    return done('omdurman');
  }

  /* Port Sudan — the Red Sea road: diving with the coral mask, air bubbles, currents, four beacons and the Coral Crab.
     A deeper world (20 rows, surface on row 12) so there is room under the sea. */
  function portsudan() {
    const { GR, set, fill, ground, sea, box, bead, beads, arc, e, done } = builder(232, 20, 12);

    // A — the beach and the coral mask
    ground(0, 22);
    e('start', 2, GR);
    e('sign', 4, GR, { hint: 'mask' });
    e('power', 7, GR - 0.9, { kind: 'mask' });
    box(11, GR - 4, 'bead'); set(12, GR - 4, BRICK); box(13, GR - 4, 'vest'); set(14, GR - 4, BRICK);
    beads(11, 14, GR - 5);
    e('mist', 17, GR);
    e('sign', 20.5, GR, { hint: 'swim' });

    // B — the first dive: a reef under the surface, bubbles to breathe
    sea(23, 58, 18);
    e('boat', 24, GR, { w: 3 });
    for (let i = 0; i < 6; i++) bead(24 + i, GR + 1 + i * 0.8);   // a trail leading down
    beads(30, 34, 17);
    e('vent', 33, 18);
    fill(37, 38, 15, 17, STONE); fill(44, 46, 16, 17, STONE);
    beads(37, 38, 14); beads(44, 46, 15);
    e('jelly', 41, 15, { range: 1.6 });
    e('urchin', 40, 18); e('urchin', 48, 18); e('urchin', 49, 18);
    fill(51, 55, 15, 15, STONE); e('token', 53, 16.5);        // a shell under a reef roof
    e('jelly', 56, 14.5, { range: 1.4 });
    fill(30, 32, GR - 3, GR - 3, BRIDGE); fill(45, 47, GR - 3, GR - 3, BRIDGE);
    beads(30, 32, GR - 4); beads(45, 47, GR - 4);

    // C — the harbour: piers and boxes
    ground(59, 78);
    e('check', 61, GR);
    fill(64, 66, GR - 2, GR - 1, STONE);
    fill(69, 73, GR - 4, GR - 4, BRICK); box(70, GR - 4, 'beads'); box(72, GR - 4, 'rhythm');
    e('bug', 67.5, GR); e('bug', 75, GR); e('fly', 71, GR - 6.5, { range: 2.5 });
    e('sign', 77, GR, { hint: 'current' });

    // D — the current channel: the surface pushes you back, the bottom is calm
    sea(79, 124, 18);
    e('current', 80, 12, { x1: 115, y1: 15.2, vx: -170 });
    for (let x = 82; x <= 112; x += 2) bead(x, 17);
    e('vent', 88, 18); e('vent', 101, 18);
    e('urchin', 85, 18); e('urchin', 95, 18); e('urchin', 107, 18);
    e('jelly', 92, 16, { range: 1.2 }); e('jelly', 104, 16.4, { range: 1.2 });
    fill(97, 100, 15, 15, STONE); e('token', 98.5, 16.6, { hidden: true });
    // a spout at the end throws you up to a high pier
    e('spout', 118, 12, { x1: 120 });
    fill(116, 121, GR - 4, GR - 4, PALM);
    e('star', 118.5, GR - 6.5); beads(116, 121, GR - 5);
    e('fly', 110, GR - 2.6, { range: 2 });

    // E — the coral rocks
    ground(125, 160);
    e('check', 127, GR);
    fill(131, 132, GR - 2, GR - 1, STONE); fill(136, 138, GR - 3, GR - 1, STONE);
    box(142, GR - 4, 'compass'); set(141, GR - 4, BRICK); set(143, GR - 4, BRICK);
    e('mist', 140, GR); e('bug', 146, GR); e('mist', 152, GR);
    fill(148, 152, GR - 7, GR - 7, BRIDGE); e('token', 150, GR - 8.2, { hidden: true });
    fill(146, 146, GR - 4, GR - 1, STONE); beads(148, 152, GR - 8);
    box(155, GR - 4, 'heart'); set(154, GR - 4, BRICK); set(156, GR - 4, BRICK);
    e('sign', 159, GR, { hint: 'beacons' });

    // F — the Coral Crab's beach: four beacons (ground, pillar, under the lagoon, high pier)
    ground(161, 185);
    e('beacon', 166, GR);
    fill(172, 176, GR - 3, GR - 3, BRIDGE); e('beacon', 174, GR - 3); fill(169, 170, GR - 1, GR - 1, PALM);
    sea(186, 194, 18);
    e('beacon', 190, 18); e('vent', 188, 18); beads(187, 193, 16);
    ground(195, 231);
    fill(197, 197, GR - 3, GR - 1, STONE);
    fill(199, 203, GR - 6, GR - 6, BRIDGE); e('beacon', 201, GR - 6);
    e('crab', 176, GR, { x0: 162, x1: 185 });
    e('gate', 206, GR - 8, { h: 8 });

    // G — to the lighthouse
    e('sign', 209, GR, { hint: 'light' });
    e('shard', 214, GR - 1.6);
    beads(215, 218, GR - 1.5);
    e('lighthouse', 224, GR);
    fill(230, 231, 0, GR - 1, STONE);
    return done('portsudan');
  }

  /* Kassala — climbing the Taka mountains: Rock Gloves (wall slide + wall jump), water jets, crumbling ledges,
     stone creatures, and the Mountain Shade that is beaten by lighting four stone runes. 32 rows tall. */
  function kassala() {
    const b = builder(216, 32, 29);
    const { set, beads, bead, box, e, done } = b;
    const Y = y => y + 2; // rows below are written for a 30-row mountain, shifted down two rows
    const fill = (x0, x1, y0, y1, v) => b.fill(x0, x1, Y(y0), Y(y1), v);
    const ground = (x0, x1, top) => b.ground(x0, x1, Y(top));
    const ey = (t, x, y, o) => e(t, x, Y(y), o);

    // A — the valley floor, the Rock Gloves and the first chimney
    ground(0, 11, 27);
    ey('start', 2, 27);
    ey('sign', 4, 27, { hint: 'gloves' });
    ey('power', 7, 27 - 0.9, { kind: 'gloves' });
    ey('sign', 10, 27, { hint: 'wall' });
    ground(12, 15, 27);
    fill(12, 12, 19, 24, STONE);                       // pillar with a gap under it
    for (let i = 0; i < 4; i++) bead(i % 2 ? 13.2 : 14.8, 25.5 - i * 1.4);
    ground(16, 34, 21);
    box(22, Y(17), 'bead'); set(23, Y(17), BRICK); box(24, Y(17), 'vest'); set(25, Y(17), BRICK);
    beads(22, 25, Y(16));
    ey('rock', 27, 21);
    fill(30, 31, 19, 20, STONE); ey('token', 30.5, 17.4);
    ey('sign', 33.5, 21, { hint: 'jet' });

    // B — the waterfall gorge: a water jet lifts you to a rope bridge
    ground(35, 46, 27);
    ey('falls', 34.5, 21, { y1: Y(27) });
    ey('jet', 39, 16, { x1: 40, y1: Y(27) });
    for (let i = 0; i < 4; i++) bead(39.5, Y(25 - i * 2.4));
    fill(41, 46, 17, 17, BRIDGE); beads(42, 45, Y(16));
    ey('rock', 43, 27);

    // C — the high meadow and the crumbling ledges over a ravine
    ground(47, 62, 18);
    ey('check', 49, 18);
    fill(53, 56, 14, 14, BRICK); box(54, Y(14), 'rhythm'); box(56, Y(14), 'beads');
    ey('rock', 59, 18); ey('fly', 57, 18 - 5, { range: 2.5 });
    ey('crumble', 64, 18, { w: 2 }); ey('crumble', 67, 18, { w: 2 }); ey('crumble', 70, 18, { w: 2 });
    beads(64, 71, Y(16.6));
    ground(72, 101, 18);
    fill(75, 77, 16, 17, STONE); ey('token', 76, 12.6, { hidden: true });
    ey('mist', 80, 18); ey('rock', 88, 18);
    box(84, Y(14), 'compass'); set(83, Y(14), BRICK); set(85, Y(14), BRICK);
    box(91, Y(14), 'heart'); set(90, Y(14), BRICK); set(92, Y(14), BRICK);
    ey('sign', 95, 18, { hint: 'climb' });

    // D — the great chimney up to the ridge
    fill(97, 97, 9, 15, STONE);
    for (let i = 0; i < 6; i++) bead(i % 2 ? 98.4 : 100.6, Y(16 - i * 1.5));
    ground(102, 123, 8);

    // E — the ridge: a rope bridge over the abyss and a jet to a hidden ledge
    ey('check', 104, 8);
    ey('rock', 112, 8); ey('fly', 117, 8 - 4.5, { range: 3 }); ey('rock', 120, 8);
    ey('falls', 123.5, 8, { y1: Y(29) });
    fill(124, 129, 8, 8, BRIDGE); beads(124, 129, Y(7));
    ground(130, 150, 8);
    ey('jet', 133, 3, { x1: 133, y1: Y(8) });
    fill(134, 138, 3, 3, BRIDGE);
    ey('star', 135.5, 1.2); ey('token', 137.5, 1.4, { hidden: true });
    box(142, Y(4), 'beads'); set(141, Y(4), BRICK); set(143, Y(4), BRICK);
    ey('mist', 145, 8);
    ey('sign', 148.5, 8, { hint: 'shade' });

    // F — the Mountain Shade's hollow: four stone runes on the way back up
    ground(151, 185, 24);
    ey('rune', 155, 24);
    fill(160, 163, 21, 21, BRIDGE);
    fill(166, 169, 18, 18, BRIDGE);
    fill(160, 163, 15, 15, BRIDGE); ey('rune', 161.5, 15);
    fill(166, 169, 12, 12, BRIDGE);
    fill(172, 175, 9, 9, BRIDGE); ey('rune', 173.5, 9);
    fill(181, 181, 9, 20, STONE); ey('rune', 181, 9);   // pillar; the chimney 182..185 is the quick way up
    beads(160, 163, Y(20)); beads(166, 169, Y(11)); beads(172, 175, Y(8));
    ey('shade', 158, 23, { x0: 151 });
    ground(186, 215, 6);
    e('gate', 190, 0, { h: Y(6) });

    // G — the summit lighthouse
    ey('sign', 193, 6, { hint: 'light' });
    ey('shard', 198, 6 - 1.6);
    beads(199, 202, Y(6 - 1.5));
    ey('lighthouse', 207, 6);
    fill(214, 215, -2, 5, STONE);
    return done('kassala');
  }

  window.LEVELS = { TILE, khartoum, omdurman, portsudan, kassala };
})();
