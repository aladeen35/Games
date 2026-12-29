/* Google Play Games Services: leaderboard + achievements (Android app only).
   The native side exposes window.AndroidPGS (MainActivity.PgsBridge). On the web, or if the
   bridge is missing, everything here is a silent no-op and the buttons stay hidden. */
(function(){
  const LEADERBOARD = 'CgkI4smv7JwOEAIQAA';                 // أعلى نقاط
  const ACH = {
    first : 'CgkI4smv7JwOEAIQAQ',                            // أول لعبة: finish 1 game
    win1  : 'CgkI4smv7JwOEAIQAg',                            // فائز الحارة: first win
    win10 : 'CgkI4smv7JwOEAIQAw',                            // نجم الحارة: 10 wins
    games5: 'CgkI4smv7JwOEAIQBA',                            // بطل الألعاب الشعبية: wins in 5 different games
    pts1k : 'CgkI4smv7JwOEAIQBQ',                            // أسطورة أبو جنان: 1000 points
  };
  const PTS_PLAY = 10, PTS_WIN = 20;                         // finished game +10, win +20 more
  /* Native side: Capacitor plugin "PlayGames" (android/.../PlayGamesPlugin.java). All calls are async and never throw. */
  const C = window.Capacitor;
  const N = C && C.isNativePlatform && C.isNativePlatform() && C.isPluginAvailable && C.isPluginAvailable('PlayGames') ? C.Plugins.PlayGames : null;
  const call = (f, a) => { try{ return N ? Promise.resolve(N[f](a||{})).catch(()=>({})) : Promise.resolve({}); }catch(e){ return Promise.resolve({}); } };
  let authed = false;
  const KEY = 'aj_pgs';
  let S; try{ S = JSON.parse(localStorage.getItem(KEY)) || null; }catch(e){ S = null; }
  S = Object.assign({pts:0, plays:0, wins:0, games:{}}, S || {});
  const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} };

  function earned(){
    const out = [];
    if(S.plays>=1) out.push(ACH.first);
    if(S.wins>=1) out.push(ACH.win1);
    if(S.wins>=10) out.push(ACH.win10);
    if(Object.keys(S.games).length>=5) out.push(ACH.games5);
    if(S.pts>=1000) out.push(ACH.pts1k);
    return out;
  }
  /* Unlock is idempotent, so resending everything earned also covers rounds played signed out. */
  function sync(){ if(!N || !authed) return; if(S.pts>0) call('submitScore', {id:LEADERBOARD, score:S.pts}); earned().forEach(id=>call('unlock', {id})); }
  function paint(){
    const p = document.getElementById('pgsPts'), a = document.getElementById('pgsAchSub');
    if(p) p.textContent = S.pts.toLocaleString('ar-EG')+' نقطة';
    if(a) a.textContent = earned().length.toLocaleString('ar-EG')+' من ٥';
  }

  /* celebrate(won) is the one end-of-game hook every game calls (play.js, table.js, more.js). */
  if(typeof celebrate==='function'){
    const orig = celebrate;
    celebrate = function(won){
      try{
        let kind = 'own'; try{ kind = gameKind(); }catch(e){}
        const realWin = !!won && kind!=='local';               // pass-and-play on one phone: played, not won (same rule as the app's stats)
        S.plays++; S.pts += PTS_PLAY;
        if(realWin){ S.wins++; S.pts += PTS_WIN; if(typeof currentGame==='string' && currentGame) S.games[currentGame] = 1; }
        save(); paint(); sync();
      }catch(e){}
      return orig.apply(this, arguments);
    };
  }

  window.PGS = {state:()=>Object.assign({}, S), sync};
  if(!N) return;
  /* Opening the board or achievements while signed out asks Google to sign in first (only on tap, never during play). */
  const open = what => (authed ? Promise.resolve({value:true}) : call('signIn')).then(r => {
    if(r && r.value){ authed = true; sync(); return call(what, what==='showLeaderboard' ? {id:LEADERBOARD} : {}); }
    try{ toast('تعذّر الدخول إلى Play Games الآن، جرّب لاحقاً'); }catch(e){}
  });
  const show = (id, fn) => { const b = document.getElementById(id); if(!b) return; b.hidden = false; b.onclick = fn; };
  show('pgsBoard', () => open('showLeaderboard'));
  show('pgsAch',   () => open('showAchievements'));
  paint();
  /* Play Games v2 signs in automatically at launch; read the result a little later. */
  const check = () => call('isAuthenticated').then(r => { authed = !!(r && r.value); sync(); });
  setTimeout(check, 2500);
  document.addEventListener('visibilitychange', () => { if(!document.hidden) check(); });
})();
