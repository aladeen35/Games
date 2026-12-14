// Plays chapter two (hut and fire) in one tab, starting from a finished chapter one, with close-up screenshots.
import { createRequire } from "module";
const require = createRequire(process.env.PW_REQUIRE || "/home/user/ameer-gift/package.json");
const { chromium } = require("playwright");
const URL = process.env.URL || "http://127.0.0.1:8777/";
const out = process.env.OUT || ".";
const b = await chromium.launch({ executablePath: process.env.PW_CHROME, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const errs = [];
p.on("pageerror", e => errs.push("pageerror: " + e.message));
p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
await p.goto(URL + "?q=low");
await p.waitForSelector("body[data-ready='1']", { timeout: 240000 });
await p.evaluate(() => localStorage.clear());
await p.screenshot({ path: out + "/c2-start.png" });
await p.fill("#name", "بشرى"); await p.click("#looks button[data-i='5']"); await p.click("#solo");
await p.waitForFunction(() => window.__game?.player, null, { timeout: 120000 });
// chapter one already done
await p.evaluate(() => { const G = __game.G; G.world.n = { talk: { x: 1 }, gave: { x: 1 }, dig: { x: 12 }, stone: { x: 8 }, water: { x: 3 } }; for (let i = 0; i < 6; i++) G.world.got["d" + i] = 1; __game.apply(); });
const step = () => p.evaluate(() => __game.G.steps ?? __game.G.step);
const at = async (x, z, dz = 1.8, dx = 0) => { await p.evaluate(([x, z]) => __game.tp(x, z), [x + dx, z + dz]); await p.waitForTimeout(250); return p.evaluate(() => __game.near()); };
const act = async () => { await p.waitForFunction(() => __game.player.workT <= 0, null, { timeout: 30000 }); const l = await p.evaluate(() => __game.act()); await p.waitForTimeout(450); return l; };
const shot = async (name, yaw = 0.9, zoom = 0.6, pitch = 0.18) => { await p.evaluate(([y, z, pi]) => { const P = __game.player; P.camYawT = P.camYaw = P.yaw + Math.PI - y; P.pitchT = P.pitch = pi; P.zoomT = P.zoom = z; P.intro = 0; }, [yaw, zoom, pitch]); await p.waitForTimeout(1300); await p.screenshot({ path: out + "/" + name + ".png" }); };
// stand where asked and look at a point, camera behind the character
const view = async (name, x, z, tx, tz, zoom = 1.6, pitch = 0.32) => { await p.evaluate(([x, z, tx, tz, zoom, pitch]) => { __game.tp(x, z); const P = __game.player; P.yaw = Math.atan2(tx - x, tz - z); P.camYawT = P.camYaw = P.yaw + Math.PI + 0.35; P.pitchT = P.pitch = pitch; P.zoomT = P.zoom = zoom; P.intro = 0; }, [x, z, tx, tz, zoom, pitch]); await p.waitForTimeout(1500); await p.screenshot({ path: out + "/" + name + ".png" }); };
const V = await p.evaluate(() => JSON.parse(JSON.stringify(__game.V)));
ok((await step()) === 6, "chapter two starts at step 7");
ok(await p.evaluate(() => document.querySelector("#qChap").textContent.includes("الثاني")), "chapter label");
await at(V.grandma.x, V.grandma.z); await p.evaluate(() => { __game.act(); __game.dlg(); }); await p.waitForTimeout(600);
ok((await step()) === 7, "talked: bricks step");
await view("c2-site", V.build.x - 3, V.build.z + 6.5, V.build.x, V.build.z);
const pile = [V.build.x + 3.6, V.build.z + 1.6];
for (let trip = 0; trip < 3; trip++) {
  for (let i = 0; i < 4; i++) { await at(pile[0], pile[1], 1.2); await act(); }
  if (trip === 0) { ok(await p.evaluate(() => __game.G.inv.bricks === 4 && __game.me.gear.bricks.visible), "four bricks held"); await shot("c2-bricks"); }
  const l = await at(V.build.x, V.build.z, 3.3); ok(l === "ضع الطوب في الجدار", "place bricks button " + (trip + 1)); await act();
  if (trip === 1) await view("c2-wall", V.build.x - 3, V.build.z + 6.5, V.build.x, V.build.z);
}
ok((await step()) === 8, "wall built: straw step");
for (let i = 0; i < 6; i++) {
  ok((await at(V.straw.x, V.straw.z, 1.8)) === "احمل حزمة قش", "straw pick " + (i + 1)); await act();
  if (i === 0) { ok(await p.evaluate(() => __game.me.gear.straw.visible), "straw on the head"); await shot("c2-straw", 0.8); }
  await at(V.build.x, V.build.z, 3.3); await act();
  if (i === 2) await view("c2-roof-half", V.build.x - 3, V.build.z + 6.5, V.build.x, V.build.z);
}
ok((await step()) === 9, "roof done: wood step");
await view("c2-hut", V.build.x - 3, V.build.z + 6.5, V.build.x, V.build.z);
await view("c2-fire-out", V.fire.x - 3.5, V.fire.z + 1, V.fire.x, V.fire.z, 1.1);
const sticks = await p.evaluate(() => __game.items.filter(i => i.kind === "w").map(i => [i.pos.x, i.pos.z]));
ok(sticks.length >= 6, "firewood in the world (" + sticks.length + ")");
for (let trip = 0; trip < 2; trip++) {
  for (let j = 0; j < 3; j++) { const [x, z] = sticks[trip * 3 + j]; await at(x, z, 0.9); await act(); }
  if (trip === 0) { ok(await p.evaluate(() => __game.me.gear.sticks.visible), "firewood held"); await shot("c2-wood"); }
  ok((await at(V.fire.x, V.fire.z, 2.2)) === "ضع الحطب في النار", "feed fire " + (trip + 1)); await act();
}
ok((await step()) === 10, "fire lit: pour step");
await at(V.well.x, V.well.z, -2.2); await act(); await p.waitForFunction(() => __game.G.inv.water === 1, null, { timeout: 30000 });
ok((await at(V.fire.x, V.fire.z, 2.2)) === "اسكب الماء في القدر", "pour button"); await act();
ok((await step()) === 11, "stir step");
for (let i = 0; i < 8; i++) { await act(); if (i === 3) { await p.waitForTimeout(80); await p.evaluate(() => __game.act()); await shot("c2-stir", 1.0, 0.8, 0.25); } }
await p.waitForTimeout(800);
ok((await step()) === 12, "porridge cooked: serve step");
ok((await at(V.fire.x, V.fire.z, 2.2)) === "اغرف العصيدة", "ladle button"); await act();
ok(await p.evaluate(() => __game.me.gear.bowl.visible), "bowl held"); await shot("c2-bowl");
ok((await at(V.grandma.x, V.grandma.z)) === "قدّم العصيدة", "serve button"); await p.evaluate(() => { __game.act(); __game.dlg(); }); await p.waitForTimeout(800);
ok((await step()) === 13, "chapter two complete");
await p.screenshot({ path: out + "/c2-done.png" });
console.log(errs.length ? errs.join("\n") : "no page errors");
await b.close();
