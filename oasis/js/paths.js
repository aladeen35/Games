// File locations. On GitHub Pages every file is served from the repo. On a Claude artifact page, file types it
// cannot serve (.glb) are uploaded as assets, and assets/blobs.json maps their repo paths to asset URLs.
let MAP = {};
export async function loadPaths() {
  try { const r = await fetch("assets/blobs.json"); if (r.ok) MAP = await r.json(); } catch { MAP = {}; }
}
export const url = path => MAP[path] || path;
