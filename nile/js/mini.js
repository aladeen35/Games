/* Shared shell for the small arcade games (Deffufa Bricks, Camel Caravan):
   language, screens, level grid, saves, HUD, toast, letterboxed 1280x720 board,
   trauma screen shake, hit-stop and a fixed-step loop. Each game passes its own hooks. */
window.MINI = function (cfg) {
  const BW = 1280, BH = 720;
  const $ = id => document.getElementById(id);
  const cv = $('board'), ctx = cv.getContext('2d');
  const REDUCED = !!((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || localStorage.getItem('nile.calm') === '1');
  const COMMON = {
    ar: { play: 'العب', levels: 'المراحل', back: 'رجوع', toNile: 'مغامرة النيل', paused: 'استراحة', resume: 'متابعة', restart: 'إعادة المرحلة', menu: 'القائمة',
      next: 'المرحلة التالية', again: 'العب مجددًا', retry: 'حاول مجددًا', score: 'النقاط', best: 'الأفضل', level: 'المرحلة', locked: 'مقفلة', langBtn: 'English',
      soundOn: 'الصوت: يعمل', soundOff: 'الصوت: مغلق', rotate: 'أدِر الهاتف للوضع الأفقي', over: 'انتهت المحاولات', howTo: 'طريقة اللعب', close: 'إغلاق' },
    en: { play: 'Play', levels: 'Levels', back: 'Back', toNile: 'Nile Adventure', paused: 'Paused', resume: 'Resume', restart: 'Restart level', menu: 'Menu',
      next: 'Next level', again: 'Play again', retry: 'Try again', score: 'Score', best: 'Best', level: 'Level', locked: 'Locked', langBtn: 'العربية',
      soundOn: 'Sound: on', soundOff: 'Sound: off', rotate: 'Rotate your phone to landscape', over: 'Out of tries', howTo: 'How to play', close: 'Close' }
  };
  let lang = localStorage.getItem('nile.lang') || 'ar';
  const num = n => lang === 'ar' ? String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
  const t = (k, n) => { const v = cfg.TXT[lang][k] != null ? cfg.TXT[lang][k] : COMMON[lang][k]; return typeof v === 'string' ? v.replace('{n}', num(n)) : v; };
  const KEY = 'nile.' + cfg.id;
  const save = Object.assign({ open: 1, best: [], stars: [] }, JSON.parse(localStorage.getItem(KEY) || '{}'));
  const persist = () => localStorage.setItem(KEY, JSON.stringify(save));

  const S = { G: null, state: 'menu', time: 0, shake: 0, stopUntil: 0, lang: () => lang, t, num, BW, BH, REDUCED, save, $ };
  S.addShake = v => { S.shake = Math.max(S.shake, v); };
  S.hitStop = sec => { S.stopUntil = Math.max(S.stopUntil, performance.now() + sec * 1000); };
  let scale = 1, offX = 0, offY = 0, dpr = 1;
  S.toBoard = e => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) * dpr - offX) / scale, y: ((e.clientY - r.top) * dpr - offY) / scale }; };

  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    $('btnLang').textContent = t('langBtn'); $('btnSound').textContent = t(SND.enabled ? 'soundOn' : 'soundOff');
    document.title = t('title');
  }
  let toastT = null;
  S.toast = (s, ms) => { const el = $('toast'); el.textContent = s; el.classList.remove('hidden'); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; clearTimeout(toastT); toastT = setTimeout(() => el.classList.add('hidden'), ms || 1500); };
  const SCREENS = ['scrMenu', 'scrLevels', 'scrPause', 'scrWin', 'scrLose', 'scrHow'];
  function show(id) { SCREENS.forEach(s => $(s).classList.toggle('hidden', s !== id)); $('hud').classList.toggle('hidden', !(id == null || id === 'scrPause')); }

  let hudKey = '';
  function hud() {
    const G = S.G; if (!G) return;
    const h = cfg.hud(G);
    const k = [h.score, h.lives, Math.round(h.prog * 100), lang, G.li, h.extra || ''].join('|');
    if (k === hudKey) return; hudKey = k;
    $('hScore').textContent = num(h.score);
    $('hLevel').textContent = t('level') + ' ' + num(G.li + 1);
    $('hProg').style.width = Math.max(0, Math.min(100, h.prog * 100)) + '%';
    let l = ''; for (let i = 0; i < Math.max(3, h.lives); i++) l += `<span class="life${i < h.lives ? '' : ' off'}"></span>`;
    $('hLives').innerHTML = l;
    if ($('hExtra')) { $('hExtra').textContent = h.extra || ''; $('hExtra').parentNode.classList.toggle('hidden', !h.extra); }
  }
  function levelGrid() {
    let h = '';
    cfg.levels.forEach((L, i) => {
      const open = i < save.open, best = save.best[i], st = save.stars[i] || 0;
      h += `<button class="lvl${open ? '' : ' locked'}${best ? ' done' : ''}" data-i="${i}" ${open ? '' : 'disabled'}>
        <b>${num(i + 1)}</b><span>${t('names')[L.name]}</span><small>${open ? (best ? '★'.repeat(st) + '☆'.repeat(3 - st) : '') : t('locked')}</small></button>`;
    });
    $('lvlGrid').innerHTML = h;
    $('lvlGrid').querySelectorAll('.lvl:not(.locked)').forEach(b => b.onclick = () => play(+b.dataset.i));
  }
  function play(i) {
    SND.unlock(); S.shake = 0; S.stopUntil = 0;
    S.G = cfg.start(i, S); S.G.li = i; S.state = 'play'; show(null); hudKey = '';
    SND.key(cfg.keys[i % cfg.keys.length]); SND.tempo(1); SND.music(true);
  }
  S.play = play;
  function pause() { if (S.state !== 'play') return; S.state = 'pause'; show('scrPause'); SND.music(false); }
  function resume() { S.state = 'play'; show(null); SND.music(true); }
  /** Level cleared: score, stars 1..3. */
  S.win = (score, stars) => {
    const G = S.G; if (G.done) return; G.done = true;
    SND.play('win'); SND.music(false);
    save.best[G.li] = Math.max(save.best[G.li] || 0, score);
    save.stars[G.li] = Math.max(save.stars[G.li] || 0, stars);
    save.open = Math.max(save.open, Math.min(cfg.levels.length, G.li + 2)); persist(); if (window.PGS) PGS.roundEnd(); 
    setTimeout(() => {
      if (S.G !== G) return;
      S.state = 'win';
      $('wScore').textContent = num(score); $('wBest').textContent = num(save.best[G.li]);
      $('wStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      $('btnNext').classList.toggle('hidden', G.li >= cfg.levels.length - 1);
      show('scrWin');
    }, 1300);
  };
  /** Out of lives (or the level's own failure). */
  S.lose = (msg) => {
    const G = S.G; if (G.done) return; G.done = true; if (window.PGS) PGS.roundEnd(); 
    SND.play('over'); SND.music(false);
    setTimeout(() => {
      if (S.G !== G) return;
      S.state = 'lose';
      $('loseTitle').textContent = t('over'); $('loseMsg').textContent = msg || '';
      show('scrLose');
    }, 900);
  };

  $('btnPlay').onclick = () => play(Math.min(save.open, cfg.levels.length) - 1);
  $('btnLevels').onclick = () => { levelGrid(); S.state = 'levels'; show('scrLevels'); };
  $('btnLvlBack').onclick = () => { S.state = 'menu'; show('scrMenu'); };
  $('btnToNile').onclick = () => { location.href = 'index.html'; };
  $('btnLang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('nile.lang', lang); applyLang(); hudKey = ''; hud(); levelGrid(); };
  $('btnSound').onclick = () => { SND.toggle(); applyLang(); };
  $('btnPause').onclick = pause; $('btnResume').onclick = resume;
  $('btnRestart').onclick = () => play(S.G.li);
  $('btnMenu').onclick = () => { S.state = 'menu'; SND.music(false); show('scrMenu'); };
  $('btnNext').onclick = () => play(S.G.li + 1);
  $('btnAgain').onclick = () => play(S.G.li);
  $('btnWinMenu').onclick = () => { levelGrid(); S.state = 'levels'; show('scrLevels'); };
  $('btnRetry').onclick = () => play(S.G.li);
  $('btnLoseMenu').onclick = () => { S.state = 'menu'; show('scrMenu'); };
  let howFrom = 'menu';
  const openHow = () => { howFrom = S.state === 'pause' ? 'pause' : 'menu'; S.state = 'how'; show('scrHow'); };
  $('btnHow').onclick = openHow; $('btnHow2').onclick = openHow;
  $('btnHowClose').onclick = () => { if (howFrom === 'pause') { S.state = 'pause'; show('scrPause'); } else { S.state = 'menu'; show('scrMenu'); } };
  window.__androidBack = () => {
    if (S.state === 'play') { pause(); return 'ok'; }
    if (S.state === 'pause') { resume(); return 'ok'; }
    if (S.state === 'how') { $('btnHowClose').onclick(); return 'ok'; }
    if (S.state !== 'menu') { S.state = 'menu'; show('scrMenu'); return 'ok'; }
    location.href = 'index.html'; return 'ok';
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); SND.suspend(); } else SND.resume(); });
  addEventListener('keydown', e => { if (e.code === 'Escape' || e.code === 'KeyP') { if (S.state === 'play') pause(); else if (S.state === 'pause') resume(); } });

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
    scale = Math.min(cv.width / BW, cv.height / BH); offX = (cv.width - BW * scale) / 2; offY = (cv.height - BH * scale) / 2;
    if (cfg.resize) cfg.resize(scale);
  }
  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 120); });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; S.time += dt;
    if (S.G && (S.state === 'play' || (S.G.demo && (S.state === 'menu' || S.state === 'levels')))) {
      if (now >= S.stopUntil) { const n = Math.ceil(dt / (1 / 120)); for (let i = 0; i < n; i++) cfg.update(dt / n, S); }
      if (S.state === 'play') hud();
    }
    S.shake = Math.max(0, S.shake - dt);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = cfg.edge || '#2B1A12'; ctx.fillRect(0, 0, cv.width, cv.height);
    // trauma shake: squared, summed sines; gentler with reduced motion
    const tr = Math.min(1, S.shake * 1.6), sk = tr * tr * (REDUCED ? 3 : 10) * scale;
    const sx = sk ? sk * (Math.sin(S.time * 47) * 0.6 + Math.sin(S.time * 83) * 0.4) : 0, sy = sk ? sk * (Math.sin(S.time * 59 + 1) * 0.6 + Math.sin(S.time * 97) * 0.4) : 0;
    ctx.setTransform(scale, 0, 0, scale, offX + sx, offY + sy);
    if (S.G) cfg.draw(ctx, S);
    requestAnimationFrame(frame);
  }
  S.boot = () => {
    applyLang(); resize();
    S.G = cfg.start(0, S); S.G.li = 0; S.G.demo = true;
    requestAnimationFrame(frame);
  };
  S.step = dt => cfg.update(dt, S);
  /** painted art from img/mini/<name>.webp; drawing code falls back to its own shapes until it arrives */
  S.IMG = {};
  S.loadImgs = (names, done) => {
    let left = names.length;
    for (const n of names) { const im = new Image(); im.onload = () => { S.IMG[n] = im; if (--left === 0 && done) done(); }; im.onerror = () => { if (--left === 0 && done) done(); }; im.src = 'img/mini/' + n + '.webp'; }
  };
  return S;
};
