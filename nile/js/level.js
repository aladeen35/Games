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
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(234);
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
    // F — the boss arena: baboon guards the shard (1.4)
    ground(204, 233);
    e('boss', 192, GR, { kind: 'baboon', x0: 174, x1: 199 });
    e('check', 175, GR);
    // G — to the lighthouse
    e('sign', 201, GR, { hint: 'light' });
    e('shard', 205, 9.4); beads(206, 209, 9.5);
    e('lighthouse', 214, GR);
    fill(232, 233, 0, 10, STONE);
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
    const { GR, set, fill, ground, box, bead, beads, arc, e, done } = builder(215);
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
    // F — the boss arena: bscarab guards the shard (1.4)
    ground(184, 214);
    e('boss', 173, GR, { kind: 'bscarab', x0: 155, x1: 180 });
    e('check', 156, GR);
    // G — to the lighthouse
    e('sign', 182, GR, { hint: 'light' });
    e('shard', 186, 9.4); beads(187, 190, 9.5);
    e('lighthouse', 195, GR);
    fill(213, 214, 0, 10, STONE);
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
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(211);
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
    // F — the boss arena: croc guards the shard (1.4)
    ground(186, 210);
    fill(159, 166, GR, 13, E); water(159, 166);
    e('boss', 163, GR, { kind: 'croc', x0: 151, x1: 176, pool: [159, 166] });
    e('check', 152, GR);
    // G — to the lighthouse
    e('sign', 178, GR, { hint: 'light' });
    e('shard', 182, 9.4); beads(183, 186, 9.5);
    e('lighthouse', 191, GR);
    fill(209, 210, 0, 10, STONE);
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
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(212);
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
    // F — the boss arena: hog guards the shard (1.4)
    ground(186, 211);
    e('boss', 170, GR, { kind: 'hog', x0: 152, x1: 177 });
    e('check', 153, GR);
    // G — to the lighthouse
    e('sign', 179, GR, { hint: 'light' });
    e('shard', 183, 9.4); beads(184, 187, 9.5);
    e('lighthouse', 192, GR);
    fill(210, 211, 0, 10, STONE);
    return done('damazin');
  }

  /* Kadugli — the Nuba mountains: rocks fall from the cliffs where a shadow appears on the ground; keep moving
     or shelter under a ledge. Four signal fires open the gate. */
  function kadugli() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(212);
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
    // F — the boss arena: mking guards the shard (1.4)
    ground(186, 211);
    e('boss', 169, GR, { kind: 'mking', x0: 150, x1: 177 });
    e('check', 151, GR);
    // G — to the lighthouse
    e('sign', 179, GR, { hint: 'light' });
    e('shard', 183, 9.4); beads(184, 187, 9.5);
    e('lighthouse', 192, GR);
    fill(210, 211, 0, 10, STONE);
    return done('kadugli');
  }


  /* ---------------------------------------------------------------- fifth wave (1.6) */
  /* Kerma — the old capital and its great mud-brick temple: carved stone blocks hang on chains and slam down;
     a pressure plate holds them up for a moment. Four braziers open the gate. */
  function kerma() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(214);
    // A — the temple forecourt
    ground(0, 62);
    e('start', 2, GR);
    fill(6, 10, 7, 7, BRICK); box(7, 7, 'beads'); box(9, 7, 'vest'); beads(6, 10, 6);
    e('bug', 13, GR);
    e('sign', 16, GR, { hint: 'crusher' });
    // B — the first blocks: pass under while they are up, or ride one up to a ledge
    e('crusher', 20, 6, { per: 2.0 });
    fill(24, 25, 9, 10, STONE); beads(24, 25, 8);
    e('crusher', 28, 6, { per: 2.0, ph: 1.0 });
    fill(31, 33, 4, 4, BRIDGE); e('token', 32, 2.8); beads(31, 33, 3);
    e('sign', 35, GR, { hint: 'plate' });
    e('plate', 38, GR);
    e('crusher', 41, 6, { per: 1.4 }); e('crusher', 43, 6, { per: 1.4, ph: 0.7 }); e('crusher', 45, 6, { per: 1.4, ph: 0.35 });
    beads(41, 46, 10);
    e('rune', 50, GR);
    e('bug', 55, GR); e('fly', 58, 6.5, { range: 3 });
    // C — the temple court: two braziers
    water(63, 65); arc(62, 5, 9.5, 2);
    ground(66, 95);
    e('check', 68, GR);
    e('sign', 70, GR, { hint: 'braziers' });
    e('rune', 73, GR);
    fill(77, 81, 8, 8, BRIDGE); e('rune', 79, 8); beads(77, 81, 7);
    e('bug', 84, GR); e('mist', 88, GR);
    fill(91, 92, 9, 10, STONE); e('token', 91.5, 7.6);
    // D — the hall of blocks: a plate half way through
    ground(96, 126);
    e('crusher', 98, 6, { per: 1.6 }); e('crusher', 101, 6, { per: 1.6, ph: 0.8 }); e('crusher', 104, 6, { per: 1.6, ph: 0.4 });
    e('plate', 107, GR);
    e('crusher', 109, 6, { per: 1.2 }); e('crusher', 111, 6, { per: 1.2, ph: 0.6 }); e('crusher', 113, 6, { per: 1.2, ph: 0.3 }); e('crusher', 115, 6, { per: 1.2, ph: 0.9 });
    e('star', 112, 4.2); beads(98, 106, 9.6); beads(109, 116, 9.6);
    e('rune', 121, GR);
    // E — the outer wall
    ground(127, 213);
    e('check', 129, GR);
    e('fly', 134, 6.5, { range: 3 }); e('bug', 138, GR);
    box(142, 7, 'compass'); set(141, 7, BRICK); set(143, 7, BRICK); e('token', 139, 4.6, { hidden: true });
    e('gate', 148, 3, { h: 8 });
    // F — the last blocks before the lighthouse
    e('crusher', 156, 6, { per: 1.8 }); e('crusher', 160, 6, { per: 1.8, ph: 0.9 });
    e('mist', 166, GR); e('bug', 172, GR); arc(164, 10, 9.4, 1.5);
    e('sign', 179, GR, { hint: 'light' });
    e('shard', 183, 9.4); beads(184, 187, 9.5);
    e('lighthouse', 192, GR);
    fill(212, 213, 0, 10, STONE);
    return done('kerma');
  }

  /* Naqa — the lion temple in the Butana desert: stone lion heads breathe out gusts of sand, against you
     or behind you. Four sun stones open the gate. */
  function naqa() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(214);
    const lion = (x, x1, o) => { fill(x, x, GR - 1, GR - 1, STONE); e('lionhead', x, GR - 1.78, Object.assign({ x1 }, o || {})); };
    // A — the desert road
    ground(0, 23);
    e('start', 2, GR);
    fill(6, 10, 7, 7, BRICK); box(7, 7, 'beads'); box(9, 7, 'vest'); beads(6, 10, 6);
    e('bug', 13, GR);
    e('sign', 17, GR, { hint: 'lion' });
    // B — the first lion blows against you over two little pits
    water(24, 25); ground(26, 28); water(29, 30); ground(31, 47);
    lion(33, 19, { v: 270, per: 3.2 });
    beads(20, 30, 9.4);
    fill(35, 37, 7, 7, BRIDGE); e('token', 36, 5.6); beads(35, 37, 6);
    // a lion behind you: its gust carries you over the long pit
    lion(40, 56, { v: 300, per: 3.6 }); e('sign', 42, GR, { hint: 'tailwind' });
    water(48, 53); ground(54, 60); arc(47, 8, 8, 2);
    e('rune', 57, GR);
    // C — the temple court: two sun stones
    ground(61, 95);
    e('check', 63, GR);
    e('sign', 65, GR, { hint: 'sunposts' });
    e('rune', 69, GR);
    fill(73, 77, 8, 8, BRIDGE); e('rune', 75, 8); beads(73, 77, 7);
    e('bug', 82, GR); e('mist', 86, GR);
    fill(88, 89, 9, 10, STONE); e('token', 88.5, 7.6);
    // D — two lions in a row, pits between them, the star above
    ground(96, 100); water(101, 102); ground(103, 117); water(118, 119); ground(120, 126);
    lion(112, 97, { v: 260, per: 3 }); lion(126, 113, { v: 280, per: 3, ph: 1.5 });
    fill(104, 106, 6, 6, BRIDGE); e('star', 105, 4.6); beads(97, 111, 9.4);
    e('rune', 123, GR);
    // E — the Amun temple gate
    ground(127, 213);
    e('check', 129, GR);
    e('fly', 134, 6.5, { range: 3 }); e('bug', 138, GR);
    box(142, 7, 'compass'); set(141, 7, BRICK); set(143, 7, BRICK); e('token', 139, 4.6, { hidden: true });
    e('gate', 148, 3, { h: 8 });
    // F — a last gust before the lighthouse
    lion(168, 152, { v: 240, per: 3.2 }); e('mist', 158, GR); e('bug', 172, GR); arc(152, 12, 9.4, 1.5);
    e('sign', 179, GR, { hint: 'light' });
    e('shard', 183, 9.4); beads(184, 187, 9.5);
    e('lighthouse', 192, GR);
    fill(212, 213, 0, 10, STONE);
    return done('naqa');
  }

  /* Dinder — the wildlife park on the river: hippos are stepping stones that yawn and sink, giraffes lower their
     heads to graze and then lift you up high. Four lanterns open the gate; the Hippo King guards the shard. */
  function dinder() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(212);
    // A — the park gate
    ground(0, 30);
    e('start', 2, GR);
    fill(6, 10, 7, 7, BRICK); box(7, 7, 'beads'); box(9, 7, 'vest'); beads(6, 10, 6);
    e('bug', 13, GR);
    e('sign', 17, GR, { hint: 'hippo' });
    // B — across the river on the hippos' backs
    water(31, 48);
    e('hippo', 33, GR, { ph: 0 }); e('hippo', 37, GR, { ph: 1.2 }); e('hippo', 41, GR, { ph: 2.4 }); e('hippo', 45, GR, { ph: 0.6 });
    arc(31, 18, 8.4, 1); e('token', 39, 6.5);
    // C — the grassland: a giraffe lifts you to the first lantern
    ground(49, 95);
    e('check', 52, GR);
    e('sign', 54, GR, { hint: 'giraffe' });
    e('giraffe', 58, GR);
    fill(61, 64, 6, 6, BRIDGE); e('rune', 63, 6); beads(61, 64, 5);
    e('sign', 67, GR, { hint: 'lamps' });
    e('rune', 70, GR);
    e('bug', 75, GR); e('mist', 80, GR);
    fill(84, 85, 9, 10, STONE); e('token', 84.5, 7.6);
    e('rune', 90, GR);
    // D — hippos to an island, a giraffe up to the star, hippos on
    water(96, 120);
    e('hippo', 98, GR, { ph: 0.4 }); e('hippo', 101, GR, { ph: 1.8 });
    ground(104, 107); e('giraffe', 104, GR, { ph: 0.8 }); fill(108, 110, 5, 5, BRIDGE); e('star', 109, 3.6);
    e('hippo', 111, GR, { ph: 0 }); e('hippo', 115, GR, { ph: 1.4 });
    arc(97, 8, 8.4, 1); arc(111, 8, 8.4, 1);
    // E — the riverbank camp
    ground(121, 185);
    e('check', 123, GR);
    e('rune', 128, GR);
    e('fly', 134, 6.5, { range: 3 }); e('bug', 138, GR);
    box(142, 7, 'compass'); set(141, 7, BRICK); set(143, 7, BRICK); e('token', 139, 4.6, { hidden: true });
    e('gate', 148, 3, { h: 8 });
    // F — the boss arena: the Hippo King in his pool guards the shard
    ground(186, 211);
    fill(159, 165, GR, 13, E); water(159, 165);
    e('boss', 162, GR, { kind: 'hking', x0: 151, x1: 177, pool: [159, 165] });
    e('check', 152, GR);
    // G — to the lighthouse
    e('sign', 179, GR, { hint: 'light' });
    e('shard', 183, 9.4); beads(184, 187, 9.5);
    e('lighthouse', 192, GR);
    fill(210, 211, 0, 10, STONE);
    return done('dinder');
  }

  /* Sanganeb — the coral atoll in the Red Sea: giant clams on the seabed spring you up, a manta ray carries you
     over a field of urchins. Four buoys open the gate to the reef lighthouse. Needs the Coral Mask (Port Sudan). */
  function sanganeb() {
    const { GR, set, fill, ground, sea, box, bead, beads, arc, e, done } = builder(226, 20, 12);
    // A — the jetty
    ground(0, 22);
    e('start', 2, GR);
    box(11, GR - 4, 'bead'); set(12, GR - 4, BRICK); box(13, GR - 4, 'vest'); set(14, GR - 4, BRICK);
    beads(11, 14, GR - 5);
    e('bug', 17, GR);
    e('sign', 20.5, GR, { hint: 'clam' });
    // B — the lagoon: clams throw you back up, a puffer guards the reef
    sea(23, 60, 18);
    e('boat', 24, GR, { w: 3 });
    for (let i = 0; i < 6; i++) bead(24 + i, GR + 1 + i * 0.8);
    e('clam', 30, 18); beads(29, 31, 13.5);
    e('vent', 34, 18);
    e('jelly', 36, 15, { range: 1.4 });
    e('clam', 40, 18, { ph: 1.2 }); beads(39, 41, 13.5);
    e('urchin', 44, 18);
    fill(46, 48, 16, 17, STONE); e('rune', 47, 16);
    fill(51, 55, 15, 15, STONE); e('token', 53, 16.5);
    fill(56, 59, 16, 16, STONE); e('star', 57.5, 17.2);
    e('shark', 50, 13.6, { range: 2.5 });
    fill(30, 32, GR - 3, GR - 3, BRIDGE); fill(45, 47, GR - 3, GR - 3, BRIDGE);
    beads(30, 32, GR - 4); beads(45, 47, GR - 4);
    // C — the coral island
    ground(61, 80);
    e('check', 63, GR);
    e('sign', 66, GR, { hint: 'buoys' });
    e('rune', 69, GR);
    e('bug', 72, GR); e('fly', 75, GR - 6.5, { range: 2.5 });
    fill(76, 78, GR - 4, GR - 4, BRICK); box(77, GR - 4, 'beads');
    e('sign', 79.5, GR, { hint: 'manta' });
    // D — the manta channel over the urchin field
    sea(81, 124, 18);
    e('manta', 83, 15.6, { x0: 82, x1: 116, v: 125 });
    for (const x of [86, 90, 94, 102, 106, 110]) e('urchin', x, 18);
    e('vent', 98, 18); e('vent', 113, 18);
    fill(103, 105, 16, 16, STONE); e('token', 104, 17.2);
    for (let x = 84; x <= 114; x += 2) bead(x, 14.4);
    e('shark', 100, 13.2, { range: 3 }); e('jelly', 92, 13.4, { range: 0.8 });
    fill(119, 120, 15, 17, STONE); e('rune', 119.5, 15);
    e('clam', 122, 18, { ph: 0.6 });
    // E — the lighthouse island
    ground(125, 225);
    e('check', 127, GR);
    fill(131, 132, GR - 2, GR - 1, STONE);
    e('bug', 135, GR); e('fly', 138, GR - 6, { range: 2.5 });
    box(142, GR - 4, 'compass'); set(141, GR - 4, BRICK); set(143, GR - 4, BRICK); e('token', 139, GR - 6.4, { hidden: true });
    e('rune', 146, GR);
    e('gate', 150, GR - 8, { h: 8 });
    e('mist', 160, GR); e('bug', 168, GR); arc(156, 14, GR - 1.6, 1.5);
    // G — to the lighthouse
    e('sign', 196, GR, { hint: 'light' });
    e('shard', 200, GR - 1.6); beads(201, 204, GR - 1.5);
    e('lighthouse', 212, GR);
    fill(224, 225, 0, GR - 1, STONE);
    return done('sanganeb');
  }

  /* Erkowit — the misty summer hills of the Red Sea mountains: rope bridges over the gorges (worn planks drop),
     clouds to stand on that melt away. Four cairns open the gate; the Haboob guards the shard. */
  function erkowit() {
    const { GR, set, fill, ground, water, box, bead, beads, arc, e, done } = builder(214);
    // A — the hill path
    ground(0, 28);
    e('start', 2, GR);
    fill(6, 10, 7, 7, BRICK); box(7, 7, 'beads'); box(9, 7, 'vest'); beads(6, 10, 6);
    e('bug', 13, GR);
    e('sign', 17, GR, { hint: 'ropebridge' });
    // B — the first gorge on a rope bridge; a cloud above it holds a symbol
    water(29, 44);
    e('ropebridge', 29, GR, { x1: 44, loose: [5, 10, 13] });
    beads(30, 43, 9.6); e('fly', 37, 6.5, { range: 3 });
    e('cloud', 34, 7, { w: 3 }); e('token', 35.5, 5.6);
    // C — the hilltop: clouds up to a high cairn
    ground(45, 92);
    e('check', 48, GR);
    e('sign', 50, GR, { hint: 'cairns' });
    e('rune', 54, GR);
    e('sign', 56, GR, { hint: 'cloud' });
    e('cloud', 58, 8.5, { w: 2.5 }); e('cloud', 62, 6.5, { w: 2.5 });
    fill(66, 69, 5, 5, BRIDGE); e('rune', 67.5, 5); beads(66, 69, 4);
    e('bug', 74, GR); e('mist', 79, GR);
    fill(84, 85, 9, 10, STONE); e('token', 84.5, 7.6);
    e('rune', 90, GR);
    // D — the great gorge: a bridge, then clouds, then another bridge
    water(93, 122);
    e('ropebridge', 93, GR, { x1: 104, loose: [3, 5, 8] });
    e('cloud', 106, 9, { w: 2.5 }); e('cloud', 110, 8, { w: 2.5 }); e('cloud', 114, 9, { w: 2.5 });
    e('star', 111.2, 5.6);
    e('ropebridge', 117, GR, { x1: 122, loose: [2] });
    beads(94, 103, 9.6); arc(106, 11, 7.4, 1);
    // E — the summer houses
    ground(123, 185);
    e('check', 126, GR);
    e('rune', 131, GR);
    e('fly', 135, 6.5, { range: 3 }); e('bug', 138, GR);
    box(142, 7, 'compass'); set(141, 7, BRICK); set(143, 7, BRICK); e('token', 139, 4.6, { hidden: true });
    e('gate', 148, 3, { h: 8 });
    // F — the boss arena: the Haboob, a sand storm come up from the plain
    ground(186, 213);
    e('boss', 170, GR, { kind: 'haboob', x0: 151, x1: 177 });
    e('check', 152, GR);
    // G — to the lighthouse
    e('sign', 179, GR, { hint: 'light' });
    e('shard', 183, 9.4); beads(184, 187, 9.5);
    e('lighthouse', 192, GR);
    fill(212, 213, 0, 10, STONE);
    return done('erkowit');
  }

  /* 1.4: after a level is built by hand, enrich() adds
     - a secret treasure room in every city after Khartoum: a cracked wall to break with the scarf's dash,
       or (every other city after Kassala) a high pillar to reach by climbing a shaft with the gloves;
     - from Dongola on, more creatures (the city's walker and its flier) and more beads, so the later
       cities are at least as full as the first ones.
     Everything goes on flat open ground, away from other objects, before the gate. */
  const CRACK = 12;
  TILE.CRACK = CRACK;
  const ORDER = ['khartoum', 'omdurman', 'portsudan', 'kassala', 'dongola', 'madani', 'elobeid', 'nyala', 'atbara', 'suakin', 'meroe', 'fasher', 'kosti', 'sennar',
    'halfa', 'karima', 'gedaref', 'damazin', 'kadugli', 'kerma', 'naqa', 'dinder', 'sanganeb', 'erkowit'];
  // hand-made third steps: each city's mechanic once more, now mixed with danger (n = width in tiles)
  const DEPTH = {
    dongola: { n: 21, f: ({ GR, fill, water, e, bead }) => { // mirages that vanish once you stand on them
      water(2, 18);
      [[3, 9], [7, 8], [11, 9], [15, 8]].forEach(([x, y]) => { e('mirage', x, y, { w: 2, vanish: true }); bead(x + 0.5, y - 1.2); bead(x + 1.5, y - 1.2); });
      e('sign', 0.5, GR, { hint: 'vanish' });
    } },
    madani: { n: 24, f: ({ GR, fill, water, e, bead }) => { // a chain of bales over the water
      water(2, 21);
      for (const x of [4, 11, 18]) { fill(x, x + 1, 10, 13, 2); e('spring', x + 0.5, 10); for (let k = 0; k < 4; k++) bead(x + 2 + k * 1.3, 5 - Math.sin((k + 0.5) / 4 * Math.PI) * 2); }
    } },
    elobeid: { n: 19, f: ({ GR, water, e, bead }) => { // a headwind while jumping over pits
      e('wind', 0, GR, { x1: 18, y0: 4, vx: -230, per: 3.4 });
      for (const x of [4, 9, 14]) { water(x, x + 1); bead(x + 0.5, 8.5); bead(x + 1, 8); bead(x + 1.5, 8.5); }
      e('bug', 7, GR); e('bug', 12, GR);
    } },
    kosti: { n: 20, f: ({ water, e, bead }) => { // three lifts, the middle one against the others
      water(2, 16);
      e('lift', 4, 10, { y1: 5, per: 4.4, ph: 0, w: 2 }); e('lift', 8, 10, { y1: 5, per: 4.4, ph: 2.2, w: 2 }); e('lift', 12, 10, { y1: 5, per: 4.4, ph: 0, w: 2 });
      for (let k = 0; k < 5; k++) bead(6 + k * 2, 3.2);
      e('fly', 10, 2.6, { range: 2 });
    } },
    sennar: { n: 18, f: ({ water, e, bead }) => { // the third, bigger wheel with beads inside its ring
      water(3, 14);
      e('wheel', 8.5, 6.5, { r: 4, n: 5, sp: 0.42 });
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; bead(9 + Math.cos(a) * 2, 6.5 + Math.sin(a) * 2); }
    } },
    karima: { n: 24, f: ({ GR, fill, e, bead }) => { // push a block to the foot of each tall wall to climb it
      e('push', 3, GR - 1); fill(8, 9, GR - 5, GR - 1, 2); bead(8.5, GR - 6.5); bead(9.5, GR - 6.5);
      e('bug', 12, GR);
      e('push', 15, GR - 1); fill(20, 21, GR - 5, GR - 1, 2); bead(20.5, GR - 6.5); bead(21.5, GR - 6.5);
    } },
    damazin: { n: 41, f: ({ GR, fill, water, e, bead }) => { // three lines in a row over the river, two small pillars between
      fill(2, 3, 8, 13, 1); fill(4, 5, 5, 13, 1); fill(6, 8, 3, 13, 1);
      fill(17, 19, 8, 13, 2); fill(27, 29, 10, 13, 2);
      water(9, 36);
      e('zip', 8, 1.4, { x1: 16, y1: 5.2 }); e('zip', 18, 6.2, { x1: 26, y1: 8.0 }); e('zip', 28, 8.6, { x1: 36, y1: 9.6 });
      for (let k = 0; k < 4; k++) { bead(10 + k * 1.6, 3.6 + k * 0.6); bead(20 + k * 1.6, 8 + k * 0.3); bead(30 + k * 1.6, 10.2); }
    } },
    kadugli: { n: 24, f: ({ GR, fill, e, bead }) => { // a rockfall over broken ground with steps
      e('rockfall', 1, 0, { x1: 22, per: 1.05 });
      fill(5, 6, GR - 1, GR - 1, 2); fill(11, 12, GR - 2, GR - 1, 2); fill(17, 18, GR - 1, GR - 1, 2);
      e('bug', 9, GR); e('mist', 15, GR);
      for (let k = 0; k < 6; k++) bead(3 + k * 3.4, GR - 3.4);
    } },
    kerma: { n: 20, f: ({ GR, water, e, bead }) => { // blocks over broken ground, no plate to help
      water(2, 3); water(10, 11);
      for (const [x, ph] of [[5, 0], [7, 0.75], [13, 0.3], [15, 1.05]]) { e('crusher', x, 4, { per: 1.5, ph }); bead(x + 1, GR - 1.5); }
    } },
    naqa: { n: 20, f: ({ GR, fill, water, e, bead }) => { // a lion blowing against you over three pits
      fill(18, 18, GR - 1, GR - 1, 2); e('lionhead', 18, GR - 1.78, { x1: 1, v: 270, per: 3 });
      for (const x of [4, 9, 14]) { water(x, x + 1); bead(x + 0.5, 8.5); bead(x + 1, 8); bead(x + 1.5, 8.5); }
      e('bug', 7, GR);
    } },
    dinder: { n: 22, f: ({ water, e, bead }) => { // four hippos in a row, each on its own beat
      water(2, 19);
      [3, 7, 11, 15].forEach((x, i) => { e('hippo', x, 11, { ph: i * 1.4, up: 2.2 }); bead(x + 1, 8.5); });
    } },
    erkowit: { n: 20, f: ({ water, e, bead }) => { // clouds over the gorge melt away under your feet
      water(1, 18);
      [[2, 9], [6, 8], [10, 9], [14, 8]].forEach(([x, y]) => { e('cloud', x, y, { w: 2.5 }); bead(x + 1.2, y - 1.4); });
    } },
  };
  // insert n empty columns of flat ground at column x0 (everything from x0 on moves right)
  function widen(L, x0, n) {
    const { W, H, GR } = L, W2 = W + n, g2 = new Uint8Array(W2 * H), boxes = {};
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g2[(x < x0 ? x : x + n) + y * W2] = L.g[x + y * W];
    // the new strip copies the ground of the column on its left (only plain ground, not walls or boxes)
    for (let x = x0; x < x0 + n; x++) for (let y = 0; y < H; y++) g2[x + y * W2] = L.g[x0 - 1 + y * W] === 1 ? 1 : 0;
    for (const k of Object.keys(L.boxes)) { const x = k % W, y = Math.floor(k / W); boxes[(x < x0 ? x : x + n) + y * W2] = L.boxes[k]; }
    const sh = v => v >= x0 ? v + n : v;
    for (const e of L.ents) {
      const ox = e.x; e.x = sh(e.x);
      if (e.x1 != null) e.x1 = e.t === 'zip' || ox >= x0 ? sh(e.x1) : e.x1;
      if (e.x0 != null) e.x0 = sh(e.x0);
      if (e.pool) e.pool = e.pool.map(sh);
    }
    L.W = W2; L.g = g2; L.boxes = boxes;
  }
  function enrich(L) {
    const idx = L.nightIdx || ORDER.indexOf(L.name);
    if (idx < 1) return L;
    const top = x => { for (let y = 0; y < L.H; y++) if (L.g[x + y * L.W] === 1) return y; return L.GR; };
    let GR = L.GR;
    const put = (t, x, y, o) => L.ents.push(Object.assign({ t, x, y }, o || {}));
    const checks = L.ents.filter(e => e.t === 'check').map(e => e.x).sort((a, b) => a - b);
    // --- a stretch with the secret treasure room, right after the first checkpoint
    const climb = idx > 3 && idx % 2 === 0 && top(Math.floor(checks[0]) + 1) >= 9, A = Math.floor(checks[0]) + 2, N = 16;
    widen(L, A, N); GR = top(A);
    const set = (x, y, v) => { L.g[x + y * L.W] = v; };
    const s = A + 5;
    if (climb) { // a shaft between two hanging pillars; the treasure waits on top of the wide one
      for (let y = GR - 7; y < GR - 2; y++) { set(s, y, 2); set(s + 3, y, 2); set(s + 4, y, 2); set(s + 5, y, 2); } // overhangs: walk under, wall-jump up the shaft
      put('sign', A + 2, GR, { hint: 'treasureUp' }); put('chest', s + 4, GR - 7); put('bead', s + 1.5, GR - 3); put('bead', s + 1.5, GR - 5.5);
    } else { // a stone mound with a hollow room; its front wall is cracked
      for (let x = s; x <= s + 6; x++) for (let y = GR - 3; y < GR; y++) set(x, y, 2);
      for (let x = s + 1; x <= s + 5; x++) for (let y = GR - 2; y < GR; y++) set(x, y, 0);
      set(s, GR - 2, CRACK); set(s, GR - 1, CRACK);
      put('sign', A + 2, GR, { hint: 'crack' }); put('chest', s + 4, GR); put('bead', s + 2, GR - 1.5); put('bead', s + 3, GR - 1.5);
      put('bead', s + 2, GR - 4); put('bead', s + 4, GR - 4);
    }
    put('bead', A + N - 3, GR - 1.5); put('bead', A + N - 2, GR - 1.5);
    L.secretRoom = { x: s, climb };
    if (idx < 4) return L;
    // --- the third step of the city's own mechanic, a challenge segment after the second checkpoint
    const B0 = Math.floor(L.ents.filter(e => e.t === 'check').map(e => e.x).sort((a, b) => a - b)[1] || checks[0] + N) + 2;
    const D = DEPTH[L.name];
    if (D) {
      widen(L, B0, D.n); GR = top(B0);
      L.depthAt = B0;
      const fill = (x0, x1, y0, y1, v) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) set(B0 + x, y, v); };
      const water = (x0, x1) => { for (let x = x0; x <= x1; x++) for (let y = GR; y < L.H; y++) if (L.g[B0 + x + y * L.W] !== 2) set(B0 + x, y, 8); };
      const e = (t, x, y, o) => put(t, B0 + x, y, o && o.x1 != null ? Object.assign({}, o, { x1: B0 + o.x1 }) : o);
      const bead = (x, y) => put('bead', B0 + x, y);
      for (let x = 0; x < D.n; x++) for (let y = 0; y < L.H; y++) set(B0 + x, y, y >= GR ? 1 : 0);
      D.f({ GR, fill, water, e, bead });
    }
    // --- the later cities: an open field after the second checkpoint with more creatures and beads
    const count = t => L.ents.filter(e => e.t === t).length;
    const walkers = count('bug') + count('mist') + count('rock'), fliers = count('fly'), beadsN = count('bead');
    const addW = Math.max(1, 6 + Math.floor((idx - 4) / 5) - walkers), addF = Math.max(1, 3 - fliers);
    const B = B0 + (D ? D.n : 0), M = 8 + addW * 4;
    widen(L, B, M); GR = top(B);
    for (let i = 0; i < addW; i++) {
      const x = B + 5 + i * 4; put('bug', x, GR);
      if (i % 2) { set(x - 1, GR - 4, 3); set(x, GR - 4, 4); L.boxes[x + (GR - 4) * L.W] = 'beads'; set(x + 1, GR - 4, 3); }
      else { put('bead', x - 0.5, GR - 2.5); put('bead', x + 0.5, GR - 2.5); }
    }
    for (let i = 0; i < addF; i++) put('fly', B + 4 + (i + 0.5) * (M - 6) / addF, GR - 4.6, { range: 2 });
    const more = Math.max(0, 44 + Math.floor(idx / 2) - beadsN - addW * 2);
    for (let k = 0; k < Math.min(more, M - 4); k++) put('bead', B + 2 + k, GR - 6.2 - Math.sin(k / (M - 4) * Math.PI * 2) * 0.6);
    return L;
  }
  // time challenges: short races over the mechanics learned so far, unlocked after every five cities
  function race1() {
    const { GR, fill, ground, water, box, beads, arc, e, done } = builder(132);
    ground(0, 14); e('start', 2, GR); arc(6, 8, 9.5, 1.5);
    water(15, 24); e('boat', 16, GR, { w: 3 }); arc(16, 8, 8, 1);
    ground(25, 40); fill(33, 33, 9, 10, 2); e('bug', 30, GR); e('mist', 37, GR); beads(26, 31, 9.4); beads(34, 39, 7.6);
    water(41, 52); e('mirage', 43, 9, { w: 2, per: 3.6 }); e('mirage', 47, 8, { w: 2, per: 3.6, ph: 1.2 }); e('mirage', 50, 9, { w: 2, per: 3.6, ph: 2.4 });
    ground(53, 59); e('check', 55, GR);
    water(60, 70); e('crumble', 61, 8, { w: 2 }); e('crumble', 64, 7, { w: 2 }); e('crumble', 67, 8, { w: 2 }); beads(61, 68, 5.6);
    ground(71, 95); e('bug', 76, GR); e('fly', 80, 7, { range: 2.5 }); e('bug', 86, GR); fill(89, 92, 7, 7, 3); box(90, 7, 'beads'); arc(74, 10, 9.4, 2);
    water(96, 104); e('boat', 97, GR, { w: 3 });
    ground(105, 131); arc(108, 10, 9.4, 2); e('finish', 122, GR);
    const L = done('race1'); L.look = 'dongola'; return L;
  }
  function race2() {
    const { GR, fill, ground, water, beads, arc, e, done } = builder(132);
    ground(0, 16); e('start', 2, GR); arc(6, 9, 9.5, 1.5);
    water(17, 32); fill(20, 21, 10, 13, 2); e('spring', 20.5, 10); fill(27, 28, 10, 13, 2); e('spring', 27.5, 10); arc(21, 7, 6, 3);
    ground(33, 58); e('wind', 34, GR, { x1: 57, y0: 4, vx: 300, per: 3 }); water(44, 45); water(52, 53); e('bug', 40, GR); e('bug', 49, GR); beads(36, 56, 8.6);
    e('check', 60, GR); ground(59, 64);
    water(65, 80); e('boat', 66, GR, { w: 3 }); e('fly', 73, 7, { range: 3 });
    ground(81, 131); e('wind', 82, GR, { x1: 100, y0: 4, vx: -220, per: 3.4 }); e('bug', 90, GR); e('mist', 96, GR); e('bug', 104, GR); e('fly', 108, 7, { range: 2.5 });
    arc(84, 12, 9.4, 1.5); arc(102, 12, 9.4, 2); e('finish', 124, GR);
    const L = done('race2'); L.look = 'suakin'; return L;
  }
  function race3() {
    const { GR, fill, ground, water, box, beads, arc, e, done } = builder(132);
    ground(0, 14); e('start', 2, GR); arc(5, 9, 9.5, 1.5);
    water(15, 28); e('lift', 17, 10, { y1: 5, per: 4.4, w: 2 }); e('lift', 21, 10, { y1: 5, per: 4.4, ph: 2.2, w: 2 }); e('lift', 25, 10, { y1: 5, per: 4.4, w: 2 }); beads(17, 26, 3.6);
    ground(29, 48); e('bug', 34, GR); e('mist', 42, GR); fill(37, 40, 7, 7, 3); box(38, 7, 'beads'); beads(30, 47, 9.4);
    ground(49, 55); e('check', 50, GR);
    water(56, 68); e('wheel', 62, 6.5, { r: 3.4, n: 4, sp: 0.5 }); arc(57, 11, 5, 1.5);
    ground(69, 92); e('fly', 78, 7, { range: 3 }); e('bug', 84, GR); e('bug', 89, GR); arc(70, 20, 9.4, 1.5);
    water(93, 103); e('boat', 94, GR, { w: 3 });
    ground(104, 131); arc(106, 12, 9.4, 2); e('finish', 124, GR);
    const L = done('race3'); L.look = 'halfa'; return L;
  }
  function race4() {
    const { GR, ground, water, beads, arc, e, done } = builder(132);
    ground(0, 12); e('start', 2, GR); arc(4, 8, 9.5, 1.5);
    ground(13, 14, 8); ground(15, 18, 5); water(19, 40); e('zip', 17, 3.4, { x1: 41, y1: 8.6 }); arc(20, 18, 7.4, 0);
    ground(41, 60); e('rockfall', 42, 0, { x1: 58, per: 1.2 }); e('bug', 50, GR); beads(44, 58, 9.4);
    ground(61, 66); e('check', 62, GR);
    water(67, 88); e('belt', 68, 9, { w: 5, v: 150 }); e('belt', 75, 9, { w: 5, v: -130 }); e('belt', 82, 9, { w: 5, v: 160 }); beads(68, 86, 7.6);
    ground(89, 131); e('mist', 96, GR); e('fly', 100, 7, { range: 3 }); e('bug', 104, GR); e('bug', 110, GR); arc(92, 22, 9.4, 1.5); e('finish', 124, GR);
    const L = done('race4'); L.look = 'kadugli'; return L;
  }
  function race5() {
    const { GR, fill, ground, water, beads, arc, e, done } = builder(136);
    ground(0, 24); e('start', 2, GR); arc(4, 6, 9.5, 1.5);
    e('crusher', 10, 6, { per: 1.3 }); e('crusher', 14, 6, { per: 1.3, ph: 0.65 }); e('crusher', 18, 6, { per: 1.3 }); beads(10, 20, 9.6);
    water(25, 44); e('hippo', 27, GR, { ph: 0 }); e('hippo', 31, GR, { ph: 1.1 }); e('hippo', 35, GR, { ph: 2.2 }); e('hippo', 39, GR, { ph: 3.3 }); arc(26, 17, 8.4, 1);
    ground(45, 52); e('check', 47, GR);
    water(53, 70); e('ropebridge', 53, GR, { x1: 70, loose: [3, 7, 11, 14] }); beads(54, 69, 9.4);
    ground(71, 86); e('bug', 76, GR); e('fly', 80, 6.5, { range: 2.5 }); arc(72, 14, 9.4, 1.5);
    water(87, 100); e('cloud', 88, 9, { w: 2.5 }); e('cloud', 92, 8, { w: 2.5 }); e('cloud', 96, 9, { w: 2.5 }); arc(88, 11, 6.6, 1);
    ground(101, 135); e('mist', 106, GR); e('bug', 112, GR); arc(103, 20, 9.4, 1.5); e('finish', 128, GR);
    const L = done('race5'); L.look = 'dinder'; return L;
  }

  /* ===================== the night chapter (1.7): «Nile Nights» =====================
     Ten levels after Erkowit, each in a city already visited but by night, each mixing mechanics
     from several cities. Four lanterns open the gate; the prize is a moon crystal. */
  // the common end of a night level: the last lantern, the compass token, the gate, (a boss), the lighthouse
  function nightTail(b, x0, boss) {
    const { GR, set, fill, ground, water, box, beads, arc, e } = b;
    ground(x0, x0 + 90);
    e('check', x0 + 3, GR); e('rune', x0 + 8, GR);
    e('fly', x0 + 12, GR - 4.5, { range: 3 }); e('bug', x0 + 15, GR);
    box(x0 + 19, GR - 4, 'compass'); set(x0 + 18, GR - 4, BRICK); set(x0 + 20, GR - 4, BRICK); e('token', x0 + 16, GR - 6.4, { hidden: true });
    e('gate', x0 + 25, GR - 8, { h: 8 });
    if (boss && boss.pool) {
      fill(x0 + 36, x0 + 43, GR, 13, E); water(x0 + 36, x0 + 43);
      e('boss', x0 + 40, GR, { kind: boss.kind, x0: x0 + 28, x1: x0 + 53, pool: [x0 + 36, x0 + 43] }); e('check', x0 + 29, GR);
    } else if (boss) {
      e('boss', x0 + 47, GR, { kind: boss.kind, x0: x0 + 28, x1: x0 + 54 }); e('check', x0 + 29, GR);
    } else { e('mist', x0 + 36, GR); e('bug', x0 + 44, GR); arc(x0 + 33, 14, GR - 1.6, 1.5); }
    e('sign', x0 + 56, GR, { hint: 'light' });
    e('shard', x0 + 60, GR - 1.6); beads(x0 + 61, x0 + 64, GR - 1.5);
    e('lighthouse', x0 + 69, GR);
    fill(x0 + 89, x0 + 90, 0, GR - 1, STONE);
  }
  // the opening yard every night level starts with
  function nightStart(b) {
    const { GR, fill, ground, box, beads, e } = b;
    ground(0, 24);
    e('start', 2, GR);
    e('sign', 5, GR, { hint: 'nightLamps' });
    fill(8, 12, GR - 4, GR - 4, BRICK); box(9, GR - 4, 'beads'); box(11, GR - 4, 'vest'); beads(8, 12, GR - 5);
    e('rune', 15, GR); e('bug', 19, GR);
  }
  function nightDone(b, n, look) { const L = b.done('night' + n); L.look = look; L.night = n; L.nightIdx = 23 + n; return L; }

  // 1 — Khartoum: boats, mirages over the river, cotton bales
  function night1() {
    const b = builder(197), { GR, fill, ground, water, beads, arc, e } = b;
    nightStart(b);
    water(25, 38); e('boat', 26, GR, { w: 3 }); arc(26, 12, 8.4, 1);
    ground(39, 52); e('check', 41, GR); e('mist', 49, GR);
    water(53, 64); e('mirage', 55, 9, { w: 2, per: 3.6 }); e('mirage', 59, 8, { w: 2, per: 3.6, ph: 1.2 }); e('mirage', 62, 9, { w: 2, per: 3.6, ph: 2.4 });
    e('token', 59.6, 6.4); arc(54, 10, 7.2, 1);
    ground(65, 90); e('rune', 68, GR); e('sign', 70, GR, { hint: 'spring' }); e('spring', 73, GR);
    fill(75, 79, 5, 5, BRIDGE); e('rune', 77, 5); beads(75, 76, 4); beads(78, 79, 4);
    e('bug', 83, GR); e('fly', 86, 6.5, { range: 2.5 });
    water(91, 105); fill(94, 95, 10, 13, STONE); e('spring', 94.5, 10); fill(101, 102, 10, 13, STONE); e('spring', 101.5, 10);
    e('token', 98, 5); arc(95, 7, 6, 3);
    nightTail(b, 106);
    return nightDone(b, 1, 'khartoum');
  }
  // 2 — Kassala: lifts, a headwind over pits, crumbling ledges, a zip-line off the peak
  function night2() {
    const b = builder(198), { GR, fill, ground, water, beads, arc, e } = b;
    nightStart(b);
    water(23, 36); e('lift', 25, 10, { y1: 5, per: 4.4, w: 2 }); e('lift', 29, 10, { y1: 5, per: 4.4, ph: 2.2, w: 2 }); e('lift', 33, 10, { y1: 5, per: 4.4, w: 2 });
    beads(25, 34, 3.6); e('token', 31, 2.6);
    ground(37, 46); e('check', 39, GR);
    e('wind', 43, GR, { x1: 60, y0: 4, vx: -240, per: 3.6 });
    water(47, 48); ground(49, 52); water(53, 54); ground(55, 60);
    beads(46, 49, 8.6); beads(52, 55, 8.6); e('bug', 51, GR); e('rune', 58, GR);
    water(61, 72); e('crumble', 62, 8, { w: 2 }); e('crumble', 65, 7, { w: 2 }); e('crumble', 68, 8, { w: 2 }); beads(62, 69, 5.6);
    ground(73, 79); e('fly', 76, 6.5, { range: 2.5 }); e('sign', 77, GR, { hint: 'zip' });
    ground(79, 80, 8); ground(81, 84, 5); e('rune', 81.3, 5);
    water(85, 106); e('zip', 83, 3.4, { x1: 108, y1: 8.6 });
    e('token', 95, 6.0); arc(88, 6, 5.8, 0); arc(99, 6, 7.4, 0);
    nightTail(b, 107);
    return nightDone(b, 2, 'kassala');
  }
  // 3 — Meroe: quicksand, crushers and a plate, rolling barrels, a block to climb the wall
  function night3() {
    const b = builder(192), { GR, fill, ground, water, beads, e } = b;
    nightStart(b);
    ground(25, 26);
    water(27, 29);
    ground(30, 60); e('check', 32, GR);
    e('sign', 35, GR, { hint: 'quick' }); e('quick', 37, GR, { x1: 41 }); beads(37, 41, 9.5);
    e('sign', 44, GR, { hint: 'plate' });
    e('crusher', 46, 6, { per: 1.6 }); e('plate', 49, GR);
    e('crusher', 51, 6, { per: 1.4 }); e('crusher', 53, 6, { per: 1.4, ph: 0.7 }); e('crusher', 55, 6, { per: 1.4, ph: 0.35 });
    e('token', 58, 9.6); e('rune', 59, GR);
    water(61, 63);
    ground(64, 100); e('bug', 68, GR); e('roller', 80, GR, { per: 3 }); beads(70, 78, 9.4);
    e('sign', 82, GR, { hint: 'push' }); e('push', 84, GR - 1);
    fill(89, 90, GR - 5, GR - 1, STONE); e('rune', 89.5, GR - 5); e('token', 90.5, GR - 6.6);
    e('quick', 93, GR, { x1: 98 }); beads(93, 98, 9.5);
    nightTail(b, 101);
    return nightDone(b, 3, 'meroe');
  }
  // 4 — Suakin: the tide over coral stones, reed rafts, then hippos' backs
  function night4() {
    const b = builder(202), { GR, fill, ground, water, beads, arc, e } = b;
    nightStart(b);
    e('sign', 21, GR, { hint: 'tide' });
    water(25, 44); e('tide', 25, 0, { x1: 44, per: 8 });
    e('stone', 26, 10); e('stone', 30, 9); fill(33, 34, 8, 13, STONE); e('rune', 33.5, 8); e('stone', 37, 10); e('stone', 41, 9);
    e('token', 41.5, 6.6);
    ground(45, 56); e('check', 47, GR); e('mist', 53, GR);
    water(57, 72); for (const x of [58, 63, 68]) e('raft', x, GR, { w: 2, sink: 30 });
    e('token', 63.5, 7); beads(58, 59, 9.4); beads(68, 69, 9.4);
    ground(73, 92); e('rune', 76, GR); e('bug', 80, GR); e('fly', 84, 6.5, { range: 2.5 });
    e('sign', 90, GR, { hint: 'hippo' });
    water(93, 110); e('hippo', 95, GR, { ph: 0 }); e('hippo', 99, GR, { ph: 1.2 }); e('hippo', 103, GR, { ph: 2.4 }); e('hippo', 107, GR, { ph: 0.6 });
    arc(93, 18, 8.4, 1);
    nightTail(b, 111);
    return nightDone(b, 4, 'suakin');
  }
  // 5 — Sennar: the water wheel, conveyor belts, lifts, and the Big Crocodile again
  function night5() {
    const b = builder(202), { GR, fill, ground, water, beads, arc, e } = b;
    nightStart(b);
    water(25, 42); fill(27, 28, 9, 13, STONE); beads(27, 28, 8);
    e('wheel', 33.5, 6.5, { r: 3.4, n: 4, sp: 0.5 }); e('token', 33.5, 2.2);
    fill(38, 41, 6, 6, BRIDGE); beads(38, 41, 5);
    ground(43, 54); e('check', 45, GR); e('bug', 51, GR);
    e('sign', 53, GR, { hint: 'belt' });
    water(55, 77); e('belt', 56, 9, { w: 5, v: 140 }); e('belt', 63, 9, { w: 5, v: -150 }); e('belt', 70, 9, { w: 5, v: 160 });
    e('rune', 65, 9); e('token', 72.5, 6.6); beads(56, 60, 8); beads(70, 74, 8);
    ground(78, 96); e('rune', 81, GR); e('mist', 85, GR); e('fly', 89, 6.5, { range: 2.5 });
    water(97, 110); e('lift', 99, 10, { y1: 5, per: 4.4, w: 2 }); e('lift', 103, 10, { y1: 5, per: 4.4, ph: 2.2, w: 2 }); e('lift', 107, 10, { y1: 5, per: 4.4, w: 2 });
    beads(99, 108, 3.6);
    nightTail(b, 111, { kind: 'croc', pool: true });
    return nightDone(b, 5, 'sennar');
  }
  // 6 — Atbara: the night train: carts over pits, steam vents, crushers in the workshop
  function night6() {
    const b = builder(202), { GR, fill, ground, beads, e } = b;
    nightStart(b);
    e('sign', 22, GR, { hint: 'cart' });
    e('cart', 25, GR, { x0: 25, x1: 41, w: 3, v: 110 }); beads(27, 38, 9.6);
    ground(41, 74); e('check', 43, GR);
    e('steam', 50, 3, { x1: 51, y1: GR, per: 2.6, on: 1.3 });
    fill(52, 56, 4, 4, BRIDGE); e('rune', 54, 4); beads(52, 53, 3); beads(55, 56, 3);
    e('mist', 60, GR);
    e('sign', 63, GR, { hint: 'crusher' });
    e('crusher', 65, 6, { per: 2.0 }); e('crusher', 69, 6, { per: 2.0, ph: 1.0 }); e('token', 67.5, 9.6);
    e('cart', 75, GR, { x0: 75, x1: 85, w: 3, v: 120 });
    fill(85, 86, 9, 13, STONE); e('token', 85.5, 6.6);
    e('cart', 87, GR, { x0: 87, x1: 95, w: 3, v: 100 });
    beads(76, 83, 9.6); beads(88, 93, 9.6);
    ground(95, 110); e('rune', 98, GR); e('bug', 103, GR); e('fly', 106, 6.5, { range: 2.5 });
    nightTail(b, 111);
    return nightDone(b, 6, 'atbara');
  }
  // 7 — Dinder: hippos, a giraffe to a high lantern, a rope bridge with loose planks, vines
  function night7() {
    const b = builder(204), { GR, fill, ground, water, beads, arc, e } = b;
    nightStart(b);
    water(25, 42); e('hippo', 27, GR, { ph: 0 }); e('hippo', 31, GR, { ph: 1.2 }); e('hippo', 35, GR, { ph: 2.4 }); e('hippo', 39, GR, { ph: 0.6 });
    arc(25, 18, 8.4, 1); e('token', 33, 6.5);
    ground(43, 60); e('check', 45, GR); e('sign', 48, GR, { hint: 'giraffe' });
    e('giraffe', 51, GR); fill(54, 57, 6, 6, BRIDGE); e('rune', 56, 6); beads(54, 55, 5);
    e('sign', 59, GR, { hint: 'ropebridge' });
    water(61, 78); e('ropebridge', 61, GR, { x1: 78, loose: [3, 6, 10, 13] }); beads(62, 77, 9.4);
    ground(79, 92); e('rune', 82, GR); e('fly', 86, 6.5, { range: 2.5 }); e('bug', 89, GR);
    water(93, 112);
    e('vine', 96.5, 0.4, { len: 7.4, amp: 0.34, w: 2, ph: 0.4 }); e('vine', 103, 0.4, { len: 7.4, amp: 0.36, w: 2, ph: 2 }); e('vine', 109.5, 0.4, { len: 7.3, amp: 0.32, w: 2, ph: 3.4 });
    e('token', 103, 4.6); beads(95, 97, 6.8); beads(108, 110, 6.8);
    nightTail(b, 113);
    return nightDone(b, 7, 'dinder');
  }
  // 8 — Erkowit: falling rocks, clouds that melt, a zip-line from the tower, a rope bridge
  function night8() {
    const b = builder(210), { GR, fill, ground, water, beads, arc, e } = b;
    nightStart(b);
    ground(25, 44); e('sign', 22, GR, { hint: 'rocks' });
    e('rockfall', 24, 0, { x1: 40, per: 1.2 }); fill(28, 29, 10, 10, STONE); fill(34, 35, 9, 10, STONE); beads(25, 39, 8.4);
    e('check', 42, GR);
    e('sign', 44, GR, { hint: 'cloud' });
    water(45, 58); e('cloud', 46, 9, { w: 2.5 }); e('cloud', 50, 8, { w: 2.5 }); e('cloud', 54, 9, { w: 2.5 });
    arc(46, 11, 6.6, 1); e('token', 51.2, 5.8);
    ground(59, 74); e('mist', 63, GR); e('bug', 67, GR); e('sign', 68, GR, { hint: 'zip' });
    ground(69, 70, 8); ground(71, 74, 5); e('rune', 71.3, 5);
    water(75, 100); e('zip', 74, 3.4, { x1: 102, y1: 8.6 });
    e('token', 88, 6.0); arc(78, 6, 5.8, 0); arc(91, 6, 7.4, 0);
    ground(101, 108); e('rune', 104, GR);
    water(109, 118); e('ropebridge', 109, GR, { x1: 118, loose: [2, 5, 7] }); beads(110, 117, 9.4);
    nightTail(b, 119);
    return nightDone(b, 8, 'erkowit');
  }
  // 9 — Sanganeb: the reef by night: clams, puffers, sharks, the manta channel
  function night9() {
    const b = builder(204, 20, 12), { GR, set, fill, ground, sea, box, bead, beads, e } = b;
    nightStart(b);
    sea(25, 58, 18);
    e('boat', 26, GR, { w: 3 });
    e('clam', 30, 18); beads(29, 31, 13.5);
    e('vent', 34, 18); e('jelly', 36, 15, { range: 1.4 });
    e('clam', 40, 18, { ph: 1.2 }); beads(39, 41, 13.5);
    e('urchin', 44, 18);
    fill(46, 48, 16, 17, STONE); e('rune', 47, 16);
    fill(51, 55, 15, 15, STONE); e('token', 53, 16.5);
    e('shark', 50, 13.6, { range: 2.5 });
    ground(59, 74); e('check', 61, GR); e('bug', 66, GR); e('fly', 70, GR - 6.5, { range: 2.5 });
    e('sign', 73, GR, { hint: 'manta' });
    sea(75, 112, 18);
    e('manta', 77, 15.6, { x0: 76, x1: 106, v: 125 });
    for (const x of [80, 84, 88, 96, 100]) e('urchin', x, 18);
    e('vent', 92, 18); e('vent', 104, 18);
    fill(97, 99, 16, 16, STONE); e('token', 98, 17.2);
    for (let x = 78; x <= 104; x += 2) bead(x, 14.4);
    e('shark', 94, 13.2, { range: 3 }); e('jelly', 86, 13.4, { range: 0.8 });
    fill(108, 109, 15, 17, STONE); e('rune', 108.5, 15);
    e('clam', 111, 18, { ph: 0.6 });
    nightTail(b, 113);
    return nightDone(b, 9, 'sanganeb');
  }
  // 10 — Kerma: the finale: crushers and a plate, hippos, a stone lion over pits, clouds, a giraffe, and the Haboob
  function night10() {
    const b = builder(204), { GR, fill, ground, water, beads, arc, e } = b;
    nightStart(b);
    ground(25, 46); e('sign', 23, GR, { hint: 'crusher' });
    e('crusher', 26, 6, { per: 1.6 }); e('crusher', 29, 6, { per: 1.6, ph: 0.8 }); e('crusher', 32, 6, { per: 1.6, ph: 0.4 });
    e('plate', 35, GR);
    e('crusher', 37, 6, { per: 1.2 }); e('crusher', 39, 6, { per: 1.2, ph: 0.6 });
    beads(36, 40, 9.6);
    e('check', 44, GR);
    water(47, 64); e('hippo', 49, GR, { ph: 0, up: 2.2 }); e('hippo', 53, GR, { ph: 1.4, up: 2.2 }); e('hippo', 57, GR, { ph: 2.8, up: 2.2 }); e('hippo', 61, GR, { ph: 0.7, up: 2.2 });
    arc(47, 18, 8.4, 1); e('token', 55, 6.5);
    ground(65, 72); water(73, 74); ground(75, 79); water(80, 81); ground(82, 90);
    e('sign', 67, GR, { hint: 'lion' });
    fill(88, 88, GR - 1, GR - 1, STONE); e('lionhead', 88, GR - 1.78, { x1: 68, v: 260, per: 3.2 });
    e('rune', 77, GR); beads(72, 75, 8.6); beads(79, 82, 8.6); e('bug', 85, GR);
    water(91, 104); e('cloud', 92, 9, { w: 2.5 }); e('cloud', 96, 8, { w: 2.5 }); e('cloud', 100, 9, { w: 2.5 });
    arc(92, 11, 6.6, 1); e('token', 97.2, 5.8);
    ground(105, 112); e('giraffe', 105, GR); fill(108, 111, 6, 6, BRIDGE); e('rune', 110, 6); beads(108, 109, 5);
    nightTail(b, 113, { kind: 'haboob' });
    return nightDone(b, 10, 'kerma');
  }
  const NIGHT = ['night1', 'night2', 'night3', 'night4', 'night5', 'night6', 'night7', 'night8', 'night9', 'night10'];
  const NIGHT_FN = { night1, night2, night3, night4, night5, night6, night7, night8, night9, night10 };
  // medal times in seconds [gold, silver, bronze]; the race opens after this city
  const RACES = { race1: { after: 'dongola', medals: [34, 46, 64] }, race2: { after: 'suakin', medals: [34, 46, 64] },
    race3: { after: 'halfa', medals: [36, 50, 70] }, race4: { after: 'kadugli', medals: [36, 50, 70] },
    race5: { after: 'erkowit', medals: [38, 52, 72] } };
  const RACE_FN = { race1, race2, race3, race4, race5 };
  const BUILT = { khartoum, omdurman, portsudan, kassala, dongola, madani, elobeid, nyala, atbara, suakin, meroe, fasher, kosti, sennar,
    halfa, karima, gedaref, damazin, kadugli, kerma, naqa, dinder, sanganeb, erkowit };
  window.LEVELS = { TILE };
  for (const k of Object.keys(BUILT)) window.LEVELS[k] = () => enrich(BUILT[k]());
  for (const k of NIGHT) window.LEVELS[k] = () => enrich(NIGHT_FN[k]());
  for (const k of Object.keys(RACE_FN)) window.LEVELS[k] = () => Object.assign(RACE_FN[k](), { race: RACES[k] });
  window.LEVELS.RACES = RACES; window.LEVELS.ORDER = ORDER; window.LEVELS.NIGHT = NIGHT;
})();
