// Two players on one device keep separate progress; "start over" resets only the current one.
import { createRequire } from "module";
const require = createRequire(process.env.PW_REQUIRE || "/home/user/ameer-gift/package.json");
const { chromium } = require("playwright");
const URL = process.env.URL || "http://127.0.0.1:8777/";
const out = process.env.OUT || ".";
const b = await chromium.launch({ executablePath: process.env.PW_CHROME, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const errs = []; p.on("pageerror", e => errs.push(e.message));
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const ready = () => p.waitForSelector("body[data-ready='1']", { timeout: 240000 });
const play = async () => { await p.click("#solo"); await p.waitForFunction(() => window.__game?.player, null, { timeout: 120000 }); await p.waitForTimeout(800); };
const step = () => p.evaluate(() => __game.G.step);
const menu = async id => { await p.click("#menuBtn"); await p.waitForTimeout(300); await Promise.all([p.waitForEvent("load", { timeout: 120000 }), p.click(id)]); };
const talk = async () => { await p.evaluate(() => { const V = __game.V; __game.tp(V.grandma.x, V.grandma.z + 1.8); }); await p.waitForTimeout(300); await p.evaluate(() => { __game.act(); __game.dlg(); }); await p.waitForTimeout(500); };
await p.goto(URL + "?q=low"); await ready(); await p.evaluate(() => localStorage.clear()); await p.reload(); await ready();
// player 1 talks to grandma (step 1)
await p.fill("#name", "أثير"); await p.click("#looks button[data-i='0']"); await play(); await talk();
ok((await step()) === 1, "player 1 reached step 2");
await menu("#leave"); await ready();
ok(await p.evaluate(() => document.querySelectorAll("#profiles button[role=radio]").length) === 1, "one player card");
// player 2: new, starts at the beginning
await p.click("#profiles .add"); await p.fill("#name", "بشرى"); await p.click("#looks button[data-i='5']"); await play();
ok((await step()) === 0, "new player starts from the beginning");
await menu("#leave"); await ready();
ok(await p.evaluate(() => document.querySelectorAll("#profiles button[role=radio]").length) === 2, "two player cards");
await p.screenshot({ path: out + "/profiles.png" });
// back to player 1: progress kept
await p.click("#profiles button[role=radio]:first-child");
ok((await p.inputValue("#name")) === "أثير", "player 1 name restored");
await play(); ok((await step()) === 1, "player 1 progress kept");
// start over: first tap arms, second confirms
await p.click("#menuBtn"); await p.waitForTimeout(300); await p.screenshot({ path: out + "/menu.png" }); await p.click("#reset");
ok((await p.textContent("#reset")).includes("للتأكيد"), "reset asks to confirm");
await Promise.all([p.waitForEvent("load", { timeout: 120000 }), p.click("#reset")]); await ready();
await p.click("#profiles button[role=radio]:first-child"); await play();
ok((await step()) === 0, "player 1 back at the start");
await menu("#leave"); await ready();
await p.click("#profiles button[role=radio]:nth-child(2)"); ok((await p.inputValue("#name")) === "بشرى", "player 2 still there");
console.log(errs.join("\n") || "no page errors");
await b.close();
