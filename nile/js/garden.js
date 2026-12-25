/* The Gezira Waterwheel (ساقية الجزيرة) — a canal-rotation puzzle in the world of Nile Adventure.
   An ox turns the saqiya and lifts the water; the farmer turns the earth canals of the plot so the water
   reaches every field and never floods the house or the threshing floor. Board space 1280x720.
   CORE below is pure (no DOM): the tile model, the water flow, an exact solver and the seeded level
   generator. It also runs under Node (require) for the level checks. */
(function () {
  'use strict';

  /* =================================================================================== CORE */
  const CORE = (function () {
    const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], OPP = [2, 3, 0, 1];   // sides: 0 N, 1 E, 2 S, 3 W
    const SOIL = 0, ROCK = 1, FIELD = 2, DRY = 3, SRC = 4, CANAL = 5, LEVER = 6;
    const TYPES = 'ILTXB';                    // straight, corner, T-junction, cross, bridge
    const BASE = [5, 3, 14, 15, 15];          // opening masks at rotation 0 (bit = side)
    const PERIOD = [2, 4, 4, 1, 1];           // distinct rotations: a straight has 2, a cross or a bridge 1
    const CROPS = 'csbp';                     // cotton, sorghum, beans, palm
    const rotM = (m, r) => { r &= 3; return ((m << r) | (m >> (4 - r))) & 15; };   // turn clockwise r quarters
    const bits = m => (m & 1) + (m >> 1 & 1) + (m >> 2 & 1) + (m >> 3 & 1);
    const rotCost = (L, i, from, to) => { const p = L.period[i]; return p === 1 ? 0 : ((((to - from) % p) + p) % p); };

    /* ---------------------------------------------------------------- level strings
       rows split by '/', cells by spaces:  .  soil   #  rock   S<side>  saqiya with its outlet
       F<crop><hex inlets>  field   Dh / Dt  house / threshing floor (must stay dry)
       <type><rot0><sol>[k][g<colour><open at start>]  canal   V<colour><toggled in the solution>  lever */
    function parse(str, meta) {
      const rows = str.trim().split('/').map(r => r.trim().split(/\s+/));
      const h = rows.length, w = rows[0].length, n = w * h;
      const L = {
        w, h, n, kind: new Uint8Array(n), open: new Uint8Array(n), type: new Int8Array(n).fill(-1), base: new Uint8Array(n),
        period: new Uint8Array(n).fill(1), locked: new Uint8Array(n), gate: new Int8Array(n).fill(-1), gateInit: new Uint8Array(n),
        lever: new Int8Array(n).fill(-1), crop: new Array(n).fill(''), dryk: new Array(n).fill(''), rot0: new Uint8Array(n),
        sol: new Uint8Array(n), sources: [], fields: [], dries: [], levers: [], nCol: 0, lev0: null, solLev: null, noLeak: false, par: 0
      };
      const solLev = [];
      rows.forEach((row, y) => row.forEach((tk, x) => {
        const i = x + y * w, c = tk[0];
        if (c === '.') return;
        if (c === '#') { L.kind[i] = ROCK; return; }
        if (c === 'S') { L.kind[i] = SRC; L.open[i] = 1 << +tk[1]; L.sources.push(i); return; }
        if (c === 'F') { L.kind[i] = FIELD; L.crop[i] = tk[1]; L.open[i] = parseInt(tk[2], 16); L.fields.push(i); return; }
        if (c === 'D') { L.kind[i] = DRY; L.dryk[i] = tk[1]; L.dries.push(i); return; }
        if (c === 'V') { L.kind[i] = LEVER; const col = +tk[1]; L.lever[i] = col; L.levers.push(i); L.nCol = Math.max(L.nCol, col + 1); solLev[col] = +tk[2]; return; }
        const t = TYPES.indexOf(c);
        if (t < 0) throw new Error('bad token ' + tk);
        L.kind[i] = CANAL; L.type[i] = t; L.base[i] = BASE[t]; L.period[i] = PERIOD[t];
        L.rot0[i] = +tk[1]; L.sol[i] = +tk[2];
        const rest = tk.slice(3);
        if (rest.indexOf('k') >= 0) L.locked[i] = 1;
        const g = rest.indexOf('g');
        if (g >= 0) { L.gate[i] = +rest[g + 1]; L.gateInit[i] = +rest[g + 2]; L.locked[i] = 1; L.nCol = Math.max(L.nCol, L.gate[i] + 1); }
      }));
      L.lev0 = new Uint8Array(L.nCol);
      L.solLev = new Uint8Array(L.nCol); for (let c = 0; c < L.nCol; c++) L.solLev[c] = solLev[c] || 0;
      Object.assign(L, meta || {});
      return L;
    }
    function encode(L) {
      const out = [];
      for (let y = 0; y < L.h; y++) {
        const row = [];
        for (let x = 0; x < L.w; x++) {
          const i = x + y * L.w, k = L.kind[i];
          if (k === SOIL) row.push('.');
          else if (k === ROCK) row.push('#');
          else if (k === SRC) row.push('S' + [0, 1, 2, 3].find(s => L.open[i] >> s & 1));
          else if (k === FIELD) row.push('F' + L.crop[i] + L.open[i].toString(16));
          else if (k === DRY) row.push('D' + L.dryk[i]);
          else if (k === LEVER) row.push('V' + L.lever[i] + (L.solLev[L.lever[i]] || 0));
          else row.push(TYPES[L.type[i]] + L.rot0[i] + L.sol[i] + (L.locked[i] && L.gate[i] < 0 ? 'k' : '') + (L.gate[i] >= 0 ? 'g' + L.gate[i] + L.gateInit[i] : ''));
        }
        out.push(row.join(' '));
      }
      return out.join(' / ');
    }
    const maskAt = (L, rot, i) => rotM(L.base[i], rot[i]);
    const gateOpen = (L, lev, i) => L.gate[i] < 0 || !!(L.gateInit[i] ^ lev[L.gate[i]]);

    /* ---------------------------------------------------------------- the water
       Water leaves every saqiya through its outlet and runs into a neighbour when that neighbour has an
       opening facing it. Canals and fields pass it on through all their other openings (a bridge only
       straight on), a closed gate holds it back. A wet opening that meets no opening is a leak; one that
       faces the house or the threshing floor floods it. detail=true also returns what the view needs:
       the order the water reached each channel (key = 2*cell, +1 for the east-west channel of a bridge),
       where it came in, its parent channel, and the leaks / floods / gate stops as cell*4+side. */
    function flow(L, rot, lev, detail) {
      const n = L.n, w = L.w, h = L.h, kind = L.kind, open = L.open;
      const wet = new Uint8Array(n);
      const cap = n * 8 + 8, qc = new Int32Array(cap), qs = new Int8Array(cap), qk = new Int32Array(cap);
      let qh = 0, qt = 0, leaks = 0, hits = 0;
      const D = detail ? { order: [], from: new Int8Array(2 * n).fill(-1), parent: new Int32Array(2 * n).fill(-1), leaks: [], hits: [], stops: [] } : null;
      for (const s of L.sources) {
        wet[s] = 1; if (D) D.order.push(2 * s);
        for (let t = 0; t < 4; t++) if (open[s] >> t & 1) { qc[qt] = s; qs[qt] = t; qk[qt++] = 2 * s; }
      }
      while (qh < qt) {
        const c = qc[qh], s = qs[qh], pk = qk[qh++];
        const x = c % w + DX[s], y = (c / w | 0) + DY[s];
        if (x < 0 || y < 0 || x >= w || y >= h) { leaks++; if (D) D.leaks.push(c * 4 + s); continue; }
        const nb = x + y * w, os = OPP[s], k = kind[nb];
        if (k === FIELD) {
          if (!(open[nb] >> os & 1)) { leaks++; if (D) D.leaks.push(c * 4 + s); continue; }
          if (wet[nb]) continue;
          wet[nb] = 1; if (D) { D.order.push(2 * nb); D.from[2 * nb] = os; D.parent[2 * nb] = pk; }
          for (let t = 0; t < 4; t++) if (t !== os && (open[nb] >> t & 1)) { qc[qt] = nb; qs[qt] = t; qk[qt++] = 2 * nb; }
          continue;
        }
        if (k === SRC) { if (!(open[nb] >> os & 1)) { leaks++; if (D) D.leaks.push(c * 4 + s); } continue; }
        if (k === DRY) { hits++; if (D) D.hits.push(c * 4 + s); continue; }
        if (k !== CANAL) { leaks++; if (D) D.leaks.push(c * 4 + s); continue; }
        const m = rotM(L.base[nb], rot[nb]);
        if (!(m >> os & 1)) { leaks++; if (D) D.leaks.push(c * 4 + s); continue; }
        const g = L.gate[nb];
        if (g >= 0 && !(L.gateInit[nb] ^ lev[g])) { if (D) D.stops.push(c * 4 + s); continue; }
        if (L.type[nb] === 4) {                 // bridge: straight on, the two channels never meet
          const b = (s & 1) ? 4 : 2, key = 2 * nb + (s & 1);
          if (wet[nb] & b) continue;
          wet[nb] |= b | 1; if (D) { D.order.push(key); D.from[key] = os; D.parent[key] = pk; }
          qc[qt] = nb; qs[qt] = s; qk[qt++] = key;
          continue;
        }
        if (wet[nb]) continue;
        wet[nb] = 1; if (D) { D.order.push(2 * nb); D.from[2 * nb] = os; D.parent[2 * nb] = pk; }
        for (let t = 0; t < 4; t++) if (t !== os && (m >> t & 1)) { qc[qt] = nb; qs[qt] = t; qk[qt++] = 2 * nb; }
      }
      let fw = 0; for (const f of L.fields) if (wet[f]) fw++;
      const valid = fw === L.fields.length && hits === 0;
      return { wet, fieldsWet: fw, leaks, hits, valid, perfect: valid && leaks === 0, D };
    }

    /* ---------------------------------------------------------------- exact solver
       Finds the cheapest final state (taps: clockwise quarter turns, plus lever pulls) that waters every
       field without flooding a dry tile (and without any leak when noLeak). Taps commute, so a solution
       is just a final state and its cost is the sum, per tile, of the quarter turns from the start.
       Search: grow the wet region from the saqiyas; every time the water meets an undecided canal, branch
       on that canal's distinct rotations (cheapest first), and on a lever when it meets its gate. Tiles
       the water never touches keep their start rotation (cost 0) — they cannot change the outcome.
       Pruning: branch-and-bound on cost, and a reachability test (every dry field must still be reachable
       from the open water ends when undecided canals are treated as open on all sides). Both are exact,
       so the result is the true minimum over ALL valid states (decoys and alternative routes included). */
    function solve(L, opt) {
      opt = opt || {};
      const n = L.n, w = L.w, h = L.h, kind = L.kind, open = L.open, base = L.base, period = L.period, gate = L.gate, gateInit = L.gateInit, type = L.type;
      const rot0 = opt.rot || L.rot0, lev0 = opt.lev || L.lev0;
      const noLeak = !!opt.noLeak, budget = opt.budget || 3e8;
      const dec = new Int8Array(n).fill(-1);
      for (let i = 0; i < n; i++) if (kind[i] === CANAL && (L.locked[i] || period[i] === 1)) dec[i] = rot0[i];
      const levd = new Int8Array(L.nCol).fill(-1);
      if (opt.freezeLev) for (let c = 0; c < L.nCol; c++) levd[c] = lev0[c];
      const wet = new Uint8Array(n), ends = new Int32Array(n * 8 + 8);
      const fields = L.fields;
      let ne = 0, dryFields = fields.length, cost = 0, nodes = 0, aborted = false;
      let best = opt.ub != null ? opt.ub + 1 : 1e9, bestRot = null, bestLev = null;
      const seen = new Int32Array(n), bq = new Int32Array(n); let stamp = 0;
      for (const s of L.sources) { wet[s] = 1; for (let t = 0; t < 4; t++) if (open[s] >> t & 1) ends[ne++] = s * 4 + t; }
      dfs();
      return { cost: bestRot ? best : -1, rot: bestRot, lev: bestLev, nodes, aborted };

      function acc(v, side) {
        const k = kind[v];
        if (k === FIELD) return (open[v] >> side & 1) === 1;
        if (k !== CANAL) return false;
        if (dec[v] < 0) return true;
        if (!(rotM(base[v], dec[v]) >> side & 1)) return false;
        const g = gate[v];
        return !(g >= 0 && levd[g] >= 0 && !(gateInit[v] ^ levd[g]));
      }
      function reach() {
        if (dryFields === 0) return true;
        stamp++; let bh = 0, bt = 0;
        for (let e = 0; e < ne; e++) {
          const c = ends[e] >> 2, s = ends[e] & 3, x = c % w + DX[s], y = (c / w | 0) + DY[s];
          if (x < 0 || y < 0 || x >= w || y >= h) continue;
          const v = x + y * w;
          if (seen[v] !== stamp && acc(v, OPP[s])) { seen[v] = stamp; bq[bt++] = v; }
        }
        while (bh < bt) {
          const u = bq[bh++], em = kind[u] === FIELD ? open[u] : (dec[u] < 0 ? 15 : rotM(base[u], dec[u]));
          for (let t = 0; t < 4; t++) if (em >> t & 1) {
            const x = u % w + DX[t], y = (u / w | 0) + DY[t];
            if (x < 0 || y < 0 || x >= w || y >= h) continue;
            const v = x + y * w;
            if (seen[v] !== stamp && acc(v, OPP[t])) { seen[v] = stamp; bq[bt++] = v; }
          }
        }
        for (let f = 0; f < fields.length; f++) if (!wet[fields[f]] && seen[fields[f]] !== stamp) return false;
        return true;
      }
      function dfs() {
        if (aborted) return;
        if (++nodes > budget) { aborted = true; return; }
        if (ne === 0) {
          if (dryFields === 0 && cost < best) {
            best = cost;
            bestRot = new Uint8Array(n); for (let i = 0; i < n; i++) bestRot[i] = dec[i] < 0 ? rot0[i] : dec[i];
            bestLev = new Uint8Array(L.nCol); for (let c = 0; c < L.nCol; c++) bestLev[c] = levd[c] < 0 ? lev0[c] : levd[c];
          }
          return;
        }
        if (!reach()) return;
        const e = ends[--ne];
        handle(e >> 2, e & 3);
        ends[ne++] = e;
      }
      function leak() { if (!noLeak) dfs(); }
      function handle(c, s) {
        const x = c % w + DX[s], y = (c / w | 0) + DY[s];
        if (x < 0 || y < 0 || x >= w || y >= h) return leak();
        const nb = x + y * w, os = OPP[s], k = kind[nb];
        if (k === FIELD) {
          if (!(open[nb] >> os & 1)) return leak();
          if (wet[nb]) return dfs();
          wet[nb] = 1; dryFields--; const ne0 = ne;
          for (let t = 0; t < 4; t++) if (t !== os && (open[nb] >> t & 1)) ends[ne++] = nb * 4 + t;
          dfs();
          ne = ne0; wet[nb] = 0; dryFields++; return;
        }
        if (k === SRC) return (open[nb] >> os & 1) ? dfs() : leak();
        if (k === DRY) return;                                   // a flood: never valid
        if (k !== CANAL) return leak();
        const r = dec[nb];
        if (r < 0) {                                             // branch on this canal's rotation
          const p = period[nb], r0 = rot0[nb];
          for (let dc = 0; dc < p; dc++) {
            if (cost + dc >= best || aborted) break;
            dec[nb] = (r0 + dc) & 3; cost += dc;
            handle(c, s);
            cost -= dc;
          }
          dec[nb] = -1; return;
        }
        const m = rotM(base[nb], r);
        if (!(m >> os & 1)) return leak();
        const g = gate[nb];
        if (g >= 0) {
          if (levd[g] < 0) {                                     // branch on the lever of this colour
            for (let dc = 0; dc < 2; dc++) {
              if (cost + dc >= best || aborted) break;
              levd[g] = lev0[g] ^ dc; cost += dc;
              handle(c, s);
              cost -= dc;
            }
            levd[g] = -1; return;
          }
          if (!(gateInit[nb] ^ levd[g])) return dfs();          // closed gate: the water waits, no leak
        }
        if (type[nb] === 4) {
          const b = (s & 1) ? 4 : 2;
          if (wet[nb] & b) return dfs();
          wet[nb] |= b; ends[ne++] = nb * 4 + s;
          dfs();
          ne--; wet[nb] &= ~b; return;
        }
        if (wet[nb]) return dfs();
        wet[nb] = 1; const ne0 = ne;
        for (let t = 0; t < 4; t++) if (t !== os && (m >> t & 1)) ends[ne++] = nb * 4 + t;
        dfs();
        ne = ne0; wet[nb] = 0;
      }
    }
    /** Cost of the taps from (rot, lev) to the target state (rotT, levT). */
    function distance(L, rot, lev, rotT, levT) {
      let c = 0;
      for (let i = 0; i < L.n; i++) if (L.kind[i] === CANAL && !L.locked[i]) c += rotCost(L, i, rot[i], rotT[i]);
      for (let k = 0; k < L.nCol; k++) if (lev[k] !== levT[k]) c++;
      return c;
    }
    /** Brute force over every combination (small boards only): the reference the solver is checked against. */
    function brute(L, noLeak, rot, lev) {
      rot = rot || L.rot0; lev = lev || L.lev0;
      const vars = [];
      for (let i = 0; i < L.n; i++) if (L.kind[i] === CANAL && !L.locked[i] && L.period[i] > 1) vars.push(i);
      const cur = Uint8Array.from(rot), cl = Uint8Array.from(lev);
      let best = -1, count = 0;
      const total = vars.reduce((a, i) => a * L.period[i], 1) * (1 << L.nCol);
      for (let combo = 0; combo < total; combo++) {
        let x = combo, cost = 0;
        for (const i of vars) { const p = L.period[i], d = x % p; x = (x - d) / p; cur[i] = (rot[i] + d) & 3; cost += d; }
        for (let c = 0; c < L.nCol; c++) { const d = x & 1; x >>= 1; cl[c] = lev[c] ^ d; cost += d; }
        const f = flow(L, cur, cl);
        if (f.valid && (!noLeak || f.perfect)) { count++; if (best < 0 || cost < best) best = cost; }
      }
      return { cost: best, solutions: count, states: total };
    }

    /* ---------------------------------------------------------------- generator
       1 place the saqiyas and the fields, 2 route each field to the network with a randomised Dijkstra
       (a junction where it joins, a bridge where it crosses a straight canal), 3 the tile types follow
       from the connection masks, 4 decoys, locked tiles, gates and levers, dry tiles beside the canals,
       5 scramble so the start differs from the solution, 6 the solver gives par (the true minimum). */
    function rng(seed) {
      let a = seed >>> 0;
      return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }
    function generate(spec) {
      for (let a = 0; a < (spec.tries || 400); a++) {
        const L = build(spec, rng((spec.seed * 7919 + a * 104729 + 13) >>> 0));
        if (L) { L.attempt = a; return L; }
      }
      return null;
    }
    function build(spec, R) {
      const w = spec.w, h = spec.h, n = w * h;
      const kind = new Uint8Array(n), open = new Uint8Array(n), conn = new Uint8Array(n), cross = new Uint8Array(n);
      const grp = new Int8Array(n).fill(-1), crop = new Array(n).fill(''), dryk = new Array(n).fill('');
      const cw = new Float32Array(n); for (let i = 0; i < n; i++) cw[i] = 1 + R() * (spec.wig || 1.6);
      const ri = k => Math.floor(R() * k);
      const md = (a, b) => Math.abs(a % w - b % w) + Math.abs((a / w | 0) - (b / w | 0));
      const nbr = (i, s) => { const x = i % w + DX[s], y = (i / w | 0) + DY[s]; return (x < 0 || y < 0 || x >= w || y >= h) ? -1 : x + y * w; };
      const soil = () => { const a = []; for (let i = 0; i < n; i++) if (kind[i] === SOIL) a.push(i); return a; };
      const edge = i => i % w === 0 || i % w === w - 1 || (i / w | 0) === 0 || (i / w | 0) === h - 1;
      // rocks first: they shape the routes
      for (let k = 0; k < (spec.rocks || 0); k++) { const f = soil().filter(i => !edge(i) || R() < 0.3); if (!f.length) return null; kind[f[ri(f.length)]] = ROCK; }
      // saqiyas on the plot's edge, the outlet pointing in
      const sources = [];
      for (let k = 0; k < spec.src; k++) {
        let ok = false;
        for (let t = 0; t < 60 && !ok; t++) {
          const side = spec.src === 2 ? (k === 0 ? 3 : 1) : (spec.srcSide != null ? spec.srcSide : [3, 1, 0, 2][ri(4)]);
          let x, y;
          if (side === 3) { x = 0; y = 1 + ri(h - 2); } else if (side === 1) { x = w - 1; y = 1 + ri(h - 2); }
          else if (side === 0) { y = 0; x = 1 + ri(w - 2); } else { y = h - 1; x = 1 + ri(w - 2); }
          const i = x + y * w, out = OPP[side], j = nbr(i, out);
          if (kind[i] !== SOIL || j < 0 || kind[j] !== SOIL) continue;
          kind[i] = SRC; open[i] = 1 << out; grp[i] = k; sources.push(i); ok = true;
        }
        if (!ok) return null;
      }
      // fields, spread out (best of a few random picks)
      const fields = [];
      for (let k = 0; k < spec.fields; k++) {
        const cand = soil().filter(i => sources.every(s => md(i, s) >= (spec.srcGap || 3)) && fields.every(f => md(i, f) >= 2));
        if (!cand.length) return null;
        let bi = -1, bs = -1;
        for (let t = 0; t < 4; t++) {
          const i = cand[ri(cand.length)];
          const sc = fields.length ? Math.min(...fields.map(f => md(i, f))) : 0;
          if (sc + R() * 0.5 > bs) { bs = sc + R() * 0.5; bi = i; }
        }
        kind[bi] = FIELD; fields.push(bi);
      }
      const cropBag = CROPS.split('').sort(() => R() - 0.5);
      fields.forEach((f, k) => { crop[f] = cropBag[k % 4]; });
      // which saqiya waters which field (nearest, every saqiya gets one)
      const fg = fields.map(f => { let b = 0; for (let k = 1; k < sources.length; k++) if (md(f, sources[k]) < md(f, sources[b])) b = k; return b; });
      for (let k = 0; k < sources.length; k++) if (fg.indexOf(k) < 0) {
        let bj = 0; for (let j = 1; j < fields.length; j++) if (md(fields[j], sources[k]) < md(fields[bj], sources[k])) bj = j;
        fg[bj] = k;
      }
      if (sources.some((s, k) => fg.indexOf(k) < 0)) return null;
      // route the nearest fields first
      const order = fields.map((f, j) => j).sort((a, b) => md(fields[a], sources[fg[a]]) - md(fields[b], sources[fg[b]]) + (R() - 0.5) * (spec.jit || 1.5));
      const canAttach = (v, side) => {
        if (conn[v] >> side & 1) return false;
        const k = kind[v];
        if (k === SRC) return conn[v] === 0 && open[v] === 1 << side;
        if (k === FIELD) return bits(conn[v]) + 1 <= (spec.fieldDeg || 2);
        if (k === CANAL) { if (cross[v]) return false; const d = bits(conn[v]) + 1; return (d === 3 && !!spec.T) || (d === 4 && !!spec.X); }
        return false;
      };
      const attachCost = v => kind[v] === SRC ? 0 : kind[v] === FIELD ? (spec.fieldAttach != null ? spec.fieldAttach : 0.6) : bits(conn[v]) === 3 ? (spec.xCost != null ? spec.xCost : 1.2) : (spec.tCost != null ? spec.tCost : 0.8);
      // Dijkstra over (cell, hopped) states: in bridge levels one route must cross a straight canal on a bridge
      const hopAt = (spec.need || []).indexOf('B') >= 0 ? (spec.hopAt != null ? spec.hopAt : order.length - 1) : -1;
      for (let jj = 0; jj < order.length; jj++) {
        const j = order[jj], F = fields[j], g = fg[j], needHop = jj === hopAt, N2 = 2 * n;
        const dist = new Float64Array(N2).fill(Infinity), prev = new Int32Array(N2).fill(-1), via = new Int32Array(N2).fill(-1), done = new Uint8Array(N2);
        let bestC = Infinity, bestEnd = -1, bestFrom = -1;
        for (let s = 0; s < 4; s++) {
          const v = nbr(F, s); if (v < 0) continue;
          if (grp[v] === g && canAttach(v, OPP[s])) { if (!needHop) { const c = attachCost(v) + (spec.directPen || 2); if (c < bestC) { bestC = c; bestEnd = v; bestFrom = -1; } } }
          else if (kind[v] === SOIL && cw[v] < dist[v]) { dist[v] = cw[v]; prev[v] = -1; }
        }
        for (;;) {
          let u = -1, du = Infinity;
          for (let i = 0; i < N2; i++) if (!done[i] && dist[i] < du) { du = dist[i]; u = i; }
          if (u < 0 || du >= bestC) break;
          done[u] = 1;
          const cu = u % n, fl = u >= n ? n : 0;
          const onPath = v => { if (v === F) return true; for (let q = u; q >= 0; q = prev[q]) if (q % n === v || via[q] === v) return true; return false; };
          for (let t = 0; t < 4; t++) {
            const v = nbr(cu, t); if (v < 0 || onPath(v)) continue;
            if (grp[v] === g && canAttach(v, OPP[t]) && (!needHop || fl)) { const c = du + attachCost(v); if (c < bestC) { bestC = c; bestEnd = v; bestFrom = u; } }
            if (kind[v] === SOIL) { const st = v + fl; if (!done[st] && du + cw[v] < dist[st]) { dist[st] = du + cw[v]; prev[st] = u; via[st] = -1; } continue; }
            if (spec.B && kind[v] === CANAL && !cross[v] && conn[v] === ((t & 1) ? 5 : 10)) {   // hop over a straight canal on a bridge
              const v2 = nbr(v, t); if (v2 < 0 || kind[v2] !== SOIL || onPath(v2)) continue;
              const st = v2 + n, c2 = du + (spec.bCost != null ? spec.bCost : 1.0) + cw[v2];
              if (!done[st] && c2 < dist[st]) { dist[st] = c2; prev[st] = u; via[st] = v; }
            }
          }
        }
        if (bestEnd < 0) return null;
        const path = [], hops = []; let u = bestFrom;
        while (u >= 0) { path.push(u % n); if (via[u] >= 0) { path.push(via[u]); hops.push(via[u]); } u = prev[u]; }
        path.push(F); path.reverse(); path.push(bestEnd);
        if (new Set(path).size !== path.length) return null;               // a route may not cross itself
        for (let p = 0; p + 1 < path.length; p++) {
          const a = path[p], b = path[p + 1], t = [0, 1, 2, 3].find(s => nbr(a, s) === b);
          conn[a] |= 1 << t; conn[b] |= 1 << OPP[t];
          if (kind[b] === SOIL) { kind[b] = CANAL; grp[b] = g; }
        }
        for (const v of hops) cross[v] = 1;
        grp[F] = g;
      }
      if (sources.some(s => conn[s] !== open[s])) return null;
      // tile types from the connection masks
      const type = new Int8Array(n).fill(-1), sol = new Uint8Array(n);
      const setType = i => {
        const m = conn[i], d = bits(m);
        if (cross[i]) { type[i] = 4; return true; }
        if (d === 2) { if (m === 5 || m === 10) { type[i] = 0; sol[i] = m === 5 ? 0 : 1; } else { type[i] = 1; sol[i] = [0, 1, 2, 3].find(r => rotM(3, r) === m); } return true; }
        if (d === 3) { type[i] = 2; sol[i] = [0, 1, 2, 3].find(r => rotM(14, r) === m); return true; }
        if (d === 4) { type[i] = 3; sol[i] = 0; return true; }
        return false;
      };
      for (let i = 0; i < n; i++) if (kind[i] === CANAL && !setType(i)) return null;
      for (let i = 0; i < n; i++) if (cross[i]) sol[i] = ri(2);
      for (const f of fields) open[f] = conn[f];
      const has = t => { for (let i = 0; i < n; i++) if (type[i] === t) return true; return false; };
      for (const need of spec.need || []) {
        if (need === 'T' && !has(2)) return null;
        if (need === 'X' && !has(3)) return null;
        if (need === 'B' && !has(4)) return null;
        if (need === 'XB' && !has(3) && !has(4)) return null;
      }
      const locked = new Uint8Array(n), gate = new Int8Array(n).fill(-1), gateInit = new Uint8Array(n), lever = new Int8Array(n).fill(-1);
      const solLev = [];
      const netCanals = () => { const a = []; for (let i = 0; i < n; i++) if (kind[i] === CANAL && grp[i] >= 0 && gate[i] < 0) a.push(i); return a; };
      // gates: one on a straight of the network (closed at the start, must open), and a spur gate of the same
      // colour that guards a dry tile (open at the start, must close): one pull of the lever does both
      for (let c = 0; c < (spec.gates || 0); c++) {
        const cand = netCanals().filter(i => type[i] === 0 && !cross[i] && !locked[i]);
        if (!cand.length) return null;
        const gi = cand[ri(cand.length)];
        gate[gi] = c; gateInit[gi] = 0; locked[gi] = 1; solLev[c] = 1;
        if (spec.spur !== false) {
          const spurs = [];
          for (const x of netCanals()) if (!cross[x] && type[x] !== 3 && gate[x] < 0) for (let s = 0; s < 4; s++) {
            if (conn[x] >> s & 1) continue;
            const g2 = nbr(x, s), f2 = g2 >= 0 ? nbr(g2, s) : -1;
            if (g2 < 0 || f2 < 0 || kind[g2] !== SOIL || kind[f2] !== SOIL) continue;
            const d = bits(conn[x]) + 1; if (!((d === 3 && spec.T) || (d === 4 && spec.X))) continue;
            spurs.push([x, s, g2, f2]);
          }
          if (!spurs.length) return null;
          const [x, s, g2, f2] = spurs[ri(spurs.length)];
          conn[x] |= 1 << s; setType(x);
          kind[g2] = CANAL; conn[g2] = (1 << s) | (1 << OPP[s]); grp[g2] = grp[x]; setType(g2); gate[g2] = c; gateInit[g2] = 1; locked[g2] = 1;
          kind[f2] = DRY; dryk[f2] = R() < 0.5 ? 'h' : 't';
        }
        const lc = soil().filter(i => edge(i)); const lc2 = lc.length ? lc : soil();
        if (!lc2.length) return null;
        const li = lc2[ri(lc2.length)]; kind[li] = LEVER; lever[li] = c;
      }
      // dry tiles beside the canals (a wrong turn floods them)
      for (let k = 0; k < (spec.dry || 0); k++) {
        const cand = soil().filter(i => { let c = 0; for (let s = 0; s < 4; s++) { const v = nbr(i, s); if (v >= 0 && kind[v] === CANAL && gate[v] < 0 && type[v] !== 4) c++; } return c >= 1; });
        if (!cand.length) return null;
        cand.sort((a, b) => { const cnt = i => { let c = 0; for (let s = 0; s < 4; s++) { const v = nbr(i, s); if (v >= 0 && kind[v] === CANAL) c++; } return c; }; return cnt(b) - cnt(a) + (R() - 0.5) * 2; });
        const i = cand[0]; kind[i] = DRY; dryk[i] = R() < 0.5 ? 'h' : 't';
      }
      // locked canals keep their solution rotation (wooden stakes)
      for (let k = 0; k < (spec.locked || 0); k++) {
        const cand = netCanals().filter(i => !locked[i] && PERIOD[type[i]] > 1);
        if (!cand.length) break;
        locked[cand[ri(cand.length)]] = 1;
      }
      // decoys: spare canals on empty soil, preferably next to the network
      for (let k = 0; k < (spec.decoys || 0); k++) {
        const cand = soil().filter(i => { for (let s = 0; s < 4; s++) { const v = nbr(i, s); if (v >= 0 && (kind[v] === CANAL || kind[v] === FIELD)) return true; } return false; });
        const pool = cand.length ? cand : soil();
        if (!pool.length) break;
        const i = pool[ri(pool.length)], dt = (spec.decoyTypes || 'ILT')[ri((spec.decoyTypes || 'ILT').length)];
        kind[i] = CANAL; type[i] = TYPES.indexOf(dt); sol[i] = ri(4);
      }
      // scramble
      const rot0 = new Uint8Array(n);
      const L = {
        w, h, n, kind, open, type, base: new Uint8Array(n), period: new Uint8Array(n).fill(1), locked, gate, gateInit, lever, crop, dryk,
        rot0, sol, sources, fields: fields.slice(), dries: [], levers: [], nCol: 0, lev0: null, solLev: null, noLeak: !!spec.noLeak
      };
      for (let i = 0; i < n; i++) {
        if (kind[i] === CANAL) { L.base[i] = BASE[type[i]]; L.period[i] = PERIOD[type[i]]; }
        if (kind[i] === DRY) L.dries.push(i);
        if (kind[i] === LEVER) { L.levers.push(i); L.nCol = Math.max(L.nCol, lever[i] + 1); }
        if (gate[i] >= 0) L.nCol = Math.max(L.nCol, gate[i] + 1);
      }
      L.lev0 = new Uint8Array(L.nCol); L.solLev = new Uint8Array(L.nCol);
      for (let c = 0; c < L.nCol; c++) L.solLev[c] = solLev[c] || 0;
      for (let tries = 0; tries < 20; tries++) {
        for (let i = 0; i < n; i++) {
          if (kind[i] !== CANAL) continue;
          const p = L.period[i];
          if (locked[i] || p === 1) { rot0[i] = sol[i]; continue; }
          if (grp[i] < 0) { rot0[i] = ri(4); sol[i] = rot0[i]; continue; }                 // decoy: dry in the solution, left as found
          if (R() < (spec.scr != null ? spec.scr : 0.85)) rot0[i] = (sol[i] + 1 + (p === 2 ? 2 * ri(2) : ri(3))) & 3;
          else rot0[i] = p === 2 ? (sol[i] + 2 * ri(2)) & 3 : sol[i];
        }
        if (!flow(L, rot0, L.lev0).valid) break;
        if (tries === 19) return null;
      }
      const check = flow(L, sol, L.solLev);
      if (!check.perfect) return null;                                                     // the intended solution must be clean
      L.intended = distance(L, rot0, L.lev0, sol, L.solLev);
      return L;
    }

    /* The 24 levels: generate({seed, ...spec}) output (level 1 hand-built). par = the solver's proven minimum. */
    const LEVEL_DATA = [
      { seed: 0, par: 3, map: '. . . . . / S1 I01 L12 . . / . . L30 I11 Fc8 / . . . . .' },   // 1
      { seed: 2015, par: 6, map: '. . . . . / . L21 I21 I21 S3 / . I30 . . . / . Fc1 . . .' },   // 2
      { seed: 3119, par: 9, map: '. . . . Fp4 . / . L01 I21 I01 L33 . / L11 L23 L01 L32 . . / Fb3 I21 L33 S0 . .' },   // 3
      { seed: 4107, par: 11, map: 'Fs2 I01 I21 I21 L12 . / . . . . I10 . / . L01 I21 L12 I10 . / . S0 . L20 Fb9 .' },   // 4
      { seed: 5126, par: 12, map: '. . Fc2 I21 L02 . / . . . . T13 S3 / . . . . L20 L12 / . . . . . I20 / Fs2 I21 I01 I21 I01 Fb9' },   // 5
      { seed: 6017, par: 13, map: '. . . . Fs4 . / Fp4 . . . I30 . / I10 . . . I30 . / L20 T10 L22 . I30 . / . S0 L10 I01 Fb9 .' },   // 6
      { seed: 7013, par: 15, map: '. . Fc4 . . . Fs4 / . . I10 . . . I10 / . . I30 . . . I30 / . L21 T02 Fbc . . I30 / . S0 . L10 I21 I01 Fp9' },   // 7
      { seed: 8067, par: 17, map: 'Fb2 T30 I21 I01 Fsc . . / . I30 . . L20 T10 S3 / . I10 . . . I10 . / . I30 . . . L20 L32 / . Fp1 . . . . Fc1' },   // 8
      { seed: 9139, par: 14, map: 'Fs4 . . . . . . / I10 L31 I31 I21 I31 I01 Fp8 / I30 I30 . Fc4 . . . / T23 B11 T20 L33 . . . / L30 L03 S0 . . . .' },   // 9
      { seed: 10106, par: 16, map: '. . . . Fs2 L32 . / Fp2 T30 I21 I21 I01 X00 S3 / . I10 . . . I10 . / . I30 . . . L10 L32 / . Fb1 . . . . Fc1' },   // 10
      { seed: 11150, par: 17, map: '. Fs4 . . L11 I31 I21 Fc8 / . I10 . L01 L13 . . . / S1 X00 L32 I30 . . . . / . L10 B11 L13 . . Fb4 . / . . Fp3 I21 I01 I01 L33 .' },   // 11
      { seed: 12029, par: 20, map: '. . Fp6 I11 I21 I21 Fs8 . / . L01 B11 I11 I01 I21 I21 L32 / S1 X00 L03 . . . . I10 / . I20 . . Fc4 . . I10 / . L20 Fca I21 L03 . . Fb1' },   // 12
      { seed: 13005, par: 15, map: 'L11k Fs8 . . . L01 I01 Fb8 / T23 I21 T10 I11k I21 T11k # . / I10 # Fc1 . . I10 . . / L30 L02 # . . I30 . . / . S0 . . . L30 Fp8 .' },   // 13
      { seed: 14036, par: 18, map: '. T22 . L21 I01 I01 L32 . / S1 T00k I11k Fb9 . # I00k . / . I10 . . # . I30 . / . I20 . # . I11 Fc1 I22 / L21 L13 . . . . . . / Fs3 I01 I01 I01 Fp8 . . .' },   // 14
      { seed: 15056, par: 18, map: '. L11k Fb8 I00 . . L11k Fp8 / . I10 # . . . I30 . / . I10 I00 . Fs6 I21 T21 I33 / Fs2 T01 # I11 I30 # I00k . / . L10 T30 I01 L03 . L30 S3 / . . Fc1 . . . . .' },   // 15
      { seed: 16093, par: 21, map: 'T22 Fb6 I21 I01 Fc8 . . . / L11k B11 I21 I01 I31 L02 # . / L20 T21 . . # L30 I11 L32 / S1 T32 L22k . # . . I00k / . I22 Fb5 # L00 Fp4 . I10 / I33 T33 L00 I21 I11k L23 . Fs1' },   // 16
      { seed: 17144, par: 14, map: '. . V01 L01 Fs8 . . . / . . . I00 . . . . / S1 I11g00 I01 T21 . . L21 Fc8 / . . Dt T33 I11g01 Dh I20 . / . . . L10 I01 Fba L23 .' },   // 17
      { seed: 18136, par: 17, map: '. . # . . Fp4 . . / . Fc6 I01 I21 I01 T32 L32 . / . I10 . . Dt Dt T33 S3 / L21 L23 . Dt I11g01 T30 L33 . / I00g00 I22 I33 . . I00 # . / Fb1 . . . . L30 Fs8 V01' },   // 18
      { seed: 19064, par: 20, map: 'Fc6 I01 I11g00 I01 Fc8 . Dt V01 / I30 Dh . . . . I00g01 Fb4 / L10 L02 . . Dh I11g11 X00 L03 / S1 T21 . # . . I00g10 . / . L20 Fpa I11k I01 I01 T11k . / . . # . V11 . Fs1 .' },   // 19
      { seed: 20045, par: 20, map: 'Fc2 I21 L12 S2 L01 T00k I21 Fs8 . / . Dh L20 T02 T31 I00g01 # T11 V01 / . . . . I30 Dt . Dh . / . . . . I30 . L11 I00g11 . / . . # Dt T03 I11 I01 T12 L22k / Fc2 I11g10 I11g00 I21 Fp9 I00 V11 . Fb1' },   // 20
      { seed: 21057, par: 20, noLeak: true, map: '. . . . Fc2 I01 L22 . . / . . . . . . T13 I01 S3 / S1 I21 I21 L12 . . I30 # . / . # . I30 . . I10 . . / . L01 Fs8 T03 L02 . Fp1 L22 . / Fb2 T12 I21 L13 Fs1 . I11 I11 .' },   // 21
      { seed: 22114, par: 23, noLeak: true, map: 'Fs4 . L31 I21 L02 . L22 . . / I00k . I10 L01 B00 I21 I21 Fc8 . / L00k T00 Fb9 I10 I30 . # # . / S1 T31 Dt I10 Fb1 # L11 I21 S3 / . L30 L02 L10 I21 I21 T11k I11 . / . . Fp1 . . . Fs1 . .' },   // 22
      { seed: 23068, par: 24, noLeak: true, map: '. V01 L11k Fsa L02 . # . Fc4 / S1 T20 L03 . I30 Dt I11g01 T10 L23 / . I10 # . Fb1 I11 . I00g00 . / . T33 Fp8 . . L33 Dh T03 S3 / L11k L03 . . . L31 I21 L23 . / Fp1 . . . . Fb1 I33 . .' },   // 23
      { seed: 24118, par: 26, noLeak: true, map: '. . Fc2 T10 I11g11 Dh I22 . Fs4 / . L11 Dt I30 . # Fb4 # I10 / S1 T10 I11g10 Fb9 . . L10 T10 L33k / . T03 I11g01 Dt L11k Fca L32 I30 Dh / V01 Fp1 . T22 I00g00 . L00k T32 S3 / . . . . Fp1 . . . V11' }   // 24
    ];

    return { DX, DY, OPP, SOIL, ROCK, FIELD, DRY, SRC, CANAL, LEVER, TYPES, BASE, PERIOD, CROPS, rotM, bits, rotCost,
      parse, encode, flow, solve, distance, brute, generate, rng, maskAt, gateOpen, LEVEL_DATA };
  })();

  if (typeof window === 'undefined' || !window.MINI) { if (typeof module !== 'undefined') module.exports = CORE; return; }
  /* =================================================================================== GAME */
  const { DX, DY, OPP, SOIL, ROCK, FIELD, DRY, SRC, CANAL, LEVER, rotM, flow, solve, parse, rotCost } = CORE;
  const TXT = {
    ar: {
      title: 'ساقية الجزيرة', subtitle: 'قنوات الحواشة', win: 'ارتوت الحقول!',
      story: 'الثور يدير الساقية والماء ينتظر! أدِر قنوات الطين حتى يجري الماء من الساقية إلى كل حقل: قطن وذرة وفول ونخيل، ولا تُغرق البيت ولا البيدر.',
      how1: 'اضغط على القناة لتدور ربع دورة. الماء يجري فورًا في القنوات المتصلة.',
      how2: 'أوصل الماء إلى كل الحقول. الحقل يمرّر الماء من فتحاته إلى القناة التالية.',
      how3: 'التقاطع والجسر لا يحتاجان إلى تدوير، والقناة المربوطة بالأوتاد ثابتة. الرافعة تفتح وتغلق كل البوابات التي بلونها.',
      how4: 'لا تترك الماء يصل إلى البيت أو البيدر. النجوم الثلاث لمن يحلّها بأقل عدد من الحركات، ولكل مرحلة تلميحان.',
      names: ['الحواشة', 'أبو ستة', 'أبو عشرين', 'بركات', 'ود مدني', 'الحصاحيصا', 'رفاعة', 'المناقل', 'الكاملين', 'طابت', 'المسيد', 'أبو عشر',
        'الحاج عبد الله', 'أبو حراز', 'فداسي', 'الحوش', 'ود الحداد', 'أربجي', 'الباقير', 'الجنيد', 'سنار', 'النيل الأزرق', 'خزان سنار', 'الجزيرة'],
      g1: 'اسقِ الحقل', g2: 'اسقِ الحقلين', gN: 'اسقِ {n} حقول', dH: 'ولا تُغرق البيت', dT: 'ولا تُغرق البيدر', dHT: 'ولا تُغرق البيت والبيدر', gLeak: '★ بلا تسريب',
      moves: 'الحركات', par: 'الهدف: {n}', task: 'المهمة', leaks: 'تسريب: {n}', bHint: 'تلميح', bUndo: 'تراجع', bRestart: 'من جديد',
      tip1: 'اضغط على القناة لتدور، حتى يجري الماء من الساقية إلى الحقل.',
      tip3: 'الحقل يمرّر الماء من فتحته الأخرى إلى الحقل التالي.',
      tip5: 'قناة التفرّع تقسم الماء إلى طريقين.',
      tip9: 'على الجسر يعبر الماء مستقيمًا ولا يختلط. الجسر والتقاطع لا يحتاجان إلى تدوير.',
      tip13: 'القناة المربوطة بالأوتاد ثابتة، والصخر لا يمرّ منه الماء.',
      tip14: 'ليست كل قناة مطلوبة: بعض القنوات زائدة.',
      tip17: 'الرافعة تفتح وتغلق كل بوابات لونها معًا. لا تُغرق البيت والبيدر!',
      tip21: 'ساقيتان! وللنجمة الثالثة: لا تترك الماء يتسرّب إلى التراب.',
      floodH: 'احذر! الماء يُغرق البيت', floodT: 'احذر! الماء يُغرق البيدر', staked: 'هذه القناة مربوطة بالأوتاد', always: 'تعمل في كل الاتجاهات، لا تحتاج إلى تدوير',
      hintTile: 'أدِر القناة المضيئة', hintLever: 'اسحب الرافعة المضيئة', hintCost: 'التلميح يكلّف النجمة الثالثة', noHints: 'انتهت تلميحات هذه المرحلة',
      leakStar: 'فيه تسريب: سدّه لتنال النجمة الثالثة'
    },
    en: {
      title: 'The Gezira Waterwheel', subtitle: 'Canals of the Hawasha', win: 'The fields are watered!',
      story: 'The ox turns the saqiya and the water is waiting! Turn the earth canals so the water runs from the waterwheel to every field: cotton, sorghum, beans and palms. Keep the house and the threshing floor dry.',
      how1: 'Tap a canal to turn it a quarter turn. The water runs at once through connected canals.',
      how2: 'Bring water to every field. A field passes the water on through its openings to the next canal.',
      how3: 'Crossings and bridges never need turning, and canals with wooden stakes are fixed. A lever opens and closes every gate of its colour.',
      how4: 'Never let water reach the house or the threshing floor. Three stars for the fewest moves; every level has two hints.',
      names: ['The Hawasha', 'Abu Sitta', 'Abu Ishreen', 'Barakat', 'Wad Madani', 'Hasaheisa', 'Rufaa', 'Managil', 'Kamlin', 'Tabat', 'Al-Masid', 'Abu Ushar',
        'Hag Abdalla', 'Abu Haraz', 'Fadasi', 'Al-Hosh', 'Wad al-Haddad', 'Arbaji', 'Al-Bagir', 'Al-Guneid', 'Sennar', 'Blue Nile', 'Sennar Dam', 'Gezira'],
      g1: 'Water the field', g2: 'Water both fields', gN: 'Water {n} fields', dH: 'Keep the house dry', dT: 'Keep the threshing floor dry', dHT: 'Keep the house and threshing floor dry', gLeak: '★ no leaks',
      moves: 'Moves', par: 'Goal: {n}', task: 'Task', leaks: 'Leaks: {n}', bHint: 'Hint', bUndo: 'Undo', bRestart: 'Restart',
      tip1: 'Tap a canal to turn it until the water runs from the waterwheel to the field.',
      tip3: 'A field passes the water on through its other opening to the next field.',
      tip5: 'A junction splits the water two ways.',
      tip9: 'On a bridge the water goes straight across and never mixes. Bridges and crossings never need turning.',
      tip13: 'A canal with wooden stakes is fixed, and water cannot pass a rock.',
      tip14: 'Not every canal is needed: some are spare.',
      tip17: 'A lever opens and closes all gates of its colour together. Keep the house and threshing floor dry!',
      tip21: 'Two waterwheels! For the third star, let no water leak into the soil.',
      floodH: 'Careful! The water floods the house', floodT: 'Careful! The water floods the threshing floor', staked: 'Staked down: this canal cannot turn', always: 'Works every way: no need to turn it',
      hintTile: 'Turn the glowing canal', hintLever: 'Pull the glowing lever', hintCost: 'A hint costs the third star', noHints: 'No hints left on this level',
      leakStar: 'A leak: seal it for the third star'
    }
  };
  const TIPS = { 0: 'tip1', 2: 'tip3', 4: 'tip5', 8: 'tip9', 12: 'tip13', 13: 'tip14', 16: 'tip17', 20: 'tip21' };
  const LEVELS = CORE.LEVEL_DATA.map((d, i) => ({ name: i, par: d.par }));
  const DEMO = [10, 15, 19, 8, 22];                     // the boards that solve themselves behind the menu
  const TW = 0.15, DT = 0.075;                          // rotation tween, water front per tile (s)
  const GX0 = 178, GX1 = 1102, GY0 = 116, GY1 = 708;    // the plot area of the board
  const BTN = [{ id: 'hint', x: 90, y: 262 }, { id: 'undo', x: 90, y: 404 }, { id: 'restart', x: 90, y: 546 }], BR = 46;
  const GATEC = ['#D8483B', '#2A7FE0', '#F2C230'];
  const PAL = {
    grass: '#8CBF58', grassDk: '#6FA244', soil: '#A9733F', soilDk: '#946236', plate: '#C08A52', plateHi: '#D29E66', plateLo: '#9A6636',
    bank: '#7A4E27', bed: '#E2BC84', water: '#46AEE6', waterDk: '#2C88C8', waterHi: '#D2F2FF', bund: '#A06E3C', bundHi: '#C49058', field: '#87582F',
    ink: '#2B1A12', cream: '#FFF6E4', gold: '#E2B33C', goldD: '#A8832F', navy: '#13294B', red: '#D8483B'
  };
  const hintsUsed = [];
  let S, LAY = { T: 100, gx: 0, gy: 0 }, scaleNow = 1, demoCycle = 0;

  /* ------------------------------------------------------------------ helpers */
  const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeBack = t => { const c = 1.2; t -= 1; return 1 + (c + 1) * t * t * t + c * t * t; };
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${Math.round(A[0] + (B[0] - A[0]) * t)},${Math.round(A[1] + (B[1] - A[1]) * t)},${Math.round(A[2] + (B[2] - A[2]) * t)})`; };
  const cx = i => LAY.gx + (i % S.G.L.w) * LAY.T + LAY.T / 2, cy = i => LAY.gy + ((i / S.G.L.w) | 0) * LAY.T + LAY.T / 2;
  const FONT = (px, w) => `${w || 'bold'} ${px}px Baloo, system-ui, sans-serif`;
  function star(c, x, y, r, fill, stroke) {
    c.beginPath();
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
    c.closePath(); c.fillStyle = fill; c.fill(); if (stroke) { c.strokeStyle = stroke; c.lineWidth = Math.max(1.5, r * 0.16); c.stroke(); }
  }
  function txt(c, s, x, y, px, col, align, outline) {
    c.font = FONT(px); c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.direction = S.lang() === 'ar' ? 'rtl' : 'ltr';
    if (outline) { c.lineJoin = 'round'; c.lineWidth = px * 0.22; c.strokeStyle = outline; c.strokeText(s, x, y); }
    c.fillStyle = col; c.fillText(s, x, y);
  }
  // own tiny synth for the ox's moo (the shell's SND has no such sound); follows the sound switch
  let mooAC = null;
  function moo() {
    if (!SND.enabled || S.G.demo) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!mooAC) mooAC = new AC();
      if (mooAC.state === 'suspended') mooAC.resume();
      const a = mooAC, t = a.currentTime + 0.05, o = a.createOscillator(), lp = a.createBiquadFilter(), g = a.createGain(), lfo = a.createOscillator(), lg = a.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(118, t); o.frequency.linearRampToValueAtTime(142, t + 0.35); o.frequency.linearRampToValueAtTime(102, t + 1.25);
      lfo.frequency.value = 5.5; lg.gain.value = 2.5; lfo.connect(lg); lg.connect(o.frequency);
      lp.type = 'lowpass'; lp.Q.value = 5; lp.frequency.setValueAtTime(320, t); lp.frequency.linearRampToValueAtTime(880, t + 0.32); lp.frequency.linearRampToValueAtTime(380, t + 1.25);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.14); g.gain.setValueAtTime(0.14, t + 0.85); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);
      o.connect(lp); lp.connect(g); g.connect(a.destination);
      o.start(t); lfo.start(t); o.stop(t + 1.4); lfo.stop(t + 1.4);
    } catch (e) { /* no audio on this phone */ }
  }
  document.addEventListener('visibilitychange', () => { if (mooAC) { if (document.hidden) mooAC.suspend(); else mooAC.resume(); } });
  const sfx = n => { if (S.G && !S.G.demo) SND.play(n); };

  /* ------------------------------------------------------------------ level start */
  function layout(L) {
    const T = Math.floor(Math.min((GX1 - GX0) / L.w, (GY1 - GY0) / L.h, 132));
    LAY = { T, gx: Math.round(640 - L.w * T / 2), gy: Math.round(GY0 + (GY1 - GY0 - L.h * T) / 2) };
  }
  function start(li) {
    const d = CORE.LEVEL_DATA[li], L = parse(d.map, { par: d.par, noLeak: !!d.noLeak });
    layout(L);
    const n = L.n, G = {
      L, li, rot: Uint8Array.from(L.rot0), lev: Uint8Array.from(L.lev0), moves: 0, undo: [], hints: hintsUsed[li] || 0,
      vt: new Float32Array(n), tw: new Array(n).fill(null), wig: new Float32Array(n).fill(-9), levT: new Float32Array(L.nCol).fill(-9),
      arr: new Float64Array(2 * n).fill(Infinity), drain: new Float64Array(2 * n).fill(-99), wetKey: new Uint8Array(2 * n),
      grow: new Float32Array(n), grownOnce: new Uint8Array(n), fl: null, leakVis: new Map(), hitSeen: new Set(),
      clock: 0, parts: [], birds: [], solved: false, winAt: 0, won: false, banner: { t: 0, dur: TIPS[li] ? 4.6 : 2.6 }, hint: null,
      handCell: -1, cursor: -1, demo: false, demoT: 1.2, demoMoves: null, demoDone: 0, glowT: -9, toasted: {}
    };
    for (let i = 0; i < n; i++) G.vt[i] = L.rot0[i];
    recompute(G, true);
    return G;
  }
  /** Recompute the water after a move and schedule the animated fill: water that was already flowing keeps
      its time, newly reached channels fill one tile after another from where the water now enters. */
  function recompute(G, initial) {
    const L = G.L, f = flow(L, G.rot, G.lev, true), now = G.clock, delay = initial ? 0.5 : TW * 0.8;
    const arr = new Float64Array(2 * L.n).fill(Infinity), wk = new Uint8Array(2 * L.n);
    for (const k of f.D.order) {
      wk[k] = 1;
      if (G.wetKey[k] && G.arr[k] < Infinity) arr[k] = G.arr[k];
      else { const p = f.D.parent[k]; arr[k] = Math.max(now + delay, p >= 0 ? arr[p] + DT : now); }
    }
    for (let k = 0; k < 2 * L.n; k++) if (G.wetKey[k] && !wk[k]) G.drain[k] = now;
    G.arr = arr; G.wetKey = wk; G.fl = f;
    const lv = new Map();
    for (const e of f.D.leaks) { const c = e >> 2, s = e & 3, key = 2 * c + (L.type[c] === 4 ? (s & 1) : 0); lv.set(e, G.leakVis.has(e) ? G.leakVis.get(e) : arr[key] + DT); }
    G.leakVis = lv;
    G.hits = f.D.hits.map(e => { const c = e >> 2, s = e & 3, key = 2 * c + (L.type[c] === 4 ? (s & 1) : 0); return { e, t0: arr[key] + DT, nb: c + DX[s] + DY[s] * L.w }; });
    for (const h of [...G.hitSeen]) if (!G.hits.some(x => x.e === h)) G.hitSeen.delete(h);
    if (f.valid && !G.solved) {
      G.solved = true;
      let last = now; for (const fi of L.fields) last = Math.max(last, arr[2 * fi]);
      G.winAt = last + DT + 0.85;
      G.hint = null; G.handCell = -1;
    }
    if (G.li === 0 && !G.solved) G.handCell = nextWrong(G, L.sol, L.solLev);
  }
  /** First tile (or lever) along the target's water path that differs from the current state. */
  function nextWrong(G, rotT, levT) {
    const L = G.L, f = flow(L, rotT, levT, true);
    for (const k of f.D.order) {
      const i = k >> 1;
      if (L.kind[i] === CANAL && !L.locked[i] && rotCost(L, i, G.rot[i], rotT[i]) > 0) return i;
      if (L.gate[i] >= 0 && G.lev[L.gate[i]] !== levT[L.gate[i]]) return L.levers.find(v => L.lever[v] === L.gate[i]);
    }
    for (const e of f.D.stops) { const nb = (e >> 2) + DX[e & 3] + DY[e & 3] * L.w; if (G.lev[L.gate[nb]] !== levT[L.gate[nb]]) return L.levers.find(v => L.lever[v] === L.gate[nb]); }
    for (let i = 0; i < L.n; i++) if (L.kind[i] === CANAL && !L.locked[i] && rotCost(L, i, G.rot[i], rotT[i]) > 0) return i;
    for (let c = 0; c < L.nCol; c++) if (G.lev[c] !== levT[c]) return L.levers.find(v => L.lever[v] === c);
    return -1;
  }

  /* ------------------------------------------------------------------ moves */
  const snapshot = G => ({ rot: Uint8Array.from(G.rot), lev: Uint8Array.from(G.lev), moves: G.moves });
  function pushUndo(G) { G.undo.push(snapshot(G)); if (G.undo.length > 400) G.undo.shift(); }
  function va(G, i) { // the tile's visual angle (quarter turns), eased
    const tw = G.tw[i]; if (!tw) return G.vt[i];
    const p = clamp01((G.clock - tw.t0) / TW);
    if (p >= 1) { G.tw[i] = null; return G.vt[i]; }
    return tw.a0 + (G.vt[i] - tw.a0) * (S.REDUCED ? easeOut(p) : easeBack(p));
  }
  function spin(G, i, d) { G.tw[i] = { a0: va(G, i), t0: G.clock }; G.vt[i] += d; }
  function afterMove(G) {
    if (G.hint) { const h = G.hint, L = G.L; if (L.kind[h.i] === CANAL ? rotCost(L, h.i, G.rot[h.i], h.target) === 0 : G.lev[L.lever[h.i]] === h.target) G.hint = null; }
    G.banner.t = Math.max(G.banner.t, G.banner.dur - 0.3); G.lastMoveT = G.clock;
    recompute(G);
  }
  function tap(i) {
    const G = S.G; if (!G || G.solved || G.done) return false;
    const L = G.L, k = L.kind[i];
    if (k === CANAL) {
      if (L.locked[i]) { G.wig[i] = G.clock; sfx('thud'); once(G, 'staked'); return false; }
      if (L.period[i] === 1) { G.wig[i] = G.clock; sfx('bump'); once(G, 'always'); return false; }
      pushUndo(G); G.rot[i] = (G.rot[i] + 1) & 3; G.moves++; spin(G, i, 1); sfx('clack'); dust(G, cx(i), cy(i), 5);
      afterMove(G); return true;
    }
    if (k === LEVER) {
      pushUndo(G); const c = L.lever[i]; G.lev[c] ^= 1; G.moves++; G.levT[c] = G.clock; sfx('valve');
      for (let j = 0; j < L.n; j++) if (L.gate[j] === c) dust(G, cx(j), cy(j), 4, '#E9D2A8');
      afterMove(G); return true;
    }
    G.wig[i] = G.clock; return false;
  }
  function restoreTo(G, u, shortest) {
    const L = G.L;
    for (let i = 0; i < L.n; i++) if (L.kind[i] === CANAL && G.rot[i] !== u.rot[i]) {
      let d = (u.rot[i] - G.rot[i]) & 3; if (!shortest) d -= 4; else if (d > 2) d -= 4;
      spin(G, i, d);
    }
    for (let c = 0; c < L.nCol; c++) if (G.lev[c] !== u.lev[c]) G.levT[c] = G.clock;
    G.rot.set(u.rot); G.lev.set(u.lev); G.moves = u.moves;
    afterMove(G);
  }
  function undo() { const G = S.G; if (!G || G.solved || G.done || !G.undo.length) return false; restoreTo(G, G.undo.pop(), false); sfx('swim'); return true; }
  function restart() {
    const G = S.G; if (!G || G.solved || G.done) return false;
    const L = G.L; let same = G.moves === 0; for (let i = 0; i < L.n && same; i++) if (G.rot[i] !== L.rot0[i]) same = false;
    for (let c = 0; c < L.nCol && same; c++) if (G.lev[c] !== L.lev0[c]) same = false;
    if (same) return false;
    pushUndo(G); restoreTo(G, { rot: L.rot0, lev: L.lev0, moves: 0 }, true); sfx('dash'); return true;
  }
  function hint() {
    const G = S.G; if (!G || G.solved || G.done) return false;
    if (G.hints >= 2) { S.toast(S.t('noHints')); sfx('thud'); return false; }
    const L = G.L, ub = CORE.distance(L, G.rot, G.lev, L.sol, L.solLev);
    const r = solve(L, { rot: G.rot, lev: G.lev, ub, noLeak: L.noLeak, budget: 120000 });
    const rotT = r.rot || L.sol, levT = r.lev || L.solLev, i = nextWrong(G, rotT, levT);
    if (i < 0) return false;
    G.hints++; hintsUsed[G.li] = G.hints;
    G.hint = L.kind[i] === CANAL ? { i, target: rotT[i], taps: rotCost(L, i, G.rot[i], rotT[i]), t0: G.clock } : { i, target: levT[L.lever[i]], taps: 1, t0: G.clock };
    S.toast(G.hints === 1 ? S.t('hintCost') : S.t(L.kind[i] === CANAL ? 'hintTile' : 'hintLever'), 1800);
    sfx('shield'); return true;
  }
  function once(G, key) { if (G.toasted[key] && G.clock - G.toasted[key] < 4) return; G.toasted[key] = G.clock; S.toast(S.t(key)); }
  function stars(G) {
    const par = G.L.par, m = G.moves;
    let s = m <= par ? 3 : m <= par + Math.ceil(par * 0.5) ? 2 : 1;
    if (s === 3 && (G.hints > 0 || (G.L.noLeak && G.fl.leaks > 0))) s = 2;
    return s;
  }
  const liveStars = G => { const par = G.L.par, m = G.moves; let s = m <= par ? 3 : m <= par + Math.ceil(par * 0.5) ? 2 : 1; if (s === 3 && G.hints > 0) s = 2; return s; };

  /* ------------------------------------------------------------------ input */
  const cvs = document.getElementById('board');
  let press = null;
  function cellAt(p) {
    const G = S.G, L = G.L, x = Math.floor((p.x - LAY.gx) / LAY.T), y = Math.floor((p.y - LAY.gy) / LAY.T);
    return (x < 0 || y < 0 || x >= L.w || y >= L.h) ? -1 : x + y * L.w;
  }
  function act(id) {
    const ok = id === 'hint' ? hint() : id === 'undo' ? undo() : restart();
    press = { id, t: S.G.clock, ok };
  }
  cvs.addEventListener('pointerdown', e => {
    if (S.state !== 'play' || !S.G || S.G.demo) return;
    SND.unlock(); if (mooAC && mooAC.state === 'suspended') mooAC.resume();
    const G = S.G, p = S.toBoard(e);
    if (G.banner.t < G.banner.dur - 0.3) { G.banner.t = G.banner.dur - 0.3; return; }   // the first tap only closes the level card
    for (const b of BTN) if (Math.hypot(p.x - b.x, p.y - b.y) <= BR + 10) { act(b.id); return; }
    const i = cellAt(p); if (i >= 0) { G.cursor = -1; tap(i); }
  });
  addEventListener('keydown', e => {
    if (S.state !== 'play' || !S.G) return;
    const G = S.G, L = G.L;
    const mv = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code];
    if (mv) { e.preventDefault(); if (G.cursor < 0) G.cursor = L.sources[0]; const x = Math.max(0, Math.min(L.w - 1, G.cursor % L.w + mv[0])), y = Math.max(0, Math.min(L.h - 1, ((G.cursor / L.w) | 0) + mv[1])); G.cursor = x + y * L.w; return; }
    if ((e.code === 'Space' || e.code === 'Enter') && G.cursor >= 0) { e.preventDefault(); G.banner.t = G.banner.dur; tap(G.cursor); }
    else if (e.code === 'KeyZ' || e.code === 'Backspace') act('undo');
    else if (e.code === 'KeyR') act('restart');
    else if (e.code === 'KeyH') act('hint');
  });

  /* ------------------------------------------------------------------ update */
  function update(dt) {
    let G = S.G;
    if (G.demo && !G.demoInit) { Object.assign(G, start(DEMO[demoCycle++ % DEMO.length]), { demo: true, demoInit: true, li: 0 }); G.banner.t = 99; }
    G.clock += dt;
    const L = G.L, t = G.clock;
    G.banner.t += dt;
    // fields grow over about a second once the water arrives, and wilt back if it is cut off
    for (const f of L.fields) {
      const on = G.fl.wet[f] && t >= G.arr[2 * f] + DT * 0.5, g0 = G.grow[f];
      G.grow[f] = on ? Math.min(1, g0 + dt / 1.05) : Math.max(0, g0 - dt / 0.6);
      if (on && g0 === 0) { sfx('bubble'); splash(G, cx(f), cy(f), 8, PAL.water); }
      if (G.grow[f] === 1 && g0 < 1 && !G.grownOnce[f]) { G.grownOnce[f] = 1; sfx('check'); sparkle(G, cx(f), cy(f) - LAY.T * 0.15, 10); }
      if (!on && G.grow[f] === 0) G.grownOnce[f] = 0;
    }
    // floods: a splash, a toast and a small shake the first time the water gets there
    for (const h of G.hits) if (t >= h.t0 && !G.hitSeen.has(h.e)) {
      G.hitSeen.add(h.e); splash(G, cx(h.nb), cy(h.nb), 14, PAL.water); sfx('splash');
      if (!G.demo && G.undo.length) { S.addShake(0.18); S.toast(S.t(L.dryk[h.nb] === 'h' ? 'floodH' : 'floodT'), 1700); }
    }
    for (const p of G.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt; p.t += dt; }
    if (G.parts.length) G.parts = G.parts.filter(p => p.t < p.life);
    for (const b of G.birds) { b.x += b.vx * dt; b.y += Math.sin(t * 1.3 + b.ph) * 8 * dt; b.flap += dt * b.fs; }
    if (G.birds.length) G.birds = G.birds.filter(b => b.x < 1500);
    if (G.solved && !G.won && t >= G.winAt) {
      G.won = true; celebrate(G);
      if (G.demo) G.demoDone = t;
      else {
        const st = stars(G), sc = Math.max(100, 500 + 100 * L.fields.length + 40 * Math.max(0, 2 * L.par - G.moves) + (st === 3 ? 300 : 0) - 120 * G.hints);
        if (L.noLeak && G.fl.leaks > 0) S.toast(S.t('leakStar'), 2200);
        hintsUsed[G.li] = 0;
        S.win(sc, st);
      }
    }
    // demo: the board slowly solves itself
    if (G.demo) {
      if (!G.demoMoves) { G.demoMoves = []; let i; const probe = { L, rot: Uint8Array.from(G.rot), lev: Uint8Array.from(G.lev) }; while ((i = nextWrong(probe, L.sol, L.solLev)) >= 0) { G.demoMoves.push(i); if (L.kind[i] === CANAL) probe.rot[i] = (probe.rot[i] + 1) & 3; else probe.lev[L.lever[i]] ^= 1; } }
      G.demoT -= dt;
      if (G.demoT <= 0 && G.demoMoves.length && !G.solved) { const i = G.demoMoves.shift(); demoTap(G, i); G.demoT = 0.62 + Math.random() * 0.25; }
      if (G.demoDone && t - G.demoDone > 4) { Object.assign(G, start(DEMO[demoCycle++ % DEMO.length]), { demo: true, demoInit: true, li: 0 }); G.banner.t = 99; }
    }
  }
  function demoTap(G, i) {
    const L = G.L;
    if (L.kind[i] === CANAL) { G.rot[i] = (G.rot[i] + 1) & 3; spin(G, i, 1); }
    else { G.lev[L.lever[i]] ^= 1; G.levT[L.lever[i]] = G.clock; }
    G.moves++; recompute(G);
  }
  function celebrate(G) {
    moo(); S.addShake(S.REDUCED ? 0 : 0.12); G.glowT = G.clock;
    for (const f of G.L.fields) sparkle(G, cx(f), cy(f) - LAY.T * 0.2, 12);
    const nb = S.REDUCED ? 3 : 5;
    for (let k = 0; k < nb; k++) G.birds.push({ x: -80 - k * 90 - Math.random() * 60, y: 190 + Math.random() * 360, vx: 260 + Math.random() * 60, ph: Math.random() * 6, flap: Math.random() * 6, fs: 9 + Math.random() * 3, s: 0.85 + Math.random() * 0.35 });
  }
  function dust(G, x, y, n, col) { for (let k = 0; k < (S.REDUCED ? 2 : n); k++) { const a = Math.random() * 6.28, v = 40 + Math.random() * 70; G.parts.push({ x: x + Math.cos(a) * LAY.T * 0.35, y: y + Math.sin(a) * LAY.T * 0.35, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, g: 60, t: 0, life: 0.45, r: 3 + Math.random() * 3, col: col || '#D9B98A', k: 0 }); } }
  function splash(G, x, y, n, col) { for (let k = 0; k < (S.REDUCED ? 4 : n); k++) { const a = -Math.PI * Math.random(), v = 90 + Math.random() * 140; G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 420, t: 0, life: 0.6, r: 2.5 + Math.random() * 2.5, col, k: 1 }); } }
  function sparkle(G, x, y, n) { for (let k = 0; k < (S.REDUCED ? 4 : n); k++) { const a = Math.random() * 6.28, v = 30 + Math.random() * 90; G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 30, t: 0, life: 0.9 + Math.random() * 0.4, r: 4 + Math.random() * 4, col: Math.random() < 0.5 ? '#FFE27A' : '#FFFFFF', k: 2 }); } }

  /* ------------------------------------------------------------------ drawing: caches */
  const EM = H => [[0, -H], [H, 0], [0, H], [-H, 0]];             // edge midpoints in a tile's own frame
  let bg = null, bgKey = '', spr = {}, sprKey = '', cloud = null;
  const resKey = () => Math.min(2, Math.max(0.5, scaleNow)).toFixed(2);
  function canvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  /** the canal paths of a tile type at rotation 0, centred on (0,0) */
  function chanPath(c, type, H) {
    c.beginPath();
    if (type === 0) { c.moveTo(0, -H); c.lineTo(0, H); }
    else if (type === 1) c.arc(H, -H, H, Math.PI, Math.PI / 2, true);
    else if (type === 2) { c.moveTo(-H, 0); c.lineTo(H, 0); c.moveTo(0, 0); c.lineTo(0, H); }
    else { c.moveTo(0, -H); c.lineTo(0, H); if (type === 3) { c.moveTo(-H, 0); c.lineTo(H, 0); } }
  }
  function strokeChan(c, type, H, lw, col) { c.lineCap = 'butt'; c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = col; chanPath(c, type, H); c.stroke(); }
  function plate(c, T) {
    const H = T / 2, m = T * 0.045, r = T * 0.13;
    c.fillStyle = 'rgba(60,30,10,.28)'; rr(c, -H + m + 2, -H + m + 4, T - 2 * m, T - 2 * m, r); c.fill();
    const g = c.createLinearGradient(-H, -H, H, H); g.addColorStop(0, PAL.plateHi); g.addColorStop(0.55, PAL.plate); g.addColorStop(1, PAL.plateLo);
    c.fillStyle = g; rr(c, -H + m, -H + m, T - 2 * m, T - 2 * m, r); c.fill();
    c.strokeStyle = 'rgba(70,38,14,.55)'; c.lineWidth = Math.max(1.2, T * 0.018); c.stroke();
    const R = CORE.rng(7);
    for (let k = 0; k < 14; k++) { c.fillStyle = R() < 0.5 ? 'rgba(255,235,200,.22)' : 'rgba(80,45,18,.16)'; c.beginPath(); c.arc((R() - 0.5) * T * 0.8, (R() - 0.5) * T * 0.8, T * (0.008 + R() * 0.014), 0, 6.28); c.fill(); }
  }
  /** cached sprites at the screen's resolution: a canal plate per type, the bridge's wooden aqueduct, crops */
  function sprites() {
    const T = LAY.T, k = +resKey(), key = T + '|' + k;
    if (sprKey === key) return spr;
    sprKey = key; spr = {};
    const cw = T * 0.3, bw = T * 0.075;
    for (let t = 0; t < 5; t++) {
      const cv = canvas(T * k, T * k), c = cv.getContext('2d');
      c.scale(k, k); c.translate(T / 2, T / 2); plate(c, T);
      const tt = t === 4 ? 0 : t;
      strokeChan(c, tt, T / 2, cw + bw * 2, PAL.bank);
      strokeChan(c, tt, T / 2, cw + bw * 0.7, '#9A6A3C');
      strokeChan(c, tt, T / 2, cw, PAL.bed);
      c.setLineDash([T * 0.03, T * 0.09]); strokeChan(c, tt, T / 2, cw * 0.55, 'rgba(160,110,60,.25)'); c.setLineDash([]);
      spr['c' + t] = cv;
    }
    { // aqueduct: a wooden trough on two beams, over the earth channel
      const cv = canvas(T * k, T * k), c = cv.getContext('2d'); c.scale(k, k); c.translate(T / 2, T / 2);
      const H = T / 2, aw = cw + T * 0.12;
      c.fillStyle = 'rgba(40,20,5,.35)'; c.fillRect(-H, -aw / 2 + T * 0.07, T, aw);
      c.fillStyle = '#7A4A22'; c.fillRect(-H * 0.55 - T * 0.05, -aw / 2 - T * 0.06, T * 0.1, aw + T * 0.12); c.fillRect(H * 0.55 - T * 0.05, -aw / 2 - T * 0.06, T * 0.1, aw + T * 0.12);
      const g = c.createLinearGradient(0, -aw / 2, 0, aw / 2); g.addColorStop(0, '#D09A5C'); g.addColorStop(1, '#9A6232');
      c.fillStyle = g; c.fillRect(-H, -aw / 2, T, aw);
      c.fillStyle = '#6E4220'; c.fillRect(-H, -cw / 2, T, cw);
      c.strokeStyle = 'rgba(60,30,10,.5)'; c.lineWidth = 1.2; for (let x = -H + T * 0.1; x < H; x += T * 0.16) { c.beginPath(); c.moveTo(x, -aw / 2); c.lineTo(x, -cw / 2); c.moveTo(x + T * 0.05, cw / 2); c.lineTo(x + T * 0.05, aw / 2); c.stroke(); }
      c.strokeStyle = '#5A3418'; c.lineWidth = Math.max(1.4, T * 0.02); c.strokeRect(-H, -aw / 2, T, aw);
      spr.aq = cv;
    }
    if (!cloud) { // one soft cloud shadow, reused
      cloud = canvas(420, 240); const c = cloud.getContext('2d');
      for (const [x, y, r] of [[150, 130, 95], [240, 110, 110], [320, 140, 80], [205, 160, 90]]) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(20,30,10,.55)'); g.addColorStop(1, 'rgba(20,30,10,0)'); c.fillStyle = g; c.fillRect(0, 0, 420, 240); }
    }
    return spr;
  }

  /* ------------------------------------------------------------------ the static background */
  function buildBg(G) {
    const L = G.L, k = +resKey(), key = G.li + '|' + (G.demo ? 'd' : '') + '|' + k + '|' + LAY.T + '|' + L.w + 'x' + L.h + (S.IMG.garden_bg ? 'i' : '');
    if (bgKey === key && bg) return bg;
    bgKey = key; bg = canvas(1280 * k, 720 * k);
    const c = bg.getContext('2d'); c.scale(k, k);
    const R = CORE.rng(31 + G.li * 7), T = LAY.T, gx = LAY.gx, gy = LAY.gy, W = L.w * T, Hh = L.h * T;
    if (S.IMG.garden_bg) c.drawImage(S.IMG.garden_bg, 0, 0, 1280, 720);
    else { // grass meadow with tufts and a few flowers
      const g = c.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, '#9CCB66'); g.addColorStop(1, '#7EB24E'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
      for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '255,255,210' : '50,90,25'},${0.03 + R() * 0.035})`; c.beginPath(); c.ellipse(R() * 1280, R() * 720, 30 + R() * 70, 14 + R() * 26, R() * 3, 0, 6.28); c.fill(); }
      c.strokeStyle = 'rgba(60,110,35,.55)'; c.lineWidth = 2; c.lineCap = 'round';
      for (let i = 0; i < 260; i++) { const x = R() * 1280, y = R() * 720; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3, y - 7); c.moveTo(x, y); c.lineTo(x + 3, y - 8); c.moveTo(x, y); c.lineTo(x, y - 9); c.stroke(); }
      for (let i = 0; i < 26; i++) { const x = R() * 1280, y = R() * 720; if (x > gx - 30 && x < gx + W + 30 && y > gy - 30) continue; c.fillStyle = ['#FFF4C2', '#FFD45E', '#F7A8C4'][i % 3]; for (let p = 0; p < 5; p++) { c.beginPath(); c.arc(x + Math.cos(p * 1.26) * 3, y + Math.sin(p * 1.26) * 3, 2.4, 0, 6.28); c.fill(); } c.fillStyle = '#E2A42A'; c.beginPath(); c.arc(x, y, 1.8, 0, 6.28); c.fill(); }
    }
    // the plot: a raised earth bund around tilled soil
    c.fillStyle = 'rgba(40,25,10,.3)'; rr(c, gx - 14, gy - 10, W + 28, Hh + 30, 22); c.fill();
    const bg2 = c.createLinearGradient(0, gy - 16, 0, gy + Hh + 16); bg2.addColorStop(0, '#C99A62'); bg2.addColorStop(1, '#A87442');
    c.fillStyle = bg2; rr(c, gx - 16, gy - 16, W + 32, Hh + 32, 22); c.fill();
    c.strokeStyle = 'rgba(70,40,15,.55)'; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = PAL.soil; c.fillRect(gx, gy, W, Hh);
    c.save(); c.beginPath(); c.rect(gx, gy, W, Hh); c.clip();
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '200,150,90' : '90,55,25'},${0.04 + R() * 0.05})`; c.beginPath(); c.ellipse(gx + R() * W, gy + R() * Hh, 10 + R() * 30, 5 + R() * 12, R() * 3, 0, 6.28); c.fill(); }
    c.restore();
    // faint plot lines show the tiles
    c.strokeStyle = 'rgba(70,40,15,.16)'; c.lineWidth = 1.5;
    for (let x = 1; x < L.w; x++) { c.beginPath(); c.moveTo(gx + x * T, gy); c.lineTo(gx + x * T, gy + Hh); c.stroke(); }
    for (let y = 1; y < L.h; y++) { c.beginPath(); c.moveTo(gx, gy + y * T); c.lineTo(gx + W, gy + y * T); c.stroke(); }
    for (let i = 0; i < L.n; i++) {
      const x = gx + (i % L.w) * T + T / 2, y = gy + ((i / L.w) | 0) * T + T / 2, kd = L.kind[i];
      c.save(); c.translate(x, y);
      if (kd === SOIL) soilDecor(c, T, R);
      else if (kd === ROCK) rock(c, T, i);
      else if (kd === FIELD) fieldBase(c, T, L.open[i]);
      else if (kd === DRY) { if (L.dryk[i] === 'h') house(c, T); else threshing(c, T); }
      else if (kd === SRC) saqiyaBase(c, T, L.open[i]);
      else if (kd === LEVER) leverBase(c, T, L.lever[i]);
      c.restore();
    }
    return bg;
  }
  function soilDecor(c, T, R) {
    for (let k = 0; k < 4; k++) { c.fillStyle = R() < 0.5 ? 'rgba(230,200,160,.35)' : 'rgba(80,50,25,.3)'; c.beginPath(); c.ellipse((R() - 0.5) * T * 0.8, (R() - 0.5) * T * 0.8, T * 0.025, T * 0.018, R() * 3, 0, 6.28); c.fill(); }
    if (R() < 0.5) { c.strokeStyle = 'rgba(70,40,15,.3)'; c.lineWidth = 1.3; c.beginPath(); const x0 = (R() - 0.5) * T * 0.5, y0 = (R() - 0.5) * T * 0.5; c.moveTo(x0, y0); c.lineTo(x0 + T * 0.1, y0 + T * 0.05); c.lineTo(x0 + T * 0.15, y0 - T * 0.03); c.moveTo(x0 + T * 0.1, y0 + T * 0.05); c.lineTo(x0 + T * 0.12, y0 + T * 0.13); c.stroke(); }
    if (R() < 0.35) { const x0 = (R() - 0.5) * T * 0.6, y0 = (R() - 0.5) * T * 0.6; c.strokeStyle = '#6E9A3C'; c.lineWidth = 1.6; c.lineCap = 'round'; for (const a of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + Math.sin(a) * T * 0.06, y0 - Math.cos(a) * T * 0.07); c.stroke(); } }
  }
  function rock(c, T, i) {
    if (S.IMG.garden_rock) { c.drawImage(S.IMG.garden_rock, -T * 0.45, -T * 0.45, T * 0.9, T * 0.9); return; }
    const R = CORE.rng(100 + i);
    const blob = (x, y, r, col) => {
      c.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, rad = r * (0.82 + R() * 0.3); c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.82); } c.closePath();
      c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(50,40,30,.7)'; c.lineWidth = Math.max(1.3, T * 0.018); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(x - r * 0.25, y - r * 0.3, r * 0.4, r * 0.22, -0.4, 0, 6.28); c.fill();
    };
    c.fillStyle = 'rgba(40,25,10,.3)'; c.beginPath(); c.ellipse(T * 0.04, T * 0.2, T * 0.38, T * 0.14, 0, 0, 6.28); c.fill();
    blob(-T * 0.13, T * 0.05, T * 0.24, '#9A9188'); blob(T * 0.17, T * 0.1, T * 0.17, '#8B8279'); blob(T * 0.04, -T * 0.13, T * 0.15, '#A79F95');
  }
  function fieldBase(c, T, open) {
    const H = T / 2, m = T * 0.05, bw = T * 0.1, cw = T * 0.3;
    c.fillStyle = 'rgba(50,30,10,.25)'; rr(c, -H + m + 2, -H + m + 4, T - 2 * m, T - 2 * m, T * 0.12); c.fill();
    c.fillStyle = PAL.bund; rr(c, -H + m, -H + m, T - 2 * m, T - 2 * m, T * 0.12); c.fill();
    c.fillStyle = PAL.bundHi; rr(c, -H + m, -H + m, T - 2 * m, (T - 2 * m) * 0.5, T * 0.12); c.globalAlpha = 0.35; c.fill(); c.globalAlpha = 1;
    c.fillStyle = PAL.field; rr(c, -H + m + bw, -H + m + bw, T - 2 * (m + bw), T - 2 * (m + bw), T * 0.06); c.fill();
    c.strokeStyle = 'rgba(55,30,10,.38)'; c.lineWidth = Math.max(1, T * 0.014);
    for (let y = -H + m + bw + T * 0.07; y < H - m - bw; y += T * 0.09) { c.beginPath(); c.moveTo(-H + m + bw + 3, y); c.lineTo(H - m - bw - 3, y); c.stroke(); }
    for (let s = 0; s < 4; s++) if (open >> s & 1) { // an opening in the bund with a short channel
      c.save(); c.rotate(s * Math.PI / 2);
      c.fillStyle = PAL.bank; c.fillRect(-cw / 2 - T * 0.05, -H, cw + T * 0.1, m + bw + 2);
      c.fillStyle = PAL.bed; c.fillRect(-cw / 2, -H, cw, m + bw + 3);
      c.restore();
    }
    c.strokeStyle = 'rgba(70,40,15,.45)'; c.lineWidth = Math.max(1.2, T * 0.016); rr(c, -H + m, -H + m, T - 2 * m, T - 2 * m, T * 0.12); c.stroke();
  }
  function house(c, T) {
    if (S.IMG.garden_house) { c.drawImage(S.IMG.garden_house, -T * 0.46, -T * 0.5, T * 0.92, T * 0.92); return; }
    const s = T;
    c.fillStyle = 'rgba(40,25,10,.3)'; c.beginPath(); c.ellipse(s * 0.04, s * 0.33, s * 0.42, s * 0.11, 0, 0, 6.28); c.fill();
    c.fillStyle = '#C8874F'; c.fillRect(-s * 0.36, -s * 0.06, s * 0.72, s * 0.38);                      // front wall
    c.fillStyle = '#DDA067'; c.fillRect(-s * 0.36, -s * 0.34, s * 0.72, s * 0.28);                      // flat roof
    c.fillStyle = '#B87642'; c.fillRect(-s * 0.4, -s * 0.38, s * 0.8, s * 0.06); c.fillRect(-s * 0.4, -s * 0.08, s * 0.8, s * 0.05); // parapet edges
    c.fillStyle = '#FFF4DC'; for (let x = -s * 0.34; x < s * 0.32; x += s * 0.09) { c.beginPath(); c.moveTo(x, s * 0.01); c.lineTo(x + s * 0.045, -s * 0.03); c.lineTo(x + s * 0.09, s * 0.01); c.fill(); } // Nubian frieze
    c.fillStyle = '#2F7FC1'; rr(c, -s * 0.08, s * 0.08, s * 0.16, s * 0.24, s * 0.06); c.fill();        // the blue door
    c.fillStyle = '#F2C230'; c.beginPath(); c.arc(s * 0.045, s * 0.21, s * 0.016, 0, 6.28); c.fill();
    c.fillStyle = '#3B2A1E'; c.fillRect(s * 0.17, s * 0.1, s * 0.1, s * 0.09); c.fillStyle = '#2FA39A'; c.fillRect(s * 0.15, s * 0.09, s * 0.03, s * 0.11); c.fillRect(s * 0.26, s * 0.09, s * 0.03, s * 0.11);
    c.fillStyle = '#E9C98F'; c.beginPath(); c.ellipse(-s * 0.22, -s * 0.2, s * 0.07, s * 0.04, 0, 0, 6.28); c.fill();   // a zir water jar stand on the roof edge
    c.strokeStyle = 'rgba(60,30,10,.7)'; c.lineWidth = Math.max(1.3, s * 0.016); c.strokeRect(-s * 0.36, -s * 0.34, s * 0.72, s * 0.66);
  }
  function threshing(c, T) {
    if (S.IMG.garden_threshing) { c.drawImage(S.IMG.garden_threshing, -T * 0.46, -T * 0.46, T * 0.92, T * 0.92); return; }
    const s = T;
    c.fillStyle = 'rgba(40,25,10,.25)'; c.beginPath(); c.ellipse(s * 0.03, s * 0.05, s * 0.43, s * 0.4, 0, 0, 6.28); c.fill();
    c.fillStyle = '#E0C28C'; c.beginPath(); c.ellipse(0, 0, s * 0.42, s * 0.39, 0, 0, 6.28); c.fill();
    c.strokeStyle = '#B8935A'; c.lineWidth = s * 0.03; c.stroke();
    c.strokeStyle = 'rgba(150,110,60,.35)'; c.lineWidth = 1.2; for (const r of [0.14, 0.26]) { c.beginPath(); c.ellipse(0, 0, s * r, s * r * 0.93, 0, 0, 6.28); c.stroke(); }
    const g = c.createRadialGradient(-s * 0.05, -s * 0.06, 2, 0, 0, s * 0.22); g.addColorStop(0, '#F6D46A'); g.addColorStop(1, '#C98C2E');
    c.fillStyle = g; c.beginPath(); c.ellipse(-s * 0.04, -s * 0.02, s * 0.22, s * 0.17, -0.2, 0, 6.28); c.fill();     // the grain heap
    c.fillStyle = '#A9462A'; const R = CORE.rng(5); for (let k = 0; k < 14; k++) { c.beginPath(); c.ellipse(-s * 0.04 + (R() - 0.5) * s * 0.34, -s * 0.02 + (R() - 0.5) * s * 0.24, s * 0.03, s * 0.018, R() * 3, 0, 6.28); c.fill(); }
    c.strokeStyle = '#7A4A22'; c.lineWidth = s * 0.025; c.lineCap = 'round'; c.beginPath(); c.moveTo(s * 0.1, s * 0.3); c.lineTo(s * 0.33, s * 0.08); c.stroke();
    c.lineWidth = s * 0.015; for (const d of [-1, 0, 1]) { c.beginPath(); c.moveTo(s * 0.33, s * 0.08); c.lineTo(s * 0.37 + d * s * 0.03, s * 0.0 - Math.abs(d) * s * 0.01); c.stroke(); }
  }
  function saqiyaBase(c, T, open) { // the round yard, the trodden ring, the well and the outlet channel
    const o = [0, 1, 2, 3].find(s => open >> s & 1), H = T / 2, tx = -DX[o] * T * 0.12, ty = -DY[o] * T * 0.12;
    c.save(); c.rotate(o * Math.PI / 2); c.fillStyle = PAL.bank; c.fillRect(-T * 0.15, -H, T * 0.3, T * 0.22); c.fillStyle = PAL.bed; c.fillRect(-T * 0.1, -H, T * 0.2, T * 0.22); c.restore();
    c.fillStyle = 'rgba(60,35,15,.25)'; c.beginPath(); c.arc(2, 4, T * 0.47, 0, 6.28); c.fill();
    c.fillStyle = '#D6B47C'; c.beginPath(); c.arc(0, 0, T * 0.46, 0, 6.28); c.fill();
    c.strokeStyle = '#A27A48'; c.lineWidth = T * 0.035; c.stroke();
    c.fillStyle = '#BC9058'; c.beginPath(); c.arc(tx, ty, T * 0.345, 0, 6.28); c.fill();
    c.fillStyle = '#CDA66E'; c.beginPath(); c.arc(tx, ty, T * 0.215, 0, 6.28); c.fill();
    c.strokeStyle = 'rgba(110,75,40,.4)'; c.lineWidth = 1.3; c.setLineDash([2, 6]); c.beginPath(); c.arc(tx, ty, T * 0.28, 0, 6.28); c.stroke(); c.setLineDash([]);
    const wx = DX[o] * T * 0.36, wy = DY[o] * T * 0.36, vert = o === 0 || o === 2;
    c.fillStyle = '#857A6C'; rr(c, wx - (vert ? T * 0.15 : T * 0.1), wy - (vert ? T * 0.1 : T * 0.15), vert ? T * 0.3 : T * 0.2, vert ? T * 0.2 : T * 0.3, T * 0.05); c.fill();
    c.strokeStyle = 'rgba(50,40,30,.6)'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = '#1F5E86'; rr(c, wx - (vert ? T * 0.11 : T * 0.065), wy - (vert ? T * 0.065 : T * 0.11), vert ? T * 0.22 : T * 0.13, vert ? T * 0.13 : T * 0.22, T * 0.035); c.fill();
  }
  function leverBase(c, T, col) {
    c.fillStyle = 'rgba(40,25,10,.3)'; c.beginPath(); c.ellipse(T * 0.03, T * 0.3, T * 0.3, T * 0.09, 0, 0, 6.28); c.fill();
    c.fillStyle = '#8A5A2E'; rr(c, -T * 0.26, T * 0.12, T * 0.52, T * 0.18, T * 0.05); c.fill();
    c.strokeStyle = 'rgba(50,25,10,.7)'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = GATEC[col]; rr(c, -T * 0.16, T * 0.16, T * 0.32, T * 0.1, T * 0.03); c.fill();
  }

  /* ------------------------------------------------------------------ drawing: dynamic pieces */
  function emblem(c, col, x, y, r) {
    c.fillStyle = '#FFF6E4'; c.beginPath();
    if (col === 0) c.arc(x, y, r, 0, 6.28);
    else if (col === 1) { c.moveTo(x, y - r * 1.1); c.lineTo(x + r, y + r * 0.8); c.lineTo(x - r, y + r * 0.8); }
    else { c.moveTo(x, y - r * 1.15); c.lineTo(x + r, y); c.lineTo(x, y + r * 1.15); c.lineTo(x - r, y); }
    c.closePath(); c.fill();
  }
  /** water in a canal, in the tile's own frame: e = side it came in (local), p = fill 0..1 */
  function waterPath(c, type, H, e, p) {
    const E = EM(H);
    c.beginPath();
    if (type === 0) { const o = e === 2 ? 0 : 2, a = e < 0 ? 0 : e, b = e < 0 ? 2 : o; c.moveTo(E[a][0], E[a][1]); c.lineTo(E[a][0] + (E[b][0] - E[a][0]) * p, E[a][1] + (E[b][1] - E[a][1]) * p); return; }
    if (type === 1) { const a0 = e === 1 ? Math.PI / 2 : Math.PI, a1 = e === 1 ? Math.PI : Math.PI / 2, n = 12; for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * p * k / n; c.lineTo(H + H * Math.cos(a), -H + H * Math.sin(a)); } return; }
    const ports = type === 2 ? [1, 2, 3] : [0, 1, 2, 3], ent = e < 0 ? ports[0] : e, q1 = Math.min(1, p * 2), q2 = Math.max(0, p * 2 - 1);
    c.moveTo(E[ent][0], E[ent][1]); c.lineTo(E[ent][0] * (1 - q1), E[ent][1] * (1 - q1));
    if (q2 > 0) for (const s of ports) if (s !== ent) { c.moveTo(0, 0); c.lineTo(E[s][0] * q2, E[s][1] * q2); }
  }
  function water(c, type, H, e, p, alpha, t) {
    const T = H * 2, lw = T * 0.24;
    c.globalAlpha = alpha; c.lineCap = 'butt'; c.lineJoin = 'round';
    waterPath(c, type, H, e, p); c.lineWidth = lw; c.strokeStyle = PAL.waterDk; c.stroke();
    c.lineWidth = lw * 0.68; c.strokeStyle = PAL.water; c.stroke();
    { c.setLineDash([lw * 0.5, lw * 1.3]); c.lineDashOffset = -t * T * 0.55; c.lineWidth = lw * 0.16; c.strokeStyle = PAL.waterHi; c.stroke(); c.setLineDash([]); }
    c.globalAlpha = 1;
  }
  function chanFill(G, key, t) { // 0..1 fill of a channel, and alpha while it drains
    if (G.wetKey[key]) return [clamp01((t - G.arr[key]) / DT), 1];
    const d = t - G.drain[key]; return d < 0.35 ? [1, 1 - d / 0.35] : [0, 0];
  }
  function drawCanal(c, G, i, t) {
    const L = G.L, T = LAY.T, H = T / 2, x = cx(i), y = cy(i), type = L.type[i], sp = sprites();
    const a = va(G, i), tw = G.tw[i], lift = tw ? Math.sin(Math.PI * clamp01((t - tw.t0) / TW)) : 0;
    const wg = t - G.wig[i] < 0.3 ? Math.sin((t - G.wig[i]) * 40) * (1 - (t - G.wig[i]) / 0.3) * 0.08 : 0;
    const r = G.rot[i];
    c.save(); c.translate(x, y); c.rotate(a * Math.PI / 2 + wg); if (lift) c.scale(1 + lift * 0.07, 1 + lift * 0.07);
    c.drawImage(sp['c' + type], -H, -H, T, T);
    if (type === 4) { // bridge: earth channel below, wooden aqueduct above (rotation 0: aqueduct runs east-west)
      const under = 2 * i + (r & 1), over = 2 * i + 1 - (r & 1);
      let [p, al] = chanFill(G, under, t);
      if (al > 0) water(c, 0, H, ((G.fl.D.from[under] - r) & 3) === 2 ? 2 : 0, p, al, t);
      c.drawImage(sp.aq, -H, -H, T, T);
      [p, al] = chanFill(G, over, t);
      if (al > 0) { c.save(); c.rotate(Math.PI / 2); water(c, 0, H, ((G.fl.D.from[over] - r - 1) & 3) === 2 ? 2 : 0, p, al, t); c.restore(); }
    } else {
      const key = 2 * i, [p, al] = chanFill(G, key, t);
      const dampT = t - G.drain[key];
      if (!G.wetKey[key] && dampT < 2.8) strokeChan(c, type, H, T * 0.3, `rgba(90,55,25,${0.4 * (1 - dampT / 2.8)})`);
      if (al > 0) {
        if (G.wetKey[key]) strokeChan(c, type, H, T * 0.45, `rgba(40,20,5,${0.22 * Math.min(1, p * 2)})`);
        const e = G.fl.D.from[key] < 0 ? -1 : (G.fl.D.from[key] - r) & 3;
        water(c, type, H, e, p, al, t);
      }
      if (L.gate[i] >= 0) gateDraw(c, G, i, T, t);
    }
    c.restore();
    if (L.locked[i] && L.gate[i] < 0) stakes(c, x, y, T);
  }
  function gateDraw(c, G, i, T, t) {
    const L = G.L, col = L.gate[i], open = !!(L.gateInit[i] ^ G.lev[col]), H = T / 2, cw = T * 0.3;
    const since = t - G.levT[col], k = clamp01(since / 0.3), lift = open ? (since < 0.3 ? easeOut(k) : 1) : (since < 0.3 ? 1 - easeOut(k) : 0);
    // water waiting at a closed gate
    for (const e of G.fl.D.stops) { const c0 = e >> 2, s = e & 3; if (c0 + DX[s] + DY[s] * L.w !== i) continue; const ls = (OPP[s] - G.rot[i]) & 3; c.save(); c.rotate(ls * Math.PI / 2); c.globalAlpha = clamp01((t - G.arr[2 * c0]) / DT); c.fillStyle = PAL.waterDk; c.fillRect(-T * 0.12, -H, T * 0.24, H - T * 0.07); c.fillStyle = PAL.water; c.fillRect(-T * 0.08, -H, T * 0.16, H - T * 0.07); c.globalAlpha = 1; c.restore(); }
    const hx = -(cw / 2 + T * 0.06), len = cw + T * 0.12;          // the plank swings on the left post
    c.save(); c.translate(hx, 0); c.rotate(-lift * Math.PI / 2);
    c.fillStyle = 'rgba(30,15,5,.35)'; rr(c, 2, -T * 0.04, len, T * 0.1, T * 0.025); c.fill();
    c.fillStyle = GATEC[col]; rr(c, 0, -T * 0.055, len, T * 0.11, T * 0.03); c.fill();
    c.strokeStyle = 'rgba(40,20,5,.8)'; c.lineWidth = Math.max(1.2, T * 0.016); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(T * 0.03, -T * 0.025); c.lineTo(len - T * 0.03, -T * 0.025); c.stroke();
    emblem(c, col, len / 2, 0, T * 0.03);
    c.restore();
    c.fillStyle = '#4A2A12'; for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * (cw / 2 + T * 0.06), 0, T * 0.05, 0, 6.28); c.fill(); c.fillStyle = '#8A5A2E'; c.beginPath(); c.arc(sx * (cw / 2 + T * 0.06) - 1, -1, T * 0.025, 0, 6.28); c.fill(); c.fillStyle = '#4A2A12'; }
  }
  function stakes(c, x, y, T) {
    const d = T * 0.36;
    c.strokeStyle = '#E8D3A0'; c.lineWidth = Math.max(1, T * 0.014); c.beginPath(); c.rect(x - d, y - d, 2 * d, 2 * d); c.stroke();
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      c.fillStyle = 'rgba(40,20,5,.35)'; c.beginPath(); c.arc(x + sx * d + 2, y + sy * d + 3, T * 0.05, 0, 6.28); c.fill();
      c.fillStyle = '#7A4A22'; c.beginPath(); c.arc(x + sx * d, y + sy * d, T * 0.05, 0, 6.28); c.fill();
      c.fillStyle = '#B07A42'; c.beginPath(); c.arc(x + sx * d - T * 0.012, y + sy * d - T * 0.012, T * 0.028, 0, 6.28); c.fill();
    }
  }
  /* crops, seen from slightly above; g = growth 0 (thirsty) .. 1 (full) */
  function plant(c, crop, x, y, T, g, t, ph) {
    const sz = 0.5 + 0.5 * easeOut(g), green = clamp01(g * 2), fruit = clamp01((g - 0.62) / 0.3), sway = Math.sin(t * 1.6 + ph) * 0.05 * green;
    const leaf = mix('#B89A5A', crop === 'b' ? '#3E8F3A' : crop === 's' ? '#6AAE3E' : crop === 'p' ? '#3C8C3A' : '#4E9A3A', green);
    c.save(); c.translate(x, y); c.rotate(sway); c.scale(sz, sz);
    const u = T;
    if (crop === 'c') { // cotton: a round bush with white bolls
      c.fillStyle = 'rgba(40,25,10,.25)'; c.beginPath(); c.ellipse(0, u * 0.05, u * 0.11, u * 0.04, 0, 0, 6.28); c.fill();
      c.fillStyle = leaf; for (const [a, b, r] of [[-0.05, -0.04, 0.07], [0.05, -0.05, 0.065], [0, -0.1, 0.07]]) { c.beginPath(); c.arc(a * u, b * u, r * u, 0, 6.28); c.fill(); }
      if (fruit) { c.globalAlpha = fruit; c.fillStyle = '#FFFFFF'; for (const [a, b] of [[-0.06, -0.07], [0.05, -0.09], [0.0, -0.14], [0.06, -0.02]]) { c.beginPath(); c.arc(a * u, b * u, 0.026 * u, 0, 6.28); c.fill(); } c.globalAlpha = 1; }
    } else if (crop === 's') { // sorghum: tall stalks with red-brown heads
      c.strokeStyle = leaf; c.lineWidth = u * 0.018; c.lineCap = 'round';
      for (const d of [-0.03, 0.03]) { c.beginPath(); c.moveTo(d * u, u * 0.04); c.lineTo(d * 1.6 * u, -u * 0.2); c.stroke(); }
      c.lineWidth = u * 0.022; for (const [a, b] of [[-0.09, -0.06], [0.09, -0.09], [-0.07, -0.13]]) { c.beginPath(); c.moveTo(0, -u * 0.04); c.quadraticCurveTo(a * u * 0.6, (b - 0.04) * u, a * u, b * u); c.stroke(); }
      if (fruit) { c.globalAlpha = fruit; c.fillStyle = '#B0452A'; for (const d of [-0.03, 0.03]) { c.beginPath(); c.ellipse(d * 1.7 * u, -u * 0.24, u * 0.022, u * 0.045, d * 4, 0, 6.28); c.fill(); } c.globalAlpha = 1; }
    } else if (crop === 'b') { // beans: low leafy plants with pods and small flowers
      c.fillStyle = 'rgba(40,25,10,.22)'; c.beginPath(); c.ellipse(0, u * 0.03, u * 0.1, u * 0.035, 0, 0, 6.28); c.fill();
      c.fillStyle = leaf; for (const [a, b, r] of [[-0.05, -0.02, 0.045], [0.05, -0.03, 0.045], [0, -0.07, 0.05], [-0.02, 0.01, 0.04]]) { c.beginPath(); c.ellipse(a * u, b * u, r * u, r * u * 0.7, a * 6, 0, 6.28); c.fill(); }
      if (fruit) { c.globalAlpha = fruit; c.strokeStyle = '#8CC152'; c.lineWidth = u * 0.016; for (const a of [-0.06, 0.06]) { c.beginPath(); c.arc(a * u, -u * 0.04, u * 0.03, 0.2, 2.2); c.stroke(); } c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(0, -u * 0.1, u * 0.014, 0, 6.28); c.fill(); c.fillStyle = '#C9A8E8'; c.beginPath(); c.arc(u * 0.03, -u * 0.08, u * 0.012, 0, 6.28); c.fill(); c.globalAlpha = 1; }
    } else { // palm: trunk, a crown of fronds and date clusters
      c.fillStyle = 'rgba(40,25,10,.25)'; c.beginPath(); c.ellipse(u * 0.04, u * 0.12, u * 0.2, u * 0.06, 0, 0, 6.28); c.fill();
      c.fillStyle = '#8A6038'; c.beginPath(); c.moveTo(-u * 0.035, u * 0.12); c.lineTo(u * 0.035, u * 0.12); c.lineTo(u * 0.022, -u * 0.12); c.lineTo(-u * 0.022, -u * 0.12); c.fill();
      c.strokeStyle = 'rgba(60,35,15,.5)'; c.lineWidth = 1; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-u * 0.03, u * 0.08 - k * u * 0.05); c.lineTo(u * 0.03, u * 0.06 - k * u * 0.05); c.stroke(); }
      if (fruit) { c.globalAlpha = fruit; c.fillStyle = '#E07A2A'; for (const a of [-1, 1]) { c.beginPath(); c.ellipse(a * u * 0.045, -u * 0.1, u * 0.03, u * 0.045, 0, 0, 6.28); c.fill(); } c.fillStyle = '#B9461E'; for (const a of [-1, 1]) { c.beginPath(); c.arc(a * u * 0.05, -u * 0.08, u * 0.014, 0, 6.28); c.fill(); } c.globalAlpha = 1; }
      c.strokeStyle = leaf; c.lineCap = 'round';
      for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + (k - 3.5) * 0.42 + Math.sin(t + k) * 0.03 * green, len = u * (0.2 + (k % 2) * 0.05), droop = (1 - green) * 0.6; c.lineWidth = u * 0.03; c.beginPath(); c.moveTo(0, -u * 0.13); c.quadraticCurveTo(Math.cos(a) * len * 0.6, -u * 0.13 + Math.sin(a) * len * 0.6 - u * 0.04, Math.cos(a) * len, -u * 0.13 + Math.sin(a) * len * (0.5 - droop) + u * 0.06 * (1 + droop)); c.stroke(); }
    }
    c.restore();
  }
  function drawField(c, G, i, t) {
    const L = G.L, T = LAY.T, H = T / 2, x = cx(i), y = cy(i), g = G.grow[i], crop = L.crop[i], wet = G.fl.wet[i], m = T * 0.05, bw = T * 0.1, cw = T * 0.3;
    const wf = wet ? clamp01((t - G.arr[2 * i]) / (DT * 3)) : Math.max(0, 1 - (t - G.drain[2 * i]) / 0.6);
    c.save(); c.translate(x, y);
    if (wf > 0) { // wet soil and water glinting in the furrows; water in the bund openings
      c.globalAlpha = wf; c.fillStyle = '#5A3A20'; rr(c, -H + m + bw, -H + m + bw, T - 2 * (m + bw), T - 2 * (m + bw), T * 0.06); c.fill();
      c.strokeStyle = 'rgba(90,170,220,.55)'; c.lineWidth = Math.max(1.2, T * 0.016);
      for (let yy = -H + m + bw + T * 0.07; yy < H - m - bw; yy += T * 0.09) { c.beginPath(); c.moveTo(-H + m + bw + 4, yy); c.lineTo(H - m - bw - 4, yy); c.stroke(); }
      for (let s = 0; s < 4; s++) if (L.open[i] >> s & 1) { c.save(); c.rotate(s * Math.PI / 2); c.fillStyle = PAL.waterDk; c.fillRect(-T * 0.12, -H, T * 0.24, m + bw + 3); c.fillStyle = PAL.water; c.fillRect(-T * 0.08, -H, T * 0.16, m + bw + 3); c.restore(); }
      c.globalAlpha = 1;
    }
    const img = S.IMG['garden_' + { c: 'cotton', s: 'sorghum', b: 'beans', p: 'palm' }[crop] + '_' + (g <= 0.02 ? 0 : g < 0.4 ? 1 : g < 0.75 ? 2 : 3)];
    if (img) c.drawImage(img, -H * 0.8, -H * 0.86, T * 0.8, T * 0.8);
    else if (crop === 'p') plant(c, 'p', 0, T * 0.1, T * 1.7, g, t, i);
    else if (crop === 's') for (let r = 0; r < 2; r++) for (let q = 0; q < 3; q++) plant(c, crop, (q - 1) * T * 0.2 + (r ? T * 0.04 : -T * 0.02), T * 0.02 + r * T * 0.23, T * 1.15, g, t, i + q * 1.7 + r);
    else for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) plant(c, crop, (q - 0.5) * T * 0.3 + (r ? T * 0.04 : -T * 0.04), T * 0.02 + r * T * 0.24, T * 1.45, g, t, i + q * 1.7 + r);
    c.restore();
  }
  function drawSaqiya(c, G, i, t) {
    const L = G.L, T = LAY.T, x = cx(i), y = cy(i), o = [0, 1, 2, 3].find(s => L.open[i] >> s & 1), H = T / 2;
    const ox = x - DX[o] * T * 0.12, oy = y - DY[o] * T * 0.12, ang = t * 0.6;
    c.save(); c.translate(x, y); c.rotate(o * Math.PI / 2);                                   // water running out
    c.fillStyle = PAL.waterDk; c.fillRect(-T * 0.08, -H, T * 0.16, T * 0.2); c.fillStyle = PAL.water; c.fillRect(-T * 0.05, -H, T * 0.1, T * 0.2);
    c.setLineDash([T * 0.04, T * 0.07]); c.lineDashOffset = t * T * 0.5; c.strokeStyle = PAL.waterHi; c.lineWidth = T * 0.02; c.beginPath(); c.moveTo(0, -H * 0.62); c.lineTo(0, -H); c.stroke(); c.setLineDash([]);
    c.restore();
    // the upright pot wheel over the well, turning
    const wx = x + DX[o] * T * 0.36, wy = y + DY[o] * T * 0.36, rx = T * 0.075, ry = T * 0.135;
    c.save(); c.translate(wx, wy);
    c.strokeStyle = '#5A3418'; c.lineWidth = Math.max(2, T * 0.028); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 6.28); c.stroke();
    c.lineWidth = Math.max(1.2, T * 0.014); for (let k = 0; k < 4; k++) { const a = ang * 1.6 + k * Math.PI / 4; c.beginPath(); c.moveTo(Math.cos(a) * rx, Math.sin(a) * ry); c.lineTo(-Math.cos(a) * rx, -Math.sin(a) * ry); c.stroke(); }
    for (let k = 0; k < 8; k++) { const a = ang * 1.6 + k * Math.PI / 4, px = Math.cos(a) * rx * 1.05, py = Math.sin(a) * ry * 1.05; c.fillStyle = Math.cos(a) > 0 ? '#C86A3C' : '#9A4A28'; c.beginPath(); c.ellipse(px, py, T * 0.03, T * 0.036, 0, 0, 6.28); c.fill(); c.strokeStyle = 'rgba(60,25,10,.6)'; c.lineWidth = 1; c.stroke(); }
    c.restore();
    // gear, beam and the ox walking its ring
    c.save(); c.translate(ox, oy); c.rotate(ang * 2.5);
    c.fillStyle = '#6E4220'; for (let k = 0; k < 10; k++) { c.save(); c.rotate(k * Math.PI / 5); c.fillRect(-T * 0.02, -T * 0.135, T * 0.04, T * 0.045); c.restore(); }
    c.fillStyle = '#A0703C'; c.beginPath(); c.arc(0, 0, T * 0.105, 0, 6.28); c.fill(); c.strokeStyle = '#4A2A12'; c.lineWidth = Math.max(1.5, T * 0.016); c.stroke();
    c.lineWidth = T * 0.022; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(k * 2.09) * T * 0.09, Math.sin(k * 2.09) * T * 0.09); c.stroke(); }
    c.restore();
    const bx = ox + Math.cos(ang) * T * 0.28, by = oy + Math.sin(ang) * T * 0.28;
    c.strokeStyle = '#5A3418'; c.lineWidth = T * 0.034; c.lineCap = 'round'; c.beginPath(); c.moveTo(ox, oy); c.lineTo(bx, by); c.stroke();
    c.fillStyle = '#3A220E'; c.beginPath(); c.arc(ox, oy, T * 0.038, 0, 6.28); c.fill();
    c.save(); c.translate(bx, by); c.rotate(ang + Math.PI / 2);
    if (S.IMG.garden_ox) c.drawImage(S.IMG.garden_ox, -T * 0.2, -T * 0.12, T * 0.4, T * 0.24); else ox_(c, T * 0.34, t * 8);
    c.restore();
  }
  function ox_(c, s, ph) { // a white Kenana ox from above, facing +x
    c.fillStyle = '#4A3A2A';
    for (const [lx, ly, k] of [[0.26, 0.17, 0], [0.26, -0.17, 1], [-0.24, 0.16, 1], [-0.24, -0.16, 0]]) { c.beginPath(); c.ellipse((lx + Math.sin(ph + k * Math.PI) * 0.05) * s, ly * s, 0.06 * s, 0.04 * s, 0, 0, 6.28); c.fill(); }
    c.strokeStyle = '#8A7A66'; c.lineWidth = s * 0.035; c.beginPath(); c.moveTo(-0.42 * s, 0); c.quadraticCurveTo(-0.55 * s, Math.sin(ph * 0.5) * 0.08 * s, -0.62 * s, Math.sin(ph * 0.5) * 0.12 * s); c.stroke();
    c.fillStyle = '#5A4A3A'; c.beginPath(); c.arc(-0.62 * s, Math.sin(ph * 0.5) * 0.12 * s, 0.04 * s, 0, 6.28); c.fill();
    c.fillStyle = '#F3EADB'; c.beginPath(); c.ellipse(0, 0, 0.44 * s, 0.21 * s, 0, 0, 6.28); c.fill();
    c.strokeStyle = '#7A6A55'; c.lineWidth = Math.max(1, s * 0.03); c.stroke();
    c.fillStyle = '#DED2BE'; c.beginPath(); c.ellipse(-0.05 * s, 0.07 * s, 0.32 * s, 0.1 * s, 0, 0, 6.28); c.fill();
    c.fillStyle = '#E8DCC6'; c.beginPath(); c.ellipse(0.2 * s, 0, 0.12 * s, 0.13 * s, 0, 0, 6.28); c.fill();     // hump
    c.fillStyle = '#F0E6D4'; c.beginPath(); c.ellipse(0.52 * s, 0, 0.15 * s, 0.11 * s, 0, 0, 6.28); c.fill(); c.strokeStyle = '#7A6A55'; c.stroke();
    c.fillStyle = '#6E6052'; c.beginPath(); c.ellipse(0.64 * s, 0, 0.06 * s, 0.075 * s, 0, 0, 6.28); c.fill();   // dark muzzle
    c.fillStyle = '#E2D4BE'; for (const d of [-1, 1]) { c.beginPath(); c.ellipse(0.45 * s, d * 0.14 * s, 0.05 * s, 0.025 * s, d * 0.6, 0, 6.28); c.fill(); }
    c.strokeStyle = '#3A2A1A'; c.lineWidth = s * 0.035; c.lineCap = 'round';
    for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0.5 * s, d * 0.08 * s); c.quadraticCurveTo(0.52 * s, d * 0.2 * s, 0.62 * s, d * 0.2 * s); c.stroke(); }
  }
  function drawLever(c, G, i, t) {
    const L = G.L, T = LAY.T, x = cx(i), y = cy(i), col = L.lever[i], on = G.lev[col], since = t - G.levT[col];
    const k = since < 0.25 ? easeOut(since / 0.25) : 1, a = (on ? -1 + 2 * k : 1 - 2 * k) * 0.55;
    const glow = G.hint && G.hint.i === i;
    c.save(); c.translate(x, y + T * 0.16); c.rotate(a);
    c.strokeStyle = '#5A3418'; c.lineWidth = T * 0.075; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -T * 0.44); c.stroke();
    c.strokeStyle = '#9A6A3A'; c.lineWidth = T * 0.03; c.beginPath(); c.moveTo(-T * 0.012, -T * 0.02); c.lineTo(-T * 0.012, -T * 0.4); c.stroke();
    c.fillStyle = GATEC[col]; c.beginPath(); c.arc(0, -T * 0.44, T * 0.12, 0, 6.28); c.fill(); c.strokeStyle = 'rgba(40,20,5,.85)'; c.lineWidth = Math.max(1.6, T * 0.024); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(-T * 0.035, -T * 0.475, T * 0.04, 0, 6.28); c.fill();
    emblem(c, col, 0, -T * 0.44, T * 0.045);
    c.restore();
    c.fillStyle = '#4A2C14'; c.beginPath(); c.arc(x, y + T * 0.16, T * 0.045, 0, 6.28); c.fill();
    if (glow) { /* drawn by the hint layer */ }
  }
  function drawLeaks(c, G, t) {
    const L = G.L, T = LAY.T;
    for (const [e, t0] of G.leakVis) {
      if (t < t0) continue;
      const k = easeOut(clamp01((t - t0) / 0.7)), c0 = e >> 2, s = e & 3, x = cx(c0) + DX[s] * T / 2, y = cy(c0) + DY[s] * T / 2;
      c.save(); c.translate(x, y); c.rotate(s * Math.PI / 2);
      c.fillStyle = 'rgba(70,40,18,.5)'; c.beginPath(); c.ellipse(0, -T * 0.1 * k, T * 0.24 * k, T * 0.17 * k, 0, 0, 6.28); c.fill();
      c.fillStyle = 'rgba(60,140,200,.55)'; c.beginPath(); c.ellipse(0, -T * 0.06 * k, T * 0.11 * k, T * 0.07 * k, 0, 0, 6.28); c.fill();
      c.fillStyle = 'rgba(210,240,255,.6)'; const dp = (t * 1.5 + c0) % 1; c.beginPath(); c.arc(Math.sin(c0) * T * 0.06, -T * (0.04 + 0.14 * dp) * k, T * 0.018 * (1 - dp), 0, 6.28); c.fill();
      c.restore();
    }
    for (const h of G.hits) { // a flood: a puddle on the house or the floor and a red pulse
      if (t < h.t0) continue;
      const x = cx(h.nb), y = cy(h.nb), p = 0.5 + 0.5 * Math.sin(t * 7), k = easeOut(clamp01((t - h.t0) / 0.5));
      c.fillStyle = 'rgba(60,140,200,.45)'; c.beginPath(); c.ellipse(x, y + T * 0.28, T * 0.36 * k, T * 0.12 * k, 0, 0, 6.28); c.fill();
      c.strokeStyle = `rgba(216,72,59,${0.55 + 0.4 * p})`; c.lineWidth = T * (0.05 + 0.03 * p); rr(c, x - T * 0.47, y - T * 0.47, T * 0.94, T * 0.94, T * 0.16); c.stroke();
      c.fillStyle = PAL.red; c.beginPath(); c.arc(x + T * 0.34, y - T * 0.34, T * 0.12, 0, 6.28); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
      txt(c, '!', x + T * 0.34, y - T * 0.33, Math.round(T * 0.2), '#fff');
    }
  }
  function hand(c, x, y, t, T) { // the tutorial hand, tapping
    const p = (t * 1.25) % 1, press = p < 0.25 ? Math.sin(p / 0.25 * Math.PI) : 0;
    if (press > 0.3) { c.strokeStyle = `rgba(255,255,255,${press * 0.8})`; c.lineWidth = 3; c.beginPath(); c.arc(x, y, T * (0.18 + 0.12 * (1 - press)), 0, 6.28); c.stroke(); }
    c.save(); c.translate(x + T * 0.12, y + T * 0.1 + press * T * 0.05); c.rotate(-0.55); const s = T / 100;
    if (S.IMG.garden_hand) { c.drawImage(S.IMG.garden_hand, -14 * s, -6 * s, 52 * s, 70 * s); c.restore(); return; }
    c.fillStyle = 'rgba(30,20,10,.25)'; rr(c, -9 * s, 26 * s, 40 * s, 40 * s, 12 * s); c.fill();
    c.fillStyle = '#C98A5A'; c.strokeStyle = PAL.ink; c.lineWidth = 2.5 * s;
    rr(c, -6 * s, -4 * s, 14 * s, 44 * s, 7 * s); c.fill(); c.stroke();                         // index finger
    rr(c, -10 * s, 22 * s, 42 * s, 36 * s, 13 * s); c.fill(); c.stroke();                       // palm and folded fingers
    for (const fx of [8, 18]) { c.beginPath(); c.moveTo(fx * s, 24 * s); c.lineTo(fx * s, 34 * s); c.stroke(); }
    c.fillStyle = '#FFF6E4'; rr(c, -8 * s, 54 * s, 38 * s, 14 * s, 5 * s); c.fill(); c.stroke();   // white sleeve cuff
    c.restore();
  }
  function ghost(c, G, h, t) { // the hint: a golden ring, the canal in its right turn, and the number of taps
    const L = G.L, T = LAY.T, x = cx(h.i), y = cy(h.i), p = 0.5 + 0.5 * Math.sin((t - h.t0) * 5);
    c.strokeStyle = `rgba(255,226,122,${0.6 + 0.4 * p})`; c.lineWidth = T * 0.06; rr(c, x - T * 0.48, y - T * 0.48, T * 0.96, T * 0.96, T * 0.16); c.stroke();
    if (L.kind[h.i] === CANAL) {
      c.save(); c.translate(x, y); c.rotate(h.target * Math.PI / 2); c.globalAlpha = 0.35 + 0.25 * p;
      strokeChan(c, L.type[h.i], T / 2, T * 0.2, '#FFF1B0'); c.globalAlpha = 1; c.restore();
      const n = rotCost(L, h.i, G.rot[h.i], h.target);
      if (n > 0) { c.fillStyle = PAL.navy; c.beginPath(); c.arc(x + T * 0.36, y - T * 0.36, T * 0.15, 0, 6.28); c.fill(); c.strokeStyle = PAL.gold; c.lineWidth = 2.5; c.stroke(); txt(c, '×' + S.num(n), x + T * 0.36, y - T * 0.35, Math.round(T * 0.17), '#FFE07A'); }
    }
  }
  function bird(c, b, t) { // a cattle egret (abu qurdan) flying across, side view, and its shadow on the ground
    const f = Math.sin(b.flap), s = 30 * b.s;
    c.fillStyle = 'rgba(30,40,15,.16)'; c.beginPath(); c.ellipse(b.x + 30, b.y + 70, s * 0.6, s * 0.16, 0, 0, 6.28); c.fill();
    c.save(); c.translate(b.x, b.y);
    if (S.IMG.garden_egret) { c.drawImage(S.IMG.garden_egret, -s, -s * (0.9 + 0.3 * f), s * 2, s * 1.6); c.restore(); return; }
    c.strokeStyle = 'rgba(70,70,70,.7)'; c.lineWidth = 1.4; c.lineJoin = 'round';
    c.strokeStyle = '#3A3020'; c.lineWidth = 2; c.beginPath(); c.moveTo(-s * 0.35, s * 0.08); c.lineTo(-s * 0.85, s * 0.18); c.stroke();      // legs trailing
    c.fillStyle = '#E8E8E2'; c.beginPath(); c.moveTo(-s * 0.05, -s * 0.02); c.quadraticCurveTo(-s * 0.25, -s * 0.55 * f - s * 0.1, -s * 0.55, -s * 0.75 * f); c.quadraticCurveTo(-s * 0.35, -s * 0.2 * f, -s * 0.3, s * 0.02); c.closePath(); c.fill(); // far wing
    c.fillStyle = '#FFFFFF'; c.strokeStyle = 'rgba(80,80,80,.6)'; c.lineWidth = 1.3;
    c.beginPath(); c.ellipse(-s * 0.1, 0, s * 0.36, s * 0.13, -0.08, 0, 6.28); c.fill(); c.stroke();                                          // body
    c.beginPath(); c.moveTo(s * 0.2, -s * 0.05); c.quadraticCurveTo(s * 0.34, -s * 0.12, s * 0.38, -s * 0.2); c.lineWidth = s * 0.1; c.strokeStyle = '#FFFFFF'; c.stroke(); // neck
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(s * 0.4, -s * 0.22, s * 0.08, 0, 6.28); c.fill();
    c.fillStyle = '#F2B13C'; c.beginPath(); c.moveTo(s * 0.46, -s * 0.25); c.lineTo(s * 0.66, -s * 0.2); c.lineTo(s * 0.46, -s * 0.18); c.fill();        // yellow beak
    c.fillStyle = '#F5D8A0'; c.beginPath(); c.arc(s * 0.38, -s * 0.27, s * 0.045, 0, 6.28); c.fill();                                          // buff crown
    c.fillStyle = '#1A1A1A'; c.beginPath(); c.arc(s * 0.42, -s * 0.23, s * 0.016, 0, 6.28); c.fill();
    c.fillStyle = '#FFFFFF'; c.strokeStyle = 'rgba(80,80,80,.6)'; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(-s * 0.02, -s * 0.04); c.quadraticCurveTo(-s * 0.2, -s * 0.7 * f - s * 0.12, -s * 0.62, -s * 0.9 * f - s * 0.05); c.quadraticCurveTo(-s * 0.36, -s * 0.25 * f, -s * 0.3, 0); c.closePath(); c.fill(); c.stroke(); // near wing
    c.restore();
  }

  /* ------------------------------------------------------------------ drawing: the UI */
  function button(c, b, G, t) {
    const pr = press && press.id === b.id && t - press.t < 0.18 ? 1 : 0;
    const dis = b.id === 'undo' ? !G.undo.length : b.id === 'restart' ? G.moves === 0 && !G.undo.length : G.hints >= 2;
    const lock = G.solved;
    c.save(); c.globalAlpha = dis || lock ? 0.45 : 1; c.translate(b.x, b.y + pr * 4);
    c.fillStyle = 'rgba(43,26,18,.45)'; c.beginPath(); c.arc(0, 6 - pr * 4, BR, 0, 6.28); c.fill();
    const g = c.createRadialGradient(-12, -16, 6, 0, 0, BR); g.addColorStop(0, '#FFFDF4'); g.addColorStop(1, b.id === 'hint' ? '#FFD86A' : '#F3DDB0');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, BR, 0, 6.28); c.fill();
    c.lineWidth = 4; c.strokeStyle = PAL.ink; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = PAL.goldD; c.beginPath(); c.arc(0, 0, BR - 6, 0, 6.28); c.stroke();
    c.strokeStyle = PAL.navy; c.fillStyle = PAL.navy; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
    if (b.id === 'undo') { c.beginPath(); c.arc(4, 4, 17, Math.PI * 1.05, Math.PI * 2.35); c.stroke(); c.beginPath(); c.moveTo(-22, -6); c.lineTo(-13, 9); c.lineTo(-4, -6); c.closePath(); c.fill(); c.stroke(); }
    else if (b.id === 'restart') { c.beginPath(); c.arc(0, 2, 17, -Math.PI * 0.35, Math.PI * 1.45); c.stroke(); c.beginPath(); c.moveTo(4, -24); c.lineTo(17, -15); c.lineTo(4, -6); c.closePath(); c.fill(); c.stroke(); }
    else { // a lantern-bulb for the hint
      c.lineWidth = 4; c.beginPath(); c.arc(0, -6, 14, Math.PI * 0.8, Math.PI * 2.2); c.lineTo(6, 12); c.lineTo(-6, 12); c.closePath(); c.fillStyle = '#FFF2B0'; c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-6, 17); c.lineTo(6, 17); c.moveTo(-4, 22); c.lineTo(4, 22); c.stroke();
      c.lineWidth = 3; for (const a of [-2.4, -1.57, -0.74]) { c.beginPath(); c.moveTo(Math.cos(a) * 20, -6 + Math.sin(a) * 20); c.lineTo(Math.cos(a) * 26, -6 + Math.sin(a) * 26); c.stroke(); }
      const left = 2 - G.hints;
      c.fillStyle = left ? PAL.red : '#8A7F70'; c.beginPath(); c.arc(31, -31, 15, 0, 6.28); c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
      txt(c, S.num(left), 31, -30, 19, '#fff');
    }
    c.restore();
    c.globalAlpha = dis || lock ? 0.55 : 1;
    txt(c, S.t(b.id === 'hint' ? 'bHint' : b.id === 'undo' ? 'bUndo' : 'bRestart'), b.x, b.y + BR + 18, 22, PAL.cream, 'center', 'rgba(43,26,18,.85)');
    c.globalAlpha = 1;
  }
  function panel(c, G, t, top) {
    const x = 1190, y0 = top + 16, w = 150, L = G.L, st = liveStars(G);
    c.fillStyle = 'rgba(43,26,18,.4)'; rr(c, x - w / 2, y0 + 6, w, 196, 24); c.fill();
    c.fillStyle = PAL.cream; rr(c, x - w / 2, y0, w, 196, 24); c.fill(); c.lineWidth = 4; c.strokeStyle = PAL.ink; c.stroke();
    c.lineWidth = 2; c.strokeStyle = PAL.goldD; rr(c, x - w / 2 + 7, y0 + 7, w - 14, 182, 18); c.stroke();
    txt(c, S.t('moves'), x, y0 + 30, 22, PAL.goldD);
    const bump = G.undo.length && t - (G.lastMoveT || -9) < 0.25 ? 1 + 0.15 * Math.sin((t - G.lastMoveT) / 0.25 * Math.PI) : 1;
    c.save(); c.translate(x, y0 + 82); c.scale(bump, bump); txt(c, S.num(G.moves), 0, 0, 58, PAL.navy); c.restore();
    for (let k = 0; k < 3; k++) star(c, x - 38 + k * 38, y0 + 136, 15, k < st ? '#F2C230' : '#E6D8BE', k < st ? '#8A5A10' : '#B9A88A');
    txt(c, S.t('par', L.par), x, y0 + 172, 20, PAL.ink);
    if (L.noLeak) {
      const lk = G.fl.leaks, y1 = y0 + 214;
      c.fillStyle = 'rgba(43,26,18,.4)'; rr(c, x - w / 2, y1 + 5, w, 52, 18); c.fill();
      c.fillStyle = lk ? '#FBE3D9' : '#E4F3D6'; rr(c, x - w / 2, y1, w, 52, 18); c.fill(); c.lineWidth = 3.5; c.strokeStyle = PAL.ink; c.stroke();
      c.fillStyle = lk ? PAL.red : '#3E9AD8'; c.beginPath(); c.moveTo(x - 50, y1 + 12); c.quadraticCurveTo(x - 38, y1 + 28, x - 40, y1 + 34); c.arc(x - 50, y1 + 33, 10, 0, Math.PI); c.quadraticCurveTo(x - 62, y1 + 28, x - 50, y1 + 12); c.fill();
      txt(c, S.t('leaks', lk), x + 14, y1 + 27, 21, lk ? PAL.red : '#2E6B1E');
    }
  }
  /** the level's goal as lines: fields to water, dry tiles to keep dry, the no-leak bonus */
  function goalLines(G) {
    const L = G.L, n = L.fields.length, out = [n === 1 ? S.t('g1') : n === 2 ? S.t('g2') : S.t('gN', n)];
    const hh = L.dries.some(i => L.dryk[i] === 'h'), tt = L.dries.some(i => L.dryk[i] === 't');
    if (hh || tt) out.push(S.t(hh && tt ? 'dHT' : hh ? 'dH' : 'dT'));
    if (L.noLeak) out.push(S.t('gLeak'));
    return out;
  }
  const goalLine = G => S.lang() === 'ar' ? goalLines(G).join('، ') : goalLines(G).map((g, k) => k ? g[0].toLowerCase() + g.slice(1) : g).join(', ');
  function taskCard(c, G) { // top of the right column: the level's goal, wrapped
    const x = 1190, w = 150, y0 = 122;
    c.font = FONT(21, '700');
    const lines = []; for (const g of goalLines(G)) { let cur = ''; for (const wd of g.split(' ')) { const tst = cur ? cur + ' ' + wd : wd; if (c.measureText(tst).width > w - 18 && cur) { lines.push(cur); cur = wd; } else cur = tst; } lines.push(cur); }
    const h = 42 + lines.length * 26;
    c.fillStyle = 'rgba(43,26,18,.4)'; rr(c, x - w / 2, y0 + 5, w, h, 20); c.fill();
    c.fillStyle = '#E9F4D8'; rr(c, x - w / 2, y0, w, h, 20); c.fill(); c.lineWidth = 3.5; c.strokeStyle = PAL.ink; c.stroke();
    txt(c, S.t('task'), x, y0 + 19, 19, '#4E7A2A');
    lines.forEach((ln, k) => txt(c, ln, x, y0 + 46 + k * 26, 21, PAL.navy));
    return y0 + h;
  }
  function banner(c, G) {
    const b = G.banner, k = b.t < 0.3 ? b.t / 0.3 : b.t > b.dur - 0.3 ? (b.dur - b.t) / 0.3 : 1;
    if (k <= 0 || G.demo) return;
    const tip = TIPS[G.li] ? S.t(TIPS[G.li]) : '', w = 700, h = tip ? 214 : 160, x = 640, y = 390;
    c.save(); c.globalAlpha = clamp01(k); c.translate(x, y); const sc = 0.9 + 0.1 * easeOut(clamp01(k)); c.scale(sc, sc);
    c.fillStyle = 'rgba(19,41,75,.5)'; rr(c, -w / 2, -h / 2 + 8, w, h, 30); c.fill();
    c.fillStyle = PAL.cream; rr(c, -w / 2, -h / 2, w, h, 30); c.fill(); c.lineWidth = 5; c.strokeStyle = PAL.ink; c.stroke();
    c.lineWidth = 2.5; c.strokeStyle = PAL.goldD; rr(c, -w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 22); c.stroke();
    txt(c, S.t('level') + ' ' + S.num(G.li + 1) + ' – ' + S.t('names')[G.li], 0, -h / 2 + 46, 36, PAL.navy);
    txt(c, goalLine(G), 0, -h / 2 + 98, 28, PAL.goldD);
    if (tip) { c.font = FONT(23, '600'); wrap(c, tip, 0, -h / 2 + 146, w - 80, 30, PAL.ink); }
    c.restore();
  }
  function wrap(c, s, x, y, maxW, lh, col) {
    const words = s.split(' '), lines = []; let cur = '';
    for (const wd of words) { const tst = cur ? cur + ' ' + wd : wd; if (c.measureText(tst).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = tst; }
    if (cur) lines.push(cur);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.direction = S.lang() === 'ar' ? 'rtl' : 'ltr';
    lines.forEach((ln, k) => c.fillText(ln, x, y + k * lh));
  }

  /* ------------------------------------------------------------------ draw */
  let lastDraw = 0;
  function draw(c) {
    const G = S.G, L = G.L;
    if (S.state === 'win' && G.won) { const dt = Math.min(0.05, S.time - lastDraw); if (dt > 0) update(dt); }
    lastDraw = S.time;
    layout(L);
    const t = G.clock, T = LAY.T;
    c.drawImage(buildBg(G), 0, 0, 1280, 720);
    for (const f of L.fields) drawField(c, G, f, t);
    const lifted = [];
    for (let i = 0; i < L.n; i++) if (L.kind[i] === CANAL) { if (G.tw[i]) lifted.push(i); else drawCanal(c, G, i, t); }
    for (const i of lifted) drawCanal(c, G, i, t);
    for (const s of L.sources) drawSaqiya(c, G, s, t);
    for (const v of L.levers) drawLever(c, G, v, t);
    drawLeaks(c, G, t);
    if (G.won && t - G.glowT < 2) { // a glint runs along the watered canals from the saqiya
      const order = G.fl.D.order;
      for (let k = 0; k < order.length; k++) { const d = (t - G.glowT) * 14 - k * 0.6; if (d < 0 || d > 3) continue; const i = order[k] >> 1; c.fillStyle = `rgba(255,250,210,${0.32 * Math.sin(d / 3 * Math.PI)})`; rr(c, cx(i) - T * 0.46, cy(i) - T * 0.46, T * 0.92, T * 0.92, T * 0.16); c.fill(); }
    }
    if (G.hint && !G.solved) ghost(c, G, G.hint, t);
    if (G.handCell >= 0 && !G.demo && S.state === 'play' && G.banner.t > G.banner.dur - 0.3) hand(c, cx(G.handCell), cy(G.handCell), t, T);
    if (G.cursor >= 0 && !G.demo) { c.setLineDash([10, 8]); c.lineDashOffset = -t * 30; c.strokeStyle = '#FFF6E4'; c.lineWidth = 4; rr(c, cx(G.cursor) - T / 2 + 4, cy(G.cursor) - T / 2 + 4, T - 8, T - 8, 14); c.stroke(); c.setLineDash([]); }
    for (const p of G.parts) {
      const a = 1 - p.t / p.life; c.globalAlpha = a;
      if (p.k === 2) star(c, p.x, p.y, p.r * (0.5 + a * 0.5), p.col);
      else { c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.28); c.fill(); }
    }
    c.globalAlpha = 1;
    // slow cloud shadows drift over the farm
    const cs = sprites() && cloud;
    if (cs) for (let k = 0; k < 3; k++) { const xx = ((S.time * (S.REDUCED ? 5 : 12) + k * 640) % 2000) - 480, yy = 90 + k * 210 + Math.sin(k * 2.1) * 40; c.globalAlpha = 0.14; c.drawImage(cs, xx, yy, 520, 300); }
    c.globalAlpha = 1;
    for (const b of G.birds) bird(c, b, t);
    if (G.demo) return;
    for (const b of BTN) button(c, b, G, t);
    panel(c, G, t, taskCard(c, G));
    banner(c, G);
  }

  /* ------------------------------------------------------------------ shell */
  S = MINI({
    id: 'garden', TXT, levels: LEVELS, keys: [5, 7, 0, 2], edge: '#46602A',
    start, update, draw, resize: k => { scaleNow = k; },
    hud: G => ({ score: G.moves, lives: 0, prog: G.L.fields.reduce((a, f) => a + (G.grow[f] > 0.05 ? 1 : 0), 0) / G.L.fields.length, extra: '' })
  });
  S.loadImgs(['garden_bg', 'garden_rock', 'garden_house', 'garden_threshing', 'garden_ox', 'garden_egret', 'garden_hand',
    ...['cotton', 'sorghum', 'beans', 'palm'].flatMap(c => [0, 1, 2, 3].map(k => 'garden_' + c + '_' + k))], () => { bgKey = ''; });
  S.boot();
  window.__garden = {
    S, CORE, LEVELS, get G() { return S.G; }, step: dt => S.step(dt), tap, undo, restart, hint,
    /** board point -> client (CSS px) point, for a bot that taps through the real pointer handler */
    toClient(bx, by) { const r = cvs.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), k = Math.min(cvs.width / 1280, cvs.height / 720), ox = (cvs.width - 1280 * k) / 2, oy = (cvs.height - 720 * k) / 2; return { x: r.left + (bx * k + ox) / d, y: r.top + (by * k + oy) / d }; },
    cellCenter: i => ({ x: cx(i), y: cy(i) }), BTN,
    /** the taps that lead from the current state to the level's stored solution */
    plan() { const G = S.G, L = G.L, probe = { L, rot: Uint8Array.from(G.rot), lev: Uint8Array.from(G.lev) }, out = []; let i; while ((i = nextWrong(probe, L.sol, L.solLev)) >= 0 && out.length < 500) { out.push(i); if (L.kind[i] === CANAL) probe.rot[i] = (probe.rot[i] + 1) & 3; else probe.lev[L.lever[i]] ^= 1; } return out; },
    hash() { const G = S.G; return Array.from(G.rot).join('') + '|' + Array.from(G.lev).join('') + '|' + G.moves; }
  };
})();
