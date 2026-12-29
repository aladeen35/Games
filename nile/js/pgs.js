/* pgs.js: Google Play Games Services for Nile Adventure (the Android app only).
   All ids live here. Everything is a no-op without window.AndroidPGS, so the web build is unchanged.

   Children play this app too (mixed audience), so per Google's Families policy and API Services
   User Data Policy Play Games is an optional extra behind a neutral age screen:
   - nothing touches Play Games until the player opens the leaderboard or achievements and the
     age screen (year of birth, no hint at the cut-off) says 13 or older;
   - under 13: the two buttons disappear and Play Games is never started on this device;
   - the game is fully playable without signing in, and sign-in is only ever asked for when the
     player taps one of those two buttons, never during play.

   Score for the «أعلى نقاط» leaderboard: the journey score over all twelve games (see total()).
   It only grows, so every finished round can submit it. */
window.PGS = (function () {
  'use strict';
  var A = window.AndroidPGS || null;
  var IDS = {
    board: 'CgkI4ISY-rgUEAIQAA',          // أعلى نقاط
    first: 'CgkI4ISY-rgUEAIQAQ',          // بداية الرحلة: the first finished round
    banks: 'CgkI4ISY-rgUEAIQAg',          // على ضفاف النيل
    explorer: 'CgkI4ISY-rgUEAIQAw',       // مستكشف النيل
    captain: 'CgkI4ISY-rgUEAIQBA',        // قبطان النيل
    legend: 'CgkI4ISY-rgUEAIQBQ'          // أسطورة النيل
  };
  // journey-score thresholds (also listed in nile/README.md and the release notes)
  var STEPS = [['banks', 3000], ['explorer', 15000], ['captain', 40000], ['legend', 80000]];
  var AGE = 'nile.pgs.age';               // 'adult' | 'child'

  function read(k) { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } }
  /** The journey score: the same yardstick for every game, so no single game dominates.
      A cleared level is worth 100 plus 100 per star (at most 400). Beads saves no stars: 300 per level.
      Atbara Train story: 250 per chapter reached, 1000 for finishing it. Souq: 400 once finished.
      With everything cleared on three stars this is about 93,000. */
  function total() {
    var n = 0, lv = function (stars) { return 100 + 100 * Math.max(0, Math.min(3, stars || 0)); };
    var nile = read('nile.progress'), cl = nile.cleared || {}, nb = nile.best || {};
    for (var id in cl) if (cl[id]) n += lv(nb[id] && nb[id].stars);
    var bd = read('nile.beads').best || {};
    for (var k in bd) if (bd[k] > 0) n += 300;
    var tr = read('nile.train'); n += (tr.reached || 0) * 250 + (tr.storyDone ? 1000 : 0);
    if (read('nile.souq').done) n += 400;
    ['bricks', 'caravan', 'tea', 'garden', 'felucca', 'henna', 'palms', 'letters'].forEach(function (g) {
      var m = read('nile.' + g), best = m.best || [], st = m.stars || [];
      for (var x = 0; x < best.length; x++) if (best[x] > 0 || st[x] > 0) n += lv(st[x]);
    });
    return Math.max(0, Math.round(n));
  }
  function on() { return !!A && localStorage.getItem(AGE) === 'adult'; }

  /** Call when a round ends (won or lost): submits the journey score and unlocks earned achievements. */
  function roundEnd() {
    if (!on()) return;
    try {
      var n = total();
      A.submitScore(IDS.board, n);
      A.unlock(IDS.first);
      STEPS.forEach(function (s) { if (n >= s[1]) A.unlock(IDS[s[0]]); });
    } catch (e) { }
  }

  /* ------------------------------------------------ neutral age screen (asked once) */
  var lang = function () { return (localStorage.getItem('nile.lang') || 'ar') === 'en' ? 'en' : 'ar'; };
  var TXT = {
    ar: { q: 'في أيّ سنة وُلدت؟', ok: 'متابعة', cancel: 'إلغاء', kids: 'لوحة الصدارة والإنجازات لأولياء الأمور والكبار. استمتع باللعب!', pick: 'اختر السنة' },
    en: { q: 'What year were you born?', ok: 'Continue', cancel: 'Cancel', kids: 'The leaderboard and achievements are for parents and grown-ups. Enjoy the games!', pick: 'Choose the year' }
  };
  function ageGate(done) {
    if (document.getElementById('pgsYear')) return;   // already open
    var t = TXT[lang()], y = new Date().getFullYear();
    var wrap = document.createElement('div');
    wrap.className = 'screen dim'; wrap.style.zIndex = 300;
    var opts = '<option value="">' + t.pick + '</option>';
    for (var i = y; i >= y - 100; i--) opts += '<option value="' + i + '">' + i + '</option>';
    wrap.innerHTML = '<div class="panel" style="gap:12px;align-items:center"><h2 style="margin:0">' + t.q + '</h2>' +
      '<select id="pgsYear" style="font:inherit;font-size:20px;min-height:48px;min-width:200px;border-radius:12px;border:3px solid #2B1A12;padding:4px 10px;direction:ltr">' + opts + '</select>' +
      '<div class="row"><button class="btn primary" id="pgsOk">' + t.ok + '</button><button class="btn" id="pgsNo">' + t.cancel + '</button></div></div>';
    document.body.appendChild(wrap);
    var close = function () { wrap.remove(); };
    wrap.querySelector('#pgsNo').onclick = close;
    wrap.querySelector('#pgsOk').onclick = function () {
      var v = +wrap.querySelector('#pgsYear').value; if (!v) return;
      var adult = (y - v) >= 14 || ((y - v) === 13 && new Date().getMonth() >= 6); // 13+ (unknown birthday: half way)
      localStorage.setItem(AGE, adult ? 'adult' : 'child');
      close(); refreshButtons();
      if (adult) { try { A.enable(); } catch (e) { } done(); }
      else toastKids(t.kids);
    };
  }
  function toastKids(msg) {
    var el = document.getElementById('toast');
    if (el) { el.textContent = msg; el.classList.remove('hidden'); setTimeout(function () { el.classList.add('hidden'); }, 2600); }
  }
  function gated(fn) {
    if (!A) return;
    var a = localStorage.getItem(AGE);
    if (a === 'child') return;
    if (a === 'adult') { try { fn(); } catch (e) { } return; }
    ageGate(fn);
  }
  function board() { gated(function () { A.showLeaderboard(IDS.board); }); }
  function achievements() { gated(function () { A.showAchievements(); }); }

  /** The two title-screen buttons exist only inside the Android app, and not for a child. */
  function refreshButtons() {
    var show = !!A && localStorage.getItem(AGE) !== 'child';
    var L = { btnBoard: lang() === 'en' ? 'Leaderboard' : 'لوحة الصدارة', btnAch: lang() === 'en' ? 'Achievements' : 'الإنجازات' };
    ['btnBoard', 'btnAch'].forEach(function (id) { var b = document.getElementById(id); if (b) { b.classList.toggle('hidden', !show); b.title = L[id]; b.setAttribute('aria-label', L[id]); } });
  }
  if (on()) { try { A.enable(); } catch (e) { } }   // a grown-up who opted in before: start (automatic sign-in)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refreshButtons); else refreshButtons();

  return { available: !!A, score: function () { roundEnd(); }, roundEnd: roundEnd, unlock: function (k) { if (on() && IDS[k]) try { A.unlock(IDS[k]); } catch (e) { } },
    board: board, achievements: achievements, total: total, IDS: IDS, STEPS: STEPS };
})();
