# رحلة الواحة — Oasis Journey (chapters one and two)

A 3D open-world family game in Arabic: walk through a desert oasis, help Grandma Halima, collect dates, dig a well
together, build its stone rim and water a young palm. Chapter two: build a mud-brick hut and thatch its roof,
gather firewood, cook porridge (عصيدة) over the fire and serve it to Grandma. Up to four players share one room by a 4-letter code.

- Play: open `index.html` from any static host (no build step). Quality: `?q=low|medium|high` or the in-game menu.
- Online play: on a Claude artifact page it uses the page's live room; elsewhere `BroadcastChannel` links tabs of
  one browser (testing). A Firebase Realtime Database transport can be added in `js/net.js` behind the same calls.
- Shared progress merges like a set (no host): players can join, leave and rejoin; each browser also saves locally.

## Files
`js/world.js` terrain, palms, huts, well · `js/avatars.js` characters · `js/gear.js` what characters hold (date
basket, stones, bucket, hoe; sent to other players as `c` in the presence state) · `js/player.js` controls and camera ·
`js/quests.js` world state and quest chain · `js/net.js` online rooms · `js/main.js` boot, HUD, loop ·
`tools/` one-off asset preparation (`make-looks.mjs` renders the start-screen portraits `assets/looks/*.webp`) · `tests/` Playwright checks (`smoke.mjs`, `play.mjs`: full chapter with two
players, a late joiner and a reload; `chapter2.mjs`: the hut and the cooking).

## Artifact page
Artifact pages cannot serve `.glb`; the models are uploaded as page assets and `assets/blobs.json` (published
version only) maps repo paths to their asset URLs. In the repo that file is `{}`.
