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

  /* ===================== second wave (0.9): five cities, one new mechanic each ===================== */

  /* Dongola — oasis of the ancient Nile: mirage slabs that fade in and out, and four temple tablets that open the gate. */
  function dongola() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(210);
    // A — the oasis bank
    ground(0, 26);
    e('start', 2, GR);
    box(8, 7, 'bead'); set(9, 7, BRICK); box(10, 7, 'beads'); set(11, 7, BRICK);
    beads(8, 11, 6);
    e('bug', 14, GR); e('mist', 21, GR);
    e('sign', 24, GR, { hint: 'mirage' });
    // B — the first mirage crossing: mirage slabs between solid pillars
    water(27, 41);
    e('mirage', 28, 9, { w: 3, per: 4, ph: 0 });
    fill(33, 34, 9, 13, STONE); beads(33, 34, 8);
    e('mirage', 37, 9, { w: 3, per: 4, ph: 1.6 });
    beads(28, 30, 8); beads(37, 39, 8);
    // C — ruins of the old town
    ground(42, 90);
    e('check', 47, GR);
    fill(52, 56, 7, 7, BRICK); box(53, 7, 'vest'); box(55, 7, 'beads');
    e('bug', 51, GR); e('mist', 58, GR);
    fill(60, 62, 8, 10, STONE); e('token', 61, 6.6); beads(60, 62, 7.4);
    fill(66, 67, 9, 10, STONE);
    // a mirage stair up to a hidden ledge
    e('mirage', 69, 7, { w: 2, per: 3.6, ph: 0 });
    e('mirage', 72, 5, { w: 2, per: 3.6, ph: 1.2 });
    e('mirage', 75, 3, { w: 2, per: 3.6, ph: 2.4 });
    fill(78, 82, 3, 3, BRIDGE); e('token', 81.5, 1.6, { hidden: true }); e('star', 79, 1.4);
    beads(69, 70, 6); beads(72, 73, 4); beads(75, 76, 2);
    e('bug', 74, GR); e('fly', 84, 7, { range: 3 }); e('mist', 88, GR);
    // D — the Nile again: a felucca and a mirage over it
    water(91, 104);
    e('boat', 92, GR, { w: 3 });
    e('mirage', 97, 7, { w: 2, per: 4.4, ph: 0.6 }); e('token', 98, 5.4);
    arc(92, 12, 9.4, 1.6);
    // E — the road to the temple
    ground(105, 140);
    e('check', 107, GR);
    fill(112, 116, 7, 7, BRICK); box(114, 7, 'heart'); box(112, 7, 'compass');
    e('mist', 118, GR); e('bug', 123, GR); e('bug', 130, GR);
    fill(126, 127, 9, 10, STONE); fill(133, 135, 8, 10, STONE); beads(133, 135, 7);
    e('sign', 138, GR, { hint: 'tablets' });
    // F — the temple court: four tablets, one on a mirage-reached roof
    ground(141, 209);
    e('rune', 145, GR);
    fill(150, 153, 8, 8, BRIDGE); e('rune', 151.5, 8);
    e('mirage', 155, 6, { w: 2, per: 4, ph: 0.5 });
    fill(158, 161, 4, 4, BRIDGE); e('rune', 159.5, 4);
    fill(165, 168, 9, 10, STONE); e('rune', 166.5, 9);
    beads(150, 153, 7); beads(158, 161, 3);
    e('mist', 162, GR);
    e('gate', 172, 3, { h: 8 });
    // G — to the lighthouse
    e('sign', 176, GR, { hint: 'light' });
    e('shard', 181, 9.4);
    beads(182, 185, 9.5);
    e('lighthouse', 194, GR);
    fill(208, 209, 0, 10, STONE);
    return done('dongola');
  }

  /* Wad Madani — the fields of Gezira: cotton bales bounce you high, canals with boats, three irrigation sluices. */
  function madani() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(196);
    // A — the farm and the first cotton bale
    ground(0, 24);
    e('start', 2, GR);
    e('sign', 5, GR, { hint: 'spring' });
    e('spring', 9, GR);
    fill(11, 15, 5, 5, BRIDGE); e('token', 13.5, 3.6); beads(11, 15, 4);
    e('bug', 19, GR);
    // B — the first canal: a bale on an island
    water(25, 38);
    e('boat', 26, GR, { w: 3 });
    fill(31, 32, 10, 13, STONE); e('spring', 31.5, 10);
    fill(30, 34, 5, 5, PALM); beads(30, 34, 4);
    // C — cotton fields
    ground(39, 75);
    e('check', 41, GR);
    fill(45, 49, 7, 7, BRICK); box(46, 7, 'beads'); box(48, 7, 'vest');
    e('bug', 50, GR); e('fly', 56, 6.5, { range: 3 });
    e('spring', 55, GR);
    fill(52, 58, 5, 5, BRIDGE); e('token', 57.5, 3.6, { hidden: true }); beads(52, 56, 4);
    e('mist', 62, GR); e('bug', 68, GR);
    fill(64, 65, 9, 10, STONE);
    e('sign', 72, GR, { hint: 'sluice' });
    // D — the big canal with lily pads
    water(76, 92);
    e('boat', 77, GR, { w: 3 });
    fill(80, 81, 9, 9, PALM); fill(86, 87, 9, 9, PALM);
    e('token', 84, 6.4); beads(80, 81, 8); beads(86, 87, 8);
    // E — the sluice fields: three sluices (one high up, reached by a bale)
    ground(93, 195);
    e('check', 95, GR);
    e('valve', 100, GR);
    e('mist', 104, GR);
    e('spring', 107, GR);
    fill(109, 113, 5, 5, BRIDGE); e('valve', 111.5, 5); e('star', 113, 3.4); beads(109, 112, 4);
    e('bug', 116, GR); e('fly', 119, 7, { range: 2.5 });
    fill(121, 124, 8, 10, STONE); e('valve', 122.5, 8);
    box(128, 7, 'heart'); set(127, 7, BRICK); set(129, 7, BRICK);
    e('gate', 134, 3, { h: 8 });
    // F — to the lighthouse
    e('sign', 138, GR, { hint: 'light' });
    e('spring', 143, GR); arc(141, 6, 8, 3);
    e('shard', 150, 9.4);
    beads(151, 154, 9.5);
    e('lighthouse', 162, GR);
    fill(194, 195, 0, 10, STONE);
    return done('madani');
  }

  /* El Obeid — the winds of Kordofan: gusts against you (wait for the lull), tailwinds over chasms,
     and four watchtower fires that open the gate. A night level. */
  function elobeid() {
    const { GR, set, fill, ground, box, bead, beads, arc, e, done } = builder(200);
    // A — the caravan road and the first headwind
    ground(0, 28);
    e('start', 2, GR);
    e('sign', 6, GR, { hint: 'wind' });
    e('wind', 10, GR, { x1: 26, y0: 4, vx: -240, per: 3.6 });
    fill(15, 17, 7, 7, BRICK); box(16, 7, 'beads'); beads(15, 17, 6);
    e('bug', 20, GR);
    e('sign', 25.5, GR, { hint: 'tailwind' });
    // B — a chasm crossed with the wind at your back
    e('wind', 24, GR + 2, { x1: 38, y0: 3, vx: 300, per: 3, ph: 1 });
    arc(28, 7, 9.5, 2.2);
    // C — acacias and the watch post
    ground(34, 80);
    e('check', 37, GR);
    fill(42, 44, 8, 8, PALM); beads(42, 44, 7); e('token', 43, 5.4);
    fill(47, 48, 9, 10, STONE); fill(50, 51, 7, 10, STONE); e('token', 50.5, 5.6);
    box(54, 7, 'vest'); set(53, 7, BRICK); set(55, 7, BRICK);
    e('wind', 57, GR, { x1: 78, y0: 4, vx: -260, per: 4, ph: 2 });
    fill(62, 63, 9, 10, STONE); fill(70, 71, 9, 10, STONE);   // shelters to wait behind
    e('bug', 66, GR); e('mist', 75, GR);
    // D — the dunes and a second tailwind chasm
    ground(81, 90, 10); ground(91, 100, 8); ground(101, 110, 9);
    e('fly', 95, 5, { range: 3 });
    e('wind', 104, 10, { x1: 121, y0: 3, vx: 320, per: 3.2, ph: 0.5 });
    arc(110, 7, 8.5, 2);
    ground(116, 140);
    e('check', 118, GR);
    fill(120, 121, 8, 10, STONE); fill(123, 123, 6, 10, STONE);
    fill(125, 129, 4, 4, BRIDGE); e('token', 128, 2.6, { hidden: true }); e('star', 126, 2.4); beads(125, 129, 3);
    e('bug', 132, GR); e('mist', 137, GR);
    e('sign', 139, GR, { hint: 'fires' });
    // E — the four watchtowers (one stands in the wind)
    ground(141, 199);
    e('beacon', 145, GR);
    fill(150, 153, 8, 8, BRIDGE); e('beacon', 151.5, 8); beads(150, 153, 7);
    e('wind', 155, GR, { x1: 164, y0: 5, vx: -250, per: 3.4 });
    e('beacon', 160, GR);
    fill(165, 167, 8, 10, STONE); e('beacon', 166, 8);
    e('bug', 157, GR);
    e('gate', 172, 3, { h: 8 });
    // F — to the lighthouse
    e('sign', 175, GR, { hint: 'light' });
    e('shard', 179, 9.4);
    beads(180, 183, 9.5);
    e('lighthouse', 187, GR);
    fill(198, 199, 0, 10, STONE);
    return done('elobeid');
  }

  /* Nyala — the forests of Jebel Marra: vine swings over the river, a water spout up a cliff,
     crumbling ledges over the gorge, and the climb to the lighthouse. */
  function nyala() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(204);
    // A — the forest edge
    ground(0, 22);
    e('start', 2, GR);
    fill(8, 12, 7, 7, BRICK); box(9, 7, 'beads'); box(11, 7, 'vest'); beads(8, 12, 6);
    e('bug', 15, GR);
    e('sign', 19, GR, { hint: 'vine' });
    // B — the river: four vines and a rock in the middle
    water(23, 53);
    e('vine', 27, 0.4, { len: 7.5, amp: 0.32, w: 2, ph: 0 });
    e('vine', 33.5, 0.4, { len: 7.3, amp: 0.36, w: 2, ph: 1.6 });
    fill(38, 39, 8, 13, STONE); beads(38, 39, 7); e('token', 38.5, 5.4);
    e('vine', 43.5, 0.4, { len: 7.5, amp: 0.34, w: 2, ph: 3.1 });
    e('vine', 50, 0.4, { len: 7.4, amp: 0.32, w: 2, ph: 0.8 });
    beads(26, 28, 6.8); beads(32, 34, 6.6); beads(42, 44, 6.7); beads(49, 51, 6.8);
    e('fly', 46, 4.2, { range: 2.5 });
    // C — the waterfall cliff: a spout lifts you up
    ground(54, 69);
    e('check', 56, GR);
    e('mist', 60, GR);
    e('sign', 64, GR, { hint: 'falls' });
    e('jet', 67, 3, { x1: 68, y1: GR });
    for (let i = 0; i < 3; i++) bead(67.5, 9 - i * 2.2);
    ground(70, 95, 5);
    e('falls', 69.5, 5, { y1: GR });
    e('token', 75, 2.6);
    e('rock', 80, 5); e('bug', 88, 5);
    box(84, 1, 'heart'); set(83, 1, BRICK); set(85, 1, BRICK);
    // D — crumbling ledges over the gorge
    e('crumble', 96, 5, { w: 2 }); e('crumble', 99, 5, { w: 2 }); e('crumble', 102, 5, { w: 2 });
    beads(96, 103, 3.6);
    ground(105, 125, 5);
    e('check', 107, 5);
    fill(112, 114, 2, 2, BRIDGE); e('token', 113, 0.8, { hidden: true });
    e('rock', 116, 5); e('mist', 122, 5);
    // E — down to the lower forest and the second river
    ground(126, 150);
    fill(126, 127, 6, 10, STONE);
    box(134, 7, 'compass'); set(133, 7, BRICK); set(135, 7, BRICK);
    e('bug', 138, GR); e('rock', 145, GR);
    water(151, 170);
    e('vine', 154.5, 0.4, { len: 7.4, amp: 0.34, w: 2, ph: 0.4 });
    e('vine', 161, 0.4, { len: 7.4, amp: 0.36, w: 2, ph: 2 });
    e('vine', 167.5, 0.4, { len: 7.3, amp: 0.32, w: 2, ph: 3.4 });
    e('star', 161, 4.6);
    beads(153, 155, 6.8); beads(166, 168, 6.8);
    // F — to the lighthouse
    ground(171, 203);
    e('sign', 174, GR, { hint: 'light' });
    e('shard', 179, 9.4);
    beads(180, 183, 9.5);
    e('lighthouse', 189, GR);
    fill(202, 203, 0, 10, STONE);
    return done('nyala');
  }

  /* Atbara — the city of iron and steam: rail carts over pits, steam vents that puff and lift,
     and three steam valves that get the engine moving and open the gate. */
  function atbara() {
    const { GR, set, fill, ground, box, bead, beads, arc, e, done } = builder(190);
    // A — the station yard
    ground(0, 24);
    e('start', 2, GR);
    fill(8, 12, 7, 7, BRICK); box(10, 7, 'beads'); box(8, 7, 'vest'); beads(8, 12, 6);
    e('bug', 15, GR);
    e('sign', 21, GR, { hint: 'cart' });
    // B — the first cart over the pit
    e('cart', 25, GR, { x0: 25, x1: 41, w: 3, v: 110 });
    beads(27, 38, 9.6);
    // C — the workshop and the steam vents
    ground(41, 80);
    e('check', 43, GR);
    e('sign', 47, GR, { hint: 'steam' });
    e('steam', 52, 3, { x1: 53, y1: GR, per: 2.6, on: 1.3 });
    fill(54, 58, 4, 4, BRIDGE); e('token', 57, 2.6); e('star', 55, 2.4); beads(54, 56, 3);
    e('mist', 61, GR); e('bug', 66, GR);
    fill(68, 72, 7, 7, BRICK); box(70, 7, 'heart');
    e('steam', 74, 4, { x1: 75, y1: GR, per: 2.2, on: 1, ph: 1 });
    fill(77, 79, 6, 6, BRIDGE); beads(77, 79, 5); e('token', 78, 3.6);
    // D — the double crossing: two carts and a pillar between them
    e('cart', 81, GR, { x0: 81, x1: 91, w: 3, v: 120 });
    fill(91, 92, 9, 13, STONE); e('token', 91.5, 6.6, { hidden: true });
    e('cart', 93, GR, { x0: 93, x1: 101, w: 3, v: 100 });
    beads(82, 89, 9.6); beads(94, 99, 9.6);
    // E — the engine shed: three steam valves
    ground(101, 125);
    e('check', 103, GR);
    e('sign', 106, GR, { hint: 'valvesAt' });
    e('valve', 110, GR);
    e('steam', 115, 3, { x1: 116, y1: GR, per: 2.6, on: 1.3, ph: 0.6 });
    fill(117, 120, 5, 5, BRIDGE); e('valve', 118.5, 5); beads(117, 120, 4);
    e('mist', 122, GR);
    e('cart', 126, GR, { x0: 126, x1: 136, w: 3, v: 110 });
    ground(136, 189);
    e('valve', 139, GR);
    e('bug', 142, GR);
    e('gate', 146, 3, { h: 8 });
    // F — to the lighthouse
    e('sign', 149, GR, { hint: 'light' });
    e('shard', 154, 9.4);
    beads(155, 158, 9.5);
    e('lighthouse', 166, GR);
    fill(188, 189, 0, 10, STONE);
    return done('atbara');
  }

  /* ===================== third wave (1.0): five more cities ===================== */

  /* Suakin — the coral island by night: the tide rises and falls over coral stones; three harbour bells open the gate. */
  function suakin() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(186);
    // A — the old quay
    ground(0, 24);
    e('start', 2, GR);
    fill(8, 12, 7, 7, BRICK); box(9, 7, 'beads'); box(11, 7, 'vest'); beads(8, 12, 6);
    e('bug', 15, GR); e('mist', 19, GR);
    e('sign', 22, GR, { hint: 'tide' });
    // B — the first tidal crossing
    water(25, 46); e('tide', 25, 0, { x1: 46, per: 8 });
    e('stone', 26, 10); e('stone', 30, 9); fill(34, 35, 8, 13, STONE); e('stone', 38, 10); e('stone', 42, 9);
    beads(26, 27, 9); beads(30, 31, 8); beads(34, 35, 7); beads(38, 39, 9); beads(42, 43, 8);
    e('token', 34.5, 5.4);
    // C — the coral town: the first bell
    ground(47, 90);
    e('check', 49, GR);
    e('sign', 51, GR, { hint: 'bells' });
    e('rune', 56, GR);
    fill(60, 63, 8, 8, BRIDGE); e('token', 62.5, 6.6); beads(60, 63, 7);
    e('bug', 66, GR); e('fly', 72, 6.5, { range: 3 });
    fill(74, 78, 7, 7, BRICK); box(76, 7, 'heart');
    fill(82, 83, 9, 10, STONE); fill(85, 86, 7, 10, STONE); e('star', 85.5, 5.4);
    e('mist', 88, GR);
    // D — the second tidal crossing: the second bell stands on a pillar in the sea
    water(91, 112); e('tide', 91, 0, { x1: 112 });
    e('stone', 93, 10); e('stone', 97, 9);
    fill(100, 101, 8, 13, STONE); e('rune', 100.5, 8);
    e('stone', 104, 10); e('stone', 108, 9, { w: 2 });
    beads(93, 94, 9); beads(97, 98, 8); beads(104, 105, 9); beads(108, 109, 8);
    // E — the harbour: the third bell and the gate
    ground(113, 185);
    e('check', 115, GR);
    box(120, 7, 'compass'); set(119, 7, BRICK); set(121, 7, BRICK);
    e('bug', 124, GR); e('mist', 131, GR);
    fill(127, 129, 8, 8, BRIDGE); e('token', 128, 6.6, { hidden: true });
    e('rune', 136, GR);
    e('gate', 142, 3, { h: 8 });
    // F — to the lighthouse
    e('sign', 146, GR, { hint: 'light' });
    e('shard', 151, 9.4); beads(152, 155, 9.5);
    e('lighthouse', 162, GR);
    fill(184, 185, 0, 10, STONE);
    return done('suakin');
  }

  /* Meroe — the land of the pyramids: patches of quicksand (keep moving, keep jumping); four pyramid tablets open the gate. */
  function meroe() {
    const { GR, set, fill, ground, box, bead, beads, arc, e, done } = builder(184);
    // A — the desert road and a small patch of quicksand
    ground(0, 30);
    e('start', 2, GR);
    e('sign', 6, GR, { hint: 'quick' });
    e('quick', 10, GR, { x1: 14 });
    fill(18, 22, 7, 7, BRICK); box(19, 7, 'beads'); box(21, 7, 'vest'); beads(18, 22, 6);
    e('bug', 25, GR);
    // B — the long quicksand with stone islands, then the first two tablets
    ground(31, 80);
    e('quick', 33, GR, { x1: 46 });
    fill(37, 37, 10, 10, STONE); fill(41, 41, 10, 10, STONE); fill(45, 45, 10, 10, STONE);
    arc(33, 14, 9, 2);
    e('check', 48, GR);
    e('sign', 50, GR, { hint: 'pyramids' });
    e('rune', 54, GR);
    fill(57, 60, 8, 8, BRIDGE); e('rune', 58.5, 8); beads(57, 60, 7);
    e('bug', 63, GR); e('mist', 70, GR);
    fill(66, 68, 9, 10, STONE); e('token', 67, 7.6);
    fill(73, 77, 7, 7, BRICK); box(75, 7, 'heart');
    // C — over a dry gully and a quicksand basin
    ground(84, 120);
    arc(80, 5, 9, 2);
    e('quick', 86, GR, { x1: 100 });
    fill(90, 90, 10, 10, STONE); fill(95, 95, 10, 10, STONE);
    fill(103, 107, 9, 10, STONE); e('rune', 105, 9);
    fill(108, 110, 7, 10, STONE); e('token', 109, 5.6);
    e('fly', 114, 6.5, { range: 3 }); e('bug', 117, GR);
    // D — the royal pyramids: the last tablet up high
    ground(121, 183);
    e('check', 123, GR);
    e('quick', 125, GR, { x1: 133 });
    fill(135, 136, 9, 10, STONE); fill(138, 142, 7, 7, BRIDGE); e('rune', 140, 7); e('star', 142, 5.4);
    beads(138, 142, 6);
    e('mist', 145, GR);
    box(147, 7, 'compass'); set(146, 7, BRICK); set(148, 7, BRICK); e('token', 147, 4.6, { hidden: true });
    e('gate', 152, 3, { h: 8 });
    e('sign', 155, GR, { hint: 'light' });
    e('shard', 159, 9.4); beads(160, 163, 9.5);
    e('lighthouse', 168, GR);
    fill(182, 183, 0, 10, STONE);
    return done('meroe');
  }

  /* El Fasher — the sultan's fort: barrels roll down the streets (jump over them, or bounce on top);
     four watch fires on the walls open the gate. */
  function fasher() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(188);
    // A — the market gate and the first barrels
    ground(0, 26);
    e('start', 2, GR);
    e('sign', 6, GR, { hint: 'roller' });
    e('roller', 25, GR, { per: 3.4 });
    fill(11, 15, 7, 7, BRICK); box(12, 7, 'beads'); box(14, 7, 'vest'); beads(11, 15, 6);
    // B — over the ditch to the fort wall
    water(27, 30);
    ground(31, 70);
    e('check', 33, GR);
    e('sign', 36, GR, { hint: 'fires' });
    e('beacon', 40, GR);
    fill(45, 50, 7, 7, BRICK); box(47, 7, 'heart'); beads(45, 50, 6);
    e('beacon', 55, GR);
    fill(58, 61, 8, 8, BRIDGE); e('token', 59.5, 6.6); beads(58, 61, 7);
    e('bug', 63, GR);
    e('roller', 68, GR, { per: 2.8 });
    // C — up the steps and down the long street (barrels break on the step)
    ground(71, 80, 9);
    ground(81, 110);
    e('check', 85, GR);
    e('beacon', 95, GR);
    fill(99, 101, 8, 8, BRIDGE); e('star', 100, 6.4);
    e('mist', 104, GR);
    e('roller', 108, GR, { per: 3, v: 230 });
    e('token', 76, 6.6);
    // D — the sultan's court
    ground(111, 187);
    e('fly', 116, 6.5, { range: 3 });
    fill(120, 122, 9, 10, STONE);
    fill(126, 132, 8, 8, BRIDGE); e('beacon', 130, 8); beads(126, 129, 7);
    box(136, 7, 'compass'); set(135, 7, BRICK); set(137, 7, BRICK); e('token', 141, 6.6, { hidden: true });
    e('roller', 150, GR, { per: 3.2 });
    e('gate', 154, 3, { h: 8 });
    e('sign', 157, GR, { hint: 'light' });
    e('shard', 161, 9.4); beads(162, 165, 9.5);
    e('lighthouse', 170, GR);
    fill(186, 187, 0, 10, STONE);
    return done('fasher');
  }

  /* Kosti — the White Nile ferry: a felucca across the river, ferry platforms hauled up and down the bank,
     three sluices that get the ferry running and open the gate. */
  function kosti() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(184);
    // A — the river bank
    ground(0, 22);
    e('start', 2, GR);
    fill(7, 11, 7, 7, BRICK); box(8, 7, 'beads'); box(10, 7, 'vest'); beads(7, 11, 6);
    e('bug', 14, GR);
    e('sign', 19, GR, { hint: 'lift' });
    // B — across the river, then the ferry lift up the high bank
    water(23, 44);
    e('boat', 24, GR, { w: 3 });
    e('lift', 43, 10, { y1: 4, per: 5, w: 2 });
    beads(26, 38, 9.6); e('token', 33, 6.6);
    ground(45, 70, 4);
    // C — on top of the high bank
    e('check', 47, 4);
    e('sign', 49, 4, { hint: 'sluice' });
    e('valve', 53, 4);
    e('bug', 58, 4); e('fly', 63, 1.5, { range: 2.5 });
    beads(55, 60, 3); e('star', 67, 1.4);
    // D — down to the dock and up the second lift to a high quay
    ground(71, 100);
    e('mist', 76, GR);
    e('lift', 83, 10, { y1: 5, per: 4.4, w: 2 });
    fill(86, 92, 5, 5, BRIDGE); e('valve', 89, 5); e('token', 91.5, 3.6); beads(86, 88, 4);
    e('bug', 96, GR);
    // E — three ferry platforms over the water, rising and falling in turn
    water(101, 118);
    e('lift', 103, 10, { y1: 7, per: 4, ph: 0, w: 2 });
    e('lift', 108, 10, { y1: 7, per: 4, ph: 2, w: 2 });
    e('lift', 113, 10, { y1: 7, per: 4, ph: 0, w: 2 });
    beads(103, 104, 6); beads(108, 109, 6); beads(113, 114, 6);
    ground(119, 183);
    e('check', 121, GR);
    e('valve', 126, GR);
    box(131, 7, 'heart'); set(130, 7, BRICK); set(132, 7, BRICK); e('token', 135, 6.6, { hidden: true });
    e('mist', 134, GR);
    e('gate', 140, 3, { h: 8 });
    e('sign', 143, GR, { hint: 'light' });
    e('shard', 148, 9.4); beads(149, 152, 9.5);
    e('lighthouse', 158, GR);
    fill(182, 183, 0, 10, STONE);
    return done('kosti');
  }

  /* Sennar — the dam and its water wheels: ride the turning wheel seats over the water and the gorge;
     four tablets on the dam open the gate. */
  function sennar() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(184);
    // A — the fields below the dam
    ground(0, 24);
    e('start', 2, GR);
    fill(7, 11, 7, 7, BRICK); box(8, 7, 'beads'); box(10, 7, 'vest'); beads(7, 11, 6);
    e('bug', 14, GR);
    e('sign', 20, GR, { hint: 'wheel' });
    // B — the first water wheel over the reservoir, then a high ledge
    water(25, 45);
    fill(28, 29, 9, 13, STONE); beads(28, 29, 8);
    e('wheel', 34.5, 6.5, { r: 3.4, n: 4, sp: 0.5 });
    fill(40, 44, 4, 4, BRIDGE); e('token', 43, 2.6); beads(40, 42, 3);
    // C — on the dam: two tablets
    ground(46, 90);
    e('check', 48, GR);
    e('sign', 50, GR, { hint: 'dam' });
    e('rune', 55, GR);
    fill(59, 62, 8, 8, BRIDGE); e('rune', 60.5, 8); beads(59, 62, 7);
    e('bug', 65, GR); e('fly', 70, 6.5, { range: 3 }); e('mist', 78, GR);
    fill(73, 77, 7, 7, BRICK); box(75, 7, 'heart');
    fill(83, 84, 9, 10, STONE); e('token', 83.5, 7.6);
    // D — the gorge: only the second wheel crosses it
    e('wheel', 95, 7.2, { r: 3, n: 4, sp: 0.55 });
    e('star', 95, 2.4);
    // E — the spillway: the last two tablets
    ground(100, 183);
    e('check', 102, GR);
    e('rune', 110, GR);
    e('mist', 115, GR); e('bug', 120, GR);
    fill(124, 125, 9, 10, STONE); fill(127, 131, 7, 7, BRIDGE); e('rune', 129, 7); beads(127, 131, 6);
    box(135, 7, 'compass'); set(134, 7, BRICK); set(136, 7, BRICK); e('token', 133, 4.6, { hidden: true });
    e('gate', 142, 3, { h: 8 });
    e('sign', 145, GR, { hint: 'light' });
    e('shard', 150, 9.4); beads(151, 154, 9.5);
    e('lighthouse', 160, GR);
    fill(182, 183, 0, 10, STONE);
    return done('sennar');
  }

  /* Wadi Halfa — Lake Nubia: reed rafts float on the lake but sink under your weight; hop on before they go under.
     Three half-sunken stelae of old Halfa open the gate. */
  function halfa() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(186);
    // A — the shore
    ground(0, 22);
    e('start', 2, GR);
    fill(7, 11, 7, 7, BRICK); box(8, 7, 'beads'); box(10, 7, 'vest'); beads(7, 11, 6);
    e('bug', 14, GR);
    e('sign', 19, GR, { hint: 'raft' });
    // B — the first rafts across the lake
    water(23, 52);
    for (const x of [24, 29, 34, 39, 44, 49]) e('raft', x, GR, { w: 2 });
    arc(26, 3, 9.6, 1.4); arc(31, 3, 9.6, 1.4); arc(36, 3, 9.6, 1.4); e('token', 41.5, 7.6); arc(46, 3, 9.6, 1.4);
    // C — the drowned village: the first two stelae
    ground(53, 95);
    e('check', 55, GR);
    e('sign', 57, GR, { hint: 'stelae' });
    e('rune', 61, GR);
    fill(65, 69, 8, 8, BRIDGE); e('rune', 67, 8); beads(65, 69, 7);
    e('bug', 72, GR); e('fly', 77, 6.5, { range: 3 }); e('mist', 84, GR);
    fill(79, 83, 7, 7, BRICK); box(81, 7, 'heart');
    fill(88, 89, 9, 10, STONE); e('token', 88.5, 7.6);
    // D — the open lake: rafts that sink faster
    water(96, 125);
    for (const x of [97, 102, 107, 112, 117, 122]) e('raft', x, GR, { w: 2, sink: 36 });
    e('star', 110, 6.4); beads(102, 103, 9.6); beads(117, 118, 9.6);
    // E — the new town: the last stela and the gate
    ground(126, 185);
    e('check', 128, GR);
    e('rune', 134, GR);
    e('mist', 139, GR);
    box(143, 7, 'compass'); set(142, 7, BRICK); set(144, 7, BRICK); e('token', 140, 4.6, { hidden: true });
    e('gate', 148, 3, { h: 8 });
    e('sign', 151, GR, { hint: 'light' });
    e('shard', 155, 9.4); beads(156, 159, 9.5);
    e('lighthouse', 164, GR);
    fill(184, 185, 0, 10, STONE);
    return done('halfa');
  }

  /* Karima — Jebel Barkal: carved stone blocks can be pushed (walk into them); push one to the foot of a
     high wall to climb it, or into a pit to climb out. Four ram statues open the gate. */
  function karima() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(186);
    // A — the palm road
    ground(0, 40);
    e('start', 2, GR);
    fill(6, 10, 7, 7, BRICK); box(7, 7, 'beads'); box(9, 7, 'vest'); beads(6, 10, 6);
    e('sign', 13, GR, { hint: 'push' });
    e('bug', 18, GR);
    // B — the first high wall: push the block to its foot
    e('push', 31, GR - 1);
    beads(26, 29, 10);
    ground(41, 62, 6);
    e('token', 50, 4.6); beads(44, 48, 5); e('fly', 56, 3.5, { range: 2.5 });
    // C — down to the temple court: the first two rams
    ground(63, 90);
    e('check', 65, GR);
    e('sign', 67, GR, { hint: 'rams' });
    e('rune', 71, GR);
    fill(75, 79, 8, 8, BRIDGE); e('rune', 77, 8); beads(75, 79, 7);
    e('bug', 82, GR); e('mist', 87, GR);
    // D — up the steps to the mountain foot, then the sunken court (a block inside to climb out)
    ground(91, 93, 8); ground(94, 102, 6);
    ground(103, 109); e('push', 105, GR - 1); e('rune', 107, GR); e('token', 104, 8.6);
    ground(110, 124, 6);
    e('star', 117, 3.4); beads(112, 115, 5);
    // E — the gate of the temple
    ground(125, 185);
    e('check', 127, GR);
    e('rune', 133, GR);
    e('mist', 138, GR); e('bug', 141, GR);
    box(145, 7, 'compass'); set(144, 7, BRICK); set(146, 7, BRICK); e('token', 137, 4.6, { hidden: true });
    e('gate', 150, 3, { h: 8 });
    e('sign', 153, GR, { hint: 'light' });
    e('shard', 157, 9.4); beads(158, 161, 9.5);
    e('lighthouse', 166, GR);
    fill(184, 185, 0, 10, STONE);
    return done('karima');
  }

  /* Gedaref — the grain belt: conveyor belts carry you along (with you, or against you: run!);
     three silo levers open the gate. */
  function gedaref() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(186);
    // A — the field road
    ground(0, 22);
    e('start', 2, GR);
    fill(7, 11, 7, 7, BRICK); box(8, 7, 'beads'); box(10, 7, 'vest'); beads(7, 11, 6);
    e('bug', 14, GR);
    e('sign', 19, GR, { hint: 'belt' });
    // B — belts over the irrigation pond: with you, against you, with you, against you
    water(23, 52);
    e('belt', 24, 9, { w: 5, v: 130 }); e('belt', 31, 9, { w: 5, v: -140 }); e('belt', 38, 9, { w: 5, v: 160 }); e('belt', 45, 9, { w: 5, v: -130 });
    beads(24, 28, 8); beads(38, 42, 8); e('token', 33.5, 6.6);
    // C — the silo yard: the first two levers
    ground(53, 95);
    e('check', 55, GR);
    e('sign', 57, GR, { hint: 'silos' });
    e('valve', 61, GR);
    fill(65, 69, 8, 8, BRIDGE); e('valve', 67, 8); beads(65, 69, 7);
    e('bug', 72, GR); e('fly', 77, 6.5, { range: 3 }); e('mist', 85, GR);
    fill(79, 83, 7, 7, BRICK); box(81, 7, 'heart');
    fill(89, 90, 9, 10, STONE); e('token', 89.5, 7.6);
    // D — the long fast belts over the canal
    water(96, 125);
    e('belt', 97, 9, { w: 8, v: 210 }); e('belt', 107, 8, { w: 6, v: -170 }); e('belt', 115, 9, { w: 8, v: 190 });
    e('star', 110, 5.4); beads(98, 103, 8); beads(116, 121, 8);
    // E — the grain market
    ground(126, 185);
    e('check', 128, GR);
    e('valve', 134, GR);
    e('mist', 139, GR);
    box(143, 7, 'compass'); set(142, 7, BRICK); set(144, 7, BRICK); e('token', 140, 4.6, { hidden: true });
    e('gate', 148, 3, { h: 8 });
    e('sign', 151, GR, { hint: 'light' });
    e('shard', 155, 9.4); beads(156, 159, 9.5);
    e('lighthouse', 164, GR);
    fill(184, 185, 0, 10, STONE);
    return done('gedaref');
  }

  /* Ed Damazin — the Blue Nile gorge: climb the towers and jump onto the zip-lines; you slide down to the far
     side (Jump lets go). Three dam gates open the way. */
  function damazin() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(186);
    // A — the forest edge and the first tower
    ground(0, 30);
    e('start', 2, GR);
    fill(6, 10, 7, 7, BRICK); box(7, 7, 'beads'); box(9, 7, 'vest'); beads(6, 10, 6);
    e('bug', 13, GR);
    e('sign', 17, GR, { hint: 'zip' });
    ground(23, 25, 8); ground(26, 30, 5);
    // B — the first zip-line over the gorge
    water(31, 60);
    e('zip', 28, 3.4, { x1: 63, y1: 8.6 });
    e('token', 45, 6.0); arc(35, 6, 5.8, 0); arc(50, 6, 7.4, 0);
    // C — the riverside: the first two gates
    ground(61, 89);
    e('check', 65, GR);
    e('sign', 67, GR, { hint: 'gates' });
    e('valve', 71, GR);
    fill(75, 79, 8, 8, BRIDGE); e('valve', 77, 8); beads(75, 79, 7);
    e('bug', 82, GR); e('mist', 86, GR);
    // D — the tall tower, a long line down, a pillar half way with a short line of its own
    ground(90, 91, 8); ground(92, 93, 5); ground(94, 97, 3);
    water(98, 125);
    e('zip', 96, 1.4, { x1: 109, y1: 5.2 });
    fill(110, 112, 8, 13, STONE); e('star', 111, 6.4);
    e('zip', 111, 6.2, { x1: 128, y1: 9.2 });
    e('token', 103, 4.0);
    // E — the dam crest
    ground(126, 185);
    e('check', 131, GR);
    e('valve', 136, GR);
    e('fly', 140, 6.5, { range: 3 });
    box(144, 7, 'compass'); set(143, 7, BRICK); set(145, 7, BRICK); e('token', 141, 4.6, { hidden: true });
    e('gate', 149, 3, { h: 8 });
    e('sign', 152, GR, { hint: 'light' });
    e('shard', 156, 9.4); beads(157, 160, 9.5);
    e('lighthouse', 165, GR);
    fill(184, 185, 0, 10, STONE);
    return done('damazin');
  }

  /* Kadugli — the Nuba mountains: rocks fall from the cliffs where a shadow appears on the ground; keep moving
     or shelter under a ledge. Four signal fires open the gate. */
  function kadugli() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(186);
    // A — the village
    ground(0, 60);
    e('start', 2, GR);
    fill(6, 10, 7, 7, BRICK); box(7, 7, 'beads'); box(9, 7, 'vest'); beads(6, 10, 6);
    e('bug', 13, GR);
    e('sign', 17, GR, { hint: 'rocks' });
    // B — the first rockfall slope, with ledges to shelter under
    e('rockfall', 22, 0, { x1: 58, per: 1.5 });
    fill(30, 32, 8, 8, STONE); fill(44, 46, 8, 8, STONE);
    ground(37, 40, 10); beads(22, 28, 10); beads(48, 55, 10); e('token', 38.5, 7.6);
    e('bug', 52, GR);
    // C — the terraces: the first two fires
    ground(61, 92);
    e('check', 63, GR);
    e('sign', 65, GR, { hint: 'signals' });
    e('beacon', 69, GR);
    fill(73, 77, 8, 8, BRIDGE); e('beacon', 75, 8); beads(73, 77, 7);
    e('mist', 81, GR); e('fly', 85, 6.5, { range: 3 });
    fill(88, 89, 9, 10, STONE); e('token', 88.5, 7.6);
    // D — up the mountain under falling rocks
    ground(93, 98, 9); ground(99, 105, 7); ground(106, 114, 5); ground(115, 124, 8);
    e('rockfall', 93, 0, { x1: 124, per: 1.15 });
    e('beacon', 110, 5); e('star', 120, 5.4); fill(101, 103, 4, 4, STONE);
    // E — the plain beyond
    ground(125, 185);
    e('check', 127, GR);
    e('beacon', 133, GR);
    e('mist', 138, GR);
    box(142, 7, 'compass'); set(141, 7, BRICK); set(143, 7, BRICK); e('token', 139, 4.6, { hidden: true });
    e('gate', 147, 3, { h: 8 });
    e('sign', 150, GR, { hint: 'light' });
    e('shard', 154, 9.4); beads(155, 158, 9.5);
    e('lighthouse', 163, GR);
    fill(184, 185, 0, 10, STONE);
    return done('kadugli');
  }

  window.LEVELS = { TILE, khartoum, omdurman, portsudan, kassala, dongola, madani, elobeid, nyala, atbara, suakin, meroe, fasher, kosti, sennar,
    halfa, karima, gedaref, damazin, kadugli };
})();
