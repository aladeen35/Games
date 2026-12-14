// Plays chapter one end to end in one tab, then checks two tabs share a room (local transport).
import { createRequire } from "module";
const require = createRequire("/home/user/ameer-gift/package.json");
const { chromium } = require("playwright");
const URL = process.env.URL || "http://127.0.0.1:8777/";
const out = process.env.OUT || ".";
const b = await chromium.launch({ executablePath: process.env.PW_CHROME, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const errs = [];
async function open(name, room, look = 0) {
  const p = await ctx.newPage();
  p.on("pageerror", e => errs.push(name + " pageerror: " + e.message));
  p.on("console", m => { if (m.type() === "error") errs.push(name + " " + m.text()); });
  await p.goto(URL + "?q=low&net=local");
  await p.waitForSelector("body[data-ready='1']", { timeout: 240000 });
  await p.evaluate(() => localStorage.clear());
  await p.click("#profiles .add"); // a separate player on this shared browser profile
  await p.fill("#name", name);
  await p.click(`#looks button[data-i='${look}']`);
  if (room) { await p.fill("#code", room); await p.click("#joinForm button"); } else await p.click("#solo");
  await p.waitForFunction(() => window.__game?.player, null, { timeout: 120000 });
  await p.waitForTimeout(1500);
  return p;
}
// actions are refused while the character is busy, and the software GPU runs slowly: wait until it is free
const act = async p => { await p.waitForFunction(() => __game.player.workT <= 0, null, { timeout: 30000 }); await p.evaluate(() => __game.act()); await p.waitForTimeout(500); };
// close camera, three-quarter view from the front-right of the character
const shot = async (p, name, yaw = 0.9, wait = 0) => { await p.evaluate(y => { const P = __game.player; P.camYawT = P.camYaw = P.yaw + Math.PI - y; P.pitchT = P.pitch = 0.18; P.zoomT = P.zoom = 0.6; P.intro = 0; }, yaw); await p.waitForTimeout(wait || 1200); await p.screenshot({ path: out + "/" + name + ".png" }); };
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };

// --- two players in room TEST
const a = await open("أثير", "TEST", 0);
const c = await open("بشرى", "TEST", 5);
await a.waitForTimeout(3000);
const seen = await c.evaluate(() => __game.G.remotes.size), seenA = await a.evaluate(() => __game.G.remotes.size);
ok(seen === 1 && seenA === 1, `players see each other (${seenA}, ${seen})`);

const V = { grandma: [22.4, 13.2], well: [-16, 20], seed: [-8, 13] };
const step = p => p.evaluate(() => __game.G.step);
async function at(p, x, z, dz = 1.8) { await p.evaluate(([x, z]) => __game.tp(x, z), [x, z + dz]); await p.waitForTimeout(250); return p.evaluate(() => __game.near()); }
// A talks to grandma
ok((await at(a, ...V.grandma)) === "تحدّث", "talk button near grandma");
await a.evaluate(() => { __game.act(); __game.dlg(); });
await a.waitForTimeout(1500);
ok((await step(c)) === 1, "player 2 sees step 2 after player 1 talked");
// B collects dates
const dates = await c.evaluate(() => __game.items.filter(i => i.kind === "d").map(i => [i.pos.x, i.pos.z]));
for (const [x, z] of dates.slice(0, 6)) { await at(c, x, z, 0.9); await act(c); }
await c.waitForTimeout(1200);
ok((await step(a)) === 2, "six dates collected, shared");
ok((await c.evaluate(() => __game.G.inv.dates)) === 6, "dates in player 2 bag");
ok(await c.evaluate(() => __game.me.gear.basket.visible), "basket of dates shown in the hand");
await c.evaluate(() => __game.sendNow()); await a.waitForTimeout(800);
ok(await a.evaluate(() => [...__game.G.remotes.values()][0].av.gear.state.dates === 6), "the other player sees the basket");
await shot(c, "carry-dates");
await at(c, ...V.grandma); ok((await c.evaluate(() => __game.near())) === "أعطِ التمر", "give dates button");
await c.evaluate(() => { __game.act(); __game.dlg(); });
await c.waitForTimeout(1200);
ok((await step(a)) === 3, "dig step");
// both dig
await at(a, ...V.well, 2.2); await at(c, ...V.well, -2.2);
for (let i = 0; i < 6; i++) { await Promise.all([act(a), act(c)]); if (i === 2) { await a.evaluate(() => __game.act()); await a.waitForTimeout(150); ok(await a.evaluate(() => __game.me.gear.hoe.visible), "hoe in hand while digging"); await a.screenshot({ path: out + "/dig-hoe.png" }); } }
await a.waitForTimeout(1500);
ok((await step(c)) === 4, "well dug together (" + (await a.evaluate(() => JSON.stringify(__game.G.world.n.dig))) + ")");
await a.screenshot({ path: out + "/dug.png" });
// stones: A carries three at a time
const stones = await a.evaluate(() => __game.items.filter(i => i.kind === "s").map(i => [i.pos.x, i.pos.z]));
let k = 0;
for (let trip = 0; trip < 3; trip++) {
  for (let j = 0; j < 3 && k < stones.length; j++, k++) { await at(a, stones[k][0], stones[k][1], 0.9); await act(a); }
  await at(a, ...V.well, 2.2); ok((await a.evaluate(() => __game.near())) === "ضع الحجارة", "place stones button trip " + (trip + 1));
  if (trip === 0) { ok(await a.evaluate(() => __game.me.gear.stones.visible && __game.me.carryW === 1), "stones held in the arms"); await at(a, ...V.well, 3.4); await shot(a, "carry-stones", 1.2); await at(a, ...V.well, 2.2); }
  await act(a);
}
await a.waitForTimeout(1200);
ok((await step(c)) === 5, "rim built");
// water three times
for (let i = 0; i < 3; i++) {
  await at(c, ...V.well, -2.2); await act(c);
  if (i === 0) { await c.evaluate(() => { const P = __game.player; P.camYawT = P.camYaw = P.yaw + Math.PI - 0.7; P.pitchT = P.pitch = 0.25; P.zoomT = P.zoom = 1.1; }); await c.waitForTimeout(900); await c.screenshot({ path: out + "/well-pull.png" }); }
  await c.waitForFunction(() => __game.G.inv.water === 1, null, { timeout: 30000 });
  await at(c, ...V.seed, 1.4);
  if (i === 0) { ok(await c.evaluate(() => __game.me.gear.bucket?.visible && __game.me.gear.state.bucket === 2), "full bucket in the hand"); await at(c, ...V.seed, 3); await shot(c, "carry-water", 1.1); await at(c, ...V.seed, 1.4); }
  await act(c);
}
await c.waitForTimeout(1500);
ok((await step(a)) === 6, "chapter complete for both");
await at(a, -13, 24.5, 0); await a.evaluate(() => { const P = __game.player; P.camYawT = P.camYaw = 0.6; P.pitchT = 0.45; }); await a.waitForTimeout(2500);
await a.screenshot({ path: out + "/done.png" });
// a late joiner gets the progress from the others
const d = await open("ضيف", "TEST", 2);
await d.waitForTimeout(3500);
ok((await step(d)) === 6, "late joiner receives the finished chapter");
// reload keeps progress (local save)
await a.reload(); await a.waitForSelector("body[data-ready='1']"); await a.click("#profiles button[role=radio]:has-text('أثير')"); await a.fill("#code", "TEST"); await a.click("#joinForm button"); await a.waitForFunction(() => window.__game?.player); await a.waitForTimeout(1000);
ok((await step(a)) === 6, "progress kept after reload");
console.log(errs.length ? errs.join("\n") : "no page errors");
await b.close();
