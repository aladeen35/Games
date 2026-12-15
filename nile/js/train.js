/* Atbara Train (قطار عطبرة): a three-lane runner seen from behind the hero.
   Original game for the Nile Adventure app. World units are metres: x across the lanes,
   y up, z forward along the line. Art is optional: any image found under img/train/
   replaces the drawn placeholder of the same name. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);

  /* ============================================================ text */
  const CH_AR = ['محطة عطبرة', 'طريق الورش', 'جسر النيل', 'السكة الصحراوية', 'النفق القديم', 'مصنع القاطرات', 'مطاردة قاطرة الضباب', 'قلب السكة'];
  const CH_EN = ['Atbara Station', 'Workshops Road', 'The Nile Bridge', 'The Desert Line', 'The Old Tunnel', 'Locomotive Factory', 'Fog Locomotive Chase', 'The Rail Heart'];
  const TXT = {
    ar: {
      title: 'قطار عطبرة', toNile: 'الألعاب', rotate: 'أدِر الهاتف للوضع الأفقي', m: 'م',
      mStory: 'القصة', mEndless: 'بلا نهاية', mDaily: 'تحدي اليوم',
      storyInfo: 'الفصل {n} من ٨', storyDone: 'أنقذتَ عطبرة! العب الفصول من جديد', endlessInfo: 'رقمك: {n} م', dailyInfo: 'المسار نفسه للجميع اليوم · أفضل نتيجة {n}',
      equip: 'القدرة المجهزة:', shop: 'الورشة', missions: 'المهام', codex: 'الموسوعة', help: 'طريقة اللعب',
      stations: 'المحطات', stationsNote: 'تفتح المحطة حين تصلها، وتبدأ منها بعد تشغيلها بتروس القلب', back: 'رجوع',
      upgrades: 'الترقيات', outfits: 'الأزياء', level: 'المستوى', max: 'الأقصى', buy: 'شراء', wear: 'ارتداء', worn: 'مرتدى',
      paused: 'استراحة', resume: 'متابعة', restart: 'من جديد', menu: 'القائمة', again: 'جولة جديدة',
      soundOn: 'الصوت: يعمل', soundOff: 'الصوت: متوقف', langBtn: 'English',
      dist: 'المسافة', score: 'النقاط', best: 'رقمك القياسي: {n} م', newBest: 'رقم قياسي جديد!',
      crash: 'اصطدام!', fell: 'سقطت!', caught: 'لحقت بك قاطرة الضباب!', revive: 'متابعة مقابل {n}', noRevive: 'إنهاء الجولة', reviveQ: 'أتكمل الجري؟',
      overMsg: 'جمعت {n} ترسًا', dailyDone: 'أكملت تحدي اليوم! +١٠٠ ترس',
      winTitle: 'عادت القطارات إلى عطبرة!',
      winText: 'دار قلب السكة، فتحوّل دخان قاطرة الضباب الأسود إلى بخار أبيض، وأضاءت إشارات المحطة كلها. شكرًا يا نور! يمكنك الآن الجري بلا نهاية أو خوض تحدي اليوم.',
      chain: 'سلسلة! ×{n}', x2: 'تروس مضاعفة!', key: 'ترس المفتاح!', gateOpen: 'فُتحت بوابة الورشة!', heartGear: 'ترس القلب!',
      stumble: 'تعثرت! قاطرة الضباب تقترب', toPanel: 'انتقل إلى العربة الذهبية في المنتصف!', secret: 'ممر سري!', golden: 'السرعة الذهبية!', shieldBroke: 'انكسر الدرع',
      wind: 'ريح قوية!', sand: 'عاصفة رملية!', rain: 'مطر: العربات زلقة', dark: 'النفق مظلم: تابع المصابيح', fogC: 'الضباب يقترب',
      signalOn: 'إشارة خضراء! ابتعدت القاطرة', abilityReady: 'القدرة جاهزة: انقر مرتين',
      seg1: 'اجمع التروس الزرقاء لتشغيل الإشارات', seg2: 'ادخل مسار القاطرة واضغط المحوّل لتحويلها', seg3: 'اصعد إلى لوحة التحكم!', meterTap: 'انقر حين يكون المؤشر في الأخضر',
      switched: 'حوّلتَ القاطرة! ({n}/٣)', diverted: 'حوّل المسار!',
      tutLR: 'اسحب يمينًا أو يسارًا لتغيير المسار', tutUp: 'اسحب للأعلى لتقفز', tutDown: 'اسحب للأسفل لتنزلق', tutRamp: 'اصعد المنحدر إلى سطح العربة', tutTap: 'انقر مرتين لتفعيل القدرة',
      taskDone: 'مهمة! +{n} ترس', taskProg: '{n} من {g} · {s} ث', missionDone: 'اكتملت المهام! المضاعف ×{n}',
      msLevel: 'مضاعف النقاط الدائم: ×{n} · أكمل المهام الثلاث لترفعه', newSet: 'مهام جديدة',
      locked: 'مقفل', open: 'مفتوحة', start: 'ابدأ هنا', unlockFor: 'تشغيل', reachFirst: 'لم تصلها بعد',
      ab: { magnet: 'المغناطيس النحاسي', shoe: 'حذاء السكة', clock: 'ساعة التباطؤ', whistle: 'صافرة القاطرة', shield: 'درع الورشة', heart: 'قلب السكة' },
      abD: { magnet: 'يجذب التروس من المسارات كلها', shoe: 'قفزة أعلى وقفزة ثانية في الهواء', clock: 'يبطئ القطار والعوائق', whistle: 'تزيح الصناديق والعربات الخفيفة وتفتح صناديق الهدايا', shield: 'يحميك من اصطدام واحد', heart: 'السرعة الذهبية: لا شيء يوقفك' },
      fit: { nour: 'نور', worker: 'عامل الورشة', driver: 'سائق القطار', festive: 'عطبرة الاحتفالي' },
      task: { gears: 'اجمع {n} ترسًا', jumps: 'اقفز {n} مرات', slides: 'انزلق {n} مرات', lanes: 'غيّر المسار {n} مرة', roof: 'اركض {n} م فوق العربات' },
      ms: {
        dist: 'اركض {n} م في جولة واحدة', gearsRun: 'اجمع {n} ترسًا في جولة واحدة', gearsAll: 'اجمع {n} ترسًا في المجموع', jumps: 'اقفز {n} مرة في جولة واحدة',
        slides: 'انزلق {n} مرة في جولة واحدة', chains: 'أكمل {n} سلاسل تروس', clean: 'اركض {n} م دون تعثر', ability: 'استخدم القدرة {n} مرات', secret: 'اعثر على {n} ممر سري',
        hearts: 'اجمع {n} من تروس القلب', roof: 'اركض {n} م فوق العربات', tasks: 'أنجز {n} مهام أثناء الجري'
      },
      helpItems: [
        ['التحكم', 'اسحب يمينًا ويسارًا لتغيير المسار، وللأعلى للقفز، وللأسفل للانزلاق. السحب للأسفل في الهواء يُنزلك بسرعة. انقر مرتين لتفعيل القدرة المجهزة.'],
        ['التروس', 'الترس الذهبي عملة اللعبة. ترس ×٢ يضاعف التروس والنقاط لفترة. ترس القلب الأحمر نادر: به تشغّل المحطات وتكمل الجري بعد الاصطدام. اجمع ١٢ ترسًا متتالية لتصنع سلسلة ترفع المضاعف.'],
        ['العوائق', 'اقفز فوق الصناديق والحواجز، وانزلق تحت الأسلاك، واصعد المنحدرات إلى أسطح العربات. القطار القادم نحوك لا يتوقف! بوابة الورشة تحتاج ترس مفتاح.'],
        ['قاطرة الضباب', 'إذا تعثرت بشيء جانبي اقتربت القاطرة منك، وإن تعثرت مرة ثانية بسرعة لحقت بك. في فصل المطاردة تقترب دائمًا: اجمع التروس الزرقاء ومرّ تحت الإشارات لتبعدها.'],
        ['الطقس', 'على الجسر تدفعك الريح بين المسارات، وفي الصحراء تحجب العاصفة الرؤية، والمطر يجعل أسطح العربات زلقة، والنفق مظلم إلا عند المصابيح.'],
        ['قلب السكة', 'كل ترس يملأ شريط قلب السكة. عند امتلائه تنطلق بالسرعة الذهبية ولا يوقفك شيء لثوانٍ.']
      ],
      codexItems: [
        ['عطبرة', 'مدينة في ولاية نهر النيل عند ملتقى نهر عطبرة بالنيل، وتُلقّب بمدينة الحديد والنار لأنها مركز السكة الحديد في السودان.'],
        ['ورش السكة الحديد', 'في عطبرة ورش كبيرة كانت تُصلَح فيها القاطرات والعربات، ويعمل فيها الحدادون والميكانيكيون والنجارون.'],
        ['الجسور الحديدية', 'تعبر القطارات الأنهار فوق جسور من الحديد المتشابك، وتسمى هذه الشبكة من القضبان المائلة «الجملون» لأنها توزع الحمل.'],
        ['خط الصحراء', 'يعبر خط السكة الحديد صحراء النوبة بين وادي حلفا وأبي حمد، وكانت محطاته في الصحراء تُعرف بالأرقام.'],
        ['القاطرة البخارية', 'تُسخّن النار الماء في المرجل فيصير بخارًا، فيدفع البخار المكابس، وتدير المكابس العجلات.'],
        ['عرض السكة', 'المسافة بين قضيبي السكة في السودان ١٠٦٧ ملم، وهي أضيق من سكك كثيرة في العالم.'],
        ['الإشارات', 'تنظم الإشارات حركة القطارات: الأحمر يعني قف، والأخضر يعني تقدّم. وكانت الإشارات القديمة ذراعًا معدنية ترتفع وتنخفض.'],
        ['السنط', 'شجرة صبورة تنمو على ضفاف النيل وفي الوديان، أزهارها صفراء كالكرات، ومن خشبها صُنعت أشياء كثيرة.']
      ]
    },
    en: {
      title: 'Atbara Train', toNile: 'Games', rotate: 'Rotate your phone to landscape', m: 'm',
      mStory: 'Story', mEndless: 'Endless', mDaily: 'Daily challenge',
      storyInfo: 'Chapter {n} of 8', storyDone: 'You saved Atbara! Replay the chapters', endlessInfo: 'Best: {n} m', dailyInfo: 'Same track for everyone today · best {n}',
      equip: 'Equipped ability:', shop: 'Workshop', missions: 'Missions', codex: 'Encyclopedia', help: 'How to play',
      stations: 'Stations', stationsNote: 'A station opens when you reach it; start there once you power it with heart gears', back: 'Back',
      upgrades: 'Upgrades', outfits: 'Outfits', level: 'Level', max: 'Max', buy: 'Buy', wear: 'Wear', worn: 'Worn',
      paused: 'Paused', resume: 'Resume', restart: 'Restart', menu: 'Menu', again: 'Run again',
      soundOn: 'Sound: on', soundOff: 'Sound: off', langBtn: 'العربية',
      dist: 'Distance', score: 'Score', best: 'Your record: {n} m', newBest: 'New record!',
      crash: 'Crash!', fell: 'You fell!', caught: 'The Fog Locomotive caught you!', revive: 'Continue for {n}', noRevive: 'End run', reviveQ: 'Keep running?',
      overMsg: 'You collected {n} gears', dailyDone: 'Daily challenge complete! +100 gears',
      winTitle: 'The trains are back in Atbara!',
      winText: 'The Rail Heart turned, the Fog Locomotive\'s black smoke became white steam and every signal in the station lit up. Thank you, Nour! Now try the endless run or today\'s challenge.',
      chain: 'Chain! ×{n}', x2: 'Double gears!', key: 'Key gear!', gateOpen: 'Workshop gate opened!', heartGear: 'Heart gear!',
      stumble: 'Stumble! The Fog Locomotive is closing in', toPanel: 'Get onto the gold wagon in the middle!', secret: 'Secret path!', golden: 'Golden speed!', shieldBroke: 'Shield broken',
      wind: 'Strong wind!', sand: 'Sandstorm!', rain: 'Rain: slippery roofs', dark: 'Dark tunnel: follow the lamps', fogC: 'The fog is closing in',
      signalOn: 'Green signal! The locomotive falls back', abilityReady: 'Ability ready: double-tap',
      seg1: 'Collect blue gears to power the signals', seg2: 'Get into the locomotive\'s lane and hit the switch', seg3: 'Climb to the control panel!', meterTap: 'Tap when the needle is in the green',
      switched: 'Locomotive switched! ({n}/3)', diverted: 'Track switched!',
      tutLR: 'Swipe left or right to change lane', tutUp: 'Swipe up to jump', tutDown: 'Swipe down to slide', tutRamp: 'Run up the ramp onto the wagon', tutTap: 'Double-tap to use your ability',
      taskDone: 'Task! +{n} gears', taskProg: '{n} of {g} · {s}s', missionDone: 'Missions complete! Multiplier ×{n}',
      msLevel: 'Permanent score multiplier: ×{n} · finish all three missions to raise it', newSet: 'New missions',
      locked: 'Locked', open: 'Open', start: 'Start here', unlockFor: 'Power up', reachFirst: 'Not reached yet',
      ab: { magnet: 'Copper Magnet', shoe: 'Rail Shoes', clock: 'Slow Clock', whistle: 'Engine Whistle', shield: 'Workshop Shield', heart: 'Rail Heart' },
      abD: { magnet: 'Pulls gears from every lane', shoe: 'Higher jump plus a second jump in the air', clock: 'Slows the train and obstacles', whistle: 'Blows away crates and light carts, opens gift crates', shield: 'Saves you from one crash', heart: 'Golden speed: nothing stops you' },
      fit: { nour: 'Nour', worker: 'Workshop worker', driver: 'Train driver', festive: 'Atbara festive' },
      task: { gears: 'Collect {n} gears', jumps: 'Jump {n} times', slides: 'Slide {n} times', lanes: 'Change lane {n} times', roof: 'Run {n} m on wagon roofs' },
      ms: {
        dist: 'Run {n} m in one run', gearsRun: 'Collect {n} gears in one run', gearsAll: 'Collect {n} gears in total', jumps: 'Jump {n} times in one run',
        slides: 'Slide {n} times in one run', chains: 'Complete {n} gear chains', clean: 'Run {n} m without stumbling', ability: 'Use your ability {n} times', secret: 'Find {n} secret paths',
        hearts: 'Collect {n} heart gears', roof: 'Run {n} m on wagon roofs', tasks: 'Finish {n} in-run tasks'
      },
      helpItems: [
        ['Controls', 'Swipe left and right to change lane, up to jump and down to slide. Swiping down in the air drops you fast. Double-tap to use your equipped ability.'],
        ['Gears', 'Gold gears are the currency. A ×2 gear doubles gears and score for a while. Red heart gears are rare: they power stations and let you continue after a crash. Grab 12 gears in a row for a chain that raises the multiplier.'],
        ['Obstacles', 'Jump crates and barriers, slide under wires, run up ramps onto wagon roofs. Oncoming trains do not stop! A workshop gate needs a key gear.'],
        ['Fog Locomotive', 'If you stumble against something from the side the locomotive closes in; stumble again quickly and it catches you. In the chase chapter it keeps coming: blue gears and signals push it back.'],
        ['Weather', 'On the bridge the wind pushes you across lanes, in the desert the sandstorm hides the track, rain makes roofs slippery and the tunnel is dark except near the lamps.'],
        ['Rail Heart', 'Every gear fills the Rail Heart bar. When it is full you get golden speed and nothing can stop you for a few seconds.']
      ],
      codexItems: [
        ['Atbara', 'A city in River Nile State where the Atbara River meets the Nile. It is called the city of iron and fire because it is the home of Sudan\'s railways.'],
        ['The railway workshops', 'Atbara has large workshops where locomotives and wagons were repaired by smiths, mechanics and carpenters.'],
        ['Iron bridges', 'Trains cross rivers on bridges of criss-crossed iron. The diagonal bars form a truss that spreads the load.'],
        ['The desert line', 'The railway crosses the Nubian Desert between Wadi Halfa and Abu Hamad; its desert stations were known by numbers.'],
        ['The steam locomotive', 'Fire heats water in the boiler into steam; the steam pushes the pistons and the pistons turn the wheels.'],
        ['Track gauge', 'The rails in Sudan are 1067 mm apart, narrower than many railways in the world.'],
        ['Signals', 'Signals keep trains apart: red means stop and green means go. Old signals were metal arms that moved up and down.'],
        ['The acacia', 'A hardy tree of the Nile banks and the wadis, with yellow ball-shaped flowers; its wood has been used for many things.']
      ]
    }
  };
  let lang = localStorage.getItem('nile.lang') === 'en' ? 'en' : 'ar';
  const num = n => lang === 'ar' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n);
  const t = (k, n) => { let v = TXT[lang]; for (const p of k.split('.')) v = v && v[p]; return typeof v === 'string' ? v.replace('{n}', num(n)) : v; };
  const chName = i => (lang === 'ar' ? CH_AR : CH_EN)[i];
  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    ['btnLang'].forEach(id => $(id).textContent = t('langBtn'));
    ['btnSound', 'btnSound2'].forEach(id => $(id).textContent = t(SND.enabled ? 'soundOn' : 'soundOff'));
    document.title = t('title');
  }

  /* ============================================================ save */
  const SAVE_KEY = 'nile.train';
  const save = Object.assign({
    gears: 0, hearts: 0, best: 0, bestScore: 0, reached: 0, powered: [true], storyDone: false,
    up: { magnet: 0, shoe: 0, clock: 0, whistle: 0, heart: 0 }, outfit: 'nour', owned: ['nour'], equip: 'magnet',
    msLevel: 0, msProg: {}, msDone: [false, false, false], stats: { gears: 0, chains: 0, secrets: 0, hearts: 0, ability: 0, tasks: 0 },
    daily: { day: '', best: 0, done: false }, tut: false
  }, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'));
  const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} };

  /* ============================================================ art */
  // Any of these images under img/train/ replaces the drawn placeholder (art arrives separately)
  const IMG = {};
  const ART_NAMES = ['crate', 'giftcrate', 'barrier', 'wire', 'gate', 'signal_red', 'signal_green', 'switch', 'cart', 'worker', 'spider', 'crow', 'coal', 'smoke',
    'wagon_back', 'wagon_water', 'wagon_shop', 'wagon_gold', 'wagon_fog', 'loco_front', 'fog_front', 'fog_back', 'ramp',
    'gear', 'gear_x2', 'gear_heart', 'gear_blue', 'gear_key', 'pw_magnet', 'pw_shoe', 'pw_clock', 'pw_shield', 'pw_whistle',
    'acacia', 'pole', 'shed', 'lamp', 'truss', 'rock', 'stack', 'pillar', 'arch', 'panel'];
  for (let i = 0; i < 8; i++) ART_NAMES.push('bg_' + i);
  for (const o of ['nour', 'worker', 'driver', 'festive']) for (const p of ['run1', 'run2', 'run3', 'run4', 'jump', 'slide', 'fall']) ART_NAMES.push(`hero_${o}_${p}`);
  let iconsT = 0;
  for (const n of ART_NAMES) { const im = new Image(); im.onload = () => { IMG[n] = im; if (/^pw_|^gear_heart/.test(n)) { clearTimeout(iconsT); iconsT = setTimeout(() => { if (typeof refreshMenu === 'function') refreshMenu(); }, 60); } }; im.src = `img/train/${n}.webp`; }
  const BGS = ['atbara', 'atbara', 'khartoum', 'meroe', null, null, 'atbara', 'atbara'].map(n => { if (!n) return null; const im = new Image(); im.src = `img/bg/${n}.jpg`; return im; });

  /* ============================================================ constants */
  const LW = 2.2, ROOF = 2.6, WAG = 9, G_ACC = 42, JUMP_V = 13.2, HERO_H = 1.75, SLIDE_H = 0.8;
  // chapter table: start distance, base speed range, look and the obstacle mix
  const CH = [
    { at: 0, v: [11, 13], lanes: 2, sky: ['#7EC8F2', '#FFE3B0'], ground: '#C46A3E', bed: '#8E6A52', fogc: '255,226,180',
      pats: { gears: 3, crates: 3, barrier: 2, wire: 1.6, wagons: 1.6, power: .7, special: .3 } },
    { at: 650, v: [13, 15], sky: ['#8FC3E8', '#FFD8A0'], ground: '#B85F38', bed: '#7E6250', fogc: '240,210,170', rain: true,
      pats: { gears: 2.2, crates: 2, barrier: 1.6, wire: 1.4, wagons: 2.6, mix: 1, gate: 1, switch: 1, cart: 1, worker: 1, power: .7, special: .4 } },
    { at: 1400, v: [15, 17], sky: ['#9FD4F5', '#FFE9C2'], ground: '#2B7BB0', bed: '#6E6A66', fogc: '220,235,245', bridge: true, wind: true,
      pats: { gears: 2, crates: 1.4, barrier: 1.4, wire: 1, wagons: 2, gap: 2.4, falling: 1.2, oncoming: 1.5, mix: 1, power: .7, special: .4 } },
    { at: 2250, v: [17, 20], sky: ['#E8B37A', '#FBE0B0'], ground: '#C9703A', bed: '#9C7356', fogc: '235,190,130', sand: true,
      pats: { gears: 2, crates: 1.5, barrier: 1.5, wire: 1.4, wagons: 2.5, mix: 1.5, oncoming: 2, crow: 1.5, cart: 1, secret: .5, power: .7, special: .4 } },
    { at: 3150, v: [18, 20.5], sky: ['#141821', '#2A2C38'], ground: '#2A2622', bed: '#3E3530', fogc: '20,20,26', dark: true,
      pats: { gears: 2, crates: 1.5, barrier: 1.5, wire: 2, wagons: 2, mix: 1.5, spider: 1.5, oncoming: 1, worker: 1, secret: .8, power: .7 } },
    { at: 4050, v: [19, 22], sky: ['#4A4038', '#8C7458'], ground: '#5A4A3C', bed: '#4E4038', fogc: '120,100,80', factory: true,
      pats: { gears: 2, wagons: 2.5, mix: 2, switch: 2, cart: 1.5, gate: 1.5, oncoming: 1, worker: 1, spider: 1, power: .7, special: .4 } },
    { at: 5050, v: [21, 24], sky: ['#5C6478', '#A9A6A8'], ground: '#7A5844', bed: '#5E5250', fogc: '170,170,178', fog: true, chase: true,
      pats: { gears: 2, crates: 1.5, barrier: 1.5, wire: 1.5, wagons: 2, mix: 2, oncoming: 1.5, signal: 1.6, crow: 1, cart: 1, power: .7 } },
    { at: 6100, v: [20, 20], sky: ['#E8806A', '#FFD49A'], ground: '#A85A3A', bed: '#6A5048', fogc: '255,200,160', final: true, pats: {} }
  ];
  const STORY_END = CH[7].at;
  const OUTFITS = {
    nour: { cost: 0, robe: '#F7F4EC', robeS: '#D9D3C6', vest: '#5B3A26', trim: '#E2B33C', turban: '#FFFFFF', skin: '#8A5A3C', bag: '#8B5E34' },
    worker: { cost: 600, robe: '#3E6FA8', robeS: '#2F5684', vest: '#E07A2F', trim: '#FFD45E', turban: '#F2F2F2', skin: '#8A5A3C', bag: '#4A3A2A' },
    driver: { cost: 1500, robe: '#1F2E4E', robeS: '#152240', vest: '#263A60', trim: '#E2B33C', turban: '#1F2E4E', skin: '#8A5A3C', bag: '#6B4A2A', cap: true },
    festive: { cost: 3000, robe: '#FFFFFF', robeS: '#E6E0D2', vest: '#B8322A', trim: '#FFD45E', turban: '#FFF4D6', skin: '#8A5A3C', bag: '#B8322A', sash: true }
  };
  const UP_COST = [120, 300, 700, 1500, 3000];
  const durOf = p => ({ magnet: 9, shoe: 9, clock: 5, heart: 5, whistle: 0 })[p] + (save.up[p] || 0) * (p === 'clock' || p === 'heart' ? 1 : 2);
  const STATION_COST = [0, 1, 2, 3, 4, 5, 6, 8];

  /* ============================================================ rng */
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  let rnd = Math.random;
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = a => a[Math.floor(rnd() * a.length)];
  function wpick(w) { let s = 0; for (const k in w) s += w[k]; let r = rnd() * s; for (const k in w) { r -= w[k]; if (r <= 0) return k; } return Object.keys(w)[0]; }
  const today = () => { const d = new Date(); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`; };

  /* ============================================================ state */
  let G = null, state = 'menu', ctx2 = null; // ctx2: lets heroShape draw outfit previews on another canvas
  const cv = $('view'), ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, hy = 0, F = 0;
  const cam = { x: 0, y: 3.4, z: -6 };
  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.round(innerWidth * dpr); H = Math.round(innerHeight * dpr);
    cv.width = W; cv.height = H; hy = H * 0.3; F = H * 1.05;
  }
  addEventListener('resize', resize);

  function chAt(d) {
    if (G && G.mode === 'endless' && d >= CH[6].at + 900) { // endless: after the chase the line loops through chapters 2-7, 800 m each
      const k = Math.floor((d - CH[6].at - 900) / 800) % 6; return 1 + k;
    }
    if (G && G.mode === 'daily') return Math.min(6, Math.floor(d / 330));
    let i = 0; while (i < CH.length - 1 && d >= CH[i + 1].at) i++;
    if (G && G.mode !== 'story' && i === 7) i = 6;
    return i;
  }

  function newRun(mode, startCh) {
    rnd = mode === 'daily' ? mulberry(+today()) : Math.random;
    const z0 = mode === 'story' ? CH[startCh || 0].at : 0;
    G = {
      mode, z0, t: 0, speed: CH[chAt0(mode, z0)].v[0], dist: 0, score: 0, gears: 0, hearts: 0,
      P: { lane: 0, plane: 0, x: 0, y: 0, vy: 0, z: z0, slide: 0, air: false, jumps2: 0, phase: 0, lean: 0, hitT: 0, inv: 0, laneT: 0 },
      objs: [], props: [], genZ: z0 + 22, propZ: z0 - 10, ch: chAt0(mode, z0), lastCh: -1,
      pw: {}, shield: false, golden: 0, rheart: 0, ability: 0, chase: 0, stumbleT: 0, chain: 0, chainT: 0, chainBoost: 0, x2: 0,
      keys: 0, tasks: null, taskNext: z0 + 260, heartNext: z0 + 300 + rnd() * 150, fx: [], toasts: [],
      wind: { t: 8, warn: 0, dir: 0 }, sand: 0, sandT: 10, rain: 0, rainT: 6, blur: 0, shake: 0,
      runStats: { jumps: 0, slides: 0, lanes: 0, roof: 0, clean: 0, cleanBest: 0, chains: 0, ability: 0, secrets: 0, hearts: 0, tasks: 0 },
      revives: 0, final: null, secret: 0, dead: null, slowmo: 1, tut: (mode === 'story' && !save.tut && !startCh) ? { step: 0 } : null,
      won: false, bestFlag: mode === 'endless' && save.best > 200 ? save.best : 0, dailyLen: 2400
    };
    if (G.ch === 0) { G.P.lane = G.P.plane = 0; }
    G.P.x = G.P.lane * LW;
    // the first stretch is quiet so the player can settle in
    for (let z = z0 + 8; z < z0 + 22; z += 2) addGear(0, 0.6, z);
  }
  function chAt0(mode, z) { const g = G; G = { mode }; const c = chAt(z); G = g; return c; }
  const lmin = () => (CH[G.ch].lanes === 2 ? 0 : -1);

  /* ============================================================ world building */
  function add(o) { o.x = o.lane * LW; G.objs.push(o); return o; }
  function addGear(lane, y, z, k) { return add({ t: 'gear', k: k || 'n', lane, y, z, len: 0.6 }); }
  function gearLine(lane, z, n, step, yf) { for (let i = 0; i < n; i++) addGear(lane, yf ? yf(i) : 0.6, z + i * step); }
  function gearArc(lane, zc, span, base) { // an arc over a jumpable obstacle
    for (let i = -3; i <= 3; i++) addGear(lane, (base || 0) + 0.6 + 1.6 * (1 - (i / 3.4) ** 2), zc + i * span / 7);
  }
  function wagon(lane, z, o) {
    o = o || {};
    return add(Object.assign({ t: 'wagon', lane, z, len: o.len || WAG, w: 1.95, y0: 0, h: ROOF, kind: o.kind || pick(['brown', 'red', 'green', 'blue']), vz: 0, walk: true }, o));
  }
  function ramp(lane, z) { return add({ t: 'ramp', lane, z, len: 4.2, w: 1.95, y0: 0, h: ROOF, walk: true }); }
  function lanesFree() { const a = []; for (let l = lmin(); l <= 1; l++) a.push(l); return a; }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  const PAT = {
    gears(z) {
      const L = lanesFree(), a = pick(L);
      if (rnd() < 0.35 && L.length > 1) { // a line that leads across lanes (the arrows show the way)
        const b = pick(L.filter(l => l !== a)); gearLine(a, z, 5, 2.2); add({ t: 'arrow', lane: a, z: z + 11, to: b, len: 1 }); gearLine(b, z + 13, 6, 2.2); return 27;
      }
      gearLine(a, z, 10, 2.2, null);
      if (rnd() < 0.12) G.objs[G.objs.length - 1].k = 'x2';
      return 23;
    },
    crates(z) {
      const L = shuffle(lanesFree()), n = Math.min(L.length - (rnd() < 0.5 ? 1 : 0), ri(1, 2));
      for (let i = 0; i < Math.max(1, n); i++) add({ t: 'crate', lane: L[i], z, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true, gift: rnd() < 0.08 });
      gearArc(L[0], z + 0.5, 9);
      return 8;
    },
    barrier(z) {
      const L = shuffle(lanesFree());
      add({ t: 'signal', lane: L[0], z, side: L[0] <= 0 ? -1 : 1, len: 0.3 });
      const n = L.length === 2 ? 1 : ri(1, 2);
      for (let i = 0; i < n; i++) add({ t: 'barrier', lane: L[i], z: z + 14, len: 0.35, w: 1.9, y0: 0, h: 1.1 });
      if (L.length === 3 && n === 2 && rnd() < 0.5) add({ t: 'wire', lane: L[2], z: z + 14, len: 0.3, w: 1.9, y0: 1.05, h: 0.55 });
      gearArc(L[0], z + 14, 9);
      return 18;
    },
    wire(z) {
      const L = shuffle(lanesFree()), n = ri(1, L.length);
      for (let i = 0; i < n; i++) add({ t: 'wire', lane: L[i], z, len: 0.3, w: 1.9, y0: 1.05, h: 0.55 });
      gearLine(L[0], z - 3, 4, 2, () => 0.4);
      return 6;
    },
    mix(z) {
      const L = shuffle(lanesFree());
      const kinds = shuffle(['crate', 'wire', 'barrier']);
      L.forEach((l, i) => {
        const k = kinds[i];
        if (k === 'crate') add({ t: 'crate', lane: l, z, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true });
        if (k === 'wire') add({ t: 'wire', lane: l, z, len: 0.3, w: 1.9, y0: 1.05, h: 0.55 });
        if (k === 'barrier') add({ t: 'barrier', lane: l, z, len: 0.35, w: 1.9, y0: 0, h: 1.1 });
      });
      return 6;
    },
    wagons(z) {
      const L = shuffle(lanesFree()), n = L.length === 2 ? 1 : ri(1, 2), gap = G.ch >= 2 ? ri(2, 3 + Math.min(3, G.ch)) : 2;
      let end = z;
      for (let i = 0; i < n; i++) {
        const l = L[i], cnt = ri(2, 3 + Math.floor(G.ch / 2)), withRamp = i === 0 || rnd() < 0.4;
        let zz = z + i * ri(0, 6);
        if (withRamp) { ramp(l, zz); zz += 4.2; }
        for (let k = 0; k < cnt; k++) { wagon(l, zz); if (k === 0 || rnd() < 0.7) gearLine(l, zz + 1.5, 3, 2.2, () => ROOF + 0.6); zz += WAG + (k < cnt - 1 ? gap : 0); }
        end = Math.max(end, zz);
      }
      // the free lane may carry a few crates or a gear line
      const f = L[n];
      if (f != null) { if (rnd() < 0.5) gearLine(f, z + 4, 8, 2.4); else add({ t: 'crate', lane: f, z: z + ri(6, 14), len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true }); }
      return end - z + 4;
    },
    oncoming(z) {
      const L = shuffle(lanesFree()), a = L[0], v = 7 + G.ch * 0.6, cars = ri(0, 2);
      // place the train so that it reaches the player's position at about the same time as the rest of this pattern
      let zz = z + 34 + v * 2.2;
      const loco = wagon(a, zz, { t: 'wagon', kind: 'loco', vz: -v, oncoming: true, h: ROOF }); loco.warn = 0;
      for (let k = 0; k < cars; k++) { zz += WAG + 0.8; wagon(a, zz, { vz: -v, oncoming: true }); }
      if (L.length === 3 && rnd() < 0.5) { ramp(L[1], z + 6); wagon(L[1], z + 10.2); wagon(L[1], z + 10.2 + WAG + 2); gearLine(L[1], z + 12, 6, 2.6, () => ROOF + 0.6); }
      else gearLine(L[L.length - 1], z + 4, 8, 2.4);
      return 34;
    },
    gate(z) {
      const L = shuffle(lanesFree()), g = L[0], k = L[1];
      addGear(k, 0.6, z, 'key'); gearLine(k, z + 2.4, 3, 2.2);
      add({ t: 'gate', lane: g, z: z + 30, len: 0.6, w: 2.1, y0: 0, h: 3.8 });
      gearLine(g, z + 32, 10, 2.0); // the reward behind the gate
      if (L[2] != null) add({ t: 'crate', lane: L[2], z: z + 30, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true });
      return 54;
    },
    switch(z) {
      const L = lanesFree(), a = pick(L), opts = L.filter(l => Math.abs(l - a) === 1), b = pick(opts);
      add({ t: 'switch', lane: a, z, len: 1.4, to: b });
      gearLine(b, z + 6, 10, 2.2); // the shortcut is full of gears
      add({ t: 'crate', lane: a, z: z + 16, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true });
      return 30;
    },
    cart(z) {
      const L = shuffle(lanesFree());
      add({ t: 'cart', lane: L[0], z: z + 42, len: 2.2, w: 1.6, y0: 0, h: 1.0, vz: -5, walk: true, light: true });
      if (rnd() < 0.5 && L.length > 2) add({ t: 'cart', lane: L[1], z: z + 60, len: 2.2, w: 1.6, y0: 0, h: 1.0, vz: -5, walk: true, light: true });
      gearLine(L[L.length - 1], z, 6, 2.4);
      return 18;
    },
    worker(z) {
      const L = shuffle(lanesFree()), a = L[0];
      wagon(a, z + 30); wagon(a, z + 30 + WAG + 1.5);
      add({ t: 'worker', lane: a, z: z + 32, y0: ROOF, len: 0.5, thrown: 0 });
      gearLine(L[1], z + 4, 8, 2.6);
      return 30;
    },
    spider(z) {
      add({ t: 'spider', lane: 0, z, len: 0.5, w: 0.9, y0: 1.05, h: 0.6, ph: rnd() * 6, soft: true });
      add({ t: 'catenary', lane: 0, z, len: 0.2 });
      gearLine(pick(lanesFree()), z - 6, 5, 2.2, () => 0.4);
      return 10;
    },
    crow(z) { add({ t: 'crow', lane: pick(lanesFree()), z: z + 40, y0: 5.5, len: 1, dropped: 0 }); gearLine(pick(lanesFree()), z, 8, 2.4); return 22; },
    gap(z) {
      const L = shuffle(lanesFree()), n = ri(1, L.length - 1), len = Math.min(7, 3 + G.ch * 0.6 + rnd() * 2);
      for (let i = 0; i < n; i++) add({ t: 'gap', lane: L[i], z, len });
      gearArc(L[0], z + len / 2, len + 6);
      return len + 6;
    },
    falling(z) { add({ t: 'drop', lane: pick(lanesFree()), z: z + 4, len: 1.2, y0: 7, armed: 0, kind: 'beam' }); return 10; },
    power(z) {
      const L = lanesFree(), a = pick(L);
      const p = pick(['magnet', 'magnet', 'shoe', 'clock', 'shield', 'whistle']);
      add({ t: 'pow', lane: a, z: z + 6, y: 0.9, p, len: 0.8 });
      gearLine(a, z, 3, 2); gearLine(a, z + 8, 4, 2);
      return 18;
    },
    special(z) {
      const L = lanesFree(), a = pick(L), kind = pick(['water', 'water', 'shop', 'gold']);
      ramp(a, z); wagon(a, z + 4.2, { kind });
      if (kind === 'gold') gearLine(a, z + 5, 4, 2, () => ROOF + 0.6), gearLine(a, z + 5, 4, 2, () => ROOF + 1.5);
      else add({ t: 'pow', lane: a, z: z + 8.5, y: ROOF + 0.9, p: kind === 'water' ? 'shield' : 'clock', len: 0.8 });
      return 18;
    },
    secret(z) {
      const side = pick([-1, 1]).valueOf(), lane = Math.max(lmin(), side);
      add({ t: 'secretArch', lane, z: z + 14, len: 1.2 });
      gearLine(lane, z + 4, 4, 2.4, () => 0.4);
      return 20;
    },
    signal(z) {
      const a = pick(lanesFree());
      add({ t: 'gantry', lane: a, z: z + 6, len: 0.6, on: false });
      addGear(a, 0.6, z + 3, 'blue'); addGear(a, 0.6, z + 9, 'blue');
      return 14;
    }
  };

  function generate() {
    const P = G.P;
    while (G.genZ < P.z + 170) {
      const z = G.genZ;
      const ci = chAt(z), c = CH[ci];
      if (G.mode === 'daily' && z > G.dailyLen) { G.genZ += 50; continue; }
      if (c.final && G.mode === 'story') { genFinal(z); continue; }
      if (G.tut && G.tut.step < 5) { G.genZ += genTut(z); continue; }
      let used;
      if (G.secret > 0) { // the secret corridor: gears only
        for (const l of lanesFree()) gearLine(l, z, 6, 2.2, i => 0.6 + (i % 2) * 0.3);
        used = 14; G.secret -= used;
      } else if (z >= G.heartNext) {
        G.heartNext = z + 350 + rnd() * 250;
        const L = lanesFree(), a = pick(L);
        ramp(a, z); wagon(a, z + 4.2); wagon(a, z + 4.2 + WAG + 2.5);
        gearLine(a, z + 5, 3, 2.2, () => ROOF + 0.6); addGear(a, ROOF + 1.9, z + 4.2 + WAG + 1.2, 'heart');
        used = 4.2 + 2 * WAG + 4;
      } else {
        const w = Object.assign({}, c.pats);
        if (ci === 0 && z - G.z0 < 120) { delete w.wagons; delete w.special; }
        used = PAT[wpick(w)](z);
      }
      const v = c.v[1];
      G.genZ = z + used + Math.max(7, v * 0.85 - (G.mode === 'daily' ? 1 : 0));
    }
  }
  function genTut(z) {
    const s = G.tut.step++;
    if (s === 0) { add({ t: 'crate', lane: 0, z: z + 10, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true, tut: 'up' }); add({ t: 'crate', lane: 1, z: z + 10, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true }); gearArc(0, z + 10.5, 9); return 34; }
    if (s === 1) { add({ t: 'wire', lane: 0, z: z + 10, len: 0.3, w: 1.9, y0: 1.05, h: 0.55, tut: 'down' }); add({ t: 'wire', lane: 1, z: z + 10, len: 0.3, w: 1.9, y0: 1.05, h: 0.55 }); gearLine(0, z + 6, 4, 2, () => 0.4); return 34; }
    if (s === 2) { add({ t: 'barrier', lane: 0, z: z + 12, len: 0.35, w: 1.9, y0: 0, h: 1.1, tut: 'r' }); add({ t: 'wire', lane: 0, z: z + 12.2, len: 0.3, w: 1.9, y0: 1.05, h: 0.55 }); gearLine(1, z + 6, 8, 2.2); return 36; }
    if (s === 3) { add({ t: 'barrier', lane: 1, z: z + 12, len: 0.35, w: 1.9, y0: 0, h: 1.1, tut: 'l' }); add({ t: 'wire', lane: 1, z: z + 12.2, len: 0.3, w: 1.9, y0: 1.05, h: 0.55 }); gearLine(0, z + 6, 8, 2.2); return 36; }
    ramp(0, z + 10); wagon(0, z + 14.2); wagon(0, z + 14.2 + WAG + 2); gearLine(0, z + 15, 8, 2.4, () => ROOF + 0.6);
    add({ t: 'crate', lane: 1, z: z + 16, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true, tut: 'ramp' });
    save.tut = true; persist();
    return 44;
  }

  /* -------- the final confrontation (story mode) -------- */
  function genFinal(z) {
    if (!G.final) { G.final = { seg: 1, blue: 0, hits: 0, meter: 0, mhits: 0, bossLane: 0, boss: null, toldSeg: 0 }; }
    const f = G.final;
    if (f.seg === 1) { // dodge the fog wagons, collect blue gears
      const L = shuffle([-1, 0, 1]);
      wagon(L[0], z + 30 + rnd() * 10, { kind: 'fog', vz: -8, oncoming: true });
      addGear(L[1], 0.6, z + 6, 'blue'); gearLine(L[1], z + 8, 3, 2);
      if (rnd() < 0.5) add({ t: 'crate', lane: L[2], z: z + 12, len: 1.1, w: 1.2, y0: 0, h: 1.0, walk: true, light: true });
      G.genZ = z + 30; return;
    }
    if (f.seg === 2) { // switch plates in front of the fog locomotive
      if (f.boss) add({ t: 'switch', lane: f.boss.lane, z: z + 4, len: 1.4, to: null, finalPlate: true });
      gearLine(pick([-1, 0, 1]), z + 8, 5, 2.2);
      G.genZ = z + 42; return;
    }
    if (f.seg === 3 && !f.panelBuilt) { // the control wagon
      f.panelBuilt = true;
      // every lane gets a ramp; the side roofs carry arrows toward the control wagon in the middle
      ramp(-1, z + 14); wagon(-1, z + 18.2, { kind: 'fog', len: 250 }); ramp(1, z + 14); wagon(1, z + 18.2, { kind: 'fog', len: 250 });
      ramp(0, z + 14); f.panelWagon = wagon(0, z + 18.2, { kind: 'gold', len: 250 }); f.toldPanel = false;
      add({ t: 'arrow', lane: -1, z: z + 22, to: 0, len: 1, y: ROOF + 0.6 }); add({ t: 'arrow', lane: 1, z: z + 22, to: 0, len: 1, y: ROOF + 0.6 });
      G.genZ = z + 270; return;
    }
    G.genZ = z + 30;
  }

  /* -------- side scenery -------- */
  function genProps() {
    const P = G.P;
    while (G.propZ < P.z + 150) {
      const z = G.propZ, c = CH[chAt(z)];
      const L = -1.5 * LW - 1.2, R = 1.5 * LW + 1.2;
      if (c.dark) { G.props.push({ t: 'rib', z }); if (Math.floor(z / 8) % 2 === 0) G.props.push({ t: 'lamp', x: L - 0.2, z: z + 1, side: -1 }, { t: 'lamp', x: R + 0.2, z: z + 1, side: 1 }); G.propZ += 8; continue; }
      if (c.factory) { G.props.push({ t: 'pillar', x: L - 1.5, z }, { t: 'pillar', x: R + 1.5, z }); if (rnd() < 0.5) G.props.push({ t: 'bigear', x: (rnd() < 0.5 ? L - 4 : R + 4), z: z + 4, r: 1.5 + rnd() * 1.5 }); G.propZ += 11; continue; }
      if (c.bridge) { G.props.push({ t: 'truss', x: L - 0.4, z, side: -1 }, { t: 'truss', x: R + 0.4, z, side: 1 }); G.propZ += 7; continue; }
      if (Math.floor(z / 26) !== Math.floor((z + 7) / 26)) G.props.push({ t: 'pole', x: L - 0.8, z }, { t: 'pole', x: R + 0.8, z });
      const side = rnd() < 0.5 ? -1 : 1, x = side < 0 ? L - 3 - rnd() * 7 : R + 3 + rnd() * 7;
      const ci = chAt(z);
      const k = ci === 3 ? pick(['acacia', 'acacia', 'rock', 'rock', 'dune']) : ci === 0 ? pick(['shed', 'stack', 'acacia', 'stack', 'platform']) : ci === 1 ? pick(['shed', 'stack', 'tank', 'acacia']) : pick(['acacia', 'rock', 'stack']);
      if (k === 'platform') { if (lmin() === 0) G.props.push({ t: 'platform', z, len: 7 }); }
      else G.props.push({ t: k, x, z, s: 0.8 + rnd() * 0.5 });
      G.propZ += 7;
    }
  }

  /* ============================================================ queries */
  const inLane = (o, x, half) => Math.abs(x - o.x) < (o.w || 1.9) / 2 + (half == null ? 0.3 : half);
  function groundAt(x, z, y) {
    let g = 0;
    for (const o of G.objs) {
      if (o.t === 'gap' && z > o.z && z < o.z + o.len && Math.abs(x - o.x) < 0.9) g = -50;
    }
    for (const o of G.objs) {
      if (!o.walk || o.gone || z < o.z - 0.05 || z > o.z + o.len + 0.05 || !inLane(o, x, -0.15)) continue;
      let top = o.y0 + o.h;
      if (o.t === 'ramp') top = Math.max(0, Math.min(1, (z - o.z) / o.len)) * o.h;
      if (y >= top - (o.t === 'ramp' ? 0.9 : 0.45) && top > g) g = top;
    }
    return g;
  }

  /* ============================================================ input */
  const input = { sx: 0, sy: 0, st: 0, active: false, used: false, lastTap: 0 };
  function act(a) {
    if (state !== 'play' || !G || G.dead) return;
    const P = G.P;
    if (G.tut && G.tut.wait) { if (G.tut.wait === a || (G.tut.wait === 'lr' && (a === 'l' || a === 'r'))) { G.tut.wait = null; G.slowmo = 1; $('tut').classList.add('hidden'); } else if (G.tut.wait !== 'ramp') return; }
    if (a === 'l' || a === 'r') {
      const nl = Math.max(lmin(), Math.min(1, P.lane + (a === 'l' ? -1 : 1)));
      if (nl !== P.lane) { P.plane = P.lane; P.lane = nl; P.laneT = 0.25; G.runStats.lanes++; taskStep('lanes', 1); SND.play('swim'); }
      else { P.lean = (a === 'l' ? -1 : 1) * 0.3; }
    } else if (a === 'u') {
      if (!P.air) { P.vy = JUMP_V * (G.pw.shoe ? 1.32 : 1); P.air = true; P.slide = 0; G.runStats.jumps++; taskStep('jumps', 1); SND.play('jump'); P.jumps2 = G.pw.shoe ? 1 : 0; }
      else if (P.jumps2 > 0) { P.jumps2--; P.vy = JUMP_V * 1.1; SND.play('jump'); }
    } else if (a === 'd') {
      if (P.air) P.vy = Math.min(P.vy, -24);
      P.slide = 0.75; G.runStats.slides++; taskStep('slides', 1); SND.play('dash');
    } else if (a === 'tap2') useAbility();
  }
  cv.addEventListener('pointerdown', e => { input.sx = e.clientX; input.sy = e.clientY; input.st = performance.now(); input.active = true; input.used = false; });
  cv.addEventListener('pointermove', e => {
    if (!input.active || input.used) return;
    const dx = e.clientX - input.sx, dy = e.clientY - input.sy, th = Math.max(24, innerHeight * 0.06);
    if (Math.abs(dx) < th && Math.abs(dy) < th) return;
    input.used = true;
    act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'));
  });
  cv.addEventListener('pointerup', () => {
    if (input.active && !input.used && performance.now() - input.st < 300) {
      const now = performance.now();
      if (G && G.final && G.final.seg === 3 && G.final.onPanel) meterTap();
      else if (now - input.lastTap < 320) { act('tap2'); input.lastTap = 0; } else input.lastTap = now;
    }
    input.active = false;
  });
  addEventListener('keydown', e => {
    const k = { ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'u', w: 'u', ' ': 'u', ArrowDown: 'd', s: 'd', e: 'tap2' }[e.key];
    if (k === 'tap2' && G && G.final && G.final.onPanel) { meterTap(); return; }
    if (k) { e.preventDefault(); act(k); }
    if (e.key === 'Escape' || e.key === 'p') state === 'play' ? pause() : state === 'pause' && resume();
  });
  $('abil').addEventListener('click', () => act('tap2'));

  /* ============================================================ gameplay */
  function toast(msg, ms) {
    const el = $('toast'); el.textContent = msg; el.classList.remove('hidden');
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.add('hidden'), ms || 1600);
  }
  function burst(x, y, z, col, n) { for (let i = 0; i < (n || 8); i++) G.fx.push({ x, y, z, vx: (rnd() - .5) * 4, vy: 2 + rnd() * 4, vz: (rnd() - .3) * 4, t: 0.6, col }); }
  const multNow = () => (1 + save.msLevel) * (G.x2 > 0 ? 2 : 1) + G.chainBoost;

  function collectGear(o) {
    o.gone = true;
    const m = G.x2 > 0 ? 2 : 1;
    if (o.k === 'heart') { G.hearts++; G.runStats.hearts++; G.rheart = Math.min(1, G.rheart + 0.3); toast(t('heartGear')); SND.play('token'); burst(o.x, o.y, o.z, '#FF5A4A', 14); return; }
    if (o.k === 'key') { G.keys++; toast(t('key')); SND.play('power'); burst(o.x, o.y, o.z, '#FFD45E', 10); return; }
    if (o.k === 'x2') { G.x2 = 10; toast(t('x2')); SND.play('power'); }
    if (o.k === 'blue') {
      G.chase = Math.max(0, G.chase - 0.12);
      if (G.final && G.final.seg === 1) { G.final.blue++; lampsUi(); if (G.final.blue >= 10) nextSeg(); }
      SND.play('shield'); burst(o.x, o.y, o.z, '#5ACBFF', 10); return;
    }
    G.gears += m; G.score += 5 * multNow();
    G.ability = Math.min(1, G.ability + 0.02);
    G.rheart = Math.min(1, G.rheart + (G.golden > 0 ? 0 : 0.006));
    if (G.t - G.chainT < 0.65) G.chain++; else G.chain = 1;
    G.chainT = G.t;
    if (G.chain === 12) { G.chainBoost++; G.chainBoostT = 12; G.runStats.chains++; toast(t('chain', multNow())); SND.play('combo'); }
    taskStep('gears', m);
    SND.play('clack');
  }
  function usePow(p) {
    if (p === 'shield') { G.shield = true; SND.play('shield'); }
    else if (p === 'whistle') whistle();
    else { G.pw[p] = durOf(p); SND.play('power'); }
    toast(t('ab.' + p));
  }
  function whistle() {
    SND.play('whistle');
    const P = G.P, R = 30 + save.up.whistle * 6;
    for (const o of G.objs) {
      if (o.gone || o.z < P.z || o.z > P.z + R) continue;
      if (o.light || o.t === 'smoke' || o.t === 'drop' || o.t === 'coal') {
        o.gone = true; burst(o.x, (o.y0 || 0) + 0.6, o.z, o.gift ? '#FFD45E' : '#C99A62', 10);
        if (o.gift) for (let i = 0; i < 12; i++) addGear(o.lane, 0.6 + (i % 3) * 0.5, o.z + 2 + i * 0.9);
      }
    }
    G.shake = 0.25;
  }
  function useAbility() {
    if (G.ability < 1) return;
    G.ability = 0; G.runStats.ability++; save.stats.ability++;
    usePow(save.equip);
  }
  function startGolden() { G.golden = durOf('heart'); G.rheart = 0; toast(t('golden')); SND.play('life'); $('rheart').classList.add('gold'); }

  // hit-stop: hold the world still for a few frames on an impact (shared deadline, real time)
  let stopUntil = 0;
  function hitStop(sec) { stopUntil = Math.max(stopUntil, performance.now() + sec * 1000); }
  function stumble(o) {
    const P = G.P;
    if (G.golden > 0 || P.inv > 0) return;
    SND.play('bump'); G.shake = 0.3; hitStop(0.06);
    if (o) { P.lane = P.plane; P.laneT = 0; }
    G.runStats.clean = 0;
    if (CH[G.ch].chase || G.final) { G.chase = Math.min(1, G.chase + 0.35); P.inv = 0.8; if (G.chase >= 1) die('caught'); return; }
    if (G.stumbleT > 0) { G.chase = 1; die('caught'); return; }
    G.stumbleT = 6; G.chase = 0.8; P.inv = 0.8; toast(t('stumble'));
  }
  function crash(o, why) {
    const P = G.P;
    if (G.golden > 0) { if (o.len > 40) return; o.gone = true; burst(o.x, (o.y0 || 0) + 1, o.z, '#FFD45E', 12); SND.play('brick'); return; }
    if (P.inv > 0) return;
    if (G.shield) { hitStop(0.05); G.shake = 0.3; G.shield = false; if (o.len <= 40) o.gone = true; P.inv = 1.2; burst(o.x, 1, o.z, '#9EE6FF', 14); SND.play('brick'); toast(t('shieldBroke')); return; }
    die(why || 'crash', o);
  }
  function die(why, o) {
    if (G.dead) return;
    G.dead = { why, t: 0, by: o ? o.t + (o.kind ? ':' + o.kind : '') + (o.oncoming ? ':on' : '') : '' }; G.shake = 0.5; hitStop(0.12);
    SND.play(why === 'fell' ? 'splash' : 'hurt');
    SND.music(false);
  }

  function taskStep(k, n) { if (G.tasks && G.tasks.k === k) { G.tasks.n += n; if (G.tasks.n >= G.tasks.goal) taskDone(); } }
  function taskDone() {
    const r = 15 + G.ch * 5; G.gears += r; G.runStats.tasks++; G.tasks = null; toast(t('taskDone', r)); SND.play('token'); $('hTask').classList.add('hidden');
  }
  function newTask() {
    const k = pick(['gears', 'jumps', 'slides', 'lanes', 'roof']);
    const goal = { gears: 25 + G.ch * 5, jumps: 4 + Math.floor(G.ch / 2), slides: 4, lanes: 10, roof: 80 }[k];
    G.tasks = { k, goal, n: 0, time: 20 };
  }

  function nextSeg() {
    const f = G.final; f.seg++;
    // clear what is ahead so the next segment starts cleanly
    for (const o of G.objs) if (o.z > G.P.z + 12) o.gone = true;
    G.genZ = G.P.z + 26;
    if (f.seg === 2) { f.boss = { lane: 0, x: 0, z: G.P.z + 30, throwT: 2, moveT: 3.5, divert: 0 }; f.hits = 0; }
    if (f.seg === 3) { f.boss = null; }
    lampsUi(); toast(t('seg' + f.seg), 2600);
  }
  function meterTap() {
    const f = G.final; if (!f || !f.onPanel || f.cool > 0) return;
    const x = (Math.sin(f.meter) + 1) / 2;
    if (x > 0.42 && x < 0.58) { f.mhits++; SND.play('token'); G.shake = 0.2; if (f.mhits >= 3) win(); }
    else { SND.play('bump'); G.chase = Math.min(1, G.chase + 0.2); if (G.chase >= 1) die('caught'); }
    f.cool = 0.35; meterUi();
  }
  function win() {
    G.won = true; G.final.onPanel = false; $('meter').classList.add('hidden');
    save.storyDone = true; SND.play('win');
    setTimeout(() => { if (G && G.won) endRun(true); }, 4200);
  }

  function update(dt) {
    const P = G.P;
    G.t += dt;
    if (G.dead) { G.dead.t += dt; if (G.dead.t > 0.9 && state === 'play') offerRevive(); updateFx(dt); return; }
    const ci = chAt(P.z); if (ci !== G.ch) { G.ch = ci; onChapter(ci); }
    const c = CH[G.ch];
    // speed: grows within the chapter's range; the slow clock and golden speed change it
    const prog = Math.min(1, (P.z - (G.mode === 'story' ? c.at : 0)) / 900);
    let v = G.mode === 'daily' ? 12 + Math.min(10, P.z / 240) : c.v[0] + (c.v[1] - c.v[0]) * prog;
    if (G.mode === 'endless' && P.z > CH[6].at) v = Math.min(27, 21 + (P.z - CH[6].at) / 900);
    if (G.final && G.final.onPanel) v = 8;
    if (G.won && G.mode === 'story') v = 0; // the hero stops on the gold wagon and dances
    if (G.pw.clock) v *= 0.72;
    if (G.golden > 0) v *= 1.45;
    G.speed += (v - G.speed) * Math.min(1, dt * 2);
    const spd = G.speed * G.slowmo;
    const pz0 = P.z;
    P.z += spd * dt; G.dist = P.z - G.z0;
    G.score += spd * dt * multNow() * 0.5;
    P.phase += spd * dt * 0.62;

    // lane movement (slower on wet roofs)
    const wet = G.rain > 0.5 && P.y > 1.5;
    const tx = P.lane * LW, rate = wet ? 7 : 16;
    const dx = tx - P.x; P.x += Math.sign(dx) * Math.min(Math.abs(dx), rate * dt * LW * 0.6 + Math.abs(dx) * dt * 6);
    P.lean += ((-dx) * 0.18 - P.lean) * Math.min(1, dt * 10);
    if (P.laneT > 0) P.laneT -= dt;

    // vertical
    P.vy -= G_ACC * dt * (P.vy > 0 ? 1 : 1.25);
    P.y += P.vy * dt;
    const gnd = groundAt(P.x, P.z, P.y);
    if (P.y <= gnd) {
      if (gnd < -10) { if (P.y < -1.2) die('fell'); }
      else { if (P.air && P.vy < -6) SND.play('thud'); P.y = gnd; P.vy = 0; P.air = false; }
    } else if (P.y > gnd + 0.05) P.air = true;
    if (!P.air && P.y > 0 && P.y < gnd + 0.6) P.y = gnd; // follow ramps
    if (P.slide > 0) P.slide -= dt;
    if (P.y > 2) { G.runStats.roof += spd * dt; taskStep('roof', spd * dt); }
    G.runStats.clean += spd * dt; G.runStats.cleanBest = Math.max(G.runStats.cleanBest, G.runStats.clean);

    // objects
    const hh = P.slide > 0 ? SLIDE_H : HERO_H;
    const mag = G.pw.magnet || G.golden > 0;
    for (const o of G.objs) {
      if (o.gone) continue;
      if (o.vz) o.z += o.vz * dt * (G.pw.clock ? 0.6 : 1) * G.slowmo;
      if (o.t === 'gear' || o.t === 'pow') {
        if (mag && o.t === 'gear' && o.z - P.z < 9 && o.z > P.z - 1) { // the magnet pulls gears in
          o.x += (P.x - o.x) * Math.min(1, dt * 9); o.y += (P.y + 0.9 - o.y) * Math.min(1, dt * 9); o.z += (P.z - o.z) * Math.min(1, dt * 6);
        }
        if (Math.abs(o.z - P.z) < 0.85 && Math.abs(o.x - P.x) < 0.95 && o.y > P.y - 0.4 && o.y < P.y + hh + 0.5) {
          if (o.t === 'gear') collectGear(o); else { o.gone = true; usePow(o.p); }
        }
        continue;
      }
      enemyLogic(o, dt);
      if (o.gone || o.len == null) continue;
      // overlap test against the hero box
      const z0 = o.z, z1 = o.z + o.len;
      if (P.z + 0.3 < z0 || P.z - 0.3 > z1) continue;
      if (!inLane(o, P.x, 0.32)) continue;
      touch(o, pz0, hh);
      if (G.dead) return;
    }
    // the switch plates and arches are handled in touch(); gaps through groundAt
    // timers
    for (const k in G.pw) { G.pw[k] -= dt; if (G.pw[k] <= 0) delete G.pw[k]; }
    if (G.x2 > 0) G.x2 -= dt;
    if (G.chainBoostT > 0) { G.chainBoostT -= dt; if (G.chainBoostT <= 0) G.chainBoost = 0; }
    if (G.golden > 0) { G.golden -= dt; if (G.golden <= 0) { P.inv = 1; $('rheart').classList.remove('gold'); } }
    else if (G.rheart >= 1) startGolden();
    if (P.inv > 0) P.inv -= dt;
    if (G.stumbleT > 0) { G.stumbleT -= dt; if (G.stumbleT <= 0) G.chase = 0; }
    if (c.chase || G.final) { G.chase = Math.min(1, G.chase + dt * (G.final ? 0.012 : 0.016)); if (G.chase >= 1) die('caught'); }
    else if (G.stumbleT <= 0) G.chase = Math.max(0, G.chase - dt * 0.3);
    if (G.shake > 0) G.shake -= dt;
    if (G.blur > 0) G.blur -= dt;
    weather(dt, c);
    // in-run tasks
    if (!G.tasks && P.z > G.taskNext && !G.final) { newTask(); G.taskNext = P.z + 380; }
    if (G.tasks) { G.tasks.time -= dt; if (G.tasks.time <= 0) { G.tasks = null; $('hTask').classList.add('hidden'); } }
    // final segments
    if (G.final) finalLogic(dt);
    // tutorial prompts
    if (G.tut) tutLogic();
    // daily end
    if (G.mode === 'daily' && G.dist >= G.dailyLen && !G.won) { G.won = true; endRun(true); return; }
    // housekeeping
    if (G.objs.length > 400 || (G.t % 1) < dt) G.objs = G.objs.filter(o => !o.gone && o.z + (o.len || 1) > P.z - 12);
    G.props = G.props.filter(p => p.z > cam.z - 2);
    generate(); genProps();
    updateFx(dt);
  }

  function touch(o, pz0, hh) {
    const P = G.P;
    const top = o.y0 + o.h;
    switch (o.t) {
      case 'gap': case 'signal': case 'arrow': case 'catenary': case 'worker': case 'crow': case 'ramp': return;
      case 'switch':
        if (P.y > 0.4 || o.used) return;
        o.used = true; SND.play('valve');
        if (o.finalPlate) { finalSwitch(o); return; }
        if (o.to != null) { P.plane = P.lane; P.lane = o.to; toast(t('diverted'), 900); }
        return;
      case 'secretArch':
        if (P.y > 1 || o.used) return;
        o.used = true; G.secret = 130; G.runStats.secrets++; toast(t('secret')); SND.play('token');
        for (const q of G.objs) if (q.z > P.z + 4 && q.t !== 'gear') q.gone = true;
        G.genZ = P.z + 6;
        return;
      case 'gantry':
        if (o.on) return;
        o.on = true; G.chase = Math.max(0, G.chase - 0.25); toast(t('signalOn')); SND.play('check'); return;
      case 'gate':
        if (G.keys > 0 || G.golden > 0) { if (G.golden <= 0) G.keys--; o.gone = true; toast(t('gateOpen')); SND.play('brick'); burst(o.x, 1.5, o.z, '#C99A62', 16); return; }
        crash(o); return;
      case 'smoke': case 'spider': case 'coal':
        if (P.y > top - 0.05 || P.y + hh < o.y0) return;
        if (o.t === 'smoke') { G.blur = 1.6; o.gone = true; }
        stumble(null); o.gone = true; return;
      case 'drop':
        if (o.y0 > P.y + hh || o.y0 + 0.5 < P.y) return;
        o.gone = true; stumble(null); return;
    }
    // solid boxes
    if (P.y >= top - 0.45 && o.walk) return; // standing on it
    if (P.y >= top - 0.02 || P.y + hh <= o.y0) return; // above or below it (a wire is passed below while sliding)
    const front = pz0 + 0.3 <= o.z - (o.vz ? o.vz * 0.02 : 0) + 0.15;
    if (front || o.t === 'wire' || o.t === 'barrier') crash(o);
    else if (P.laneT > 0) stumble(o);
    else crash(o);
  }

  function enemyLogic(o, dt) {
    const P = G.P;
    if (o.t === 'wagon' && o.oncoming && !o.warned && o.z - P.z < 70 && o.kind === 'loco') { o.warned = true; SND.play('horn'); }
    if (o.t === 'worker' && !o.thrown && o.z - P.z < 46 && o.z - P.z > 20) {
      o.thrown = 1; const lane = P.lane;
      G.objs.push({ t: 'ball', lane, x: o.x, fx: o.x, tx: lane * LW, y0: ROOF + 1.4, z: o.z, fz: o.z, tz: P.z + G.speed * 1.4 + 4, tt: 0, dur: 0.9 });
    }
    if (o.t === 'ball') {
      o.tt += dt; const k = Math.min(1, o.tt / o.dur);
      o.x = o.fx + (o.tx - o.fx) * k; o.z = o.fz + (o.tz - o.fz) * k; o.y0 = (ROOF + 1.4) * (1 - k) + Math.sin(k * Math.PI) * 2;
      if (k >= 1) { o.gone = true; G.objs.push({ t: 'smoke', lane: o.lane, x: o.tx, z: o.tz - 1, len: 2, w: 2, y0: 0, h: 2, soft: true, born: G.t }); }
    }
    if (o.t === 'spider') { o.x = Math.sin(G.t * 1.5 + o.ph) * LW * (lmin() === 0 ? 0.5 : 1) + (lmin() === 0 ? LW / 2 : 0); }
    if (o.t === 'crow') {
      o.z += G.speed * 0.6 * dt; // flies ahead slowly
      if (!o.dropped && o.z - P.z < 34) {
        o.dropped = 1;
        G.objs.push({ t: 'drop', lane: P.lane, x: P.lane * LW, z: P.z + G.speed * 1.15, len: 1, y0: 6, kind: 'coal', armed: 1, w: 1.2 });
      }
      if (o.z - P.z > 80) o.gone = true;
    }
    if (o.t === 'drop') {
      if (!o.armed && o.z - P.z < 26) o.armed = 1;
      if (o.armed) { o.vy = (o.vy || 0) - 18 * dt; o.y0 = Math.max(0, o.y0 + o.vy * dt); if (o.y0 <= 0 && !o.landed) { o.landed = true; SND.play('thud'); o.t = 'coal'; o.h = 0.45; o.y0 = 0; o.soft = true; } }
    }
    if (o.t === 'smoke' && G.t - o.born > 4) o.gone = true;
  }

  function finalLogic(dt) {
    const f = G.final, P = G.P;
    if (f.toldSeg !== f.seg) { f.toldSeg = f.seg; toast(t('seg' + f.seg), 2600); lampsUi(); }
    if (f.seg === 2 && f.boss) {
      const b = f.boss;
      b.z = P.z + 30 + Math.sin(G.t) * 2 + (b.divert > 0 ? (1 - b.divert) * 0 : 0);
      if (b.divert > 0) { b.divert -= dt; b.x += (b.side * LW * 3 - b.x) * dt * 2; if (b.divert <= 0) { b.lane = pick([-1, 0, 1].filter(l => l !== b.lastLane)); b.x = b.side * LW * 3; } }
      else {
        b.x += (b.lane * LW - b.x) * Math.min(1, dt * 3);
        b.throwT -= dt;
        if (b.throwT <= 0) { b.throwT = 2.2; G.objs.push({ t: 'ball', lane: P.lane, x: b.x, fx: b.x, tx: P.lane * LW, y0: 3, z: b.z, fz: b.z, tz: P.z + G.speed * 1.3 + 3, tt: 0, dur: 1.0 }); }
        b.moveT -= dt;
        if (b.moveT <= 0) { b.moveT = 4; b.lane = pick([-1, 0, 1].filter(l => l !== b.lane)); }
      }
    }
    if (f.seg === 3) {
      f.onPanel = !!(f.panelWagon && !f.panelWagon.gone && P.z > f.panelWagon.z + 6 && P.y > 2 && Math.abs(P.x) < 1);
      if (f.onPanel && !G.won) { f.meter += dt * (2.4 + f.mhits * 0.7); if (f.cool > 0) f.cool -= dt; meterUi(); $('meter').classList.remove('hidden'); }
      // missed the control wagon: another one comes, and the hint says where to go
      if (f.panelWagon && !G.won && P.z > f.panelWagon.z + f.panelWagon.len - 3) { f.panelWagon = null; f.panelBuilt = false; G.genZ = Math.max(G.genZ, P.z + 20); $('meter').classList.add('hidden'); toast(t('toPanel'), 2200); }
      if (f.panelWagon && !f.toldPanel && P.y > 2 && Math.abs(P.x) >= 1 && P.z > f.panelWagon.z + 2) { f.toldPanel = true; toast(t('toPanel'), 2200); }
    }
  }
  function finalSwitch(o) {
    const f = G.final, b = f.boss; if (!b || b.divert > 0) return;
    f.hits++; b.lastLane = b.lane; b.side = b.lane >= 0 ? 1 : -1; if (b.lane === 0) b.side = pick([-1, 1]); b.divert = 1.6; b.moveT = 4;
    toast(t('switched', f.hits)); G.chase = Math.max(0, G.chase - 0.15); lampsUi();
    if (f.hits >= 3) nextSeg();
  }

  function onChapter(ci) {
    if (G.mode === 'story' || G.mode === 'endless') {
      if (ci > save.reached && G.mode === 'story') { save.reached = ci; persist(); }
      toast(chName(ci), 2200);
    }
    const c = CH[ci];
    if (c.dark) setTimeout(() => state === 'play' && toast(t('dark')), 2400);
    if (c.chase) { G.chase = Math.max(G.chase, 0.3); setTimeout(() => state === 'play' && toast(t('fogC')), 2400); }
    SND.track(ci >= 6 ? 'music-west' : 'music-north');
    if (state === 'play') SND.music(true);
  }

  function weather(dt, c) {
    const P = G.P;
    if (c.wind) {
      const w = G.wind; w.t -= dt;
      if (w.t < 1.3 && !w.warn) { w.warn = 1; w.dir = pick([-1, 1]); toast(t('wind'), 1100); }
      if (w.t <= 0) {
        w.t = 7 + rnd() * 5; w.warn = 0;
        if (!P.air) { const nl = P.lane + w.dir; if (nl >= lmin() && nl <= 1) { P.plane = P.lane; P.lane = nl; P.laneT = 0.25; } }
        G.gust = 0.6;
      }
    }
    if (G.gust > 0) G.gust -= dt;
    if (c.sand) { G.sandT -= dt; if (G.sandT <= 0) { G.sandT = 14 + rnd() * 6; G.sandOn = 6; toast(t('sand')); } }
    if (G.sandOn > 0) G.sandOn -= dt;
    G.sand += ((G.sandOn > 0 ? 1 : 0) - G.sand) * Math.min(1, dt * 1.5);
    if (c.rain) { G.rainT -= dt; if (G.rainT <= 0) { G.rainOn = !G.rainOn; G.rainT = G.rainOn ? 12 : 14; if (G.rainOn) toast(t('rain')); } }
    else G.rainOn = false;
    G.rain += ((G.rainOn ? 1 : 0) - G.rain) * Math.min(1, dt);
  }

  function tutLogic() {
    const P = G.P;
    if (G.tut.wait) return;
    for (const o of G.objs) {
      if (!o.tut || o.tutDone || o.z - P.z > 11 || o.z < P.z) continue;
      o.tutDone = true;
      const need = { up: 'u', down: 'd', r: 'r', l: 'l', ramp: 'ramp' }[o.tut];
      if (need === 'ramp') { tutShow('tutRamp', 'u'); setTimeout(() => $('tut').classList.add('hidden'), 2500); return; }
      if (need === 'r' && P.lane === 1) continue;
      if (need === 'l' && P.lane === 0) continue;
      G.tut.wait = need; G.slowmo = 0.12;
      tutShow({ u: 'tutUp', d: 'tutDown', l: 'tutLR', r: 'tutLR' }[need], need);
    }
  }
  function tutShow(key, cls) { const el = $('tut'); el.className = cls; $('tutText').textContent = t(key); }

  function updateFx(dt) {
    for (const p of G.fx) { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vy -= 12 * dt; }
    G.fx = G.fx.filter(p => p.t > 0);
  }

  /* ============================================================ drawing */
  function pj(x, y, z) { const dz = Math.max(0.05, z - cam.z), s = F / dz; return [W / 2 + (x - cam.x) * s, hy + (cam.y - y) * s, s]; }
  function quad(a, b, c, d, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill(); }
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; r = Math.min(255, r * k) | 0; g = Math.min(255, g * k) | 0; b = Math.min(255, b * k) | 0; return `rgb(${r},${g},${b})`; }
  // a box seen from behind: its sides, top and the near face (the far face never shows)
  function box(x, y0, z0, w, h, len, col, img, frontCol) {
    const zn = Math.max(z0, cam.z + 0.9), zf = z0 + len; if (zf <= zn) return null;
    const xl = x - w / 2, xr = x + w / 2, yt = y0 + h;
    const A = pj(xl, yt, zn), B = pj(xr, yt, zn), C = pj(xr, y0, zn), D = pj(xl, y0, zn);
    const A2 = pj(xl, yt, zf), B2 = pj(xr, yt, zf), C2 = pj(xr, y0, zf), D2 = pj(xl, y0, zf);
    if (cam.x < xl - 0.01) quad(D, A, A2, D2, shade(col, 0.72));
    if (cam.x > xr + 0.01) quad(B, C, C2, B2, shade(col, 0.72));
    if (cam.y > yt) quad(A, B, B2, A2, shade(col, 1.12));
    if (zn > z0 + 0.01) return null; // the near face is behind the camera
    if (img) ctx.drawImage(img, A[0], A[1], B[0] - A[0], D[1] - A[1]);
    else quad(A, B, C, D, frontCol || col);
    return [A[0], A[1], B[0] - A[0], D[1] - A[1]];
  }

  // pre-rendered gear sprites
  function gearSprite(fill, edge, mark) {
    const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d');
    g.translate(48, 48);
    g.fillStyle = fill; g.strokeStyle = edge; g.lineWidth = 4; g.beginPath();
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, r = i % 2 ? 34 : 44; const a2 = a + Math.PI / 20; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.lineTo(Math.cos(a2) * r, Math.sin(a2) * r); }
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(-8, -10, 18, 0, 7); g.fill();
    g.fillStyle = edge; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill();
    if (mark) mark(g);
    return c;
  }
  const GEAR = {
    n: gearSprite('#F2C14E', '#7A5310'),
    x2: gearSprite('#FFB23E', '#8A3A10', g => { g.fillStyle = '#fff'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('×2', 0, 1); }),
    heart: gearSprite('#E0503F', '#5A1410', g => { g.fillStyle = '#FFE08A'; g.beginPath(); g.moveTo(0, 14); g.bezierCurveTo(-26, -6, -10, -24, 0, -10); g.bezierCurveTo(10, -24, 26, -6, 0, 14); g.fill(); }),
    blue: gearSprite('#56C6FF', '#0E4E8A'),
    key: gearSprite('#F2C14E', '#7A5310', g => { g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(-6, 0, 7, 0, 7); g.moveTo(1, 0); g.lineTo(18, 0); g.lineTo(18, 7); g.moveTo(11, 0); g.lineTo(11, 6); g.stroke(); })
  };
  const POWCOL = { magnet: '#D86A3A', shoe: '#3A8F4A', clock: '#3A7FD0', shield: '#5AB8E0', whistle: '#C9A23B', heart: '#E2B33C' };
  function powIcon(g, p, s) {
    const art = IMG[p === 'heart' ? 'gear_heart' : 'pw_' + p];
    if (art) { const k = s * 0.84 / Math.max(art.naturalWidth, art.naturalHeight); g.drawImage(art, -art.naturalWidth * k / 2, -art.naturalHeight * k / 2, art.naturalWidth * k, art.naturalHeight * k); return; }
    g.save(); g.scale(s / 48, s / 48); g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = POWCOL[p]; g.strokeStyle = '#2B1A12'; g.lineWidth = 3;
    if (p === 'magnet') { g.lineWidth = 9; g.strokeStyle = '#C0502A'; g.beginPath(); g.arc(0, -2, 12, Math.PI, 0); g.lineTo(12, 14); g.moveTo(-12, -2); g.lineTo(-12, 14); g.stroke(); g.strokeStyle = '#ddd'; g.beginPath(); g.moveTo(-12, 10); g.lineTo(-12, 16); g.moveTo(12, 10); g.lineTo(12, 16); g.stroke(); }
    if (p === 'shoe') { g.beginPath(); g.moveTo(-16, -8); g.lineTo(-4, -8); g.lineTo(-2, 4); g.lineTo(16, 8); g.lineTo(16, 14); g.lineTo(-16, 14); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#FFD45E'; g.fillRect(-16, 10, 32, 4); }
    if (p === 'clock') { g.beginPath(); g.arc(0, 2, 16, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 2, 12, 0, 7); g.fill(); g.beginPath(); g.moveTo(0, 2); g.lineTo(0, -7); g.moveTo(0, 2); g.lineTo(6, 6); g.stroke(); g.fillStyle = POWCOL.clock; g.fillRect(-4, -18, 8, 5); }
    if (p === 'shield') { g.beginPath(); g.moveTo(0, -18); g.lineTo(15, -11); g.quadraticCurveTo(14, 10, 0, 18); g.quadraticCurveTo(-14, 10, -15, -11); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#E2B33C'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); }
    if (p === 'whistle') { g.beginPath(); g.roundRect ? g.roundRect(-16, -6, 26, 14, 6) : g.rect(-16, -6, 26, 14); g.fill(); g.stroke(); g.fillRect(8, -2, 10, 6); g.strokeStyle = '#fff'; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-10, -12, 4 + i * 4, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); } }
    if (p === 'heart') { g.drawImage(GEAR.heart, -18, -18, 36, 36); }
    g.restore();
  }
  function iconCanvas(p, size) { const c = document.createElement('canvas'); c.width = c.height = size * 2; const g = c.getContext('2d'); g.translate(size, size); powIcon(g, p, size * 1.6); return c; }

  function fogAlpha(dz) { const dd = drawDist(); return Math.max(0, Math.min(1, (dd - dz) / (dd * 0.3))); }
  function drawDist() { const c = CH[G.ch]; let d = c.dark ? 70 : c.fog ? 62 : 125; return d - G.sand * 75; }

  function drawSky(c) {
    const g = ctx.createLinearGradient(0, 0, 0, hy);
    g.addColorStop(0, c.sky[0]); g.addColorStop(1, c.sky[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, hy + 2);
    const art = IMG['bg_' + G.ch], bg = art || BGS[G.ch];
    if (bg && bg.complete && bg.naturalWidth) {
      // a wide backdrop on the horizon; it slides a little with the camera
      const h = hy * 1.18, w = h * bg.naturalWidth / (bg.naturalHeight * (art ? 1 : 0.62)), sy = art ? 0 : bg.naturalHeight * 0.05, sh = art ? bg.naturalHeight : bg.naturalHeight * 0.62;
      const x0 = -((cam.x * 6 * dpr + G.P.z * 0.4 * dpr) % w) - w;
      for (let x = x0; x < W; x += w) ctx.drawImage(bg, 0, sy, bg.naturalWidth, sh, x, hy + 2 - h, w + 1, h);
    }
    // haze at the horizon
    const hz = ctx.createLinearGradient(0, hy - H * 0.12, 0, hy + H * 0.04);
    hz.addColorStop(0, `rgba(${c.fogc},0)`); hz.addColorStop(1, `rgba(${c.fogc},.85)`);
    ctx.fillStyle = hz; ctx.fillRect(0, hy - H * 0.12, W, H * 0.16);
  }
  function drawGround(c) {
    const zn = cam.z + 0.9, zf = cam.z + drawDist();
    const g = ctx.createLinearGradient(0, hy, 0, H);
    g.addColorStop(0, `rgb(${c.fogc})`); g.addColorStop(0.25, c.ground); g.addColorStop(1, shade(c.ground, 0.8));
    ctx.fillStyle = g; ctx.fillRect(0, hy, W, H - hy);
    if (c.bridge) { // river below with sparkles
      ctx.fillStyle = 'rgba(255,255,255,.25)';
      for (let i = 0; i < 26; i++) { const z = cam.z + 3 + ((i * 7.3 - G.P.z * 0.2) % 90 + 90) % 90, x = ((i * 37) % 30) - 15; const p = pj(x, -6, z); ctx.fillRect(p[0], p[1], p[2] * 1.2, Math.max(1, p[2] * 0.08)); }
    }
    const L = lmin();
    const xl = L * LW - LW / 2 - 0.5, xr = 1.5 * LW + 0.5;
    const a = pj(xl, 0, zn), b = pj(xr, 0, zn), cc = pj(xr, 0, zf), d = pj(xl, 0, zf);
    if (c.bridge) { // the deck edges of the bridge
      quad(pj(xl - 0.4, 0, zn), pj(xr + 0.4, 0, zn), pj(xr + 0.4, 0, zf), pj(xl - 0.4, 0, zf), '#4E4A46');
    }
    quad(a, b, cc, d, c.bed);
    // gravel speckle bands give a sense of speed
    ctx.fillStyle = 'rgba(0,0,0,.08)';
    for (let z = Math.ceil(zn / 3) * 3; z < zf; z += 3) {
      if (Math.floor(z / 3) % 2) continue;
      const p1 = pj(xl, 0, z), p2 = pj(xr, 0, z + 1.5); ctx.fillRect(p1[0], p2[1], p2[0] - p1[0], p1[1] - p2[1]);
    }
    const gaps = G.objs.filter(o => o.t === 'gap' && !o.gone);
    for (let l = L; l <= 1; l++) {
      const x = l * LW;
      // sleepers
      ctx.fillStyle = '#5A3A26';
      for (let z = Math.ceil(zn / 1.05) * 1.05; z < zf; z += 1.05) {
        const p = pj(x - 0.95, 0, z), q = pj(x + 0.95, 0, z);
        const th = Math.max(1, p[2] * 0.22); if (p[2] * 1.05 < 2.2) break;
        if (gaps.some(o => o.lane === l && z > o.z && z < o.z + o.len)) continue;
        ctx.fillRect(p[0], p[1] - th, q[0] - p[0], th);
      }
      // rails
      for (const s of [-0.72, 0.72]) {
        const r0 = pj(x + s - 0.06, 0.12, zn), r1 = pj(x + s + 0.06, 0.12, zn), r2 = pj(x + s + 0.06, 0.12, zf), r3 = pj(x + s - 0.06, 0.12, zf);
        quad(r0, r1, r2, r3, '#B9C2CC');
      }
    }
    for (const o of gaps) { // a missing stretch of track: the river (bridge) or a dark pit shows through
      const z0 = Math.max(o.z, zn), z1 = Math.min(o.z + o.len, zf); if (z1 <= z0) continue;
      quad(pj(o.x - LW / 2, 0.02, z0), pj(o.x + LW / 2, 0.02, z0), pj(o.x + LW / 2, 0.02, z1), pj(o.x - LW / 2, 0.02, z1), c.bridge ? '#2A88C4' : '#1C120E');
      const e0 = pj(o.x - LW / 2, 0.02, z1), e1 = pj(o.x + LW / 2, 0.02, z1);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(e0[0], e0[1], e1[0] - e0[0], Math.max(2, e0[2] * 0.15));
    }
  }

  const WAGCOL = { brown: '#7A4A2E', red: '#A8392C', green: '#3E6B4A', blue: '#2F5A8A', loco: '#2A2E3A', water: '#2E7FB8', shop: '#6A5A8A', gold: '#C9A23B', fog: '#3A3446' };
  function drawObj(o) {
    const dz = o.z - cam.z; if (dz > drawDist() || o.z + (o.len || 1) < cam.z + 0.9) return;
    ctx.globalAlpha = fogAlpha(dz);
    const P = G.P;
    switch (o.t) {
      case 'wagon': {
        const col = WAGCOL[o.kind] || '#7A4A2E';
        const art = IMG[o.kind === 'loco' ? 'loco_front' : o.kind === 'fog' ? 'wagon_fog' : ['water', 'shop', 'gold'].includes(o.kind) ? 'wagon_' + o.kind : 'wagon_back'];
        // wheels (dark band under the body)
        box(o.x, 0, o.z + 0.4, o.w * 0.86, 0.45, o.len - 0.8, '#222');
        const r = box(o.x, 0.42, o.z, o.w, o.h - 0.42, o.len, col, art);
        if (r && !art) wagonFace(o, r, col);
        if (o.kind === 'loco' && r && G.t % 0.5 < 0.25 && o.z - P.z < 70) { ctx.fillStyle = 'rgba(255,240,170,.9)'; ctx.beginPath(); ctx.arc(r[0] + r[2] / 2, r[1] + r[3] * 0.28, r[2] * 0.12, 0, 7); ctx.fill(); }
        if (o.kind === 'loco' || o.kind === 'fog') puff(o.x, ROOF + 0.8, o.z + 2, o.kind === 'fog' && !G.won);
        break;
      }
      case 'ramp': {
        const zn = Math.max(o.z, cam.z + 0.9), z1 = o.z + o.len, k0 = (zn - o.z) / o.len;
        if (z1 <= zn) break;
        const a = pj(o.x - o.w / 2, k0 * o.h, zn), b = pj(o.x + o.w / 2, k0 * o.h, zn), c = pj(o.x + o.w / 2, o.h, z1), d = pj(o.x - o.w / 2, o.h, z1);
        quad(a, b, c, d, '#9A7A4E');
        ctx.strokeStyle = 'rgba(60,40,20,.6)'; ctx.lineWidth = Math.max(1, a[2] * 0.05);
        for (let k = 0.15; k < 1; k += 0.2) { const z = o.z + o.len * k; if (z < zn) continue; const p = pj(o.x - o.w / 2, o.h * k, z), q = pj(o.x + o.w / 2, o.h * k, z); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
        ctx.fillStyle = '#F2C14E'; for (const s of [-1, 1]) { const p = pj(o.x + s * o.w / 2, k0 * o.h, zn), q = pj(o.x + s * o.w / 2, o.h, z1); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineWidth = Math.max(2, p[2] * 0.1); ctx.strokeStyle = '#F2C14E'; ctx.stroke(); }
        break;
      }
      case 'crate': {
        const r = box(o.x, 0, o.z, o.w, o.h, o.len, o.gift ? '#B8862E' : '#9A6A3A', IMG[o.gift ? 'giftcrate' : 'crate']);
        if (r && !IMG.crate) { ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = Math.max(1, r[2] * 0.06); ctx.strokeRect(r[0], r[1], r[2], r[3]); ctx.beginPath(); ctx.moveTo(r[0], r[1]); ctx.lineTo(r[0] + r[2], r[1] + r[3]); ctx.moveTo(r[0] + r[2], r[1]); ctx.lineTo(r[0], r[1] + r[3]); ctx.stroke(); if (o.gift) { ctx.fillStyle = '#FFD45E'; ctx.fillRect(r[0] + r[2] * 0.42, r[1], r[2] * 0.16, r[3]); } }
        break;
      }
      case 'cart': {
        const r = box(o.x, 0.25, o.z, o.w, o.h - 0.25, o.len, '#C9702E', IMG.cart);
        if (r && !IMG.cart) { ctx.fillStyle = '#222'; ctx.fillRect(r[0] + r[2] * 0.1, r[1] + r[3], r[2] * 0.2, r[3] * 0.3); ctx.fillRect(r[0] + r[2] * 0.7, r[1] + r[3], r[2] * 0.2, r[3] * 0.3); ctx.fillStyle = '#FFE08A'; ctx.fillRect(r[0] + r[2] * 0.1, r[1] + r[3] * 0.2, r[2] * 0.15, r[3] * 0.2); ctx.fillRect(r[0] + r[2] * 0.75, r[1] + r[3] * 0.2, r[2] * 0.15, r[3] * 0.2); }
        break;
      }
      case 'barrier': {
        const a = pj(o.x - o.w / 2, o.h, o.z), b = pj(o.x + o.w / 2, 0, o.z);
        if (IMG.barrier) { ctx.drawImage(IMG.barrier, a[0], a[1], b[0] - a[0], b[1] - a[1]); break; }
        const w = b[0] - a[0], h = b[1] - a[1];
        ctx.fillStyle = '#5A4038'; ctx.fillRect(a[0], a[1], w * 0.1, h); ctx.fillRect(a[0] + w * 0.9, a[1], w * 0.1, h);
        for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#2B1A12' : '#F2C14E'; ctx.fillRect(a[0] + w * (0.1 + i * 0.8 / 6), a[1] + h * 0.05, w * 0.8 / 6 + 1, h * 0.32); }
        ctx.fillStyle = '#7A5A48'; ctx.fillRect(a[0] + w * 0.1, a[1] + h * 0.55, w * 0.8, h * 0.12);
        break;
      }
      case 'wire': {
        const a = pj(o.x - o.w / 2 - 0.2, o.y0 + o.h, o.z), b = pj(o.x + o.w / 2 + 0.2, o.y0, o.z), g0 = pj(0, 0, o.z);
        if (IMG.wire) { ctx.drawImage(IMG.wire, a[0], a[1] - (g0[1] - a[1]) * 0.6, b[0] - a[0], (b[1] - a[1]) * 1.6); break; }
        const w = b[0] - a[0], h = b[1] - a[1];
        ctx.strokeStyle = '#2B1A12'; ctx.lineWidth = Math.max(1.5, a[2] * 0.05);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + w / 2, a[1] + h * 0.5, b[0], a[1]); ctx.stroke();
        ctx.fillStyle = '#D8483B'; for (let i = 0; i < 3; i++) { const x = a[0] + w * (0.25 + i * 0.25); ctx.beginPath(); ctx.moveTo(x - h * 0.3, a[1] + h * 0.35); ctx.lineTo(x + h * 0.3, a[1] + h * 0.35); ctx.lineTo(x, a[1] + h * 0.9); ctx.fill(); }
        // posts
        ctx.fillStyle = '#4A4038'; ctx.fillRect(a[0] - a[2] * 0.08, a[1], a[2] * 0.1, g0[1] - a[1]); ctx.fillRect(b[0], a[1], a[2] * 0.1, g0[1] - a[1]);
        break;
      }
      case 'gate': {
        const r = box(o.x, 0, o.z, o.w, o.h, o.len, '#4A3A30', IMG.gate);
        if (r && !IMG.gate) {
          ctx.fillStyle = '#7A6250'; for (let i = 0; i < 5; i++) ctx.fillRect(r[0] + r[2] * (0.06 + i * 0.19), r[1] + r[3] * 0.08, r[2] * 0.12, r[3] * 0.88);
          ctx.fillStyle = '#F2C14E'; ctx.beginPath(); ctx.arc(r[0] + r[2] / 2, r[1] + r[3] * 0.45, r[2] * 0.14, 0, 7); ctx.fill();
          ctx.fillStyle = '#2B1A12'; ctx.fillRect(r[0] + r[2] * 0.48, r[1] + r[3] * 0.43, r[2] * 0.04, r[3] * 0.1);
        }
        break;
      }
      case 'signal': case 'gantry': {
        const x = o.t === 'signal' ? o.x + o.side * 1.25 : o.x, p = pj(x, 0, o.z), top = pj(x, o.t === 'gantry' ? 3.4 : 2.8, o.z), s = p[2];
        const red = o.t === 'signal' || !o.on;
        const im = IMG[red ? 'signal_red' : 'signal_green'];
        if (o.t === 'gantry') { // a frame over the lane
          const a = pj(o.x - 1.05, 3.4, o.z), b = pj(o.x + 1.05, 0, o.z);
          ctx.fillStyle = '#3A3A44'; ctx.fillRect(a[0], a[1], s * 0.14, b[1] - a[1]); ctx.fillRect(b[0] - s * 0.14, a[1], s * 0.14, b[1] - a[1]); ctx.fillRect(a[0], a[1], b[0] - a[0], s * 0.18);
        }
        if (im) { ctx.drawImage(im, top[0] - s * 0.4, top[1] - s * 0.2, s * 0.8, s * 1.2); break; }
        ctx.fillStyle = '#3A3A44'; if (o.t === 'signal') ctx.fillRect(p[0] - s * 0.06, top[1], s * 0.12, p[1] - top[1]);
        ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(top[0], top[1], s * 0.3, 0, 7); ctx.fill();
        const on = red ? (G.t % 0.6 < 0.4) : true;
        ctx.fillStyle = red ? (on ? '#FF3B2E' : '#661A14') : '#5CFF6A'; ctx.beginPath(); ctx.arc(top[0], top[1], s * 0.22, 0, 7); ctx.fill();
        if (red && on) { ctx.strokeStyle = '#fff'; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(top[0] - s * 0.1, top[1] - s * 0.1); ctx.lineTo(top[0] + s * 0.1, top[1] + s * 0.1); ctx.moveTo(top[0] + s * 0.1, top[1] - s * 0.1); ctx.lineTo(top[0] - s * 0.1, top[1] + s * 0.1); ctx.stroke(); }
        break;
      }
      case 'switch': {
        const z1 = o.z + o.len, a = pj(o.x - 0.8, 0.05, o.z), b = pj(o.x + 0.8, 0.05, o.z), c = pj(o.x + 0.8, 0.05, z1), d = pj(o.x - 0.8, 0.05, z1);
        quad(a, b, c, d, o.used ? '#5A8A5A' : '#C9A23B');
        const m = pj(o.x, 0.05, o.z + o.len / 2), s = m[2];
        ctx.fillStyle = '#2B1A12'; ctx.beginPath();
        const dir = o.to == null ? 0 : Math.sign(o.to - o.lane);
        if (dir) { ctx.moveTo(m[0] + dir * s * 0.6, m[1]); ctx.lineTo(m[0] - dir * s * 0.1, m[1] - s * 0.2); ctx.lineTo(m[0] - dir * s * 0.1, m[1] + s * 0.2); }
        else { ctx.arc(m[0], m[1], s * 0.2, 0, 7); }
        ctx.fill();
        // the lever beside it
        const lv = pj(o.x + 1.05, 0, o.z + 0.6), s2 = lv[2];
        if (IMG.switch) ctx.drawImage(IMG.switch, lv[0] - s2 * 0.4, lv[1] - s2 * 1.0, s2 * 0.8, s2);
        else { ctx.strokeStyle = '#4A3A30'; ctx.lineWidth = s2 * 0.08; ctx.beginPath(); ctx.moveTo(lv[0], lv[1]); ctx.lineTo(lv[0] + (o.used ? -1 : 1) * s2 * 0.35, lv[1] - s2 * 0.8); ctx.stroke(); ctx.fillStyle = '#D8483B'; ctx.beginPath(); ctx.arc(lv[0] + (o.used ? -1 : 1) * s2 * 0.35, lv[1] - s2 * 0.8, s2 * 0.1, 0, 7); ctx.fill(); }
        break;
      }
      case 'arrow': {
        const m = pj(o.x, o.y || 0.6, o.z), s = m[2], dir = Math.sign(o.to - o.lane);
        ctx.fillStyle = '#FFD45E'; ctx.strokeStyle = '#7A5310'; ctx.lineWidth = s * 0.04;
        ctx.beginPath(); ctx.moveTo(m[0] + dir * s * 0.55, m[1]); ctx.lineTo(m[0] - dir * s * 0.05, m[1] - s * 0.35); ctx.lineTo(m[0] - dir * s * 0.05, m[1] - s * 0.12); ctx.lineTo(m[0] - dir * s * 0.45, m[1] - s * 0.12); ctx.lineTo(m[0] - dir * s * 0.45, m[1] + s * 0.12); ctx.lineTo(m[0] - dir * s * 0.05, m[1] + s * 0.12); ctx.lineTo(m[0] - dir * s * 0.05, m[1] + s * 0.35); ctx.closePath(); ctx.fill(); ctx.stroke();
        break;
      }
      case 'gear': {
        const p = pj(o.x, o.y, o.z), s = p[2] * 0.75, k = Math.abs(Math.cos(G.t * 4 + o.z * 0.3)) * 0.8 + 0.2;
        const im = IMG[o.k === 'n' ? 'gear' : 'gear_' + o.k] || GEAR[o.k];
        ctx.drawImage(im, p[0] - s * k / 2, p[1] - s / 2, s * k, s);
        break;
      }
      case 'pow': {
        const p = pj(o.x, o.y + Math.sin(G.t * 3) * 0.15, o.z), s = p[2] * 0.9;
        ctx.fillStyle = 'rgba(120,255,140,.35)'; ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.62, 0, 7); ctx.fill();
        ctx.fillStyle = '#DFF5D8'; ctx.strokeStyle = '#2E8A3E'; ctx.lineWidth = s * 0.06; ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.45, 0, 7); ctx.fill(); ctx.stroke();
        const im = IMG['pw_' + o.p];
        if (im) ctx.drawImage(im, p[0] - s * 0.4, p[1] - s * 0.4, s * 0.8, s * 0.8); else { ctx.save(); ctx.translate(p[0], p[1]); powIcon(ctx, o.p, s * 0.75); ctx.restore(); }
        break;
      }
      case 'worker': {
        const p = pj(o.x, ROOF, o.z), s = p[2];
        if (IMG.worker) { ctx.drawImage(IMG.worker, p[0] - s * 0.5, p[1] - s * 1.8, s, s * 1.8); break; }
        ctx.fillStyle = '#4A4458'; ctx.fillRect(p[0] - s * 0.25, p[1] - s * 1.3, s * 0.5, s * 1.3);
        ctx.fillStyle = '#6A6478'; ctx.beginPath(); ctx.arc(p[0], p[1] - s * 1.45, s * 0.2, 0, 7); ctx.fill();
        ctx.fillStyle = '#FF5A4A'; ctx.fillRect(p[0] - s * 0.1, p[1] - s * 1.5, s * 0.06, s * 0.05); ctx.fillRect(p[0] + s * 0.04, p[1] - s * 1.5, s * 0.06, s * 0.05);
        puff(o.x + 0.3, ROOF + 1.6, o.z, true, 0.5);
        break;
      }
      case 'ball': { const p = pj(o.x, o.y0, o.z), s = p[2]; ctx.fillStyle = '#5A5468'; ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.35, 0, 7); ctx.fill(); break; }
      case 'smoke': {
        const p = pj(o.x, 0.9, o.z + 1), s = p[2];
        if (IMG.smoke) { ctx.drawImage(IMG.smoke, p[0] - s * 1.2, p[1] - s, s * 2.4, s * 1.9); break; }
        ctx.fillStyle = 'rgba(70,66,84,.82)';
        for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(p[0] + Math.cos(i * 1.7 + G.t) * s * 0.55, p[1] + Math.sin(i * 2.3) * s * 0.4, s * (0.45 + (i % 3) * 0.12), 0, 7); ctx.fill(); }
        break;
      }
      case 'spider': {
        const p = pj(o.x, o.y0 + 0.3, o.z), s = p[2];
        if (IMG.spider) { ctx.drawImage(IMG.spider, p[0] - s * 0.6, p[1] - s * 0.5, s * 1.2, s); break; }
        ctx.strokeStyle = '#2B2238'; ctx.lineWidth = s * 0.06;
        for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + sd * s * 0.45, p[1] - s * (0.25 - i * 0.12)); ctx.lineTo(p[0] + sd * s * 0.6, p[1] + s * (0.1 + i * 0.08)); ctx.stroke(); }
        ctx.fillStyle = '#3A3050'; ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.25, 0, 7); ctx.fill();
        ctx.fillStyle = '#7CF2FF'; ctx.fillRect(p[0] - s * 0.1, p[1] - s * 0.06, s * 0.06, s * 0.06); ctx.fillRect(p[0] + s * 0.04, p[1] - s * 0.06, s * 0.06, s * 0.06);
        const w = pj(o.x, 3.3, o.z); ctx.lineWidth = Math.max(1, s * 0.02); ctx.strokeStyle = '#ccc'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(w[0], w[1]); ctx.stroke();
        break;
      }
      case 'catenary': { const a = pj(-1.5 * LW - 0.6, 3.3, o.z), b = pj(1.5 * LW + 0.6, 3.3, o.z); ctx.strokeStyle = '#333'; ctx.lineWidth = Math.max(1, a[2] * 0.04); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); break; }
      case 'crow': {
        const p = pj(o.x, o.y0, o.z), s = p[2], f = Math.sin(G.t * 12) * 0.4;
        if (IMG.crow) { ctx.drawImage(IMG.crow, p[0] - s * 0.6, p[1] - s * 0.4, s * 1.2, s * 0.8); break; }
        ctx.fillStyle = '#1E1A22'; ctx.beginPath(); ctx.moveTo(p[0] - s * 0.6, p[1] - s * f); ctx.lineTo(p[0], p[1] + s * 0.1); ctx.lineTo(p[0] + s * 0.6, p[1] - s * f); ctx.lineTo(p[0], p[1] - s * 0.1); ctx.fill();
        ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.14, 0, 7); ctx.fill();
        break;
      }
      case 'drop': case 'coal': {
        const g0 = pj(o.x, 0, o.z + 0.5), s = g0[2];
        if (o.t === 'drop') { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(g0[0], g0[1], s * 0.6, s * 0.15, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,60,40,.8)'; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.ellipse(g0[0], g0[1], s * 0.7, s * 0.18, 0, 0, 7); ctx.stroke(); }
        const p = pj(o.x, o.y0, o.z + 0.5);
        const im = IMG.coal;
        if (im && o.kind === 'coal') ctx.drawImage(im, p[0] - s * 0.4, p[1] - s * 0.5, s * 0.8, s * 0.5);
        else if (o.kind === 'beam') { ctx.fillStyle = '#6A6E78'; ctx.fillRect(p[0] - s * 0.7, p[1] - s * 0.25, s * 1.4, s * 0.25); ctx.fillStyle = '#8A4A2A'; ctx.fillRect(p[0] - s * 0.7, p[1] - s * 0.25, s * 1.4, s * 0.06); }
        else { ctx.fillStyle = '#1E1C20'; ctx.beginPath(); ctx.moveTo(p[0] - s * 0.4, p[1]); ctx.lineTo(p[0] - s * 0.2, p[1] - s * 0.4); ctx.lineTo(p[0] + s * 0.25, p[1] - s * 0.35); ctx.lineTo(p[0] + s * 0.4, p[1]); ctx.fill(); }
        break;
      }
      case 'secretArch': {
        const a = pj(o.x - 1.2, 2.6, o.z), b = pj(o.x + 1.2, 0, o.z), w = b[0] - a[0], h = b[1] - a[1];
        if (IMG.arch) { ctx.drawImage(IMG.arch, a[0] - w * 0.15, a[1] - h * 0.2, w * 1.3, h * 1.2); break; }
        ctx.fillStyle = '#6A5444'; ctx.fillRect(a[0] - w * 0.12, a[1] - h * 0.15, w * 1.24, h * 1.15);
        ctx.fillStyle = '#120C0A'; ctx.beginPath(); ctx.moveTo(a[0], b[1]); ctx.lineTo(a[0], a[1] + h * 0.35); ctx.quadraticCurveTo(a[0] + w / 2, a[1] - h * 0.25, b[0], a[1] + h * 0.35); ctx.lineTo(b[0], b[1]); ctx.fill();
        ctx.fillStyle = 'rgba(255,212,94,' + (0.4 + 0.3 * Math.sin(G.t * 4)) + ')'; ctx.beginPath(); ctx.arc(a[0] + w / 2, a[1] + h * 0.4, w * 0.08, 0, 7); ctx.fill();
        break;
      }
    }
    ctx.globalAlpha = 1;
  }
  function wagonFace(o, r, col) {
    const [x, y, w, h] = r;
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = Math.max(1, w * 0.025);
    if (o.kind === 'loco') {
      ctx.fillStyle = '#1A1D26'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.45, w * 0.42, 0, 7); ctx.fill();
      ctx.fillStyle = '#3A3F4E'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.45, w * 0.32, 0, 7); ctx.fill();
      ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.28, w * 0.1, 0, 7); ctx.fill();
      ctx.fillStyle = '#A8392C'; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w / 2, y + h * 0.78); ctx.lineTo(x + w, y + h); ctx.fill();
      return;
    }
    if (o.kind === 'water') { ctx.fillStyle = '#1F5E8E'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.5, w * 0.48, h * 0.42, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#9ED8FF'; ctx.fillRect(x + w * 0.4, y + h * 0.2, w * 0.2, h * 0.1); return; }
    for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + w * i / 5, y + h * 0.06); ctx.lineTo(x + w * i / 5, y + h * 0.94); ctx.stroke(); }
    ctx.fillStyle = shade(col, 0.6); ctx.fillRect(x, y, w, h * 0.08); ctx.fillRect(x, y + h * 0.92, w, h * 0.08);
    if (o.kind === 'gold') { ctx.fillStyle = '#FFE58A'; ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, w * 0.15, 0, 7); ctx.fill(); }
    if (o.kind === 'shop') { ctx.fillStyle = '#FFD45E'; ctx.font = `bold ${w * 0.3}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('⚙', x + w / 2, y + h / 2); }
    if (o.kind === 'fog') { ctx.fillStyle = G.won ? '#9ED8FF' : '#FF4B3A'; ctx.fillRect(x + w * 0.15, y + h * 0.2, w * 0.12, h * 0.08); ctx.fillRect(x + w * 0.73, y + h * 0.2, w * 0.12, h * 0.08); }
  }
  function puff(x, y, z, dark, k) {
    if (z - cam.z < 5) return; // too close to the camera: the clouds would fill the screen
    const n = 4;
    for (let i = 0; i < n; i++) {
      const ph = (G.t * 0.8 + i / n) % 1;
      const p = pj(x + Math.sin(i * 2 + G.t) * 0.3, y + ph * 3, z + ph * 2), s = p[2] * (0.4 + ph * 0.9) * (k || 1);
      ctx.fillStyle = dark ? `rgba(48,44,58,${0.7 * (1 - ph)})` : `rgba(255,255,255,${0.7 * (1 - ph)})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], s, 0, 7); ctx.fill();
    }
  }

  function drawProp(p) {
    const dz = p.z - cam.z; if (dz > drawDist() || dz < 0.9) return;
    ctx.globalAlpha = fogAlpha(dz);
    if (p.t === 'rib') { // tunnel ring
      const a = pj(-1.5 * LW - 1.3, 0, p.z), b = pj(1.5 * LW + 1.3, 4.6, p.z), s = a[2];
      ctx.strokeStyle = '#4A3E36'; ctx.lineWidth = s * 0.5; ctx.beginPath();
      ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0], b[1] + (a[1] - b[1]) * 0.25); ctx.quadraticCurveTo((a[0] + b[0]) / 2, b[1] - (a[1] - b[1]) * 0.2, b[0], b[1] + (a[1] - b[1]) * 0.25); ctx.lineTo(b[0], a[1]); ctx.stroke();
    } else if (p.t === 'platform') {
      box(-LW - 0.1, 0, p.z, LW * 1.1, 1.0, p.len, '#C9B08A');
    } else {
      const g = pj(p.x, 0, p.z), s = g[2] * (p.s || 1), im = IMG[p.t];
      if (im) { const h = s * ({ acacia: 4, pole: 6, shed: 4, lamp: 3, truss: 5, rock: 1.2, stack: 1.8, pillar: 6 }[p.t] || 2); ctx.drawImage(im, g[0] - h * im.naturalWidth / im.naturalHeight / 2, g[1] - h, h * im.naturalWidth / im.naturalHeight, h); }
      else propShape(p, g, s);
    }
    ctx.globalAlpha = 1;
  }
  function propShape(p, g, s) {
    const [x, y] = g;
    switch (p.t) {
      case 'pole': ctx.fillStyle = '#4A3A30'; ctx.fillRect(x - s * 0.08, y - s * 6, s * 0.16, s * 6); ctx.fillRect(x - s * 0.6, y - s * 5.6, s * 1.2, s * 0.12); break;
      case 'acacia':
        ctx.fillStyle = '#5A3A26'; ctx.fillRect(x - s * 0.1, y - s * 2.2, s * 0.2, s * 2.2);
        ctx.fillStyle = '#5E7A3A'; ctx.beginPath(); ctx.ellipse(x, y - s * 2.5, s * 1.9, s * 0.55, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#7A9A48'; ctx.beginPath(); ctx.ellipse(x - s * 0.3, y - s * 2.7, s * 1.2, s * 0.35, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#F2C14E'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x - s * 1.2 + i * s * 0.6, y - s * 2.6 + (i % 2) * s * 0.2, s * 0.08, 0, 7); ctx.fill(); }
        break;
      case 'rock': ctx.fillStyle = '#9A5A38'; ctx.beginPath(); ctx.moveTo(x - s * 0.9, y); ctx.lineTo(x - s * 0.5, y - s * 0.8); ctx.lineTo(x + s * 0.3, y - s * 1.0); ctx.lineTo(x + s * 0.9, y); ctx.fill(); break;
      case 'dune': ctx.fillStyle = '#E0A05A'; ctx.beginPath(); ctx.ellipse(x, y, s * 3, s * 0.8, 0, Math.PI, 0); ctx.fill(); break;
      case 'shed': ctx.fillStyle = '#C9A27A'; ctx.fillRect(x - s * 2, y - s * 2.6, s * 4, s * 2.6); ctx.fillStyle = '#8A6A54'; ctx.beginPath(); ctx.moveTo(x - s * 2.2, y - s * 2.6); ctx.quadraticCurveTo(x, y - s * 3.8, x + s * 2.2, y - s * 2.6); ctx.fill(); ctx.fillStyle = '#3A2A22'; ctx.fillRect(x - s * 0.6, y - s * 1.6, s * 1.2, s * 1.6); break;
      case 'stack': ctx.fillStyle = '#9A6A3A'; ctx.fillRect(x - s * 0.9, y - s * 0.9, s * 0.9, s * 0.9); ctx.fillRect(x, y - s * 0.9, s * 0.9, s * 0.9); ctx.fillRect(x - s * 0.45, y - s * 1.8, s * 0.9, s * 0.9); ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = s * 0.05; ctx.strokeRect(x - s * 0.9, y - s * 0.9, s * 0.9, s * 0.9); ctx.strokeRect(x, y - s * 0.9, s * 0.9, s * 0.9); ctx.strokeRect(x - s * 0.45, y - s * 1.8, s * 0.9, s * 0.9); break;
      case 'tank': ctx.fillStyle = '#7A8A94'; ctx.fillRect(x - s * 0.9, y - s * 3.4, s * 1.8, s * 1.6); ctx.fillStyle = '#4A3A30'; ctx.fillRect(x - s * 0.8, y - s * 1.8, s * 0.12, s * 1.8); ctx.fillRect(x + s * 0.68, y - s * 1.8, s * 0.12, s * 1.8); break;
      case 'truss': {
        const top = pj(p.x, 4.2, p.z), nxt = pj(p.x, 4.2, p.z + 7), nb = pj(p.x, 0, p.z + 7);
        ctx.strokeStyle = '#5A6470'; ctx.lineWidth = s * 0.16;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(top[0], top[1]); ctx.lineTo(nxt[0], nxt[1]); ctx.moveTo(x, y); ctx.lineTo(nxt[0], nxt[1]); ctx.moveTo(top[0], top[1]); ctx.lineTo(nb[0], nb[1]); ctx.stroke();
        break;
      }
      case 'lamp': ctx.fillStyle = '#3A2E26'; ctx.fillRect(x - s * 0.05, y - s * 2.4, s * 0.1, s * 0.5); ctx.fillStyle = '#FFD27A'; ctx.beginPath(); ctx.arc(x, y - s * 1.8, s * 0.16, 0, 7); ctx.fill(); break;
      case 'pillar': ctx.fillStyle = '#5A4A40'; ctx.fillRect(x - s * 0.35, y - s * 7, s * 0.7, s * 7); ctx.fillStyle = '#7A6A5A'; ctx.fillRect(x - s * 0.5, y - s * 7, s, s * 0.3); break;
      case 'bigear': { ctx.save(); ctx.translate(x, y - s * 3); ctx.rotate(G.t * 0.6); const k = s * p.r * 2; ctx.globalAlpha *= 0.85; ctx.drawImage(GEAR.n, -k / 2, -k / 2, k, k); ctx.restore(); break; }
    }
  }

  /* -------- the hero (drawn from behind) -------- */
  function drawHero() {
    const P = G.P, O = OUTFITS[save.outfit] || OUTFITS.nour;
    const gy = Math.max(groundAt(P.x, P.z, P.y), 0);
    const f = pj(P.x, P.y, P.z), sh = pj(P.x, gy, P.z), s = f[2];
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(sh[0], sh[1], s * 0.42 * Math.max(0.5, 1 - (P.y - gy) * 0.15), s * 0.11, 0, 0, 7); ctx.fill();
    const pose = G.dead ? 'fall' : P.slide > 0 && !P.air ? 'slide' : P.air ? 'jump' : 'run';
    if (P.inv > 0 && G.golden <= 0 && (G.t * 12 | 0) % 2) return;
    const art = IMG[`hero_${save.outfit}_${pose === 'run' ? 'run' + (1 + (Math.floor(P.phase * 2 / Math.PI) & 3)) : pose}`];
    ctx.save(); ctx.translate(f[0], f[1]);
    ctx.rotate(P.lean + (G.dead ? 0.5 : 0));
    if (G.golden > 0) { ctx.shadowColor = '#FFD45E'; ctx.shadowBlur = s * 0.5; }
    if (art) { const h = s * (pose === 'slide' ? 1.0 : 1.95), w = h * art.naturalWidth / art.naturalHeight; ctx.drawImage(art, -w / 2, -h, w, h); }
    else heroShape(s, pose, P.phase, O);
    ctx.restore();
    if (G.shield) { ctx.strokeStyle = 'rgba(120,220,255,.8)'; ctx.lineWidth = s * 0.06; ctx.beginPath(); ctx.ellipse(f[0], f[1] - s * 0.9, s * 0.65, s * 1.05, 0, 0, 7); ctx.stroke(); }
  }
  function heroShape(s, pose, ph, O) {
    const c = ctx2 || ctx, k = s;
    const sl = pose === 'slide', jp = pose === 'jump';
    const sq = sl ? 0.5 : 1;
    c.save(); c.scale(1, sq);
    const L = Math.sin(ph), R = Math.sin(ph + Math.PI);
    const lift = v => jp ? 0.28 : Math.max(0, v) * 0.32;
    // legs + sandals
    c.fillStyle = '#3A2A22';
    for (const [sd, v] of [[-1, L], [1, R]]) {
      const fy = -lift(v) * k, fx = sd * 0.12 * k;
      c.fillStyle = O.skin; c.fillRect(fx - 0.05 * k, fy - 0.45 * k, 0.1 * k, 0.42 * k);
      c.fillStyle = '#5A3A26'; c.beginPath(); c.ellipse(fx, fy - 0.03 * k, 0.08 * k, (v > 0.3 && !jp ? 0.1 : 0.05) * k, 0, 0, 7); c.fill();
    }
    // the robe, swinging
    const sw = (jp ? 0 : Math.sin(ph) * 0.05) * k;
    c.fillStyle = O.robe;
    c.beginPath(); c.moveTo(-0.22 * k, -1.42 * k); c.lineTo(0.22 * k, -1.42 * k); c.lineTo(0.3 * k + sw, -0.3 * k); c.quadraticCurveTo(0, -0.22 * k, -0.3 * k + sw, -0.3 * k); c.closePath(); c.fill();
    c.fillStyle = O.robeS; c.beginPath(); c.moveTo(0.05 * k, -1.0 * k); c.lineTo(0.28 * k + sw, -0.32 * k); c.lineTo(0.12 * k + sw, -0.28 * k); c.closePath(); c.fill();
    if (O.sash) { c.fillStyle = '#E2B33C'; c.fillRect(-0.23 * k, -0.98 * k, 0.46 * k, 0.07 * k); }
    // vest
    c.fillStyle = O.vest; c.beginPath(); c.moveTo(-0.22 * k, -1.42 * k); c.lineTo(0.22 * k, -1.42 * k); c.lineTo(0.2 * k, -0.95 * k); c.lineTo(-0.2 * k, -0.95 * k); c.closePath(); c.fill();
    c.strokeStyle = O.trim; c.lineWidth = 0.025 * k; c.beginPath(); c.moveTo(-0.2 * k, -0.97 * k); c.lineTo(0.2 * k, -0.97 * k); c.stroke();
    c.beginPath(); c.arc(0, -1.18 * k, 0.07 * k, 0, 7); c.stroke();
    // bag strap and bag
    c.strokeStyle = O.bag; c.lineWidth = 0.04 * k; c.beginPath(); c.moveTo(-0.2 * k, -1.4 * k); c.lineTo(0.2 * k, -0.85 * k); c.stroke();
    c.fillStyle = O.bag; c.fillRect(0.13 * k, -0.92 * k, 0.17 * k, 0.17 * k);
    // arms
    const aL = (jp ? -0.25 : Math.sin(ph + Math.PI) * 0.16) * k, aR = (jp ? -0.25 : Math.sin(ph) * 0.16) * k;
    c.strokeStyle = O.robe; c.lineCap = 'round'; c.lineWidth = 0.11 * k;
    c.beginPath(); c.moveTo(-0.24 * k, -1.36 * k); c.lineTo(-0.33 * k, -1.0 * k + aL); c.moveTo(0.24 * k, -1.36 * k); c.lineTo(0.33 * k, -1.0 * k + aR); c.stroke();
    c.fillStyle = O.skin; c.beginPath(); c.arc(-0.33 * k, -0.97 * k + aL, 0.05 * k, 0, 7); c.arc(0.33 * k, -0.97 * k + aR, 0.05 * k, 0, 7); c.fill();
    // head: neck, turban (or cap) and a flapping tail
    c.fillStyle = O.skin; c.fillRect(-0.06 * k, -1.52 * k, 0.12 * k, 0.12 * k);
    c.beginPath(); c.arc(-0.13 * k, -1.6 * k, 0.035 * k, 0, 7); c.arc(0.13 * k, -1.6 * k, 0.035 * k, 0, 7); c.fill();
    if (O.cap) { c.fillStyle = O.turban; c.beginPath(); c.arc(0, -1.64 * k, 0.15 * k, Math.PI, 0); c.fill(); c.fillRect(-0.15 * k, -1.66 * k, 0.3 * k, 0.06 * k); c.fillStyle = '#2B1A12'; c.beginPath(); c.arc(0, -1.6 * k, 0.13 * k, 0.1, Math.PI - 0.1); c.fill(); }
    else {
      c.fillStyle = '#2B1A12'; c.beginPath(); c.arc(0, -1.6 * k, 0.12 * k, 0, Math.PI); c.fill();
      c.fillStyle = O.turban; c.beginPath(); c.ellipse(0, -1.67 * k, 0.16 * k, 0.12 * k, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 0.015 * k; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(0, -1.67 * k + i * 0.03 * k, 0.15 * k, 0.05 * k, 0, 0.2, Math.PI - 0.2); c.stroke(); }
      const fl = Math.sin(G.t * 14) * 0.04 * k;
      c.fillStyle = O.turban; c.beginPath(); c.moveTo(0.08 * k, -1.62 * k); c.quadraticCurveTo(0.25 * k, -1.5 * k + fl, 0.32 * k, -1.35 * k - fl); c.lineTo(0.26 * k, -1.33 * k); c.quadraticCurveTo(0.18 * k, -1.48 * k, 0.04 * k, -1.56 * k); c.fill();
    }
    c.restore();
  }

  // the Fog Locomotive closing in from behind (drawn low, under the hero)
  function drawChaser() {
    const k = G.chase; if (k < 0.2 || G.won) return;
    const P = G.P, s = H / 390, rise = (k - 0.2) / 0.8;
    const cx = W / 2 + (P.x - cam.x) * F / 6 * 0.9, by = H + H * 0.35 - rise * H * 0.55;
    const im = IMG.fog_front;
    ctx.save();
    if (im) { const h = H * 0.6, w = h * im.naturalWidth / im.naturalHeight; ctx.drawImage(im, cx - w / 2, by - h * 0.5, w, h); }
    else {
      ctx.fillStyle = '#2A2634'; ctx.beginPath(); ctx.ellipse(cx, by, 150 * s, 120 * s, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#3A3448'; ctx.beginPath(); ctx.ellipse(cx, by, 110 * s, 90 * s, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#1A1620'; ctx.fillRect(cx - 30 * s, by - 190 * s, 60 * s, 80 * s);
      const blink = 0.6 + 0.4 * Math.sin(G.t * 8);
      ctx.fillStyle = `rgba(255,70,50,${blink})`; ctx.beginPath(); ctx.arc(cx - 50 * s, by - 50 * s, 14 * s, 0, 7); ctx.arc(cx + 50 * s, by - 50 * s, 14 * s, 0, 7); ctx.fill();
    }
    for (let i = 0; i < 5; i++) { const ph = (G.t * 0.9 + i / 5) % 1; ctx.fillStyle = `rgba(40,36,50,${0.6 * (1 - ph)})`; ctx.beginPath(); ctx.arc(cx + Math.sin(i * 3) * 40 * s, by - 190 * s - ph * 160 * s, (30 + ph * 70) * s, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  function drawBoss() {
    const f = G.final; if (!f || f.seg !== 2 || !f.boss) return;
    const b = f.boss;
    const r = box(b.x, 0.3, b.z, 2.1, 3.2, 12, '#2A2634', IMG.fog_back);
    if (r && !IMG.fog_back) { ctx.fillStyle = '#FF4B3A'; ctx.fillRect(r[0] + r[2] * 0.12, r[1] + r[3] * 0.7, r[2] * 0.14, r[3] * 0.08); ctx.fillRect(r[0] + r[2] * 0.74, r[1] + r[3] * 0.7, r[2] * 0.14, r[3] * 0.08); ctx.strokeStyle = '#5A5468'; ctx.lineWidth = r[2] * 0.03; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(r[0], r[1] + r[3] * i / 4); ctx.lineTo(r[0] + r[2], r[1] + r[3] * i / 4); ctx.stroke(); } }
    puff(b.x, 3.8, b.z + 10, !G.won, 1.6);
  }

  function drawFx() {
    for (const p of G.fx) { const q = pj(p.x, p.y, p.z); ctx.globalAlpha = Math.min(1, p.t * 2); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(q[0], q[1], q[2] * 0.12, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function drawOverlays(c, in3d) {
    const P = G.P;
    if (c.dark && !G.secret && !in3d) { // darkness with a lantern glow around the hero and the wall lamps
      const f = pj(P.x, P.y + 1, P.z);
      const g = ctx.createRadialGradient(f[0], f[1], H * 0.08, f[0], f[1] - H * 0.1, H * 0.75);
      g.addColorStop(0, 'rgba(10,8,14,0)'); g.addColorStop(0.6, 'rgba(10,8,14,.55)'); g.addColorStop(1, 'rgba(10,8,14,.88)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of G.props) if (p.t === 'lamp') { const q = pj(p.x, 1.8, p.z); if (q[2] < 2) continue; const rg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], q[2] * 2.2); rg.addColorStop(0, 'rgba(255,200,110,.55)'); rg.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = rg; ctx.fillRect(q[0] - q[2] * 2.2, q[1] - q[2] * 2.2, q[2] * 4.4, q[2] * 4.4); }
      ctx.globalCompositeOperation = 'source-over';
    }
    if (G.sand > 0.02) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, `rgba(214,150,80,${0.85 * G.sand})`); g.addColorStop(0.55, `rgba(214,150,80,${0.55 * G.sand})`); g.addColorStop(1, `rgba(214,150,80,${0.15 * G.sand})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = `rgba(255,220,170,${0.5 * G.sand})`; ctx.lineWidth = 2 * dpr;
      for (let i = 0; i < 40; i++) { const y = (i * 97.3) % H, x = ((i * 211 + G.t * 900) % (W + 200)) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60 * dpr, y + 4 * dpr); ctx.stroke(); }
    }
    if (G.rain > 0.02) {
      ctx.strokeStyle = `rgba(200,220,255,${0.5 * G.rain})`; ctx.lineWidth = 1.5 * dpr;
      for (let i = 0; i < 70; i++) { const x = (i * 131.7) % W, y = ((i * 83 + G.t * 1400) % (H + 60)) - 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6 * dpr, y + 22 * dpr); ctx.stroke(); }
      ctx.fillStyle = `rgba(40,60,90,${0.18 * G.rain})`; ctx.fillRect(0, 0, W, H);
    }
    if (c.fog && !in3d) { const g = ctx.createLinearGradient(0, hy - H * 0.1, 0, H * 0.75); g.addColorStop(0, 'rgba(170,170,178,.9)'); g.addColorStop(1, 'rgba(170,170,178,0)'); ctx.fillStyle = g; ctx.fillRect(0, hy - H * 0.1, W, H * 0.85); }
    if (G.gust > 0 || (c.wind && G.wind.warn)) { // wind streaks
      const d = G.gust > 0 ? G.wind.dir : G.wind.dir; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2 * dpr;
      for (let i = 0; i < 14; i++) { const y = H * 0.3 + (i * 53) % (H * 0.5), x = ((i * 173 + G.t * 1200 * d) % (W + 300) + W + 300) % (W + 300) - 150; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + d * 80 * dpr, y); ctx.stroke(); }
      if (G.wind.warn) { ctx.fillStyle = 'rgba(255,255,255,.85)'; const cx = W / 2 + d * W * 0.3, cy = H * 0.5; ctx.beginPath(); ctx.moveTo(cx + d * 40 * dpr, cy); ctx.lineTo(cx - d * 10 * dpr, cy - 30 * dpr); ctx.lineTo(cx - d * 10 * dpr, cy + 30 * dpr); ctx.fill(); }
    }
    if (G.blur > 0) { ctx.fillStyle = `rgba(80,76,90,${Math.min(0.6, G.blur * 0.4)})`; ctx.fillRect(0, 0, W, H); }
    if (G.golden > 0) { ctx.strokeStyle = `rgba(255,212,94,${0.4 + 0.2 * Math.sin(G.t * 10)})`; ctx.lineWidth = 14 * dpr; ctx.strokeRect(0, 0, W, H); }
    if (G.chase > 0.5 && !G.won) { const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H); g.addColorStop(0, 'rgba(150,0,0,0)'); g.addColorStop(1, `rgba(150,0,0,${(G.chase - 0.5) * 0.7})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  }

  const T3D = window.TRAIN3D && window.TRAIN3D.init($('view3d')) ? window.TRAIN3D : null;
  if (T3D) document.body.classList.add('in3d');
  function render() {
    if (!G) return;
    const P = G.P, c = CH[G.ch];
    if (T3D) { // the three.js view draws the world; this canvas keeps only the weather and effect overlays
      cam.z = P.z - 6; cam.x = P.x * 0.55; cam.y = 4.1 + Math.max(0, P.y) * 0.75;
      T3D.frame({ G, LW, lmin: lmin(), playing: state === 'play' || G === demo, pose: G.won ? (G.mode === 'story' ? 'dance' : 'cheer') : G.dead ? 'fall' : P.slide > 0 && !P.air ? 'slide' : P.air ? 'jump' : 'run',
        airT: (JUMP_V * (G.pw.shoe ? 1.32 : 1)) * 2 / G_ACC, backdrop: (IMG['bg_' + G.ch] && IMG['bg_' + G.ch].naturalWidth ? IMG['bg_' + G.ch] : null), iconCanvas, art: IMG, outfit: save.outfit });
      ctx.clearRect(0, 0, W, H);
      drawOverlays(c, true);
      return;
    }
    // camera: behind and above the hero, rising onto the roofs with him
    cam.z = P.z - 6; cam.x += (P.x * 0.55 - cam.x) * 0.15; cam.y += (3.4 + Math.max(0, P.y) * 0.6 - cam.y) * 0.12;
    if (G.shake > 0) { const st = performance.now() / 1000; cam.x += G.shake * G.shake * 0.5 * (Math.sin(st * 41) * 0.6 + Math.sin(st * 73) * 0.4); }
    drawSky(c); drawGround(c);
    // painter's order: far to near
    const items = [];
    for (const o of G.objs) if (!o.gone && o.t !== 'gap') items.push([o.z, 0, o]);
    for (const p of G.props) items.push([p.z, 1, p]);
    items.push([P.z + 0.2, 2, null]);
    if (G.final && G.final.boss) items.push([G.final.boss.z, 3, null]);
    items.sort((a, b) => b[0] - a[0]);
    let heroDrawn = false;
    for (const [, k, o] of items) {
      if (k === 0) drawObj(o); else if (k === 1) drawProp(o);
      else if (k === 2) { drawChaser(); drawHero(); heroDrawn = true; }
      else drawBoss();
    }
    if (!heroDrawn) drawHero();
    drawFx();
    drawOverlays(c);
  }

  /* ============================================================ HUD */
  let hudT = 0;
  function hud() {
    const P = G.P;
    $('hDist').textContent = num(Math.floor(G.dist));
    $('hGears').textContent = num(G.gears);
    $('hScore').textContent = num(Math.floor(G.score));
    $('hHearts').textContent = num(save.hearts + G.hearts);
    const m = multNow(); const me = $('hMult'); me.textContent = '×' + num(m); me.classList.toggle('hot', G.x2 > 0 || G.chainBoost > 0);
    $('abilFill').style.width = (G.ability * 100) + '%'; $('abil').classList.toggle('ready', G.ability >= 1);
    $('rheartFill').style.width = (G.golden > 0 ? G.golden / durOf('heart') * 100 : G.rheart * 100) + '%';
    $('chaseFill').style.width = (G.chase * 100) + '%'; $('chase').classList.toggle('on', G.chase > 0.05);
    const pw = $('hPows'); let html = '';
    for (const k in G.pw) html += `<div class="pw" data-p="${k}"><i style="height:${Math.min(100, G.pw[k] / durOf(k) * 100)}%"></i></div>`;
    if (G.shield) html += '<div class="pw" data-p="shield"><i style="height:100%"></i></div>';
    if (pw.dataset.k !== Object.keys(G.pw).join() + G.shield) { pw.innerHTML = html; pw.dataset.k = Object.keys(G.pw).join() + G.shield; pw.querySelectorAll('.pw').forEach(d => d.appendChild(iconCanvas(d.dataset.p, 13))); }
    else pw.querySelectorAll('.pw').forEach(d => { const k = d.dataset.p; if (G.pw[k]) d.querySelector('i').style.height = Math.min(100, G.pw[k] / durOf(k) * 100) + '%'; });
    const tk = $('hTask');
    if (G.tasks) { tk.classList.remove('hidden'); tk.textContent = t('task.' + G.tasks.k, G.tasks.goal) + ' · ' + t('taskProg', Math.min(G.tasks.goal, Math.floor(G.tasks.n))).replace('{g}', num(G.tasks.goal)).replace('{s}', num(Math.ceil(G.tasks.time))); }
  }
  function lampsUi() {
    const el = $('lamps'), f = G && G.final;
    if (!f || f.seg > 2) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    el.innerHTML = f.seg === 1 ? Array.from({ length: 10 }, (_, i) => `<i class="${i < f.blue ? 'on' : ''}"></i>`).join('') : Array.from({ length: 3 }, (_, i) => `<i class="${i < f.hits ? 'sw' : ''}"></i>`).join('');
  }
  function meterUi() {
    const f = G.final; if (!f) return;
    $('mNeedle').style.left = ((Math.sin(f.meter) + 1) / 2 * 100) + '%';
    $('mHits').innerHTML = [0, 1, 2].map(i => `<i class="${i < f.mhits ? 'on' : ''}"></i>`).join('');
  }

  /* ============================================================ flow */
  const SCREENS = ['scrMenu', 'scrStations', 'scrShop', 'scrMissions', 'scrCodex', 'scrHelp', 'scrPause', 'scrRevive', 'scrOver', 'scrWin'];
  function show(id) {
    SCREENS.forEach(s => $(s).classList.toggle('hidden', s !== id));
    const playing = id == null || id === 'scrPause' || id === 'scrRevive';
    $('hud').classList.toggle('hidden', !playing); $('hudLow').classList.toggle('hidden', !playing);
    if (!playing) { $('lamps').classList.add('hidden'); $('meter').classList.add('hidden'); $('tut').classList.add('hidden'); $('hTask').classList.add('hidden'); }
  }
  function startRun(mode, ch) {
    SND.unlock();
    newRun(mode, ch || 0);
    state = 'play'; show(null);
    onChapter(G.ch);
    SND.music(true); SND.play('whistle');
    lampsUi();
    if (G.tut) setTimeout(() => G && G.tut && !G.tut.wait && toast(t('tutLR'), 2400), 600);
  }
  function pause() { if (state !== 'play') return; state = 'pause'; show('scrPause'); SND.music(false); }
  function resume() { if (state !== 'pause') return; state = 'play'; show(null); lampsUi(); SND.music(true); last = performance.now(); }
  let rvTimer = null;
  function offerRevive() {
    state = 'revive';
    const cost = Math.pow(2, G.revives), have = save.hearts + G.hearts;
    $('rvTitle').textContent = t(G.dead.why);
    if (have < cost || G.won) { endRun(false); return; }
    $('btnRevive').innerHTML = ''; $('btnRevive').append(t('revive', cost) + ' '); const ic = document.createElement('span'); ic.className = 'hico'; $('btnRevive').append(ic);
    let n = 5; $('rvCount').textContent = num(n);
    show('scrRevive');
    clearInterval(rvTimer);
    rvTimer = setInterval(() => { n--; $('rvCount').textContent = num(n); if (n <= 0) { clearInterval(rvTimer); endRun(false); } }, 1000);
    $('btnRevive').onclick = () => {
      clearInterval(rvTimer);
      const c2 = Math.pow(2, G.revives);
      if (G.hearts >= c2) G.hearts -= c2; else { save.hearts -= c2 - G.hearts; G.hearts = 0; }
      G.revives++; G.dead = null; G.chase = Math.min(G.chase, 0.3); G.stumbleT = 0;
      const P = G.P; P.inv = 2.5; P.vy = 0;
      for (const o of G.objs) if (o.z < P.z + 30 && o.z + (o.len || 1) > P.z - 2 && o.t !== 'gear' && o.t !== 'ramp' && !(o.t === 'wagon' && P.y > 2)) o.gone = true;
      if (P.y < -0.5) { P.y = 0; G.objs = G.objs.filter(o => !(o.t === 'gap' && o.z < P.z + 10)); }
      state = 'play'; show(null); SND.music(true); last = performance.now();
    };
    $('btnNoRevive').onclick = () => { clearInterval(rvTimer); endRun(false); };
  }
  function endRun(completed) {
    clearInterval(rvTimer);
    state = 'over'; SND.music(false);
    const d = Math.floor(G.dist), sc = Math.floor(G.score);
    save.gears += G.gears; save.hearts += G.hearts; save.stats.gears += G.gears; save.stats.hearts += G.runStats.hearts;
    save.stats.chains += G.runStats.chains; save.stats.secrets += G.runStats.secrets; save.stats.tasks += G.runStats.tasks;
    let note = '';
    if (G.mode === 'endless' || G.mode === 'story') { if (d > save.best) { save.best = d; note = t('newBest'); } else note = t('best', save.best); }
    if (G.mode === 'daily') {
      if (save.daily.day !== today()) save.daily = { day: today(), best: 0, done: false };
      save.daily.best = Math.max(save.daily.best, sc);
      if (completed && !save.daily.done) { save.daily.done = true; save.gears += 100; note = t('dailyDone'); }
    }
    save.bestScore = Math.max(save.bestScore, sc);
    checkMissions();
    persist();
    if (completed && G.mode === 'story') { show('scrWin'); return; }
    $('ovTitle').textContent = completed ? t('dailyDone') : t(G.dead ? G.dead.why : 'crash');
    $('ovMsg').textContent = t('overMsg', G.gears);
    $('ovDist').textContent = num(d) + ' ' + t('m'); $('ovGears').textContent = num(G.gears); $('ovScore').textContent = num(sc);
    $('ovBest').textContent = note;
    show('scrOver');
  }

  /* -------- missions (permanent, three at a time) -------- */
  const MS_KINDS = ['dist', 'gearsRun', 'jumps', 'slides', 'chains', 'clean', 'ability', 'secret', 'hearts', 'roof', 'tasks', 'gearsAll'];
  function missionSet(L) {
    const r = mulberry(1000 + L), out = [], used = new Set();
    while (out.length < 3) {
      const k = MS_KINDS[Math.floor(r() * (L < 2 ? 6 : MS_KINDS.length))]; if (used.has(k)) continue; used.add(k);
      const f = 1 + L * 0.35;
      const n = Math.round({ dist: 400, gearsRun: 120, jumps: 15, slides: 12, chains: 2, clean: 350, ability: 2, secret: 1, hearts: 1, roof: 120, tasks: 2, gearsAll: 600 }[k] * (k === 'secret' || k === 'hearts' ? Math.min(3, 1 + Math.floor(L / 4)) : f));
      out.push({ k, n });
    }
    return out;
  }
  function missionVal(m) {
    const r = G ? G.runStats : {}, p = save.msProg;
    switch (m.k) {
      case 'dist': return G ? G.dist : 0;
      case 'gearsRun': return G ? G.gears : 0;
      case 'jumps': return r.jumps || 0;
      case 'slides': return r.slides || 0;
      case 'clean': return r.cleanBest || 0;
      case 'roof': return r.roof || 0;
      default: return p[m.k] || 0; // cumulative ones
    }
  }
  function checkMissions() {
    const set = missionSet(save.msLevel), r = G.runStats;
    // cumulative progress
    const add = { chains: r.chains, ability: r.ability, secret: r.secrets, hearts: r.hearts, tasks: r.tasks, gearsAll: G.gears };
    for (const k in add) save.msProg[k] = (save.msProg[k] || 0) + add[k];
    set.forEach((m, i) => { if (!save.msDone[i] && missionVal(m) >= m.n) save.msDone[i] = true; });
    if (save.msDone.every(Boolean) && save.msLevel < 29) {
      save.msLevel++; save.msDone = [false, false, false]; save.msProg = {}; save.gears += 50 * save.msLevel;
      setTimeout(() => toast(t('missionDone', save.msLevel + 1), 2600), 400);
    }
  }

  /* -------- menus -------- */
  function refreshMenu() {
    applyLang();
    $('mGears').textContent = num(save.gears); $('mHearts').textContent = num(save.hearts);
    $('mStoryInfo').textContent = save.storyDone ? t('storyDone') : t('storyInfo', save.reached + 1) + ' · ' + chName(save.reached);
    $('mEndlessInfo').textContent = t('endlessInfo', save.best);
    $('mDailyInfo').textContent = t('dailyInfo', save.daily.day === today() ? save.daily.best : 0);
    const row = $('equipRow'); row.innerHTML = '';
    for (const p of ['magnet', 'shoe', 'clock', 'whistle']) {
      const b = document.createElement('button'); b.className = 'eq' + (save.equip === p ? ' on' : ''); b.title = t('ab.' + p); b.setAttribute('aria-label', t('ab.' + p));
      b.appendChild(iconCanvas(p, 17)); b.onclick = () => { save.equip = p; persist(); refreshMenu(); toast(t('ab.' + p) + ': ' + t('abD.' + p)); };
      row.appendChild(b);
    }
    const ai = $('abilIco'); ai.innerHTML = ''; ai.appendChild(iconCanvas(save.equip, 13));
  }
  function openStations() {
    const L = $('stList'); L.innerHTML = '';
    CH.slice(0, 7).forEach((c, i) => {
      const b = document.createElement('button'); b.className = 'it';
      const reached = i <= save.reached, powered = !!save.powered[i];
      b.innerHTML = `<b>${num(i + 1)}. ${chName(i)}</b>`;
      if (!reached) { b.classList.add('locked'); b.innerHTML += `<small>${t('reachFirst')}</small>`; }
      else if (powered) { b.classList.add('own'); b.innerHTML += `<small>${t('start')}</small>`; b.onclick = () => startRun('story', i); }
      else {
        b.innerHTML += `<span class="cost">${t('unlockFor')} ${num(STATION_COST[i])} <span class="hico"></span></span>`;
        b.onclick = () => { if (save.hearts >= STATION_COST[i]) { save.hearts -= STATION_COST[i]; save.powered[i] = true; persist(); SND.play('token'); openStations(); refreshMenu(); } else SND.play('bump'); };
      }
      L.appendChild(b);
    });
    show('scrStations');
  }
  let shopTab = 'up';
  function openShop() {
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.tab === shopTab));
    const L = $('shopList'); L.innerHTML = '';
    if (shopTab === 'up') {
      for (const p of ['magnet', 'shoe', 'clock', 'whistle', 'heart']) {
        const lv = save.up[p] || 0, b = document.createElement('button'); b.className = 'it';
        b.appendChild(iconCanvas(p, 26));
        b.insertAdjacentHTML('beforeend', `<b>${t('ab.' + p)}</b><small>${t('abD.' + p)}</small><span class="lvdots">${[0, 1, 2, 3, 4].map(i => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span>` +
          (lv < 5 ? `<span class="cost">${num(UP_COST[lv])} <span class="gico"></span></span>` : `<span class="cost">${t('max')}</span>`));
        b.onclick = () => { if (lv < 5 && save.gears >= UP_COST[lv]) { save.gears -= UP_COST[lv]; save.up[p] = lv + 1; persist(); SND.play('power'); openShop(); refreshMenu(); } else SND.play('bump'); };
        L.appendChild(b);
      }
    } else {
      for (const k in OUTFITS) {
        const o = OUTFITS[k], own = save.owned.includes(k), b = document.createElement('button'); b.className = 'it' + (save.outfit === k ? ' own' : '');
        const cv2 = document.createElement('canvas'); cv2.width = 96; cv2.height = 112; const g = cv2.getContext('2d');
        g.translate(48, 108); ctx2 = g; heroShape(52, 'run', 0.6, o); ctx2 = null;
        b.appendChild(cv2);
        b.insertAdjacentHTML('beforeend', `<b>${t('fit.' + k)}</b>` + (own ? `<span class="cost">${save.outfit === k ? t('worn') : t('wear')}</span>` : `<span class="cost">${num(o.cost)} <span class="gico"></span></span>`));
        b.onclick = () => {
          if (own) { save.outfit = k; persist(); openShop(); return; }
          if (save.gears >= o.cost) { save.gears -= o.cost; save.owned.push(k); save.outfit = k; persist(); SND.play('power'); openShop(); refreshMenu(); } else SND.play('bump');
        };
        L.appendChild(b);
      }
    }
    $('mGears').textContent = num(save.gears);
    show('scrShop');
  }
  function openMissions() {
    const set = missionSet(save.msLevel), L = $('msList'); L.innerHTML = '';
    $('msLevel').textContent = t('msLevel', save.msLevel + 1);
    set.forEach((m, i) => {
      const d = document.createElement('div'); d.className = 'ms' + (save.msDone[i] ? ' done' : '');
      const v = save.msDone[i] ? m.n : Math.min(m.n, Math.floor(['dist', 'gearsRun', 'jumps', 'slides', 'clean', 'roof'].includes(m.k) ? 0 : (save.msProg[m.k] || 0)));
      d.innerHTML = `<b>${t('ms.' + m.k, m.n)}</b><span>${save.msDone[i] ? '✔' : num(v) + '/' + num(m.n)}</span>`;
      L.appendChild(d);
    });
    show('scrMissions');
  }
  function openCodex() {
    const L = $('cxList'); L.innerHTML = '';
    t('codexItems').forEach(([h, p], i) => {
      const open = i <= save.reached || (i === 7 && save.reached >= 3) || (i === 5 && save.reached >= 1) || (i === 6 && save.reached >= 2);
      const d = document.createElement('div'); d.className = 'cx' + (open ? '' : ' locked');
      d.innerHTML = open ? `<div><b>${h}</b><p>${p}</p></div>` : `<div><b>${t('locked')}</b><p>${t('reachFirst')}</p></div>`;
      L.appendChild(d);
    });
    show('scrCodex');
  }
  function openHelp() {
    const L = $('helpList'); L.innerHTML = '';
    t('helpItems').forEach(([h, p]) => { const d = document.createElement('div'); d.className = 'cx'; d.innerHTML = `<div><b>${h}</b><p>${p}</p></div>`; L.appendChild(d); });
    show('scrHelp');
  }
  function toMenu() { clearInterval(rvTimer); state = 'menu'; G = null; refreshMenu(); show('scrMenu'); SND.track('music-north'); }

  $('mStory').onclick = () => { if (save.reached > 0) openStations(); else startRun('story', 0); };
  $('mEndless').onclick = () => startRun('endless');
  $('mDaily').onclick = () => startRun('daily');
  $('btnShop').onclick = openShop; $('btnShopBack').onclick = () => { refreshMenu(); show('scrMenu'); };
  document.querySelectorAll('.tab').forEach(b => b.onclick = () => { shopTab = b.dataset.tab; openShop(); });
  $('btnMissions').onclick = openMissions; $('btnMsBack').onclick = () => show('scrMenu');
  $('btnCodex').onclick = openCodex; $('btnCxBack').onclick = () => show('scrMenu');
  $('btnHelp').onclick = openHelp; $('btnHelpBack').onclick = () => show('scrMenu');
  $('btnStBack').onclick = () => show('scrMenu');
  $('btnHome').onclick = () => { location.href = 'index.html'; };
  $('btnLang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('nile.lang', lang); refreshMenu(); };
  const toggleSound = () => { SND.toggle(); applyLang(); };
  $('btnSound').onclick = toggleSound; $('btnSound2').onclick = toggleSound;
  $('btnPause').onclick = pause; $('btnResume').onclick = resume;
  $('btnRestart').onclick = () => { const m = G.mode, c = G.mode === 'story' ? chAt0('story', G.z0) : 0; startRun(m, c); };
  $('btnMenu').onclick = toMenu; $('btnOverMenu').onclick = toMenu; $('btnWinMenu').onclick = toMenu;
  $('btnAgain').onclick = () => { const m = G.mode, c = G.mode === 'story' ? chAt0('story', G.z0) : 0; startRun(m, c); };

  window.__androidBack = function () {
    if (state === 'play') { pause(); return 'ok'; }
    if (state === 'pause') { resume(); return 'ok'; }
    if (state === 'menu') { const open = SCREENS.find(s => !$(s).classList.contains('hidden')); if (open && open !== 'scrMenu') { show('scrMenu'); return 'ok'; } location.href = 'index.html'; return 'ok'; }
    toMenu(); return 'ok';
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); SND.suspend(); } else SND.resume(); });

  /* ============================================================ loop */
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (state === 'play' && G) {
      const n = Math.ceil(dt / (1 / 120));
      if (now >= stopUntil) for (let i = 0; i < n && state === 'play'; i++) update(dt / n);
      else G.shake = Math.max(0, G.shake - dt);
      if (G) { hud(); if (G.tut && G.tut.wait && $('tut').classList.contains('hidden')) $('tut').classList.remove('hidden'); }
    }
    if (G && (state === 'play' || state === 'pause' || state === 'revive' || state === 'over')) render();
    else attract(dt);
    requestAnimationFrame(frame);
  }
  // the menu background: an empty run that plays itself
  let demo = null;
  function attract(dt) {
    if (!demo) { const keep = G; newRun('endless'); demo = G; G = keep; }
    const keep = G; G = demo;
    G.P.z += 9 * dt; G.t += dt; G.P.phase += 9 * dt * 0.62; G.dist = G.P.z;
    generate(); genProps();
    G.objs = G.objs.filter(o => o.z + (o.len || 1) > G.P.z - 12);
    // stay on the safest lane
    let best = G.P.lane, bz = -1;
    for (let l = -1; l <= 1; l++) { let nz = 999; for (const o of G.objs) if (o.lane === l && o.t !== 'gear' && o.t !== 'arrow' && o.t !== 'signal' && o.z > G.P.z && o.z < nz) nz = o.z; if (nz > bz) { bz = nz; best = l; } }
    G.P.lane = best; G.P.x += (best * LW - G.P.x) * Math.min(1, dt * 4);
    for (const o of G.objs) { if (o.vz) o.z += o.vz * dt; if (o.t === 'gear' && Math.abs(o.z - G.P.z) < 1 && Math.abs(o.x - G.P.x) < 1) o.gone = true; }
    G.objs = G.objs.filter(o => !(o.t === 'wagon' && o.oncoming));
    render();
    G = keep;
  }

  resize();
  refreshMenu();
  show('scrMenu');
  SND.track('music-north');
  requestAnimationFrame(frame);
  window.__train = { get G() { return G; }, get state() { return state; }, act, startRun, save, CH, chAt, toMenu, LW };
})();
