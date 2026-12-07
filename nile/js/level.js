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

  window.LEVELS = { TILE, khartoum, omdurman, portsudan, kassala, dongola, madani, elobeid, nyala, atbara };
})();
