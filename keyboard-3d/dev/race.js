import { Stage } from '../src/gfx/stage.js';
const q = new URLSearchParams(location.search); const w = q.get('w') || 'nile'; const at = +(q.get('at') || 14);
await Promise.all(['700 40px "Readex Pro"', '40px Lalezar'].map((f) => document.fonts.load(f, 'ابت')));
const s = new Stage({ quality: q.get('q') || 'high' }); document.body.style.cssText = 'margin:0;height:100vh'; s.mount(document.body);
const text = [...'الجمل ما بشوف عوجة رقبتو، والبيتو من قزاز ما بحدف الناس بالحجار. القلم ما بزيل بلم'];
if (q.get('mode') === 'show') s.showroom({ character: q.get('id') || 'abujinan', world: w }); else if (q.get('mode') === 'podium') s.podium({ character: q.get('id') || 'jinan', won: q.get('won') !== '0', world: w });
else { const ids = (q.get('ids') || 'abujinan,bitalnil,alhaj,jinan').split(','); const cols = ['#EFC477', '#5BD6A7', '#E58A74', '#8CC4EE', '#C9A7F2', '#F2A7C8', '#A7E0F2', '#F2D7A7']; s.race({ world: w, chars: text, racers: ids.map((c, i) => ({ character: c, color: cols[i] })) }); }
const T = +(q.get('t') || 5); if (q.get('nitro')) s.nitro(9); if (q.get('ice')) s.freeze(9); if (q.get('shield')) s.setShield(true);
for (let t = 0; t < T; t += 1 / 30) { const p = Math.max(0, at - (T - t) * 4.5); if (s.mode === 'race') { s.setView(s.actors.map((_, i) => ({ chars: Math.max(0, p + [0, 1.8, -1.6, 3.4, -3, 5, 2, -5][i]), started: true })), { typed: Math.floor(p + 0.3), hasError: false }); } if (T - t < 0.4) s.step(1 / 30); else { const r = s.renderer.render; s.renderer.render = () => {}; s.step(1 / 30); s.renderer.render = r; } }
window.info = s.renderer.info.render; document.title = 'ready';
