// Renders the character portraits for the start screen: assets/looks/<id>.webp
// Usage: serve the oasis folder on URL (default http://127.0.0.1:8777/), then `node tools/make-looks.mjs`.
// Needs Playwright (PW_REQUIRE: a package.json path that can resolve it) and optionally PW_CHROME.
import { createRequire } from "module";
import { writeFileSync, mkdirSync } from "fs";
const require = createRequire(process.env.PW_REQUIRE || import.meta.url);
const { chromium } = require("playwright");
const URL = process.env.URL || "http://127.0.0.1:8777/";
const IDS = ["m-sudan-jalabiya", "m-thobe-shemagh", "f-hijab-white", "f-sudan-toub-teal", "b-blue", "g-hijab-green"];
const b = await chromium.launch({ executablePath: process.env.PW_CHROME, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage();
p.on("pageerror", e => console.error(e.message));
await p.goto(URL + "tools/looks.html?ids=" + IDS.join(","));
await p.waitForSelector("body[data-done='1']", { timeout: 180000 });
const looks = await p.evaluate(() => window.__looks);
const dir = new URL_("assets/looks/");
mkdirSync(dir, { recursive: true });
for (const [id, d] of Object.entries(looks)) { const buf = Buffer.from(d.split(",")[1], "base64"); writeFileSync(new URL_(id + ".webp", dir), buf); console.log(id, buf.length); }
await b.close();
function URL_(path, base = new globalThis.URL("../", import.meta.url)) { return new globalThis.URL(path, base); }
