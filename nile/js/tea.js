/* The Tea Lady's Stall (بنبر ست الشاي): a time-management mini game in the world of Nile Adventure.
   Under a neem tree on a Khartoum street corner a tea lady serves tea, jabana coffee, cold karkade and
   luqaimat to the customers on her low stools (بنابر). A day runs from morning to noon; there are 20 days.
   Board 1280x720: the street with the stools on top, her low table with the stations below.
   Every tap changes the game state at once; pours, spoons and coins are animations that follow it. */
(function () {
  'use strict';
  const TXT = {
    ar: {
      title: 'بنبر ست الشاي', subtitle: 'تحت النيمة في الخرطوم', win: 'يوم موفّق!',
      story: 'في ركن شارع بالخرطوم وتحت ظل النيمة، تفتح ست الشاي بنبرها كل صباح. حضّر الشاي والقهوة بالجبنة والكركدي للزبائن قبل أن ينفد صبرهم، واجمع المال لتطوير البنبر.',
      how1: 'اضغط كباية أو فنجانًا فينتقل إلى مكان التحضير، ثم اضغط المكوّنات: الكفتيرة، السكر، النعناع، اللبن، الجبنة…',
      how2: 'فقاعة الزبون تُظهر طلبه، ومكعّبات السكر عدد الملاعق. اسحب المشروب إلى الزبون، أو اضغطه ثم اضغط الزبون.',
      how3: 'الكفتيرة تصب وهي حارة فقط، وإذا فرغت املأها من الزير. الجبنة تكفي ثلاثة فناجين. المشروب الخطأ ارمِه في الطشت.',
      how4: 'قبل كل يوم اشترِ تحسينات بمال الصندوق. اجمع هدف المال قبل الظهر، ولا تدع ثلاثة زبائن يغادرون غاضبين.',
      names: ['أول صباح', 'زبائن الحي', 'ريحة النعناع', 'ركشة مستعجلة', 'شاي باللبن', 'الحي يصحو', 'جبنة الشيخ', 'زنجبيل وبن', 'كركدي بارد', 'نهار طويل',
        'أم وطفلها', 'سوق مزدحم', 'لقيمات حارة', 'صينية الفطور', 'ساعة الزحمة', 'موجة بعد موجة', 'يوم حار', 'تحت النيمة', 'البنبر مليان', 'نجمة الشارع'],
      level: 'اليوم', levels: 'الأيام', next: 'اليوم التالي', restart: 'إعادة اليوم', over: 'انتهى اليوم',
      day: 'اليوم {n}', start: 'افتح البنبر', bank: 'الصندوق', goals: 'هدف اليوم', newToday: 'جديد اليوم', owned: 'عندك', noMoney: 'المال لا يكفي بعد',
      bought: 'اشتريتها!', tipLabel: 'نصيحة', introLine: 'قدّم الشاي للزبائن قبل أن ينفد صبرهم!', shopHint: 'اشترِ تحسينات بمال الصندوق', optional: 'إن طلبه',
      u_scoop: 'مغرفة سكر', e_scoop: 'ملعقتان بلمسة', u_radio: 'راديو', e_radio: 'صبر الزبائن يزيد ٥٪', u_kettle: 'كفتيرة أكبر', e_kettle: '١٠ كبايات بدل ٦',
      u_coals: 'فحم أحمى', e_coals: 'غليان وطبخ أسرع', u_umbrella: 'شمسية ظل', e_umbrella: 'صبر الزبائن يزيد ١٠٪', u_spot: 'مكان تحضير ثالث', e_spot: '٣ طلبات معًا',
      u_stools: 'بنبران زيادة', e_stools: '٦ زبائن بدل ٤',
      n_tut: 'شاي سادة', n_mint: 'شاي بالنعناع', n_milk: 'شاي باللبن', n_coffee: 'قهوة بالجبنة', n_karkade: 'كركدي بارد', n_luq: 'لقيمات',
      n_driver: 'سائق الركشة مستعجل جدًا: ابدأ به!', n_two: 'أم وطفلها: طلبان لزبون واحد', n_rush: 'ساعة الزحمة: الزبائن يأتون في موجات', n_hot: 'يوم حار: صبر أقصر وكركدي كثير',
      tip0: 'ابدأ بالزبون الذي وجهه أحمر', tip1: 'املأ الكفتيرة حين يقلّ الزبائن', tip2: 'الطلبات الصحيحة المتتالية تضاعف البقشيش', tip3: 'حضّر مشروبين معًا لتسرع', tip4: 'الشيخ صبور وكريم، وسائق الركشة مستعجل',
      sumTitle: 'جاء الظهر!', sumLost: 'غادر ثلاثة زبائن غاضبين', served: 'زبائن سعداء', tips: 'البقشيش', bestCombo: 'أطول سلسلة', earned: 'دخل اليوم', toBank: 'في الصندوق الآن', cont: 'متابعة',
      loseGoal: 'لم يكتمل هدف النجمة الأولى ({n}). قدّم للأقل صبرًا أولًا.', loseHearts: 'غادر ثلاثة زبائن غاضبين. ابدأ بالزبون الأقل صبرًا.',
      needGlass: 'اضغط كباية أولًا', needCup: 'القهوة في فنجان: اضغط فنجانًا', needSel: 'اختر مشروبًا أولًا', spotsFull: 'أماكن التحضير ممتلئة', cold: 'الكفتيرة لم تغلِ بعد…',
      empty: 'الكفتيرة فارغة! املأها من الزير', full: 'الكفتيرة ممتلئة', brewing: 'الجبنة على النار…', frying: 'اللقيمات في الزيت…', cantAdd: 'لا يوضع في هذا المشروب', sugarMax: 'يكفي سكرًا!',
      wrong: 'ليس طلبي!', upset: 'غادر زبون غاضبًا', rush: 'ساعة الزحمة!', hot: 'يوم حار!', noon: 'الظهر! آخر الزبائن', combo: 'سلسلة', burnt: 'احترقت اللقيمات!', driver: 'سائق ركشة مستعجل!', two: 'طلبان لزبون واحد',
      g_glass: 'اضغط كباية', g_cup: 'اضغط فنجانًا', g_kettle: 'اسكب الشاي من الكفتيرة', g_wait: 'انتظر حتى تغلي الكفتيرة', g_mint: 'أضف النعناع', g_milk: 'أضف اللبن',
      g_jabana: 'اسكب القهوة من الجبنة', g_brew: 'اضغط الجبنة لتحضير القهوة', g_brewWait: 'القهوة تغلي…', g_ginger: 'أضف الزنجبيل', g_karkade: 'اسكب الكركدي البارد', g_sugar: 'السكر: ملعقة لكل مكعّب',
      g_fry: 'اضغط الطاوة لتقلي اللقيمات', g_fryWait: 'انتظر حتى تنضج', g_plate: 'خذ صحن اللقيمات', g_serve: 'اسحب الطلب إلى الزبون', g_basin: 'مشروب خطأ: اسحبه إلى الطشت',
      g_zir: 'املأ الكفتيرة من الزير', g_burnt: 'اضغط الطاوة لتنظيفها', g_good: 'أحسنت! قدّم لكل الزبائن قبل الظهر'
    },
    en: {
      title: "The Tea Lady's Stall", subtitle: 'Under the neem tree in Khartoum', win: 'A good day!',
      story: 'On a Khartoum street corner, in the shade of a neem tree, the tea lady opens her stall every morning. Make tea, jabana coffee and karkade for the customers before their patience runs out, and save money to improve the stall.',
      how1: 'Tap a glass or a cup to put it on a work spot, then tap the ingredients: the kettle, sugar, mint, milk, the jabana…',
      how2: 'The bubble shows the order; the sugar cubes are the spoons of sugar. Drag the drink to the customer, or tap it and then tap the customer.',
      how3: 'The kettle pours only when hot; when it is empty, refill it from the water jar. The jabana holds three cups. Throw a wrong drink into the basin.',
      how4: 'Before each day, buy upgrades with the money box. Reach the money goal by noon, and do not let three customers leave upset.',
      names: ['First morning', 'Neighbours', 'Scent of mint', 'Rickshaw rush', 'Milk tea', 'The street wakes', "The sheikh's jabana", 'Ginger and coffee', 'Cold karkade', 'A long morning',
        'Mother and child', 'Busy market', 'Hot luqaimat', 'Breakfast tray', 'Rush hour', 'Wave after wave', 'Hot day', 'Under the neem', 'A full stall', 'Star of the street'],
      level: 'Day', levels: 'Days', next: 'Next day', restart: 'Restart day', over: 'The day is over',
      day: 'Day {n}', start: 'Open the stall', bank: 'Money box', goals: "Today's goal", newToday: 'New today', owned: 'Owned', noMoney: 'Not enough money yet',
      bought: 'Bought!', tipLabel: 'Tip', introLine: 'Serve tea to the customers before their patience runs out!', shopHint: 'Buy upgrades with the money box', optional: 'if asked',
      u_scoop: 'Sugar scoop', e_scoop: '2 spoons a tap', u_radio: 'Radio', e_radio: 'Patience +5%', u_kettle: 'Bigger kettle', e_kettle: '10 glasses, not 6',
      u_coals: 'Hotter coals', e_coals: 'Boils faster', u_umbrella: 'Shade umbrella', e_umbrella: 'Patience +10%', u_spot: 'Third work spot', e_spot: 'Make 3 at once',
      u_stools: 'Two more stools', e_stools: '6 customers, not 4',
      n_tut: 'Plain tea', n_mint: 'Mint tea', n_milk: 'Milk tea', n_coffee: 'Jabana coffee', n_karkade: 'Cold karkade', n_luq: 'Luqaimat',
      n_driver: 'Rickshaw drivers are in a hurry: serve them first!', n_two: 'Mother and child: two orders, one customer', n_rush: 'Rush hour: customers come in waves', n_hot: 'Hot day: less patience, lots of karkade',
      tip0: 'Serve the customer with the red face first', tip1: 'Refill the kettle when it is quiet', tip2: 'Correct orders in a row multiply the tips', tip3: 'Make two drinks at once to go faster', tip4: 'The sheikh is patient and generous; rickshaw drivers are not',
      sumTitle: 'Noon!', sumLost: 'Three customers left upset', served: 'Happy customers', tips: 'Tips', bestCombo: 'Best streak', earned: "Today's money", toBank: 'In the money box', cont: 'Continue',
      loseGoal: 'The first-star goal ({n}) was not reached. Serve the least patient first.', loseHearts: 'Three customers left upset. Serve the least patient customer first.',
      needGlass: 'Tap a glass first', needCup: 'Coffee goes in a cup: tap a cup', needSel: 'Pick a drink first', spotsFull: 'The work spots are full', cold: 'The kettle is not hot yet…',
      empty: 'The kettle is empty! Refill it from the water jar', full: 'The kettle is full', brewing: 'The coffee is brewing…', frying: 'The luqaimat are frying…', cantAdd: 'That does not go in this drink', sugarMax: 'That is enough sugar!',
      wrong: 'Not my order!', upset: 'A customer left upset', rush: 'Rush hour!', hot: 'Hot day!', noon: 'Noon! Last customers', combo: 'Streak', burnt: 'The luqaimat burnt!', driver: 'A rickshaw driver in a hurry!', two: 'Two orders, one customer',
      g_glass: 'Tap a glass', g_cup: 'Tap a cup', g_kettle: 'Pour tea from the kettle', g_wait: 'Wait for the kettle to boil', g_mint: 'Add mint', g_milk: 'Add milk',
      g_jabana: 'Pour coffee from the jabana', g_brew: 'Tap the jabana to brew coffee', g_brewWait: 'The coffee is brewing…', g_ginger: 'Add ginger', g_karkade: 'Pour the cold karkade', g_sugar: 'Sugar: one spoon per cube',
      g_fry: 'Tap the pan to fry luqaimat', g_fryWait: 'Wait until they are golden', g_plate: 'Take a plate of luqaimat', g_serve: 'Drag the order to the customer', g_basin: 'Wrong drink: drag it to the basin',
      g_zir: 'Refill the kettle from the water jar', g_burnt: 'Tap the pan to clean it', g_good: 'Well done! Serve everyone before noon'
    }
  };

  /* ------------------------------------------------------------- layout */
  const BW = 1280, BH = 720, INK = '#2B1A12', FONT = "'Baloo', system-ui, sans-serif";
  const SEAT_X = [300, 472, 644, 816, 988, 1160], SEAT_Y = 402, FLOOR_Y = 440;
  const SPOT_X = [548, 692, 836], SPOT_Y = 690;
  const BOX = { x: 46, y: 706 }, LADY = { x: 112, y: 640 };
  // stations: base point (x, y) where the art stands, and a generous hit rectangle [x, y, w, h]
  const ST = {
    zir: { x: 84, y: 448, hit: [16, 282, 138, 170] },
    kettle: { x: 288, y: 712, hit: [212, 500, 150, 214] },
    jabana: { x: 414, y: 712, hit: [364, 520, 100, 194] },
    glass: { x: 548, y: 562, hit: [470, 456, 156, 110] },
    cup: { x: 688, y: 562, hit: [630, 456, 114, 110] },
    sugar: { x: 796, y: 562, hit: [746, 448, 100, 118] },
    scoop: { x: 892, y: 562, hit: [848, 456, 90, 110] },
    mint: { x: 988, y: 562, hit: [940, 448, 96, 118] },
    milk: { x: 1086, y: 562, hit: [1040, 456, 94, 110] },
    ginger: { x: 1182, y: 562, hit: [1136, 462, 96, 104] },
    karkade: { x: 964, y: 706, hit: [910, 568, 106, 146] },
    fryer: { x: 1090, y: 712, hit: [1020, 572, 138, 142] },
    basin: { x: 1216, y: 710, hit: [1160, 584, 120, 130] }
  };
  const SPOT_HIT = i => [SPOT_X[i] - 70, 566, 140, 148];

  /* ------------------------------------------------------------- days */
  // menu: T plain tea, M mint tea, L milk tea, C jabana coffee, K karkade, Q luqaimat
  // who: s student, w worker, h sheikh, m merchant, d rickshaw driver, f mother and child
  const DAYS = [
    { dur: 75, gap: 8.5, menu: 'T', who: 'sw', sug: 2, nw: 'tut' },
    { dur: 80, gap: 6.8, menu: 'T', who: 'swh' },
    { dur: 85, gap: 6.2, menu: 'TM', who: 'swhm', nw: 'mint' },
    { dur: 85, gap: 5.6, menu: 'TM', who: 'swhmd', nw: 'driver' },
    { dur: 90, gap: 5.6, menu: 'TML', who: 'swhmd', nw: 'milk', pair: 0.2 },
    { dur: 90, gap: 5.0, menu: 'TML', who: 'swhmd', pair: 0.25 },
    { dur: 95, gap: 5.4, menu: 'TMLC', who: 'swhmd', nw: 'coffee', pair: 0.2 },
    { dur: 95, gap: 4.8, menu: 'TMLC', who: 'swhmd', pair: 0.25 },
    { dur: 100, gap: 4.8, menu: 'TMLCK', who: 'swhmd', nw: 'karkade', pair: 0.25 },
    { dur: 100, gap: 4.4, menu: 'TMLCK', who: 'swhmd', pair: 0.3 },
    { dur: 105, gap: 4.9, menu: 'TMLCK', who: 'swhmdf', nw: 'two', pair: 0.2 },
    { dur: 105, gap: 4.4, menu: 'TMLCK', who: 'swhmdf', pair: 0.3 },
    { dur: 110, gap: 4.7, menu: 'TMLCKQ', who: 'swhmdf', two: 0.2, nw: 'luq', pair: 0.25 },
    { dur: 110, gap: 4.3, menu: 'TMLCKQ', who: 'swhmdf', two: 0.25, pair: 0.3 },
    { dur: 110, gap: 4.7, menu: 'TMLCKQ', who: 'swhmdf', two: 0.25, rush: 1, nw: 'rush', pair: 0.25 },
    { dur: 115, gap: 4.3, menu: 'TMLCKQ', who: 'swhmdf', two: 0.3, rush: 1, pair: 0.3 },
    { dur: 115, gap: 4.3, menu: 'TMLCKQ', who: 'swhmdf', two: 0.25, hot: 1, nw: 'hot', pair: 0.3 },
    { dur: 115, gap: 4.0, menu: 'TMLCKQ', who: 'swhmdf', two: 0.3, rush: 1, pair: 0.3 },
    { dur: 120, gap: 3.9, menu: 'TMLCKQ', who: 'swhmdf', two: 0.3, rush: 1, pair: 0.35 },
    { dur: 120, gap: 3.8, menu: 'TMLCKQ', who: 'swhmdf', two: 0.3, rush: 1, hot: 1, pair: 0.35 }
  ];
  // money goals for one, two and three stars, set from bot runs at several playing speeds (slowest child: 1.5 s per action)
  const GOALS = [[45, 65, 75], [60, 95, 105], [70, 160, 180], [80, 140, 155], [70, 180, 205], [75, 205, 255], [95, 190, 215], [110, 260, 305], [95, 265, 305], [90, 255, 395],
    [105, 270, 305], [130, 275, 450], [120, 345, 465], [135, 335, 405], [95, 310, 570], [110, 295, 585], [60, 335, 460], [110, 275, 585], [90, 295, 640], [170, 380, 660]];
  const LEVELS = DAYS.map((d, i) => ({ name: i, day: d, goal: GOALS[i] }));
  const DEMO = { dur: 100, gap: 4.4, menu: 'TMLCK', who: 'swhmdf', two: 0 };

  /* ------------------------------------------------------------ customers and orders */
  const TYPE = { s: { pat: 34, tip: 1 }, w: { pat: 40, tip: 2 }, h: { pat: 60, tip: 4 }, m: { pat: 44, tip: 3 }, d: { pat: 27, tip: 2 }, f: { pat: 54, tip: 3 } };
  const WHO_W = { s: 3, w: 3, h: 2, m: 2, d: 2, f: 2.4 };
  const DRINK_W = {
    s: { T: 3, M: 2, L: 1, K: 3, Q: 2 }, w: { T: 3, M: 1, L: 3, K: 1, Q: 2 }, h: { T: 2, M: 2, L: 1, C: 6 }, m: { T: 2, M: 2, L: 1, C: 3, K: 1, Q: 1 },
    d: { T: 4, M: 1, K: 2 }, f: { T: 2, M: 1, L: 3, C: 1 }, kid: { K: 3, L: 1, Q: 2 }
  };
  const PRICE = { T: 5, M: 6, L: 7, C: 8, K: 6, Q: 8 };
  const LIQ = { T: '#A63E1B', TL: '#C98F5A', K: '#951331', C: '#3B2216', W: '#9DD3EE', milk: '#FFF7E8' };

  /* ------------------------------------------------------------ shop (bank and upgrades persist) */
  const UPS = [{ id: 'scoop', cost: 80 }, { id: 'radio', cost: 120 }, { id: 'kettle', cost: 160 }, { id: 'coals', cost: 200 },
    { id: 'umbrella', cost: 240 }, { id: 'spot', cost: 300 }, { id: 'stools', cost: 360 }];
  const SHOP_KEY = 'nile.tea.shop';
  function loadShop() {
    try { const o = JSON.parse(localStorage.getItem(SHOP_KEY) || '{}'); return { bank: Math.max(0, Math.floor(+o.bank || 0)), own: o.own && typeof o.own === 'object' ? o.own : {} }; }
    catch (e) { return { bank: 0, own: {} }; }
  }
  let shop = loadShop();
  function saveShop() { try { localStorage.setItem(SHOP_KEY, JSON.stringify(shop)); } catch (e) { /* storage full or blocked: the day still plays */ } }

  /* ------------------------------------------------------------ small helpers */
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = t => 1 - (1 - t) * (1 - t) * (1 - t);
  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeBack = t => { const k = 1.70158; t -= 1; return 1 + (k + 1) * t * t * t + k * t * t; };
  const inRect = (x, y, r) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3];
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function pick(R, w) { let s = 0; for (const k in w) s += w[k]; let r = R() * s; for (const k in w) { r -= w[k]; if (r < 0) return k; } for (const k in w) return k; return null; }
  const fmtMult = v => { const s = String(v); return S.lang() === 'ar' ? s.replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫') : s; };
  const comboMult = n => n >= 6 ? 2 : n >= 4 ? 1.5 : n >= 2 ? 1.2 : 1;

  function makeLine(R, D, table, first) {
    if (first) return { d: 'T', sugar: 1, ginger: 0 };
    const w = {};
    for (const k in table) if (D.menu.indexOf(k) >= 0) w[k] = table[k];
    if (D.hot && D.menu.indexOf('K') >= 0) w.K = (w.K || 1) * 4;
    if (!Object.keys(w).length) w.T = 1;
    const d = pick(R, w), L = { d, sugar: 0, ginger: 0 };
    if (d === 'T' || d === 'M' || d === 'L') L.sugar = D.sug === 2 ? (R() < 0.55 ? 1 : 2) : +pick(R, { 1: 3, 2: 4, 3: 2 });
    else if (d === 'C') { L.sugar = +pick(R, { 1: 2, 2: 3, 3: 1 }); L.ginger = R() < 0.5 ? 1 : 0; }
    else if (d === 'K') L.sugar = +pick(R, { 0: 3, 1: 3, 2: 1 });
    return L;
  }
  function makeOrder(R, D, type, first) {
    const lines = [makeLine(R, D, DRINK_W[type], first)];
    if (type === 'f') lines.push(makeLine(R, D, DRINK_W.kid));
    else if (D.two && 'swm'.indexOf(type) >= 0 && R() < D.two) lines.push(D.menu.indexOf('Q') >= 0 && R() < 0.7 ? { d: 'Q', sugar: 0, ginger: 0 } : makeLine(R, D, DRINK_W[type]));
    return lines;
  }
  /** The day's customers, fixed by a seed so every play of a day (and every bot run) meets the same street. */
  function schedule(D, seed, first) {
    const R = rng(7 + seed * 131), out = [], end = D.dur - 14;
    let t = first ? 0.8 : 1.4, wave = D.rush ? 15 + R() * 4 : 1e9;
    const spec = (at, wv) => {
      const w = {}; for (const k of D.who) w[k] = WHO_W[k];
      const lead = first && out.length === 0, type = lead ? 'w' : pick(R, w);
      out.push({ t: at, type, order: makeOrder(R, D, type, lead), wave: wv, look: R(), side: R(), seatR: R() });
    };
    while (t < end) {
      if (t >= wave) {
        const n = 4 + (R() < 0.5 ? 1 : 0);
        for (let i = 0; i < n; i++) spec(t + i * 0.7, true);
        t += n * 0.7 + D.gap * 1.2; wave = t + 16 + R() * 6; continue;
      }
      spec(t, false);
      if (D.pair && R() < D.pair && t + 0.7 < end) { spec(t + 0.7, false); t += D.gap * 0.6; }
      t += D.gap * (0.6 + R() * 0.8);
    }
    return out;
  }

  /* ------------------------------------------------------------ state */
  let S;
  function start(li) {
    const D = DAYS[li];
    const G = {
      li, D, goal: GOALS[li], phase: 'shop', t: 0, anim: 0, money: 0, moneyVis: 0, hearts: 3, combo: 0, best: 0, served: 0, tips: 0, upset: 0, passed: 0,
      queue: schedule(D, li, li === 0), qi: 0, custs: [], passers: [], seatBusy: [null, null, null, null, null, null], spots: [null, null, null], sel: -1, cid: 0,
      kettle: { cap: 6, water: 6, heat: 0.55, shake: 0 }, jabana: { cups: 3, brewing: false, bt: 0, shake: 0 }, fryer: { st: 'idle', t: 0, n: 0, shake: 0 },
      fx: [], pops: [], coins: [], pours: [], flyers: [], press: {}, flash: {},
      lady: { rt: 0, rx: 300, ry: 600, joy: 0, sad: 0 }, rick: { on: false, x: 0, dir: 1, next: 4 + (li % 3) * 2 },
      banner: null, guide: null, seen: {}, idle: 0, box: 0, endT: 0, why: '', shopT: 0, sumT: 0, sumSnd: 0, autoT: 0, dustT: 0, noteT: 0, msgAt: {},
      tut: li === 0, tutDone: false, closing: false, done: false, stars: 0, won: false
    };
    applyUps(G);
    setGauge(G);
    return G;
  }
  /** Upgrades owned in the shop (none in the menu demo) and the stations this day uses. */
  function applyUps(G) {
    const o = G.demo ? {} : shop.own;
    G.up = { scoop: !!o.scoop, radio: !!o.radio, kettle: !!o.kettle, coals: !!o.coals, umbrella: !!o.umbrella, spot: !!o.spot, stools: !!o.stools };
    G.kettle.cap = G.up.kettle ? 10 : 6; G.kettle.water = G.kettle.cap;
    G.nSpots = G.up.spot ? 3 : 2;
    G.seatOn = G.up.stools ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4];
    G.patMul = (G.up.umbrella ? 1.1 : 1) * (G.up.radio ? 1.05 : 1);
    G.heatTime = G.up.coals ? 3.4 : 5; G.brewTime = G.up.coals ? 2.8 : 4; G.fryTime = G.up.coals ? 3.6 : 5;
    G.drain = G.D.hot ? 1.25 : 1;
    const m = G.D.menu, has = k => m.indexOf(k) >= 0 ? 1 : 0;
    G.on = { zir: 1, kettle: 1, glass: 1, sugar: 1, basin: 1, scoop: G.up.scoop ? 1 : 0, mint: has('M'), milk: has('L'), cup: has('C'), jabana: has('C'), ginger: has('C'), karkade: has('K'), fryer: has('Q') };
  }
  function setGauge(G) {
    const el = document.querySelector('.gauge'); if (!el) return;
    el.style.setProperty('--g1', (G.goal[0] / G.goal[2] * 100).toFixed(1) + '%');
    el.style.setProperty('--g2', (G.goal[1] / G.goal[2] * 100).toFixed(1) + '%');
  }
  function initDemo(G) { // the menu backdrop: a busy endless morning served by the auto-player
    G.demoOn = true; G.D = DEMO; G.phase = 'day'; G.tut = false; G.goal = [100, 200, 300];
    G.queue = schedule(DEMO, 500 + Math.floor(Math.random() * 500), false); G.qi = 0; G.t = 0;
    applyUps(G); G.kettle.heat = 1;
  }

  /* ------------------------------------------------------------ update */
  function keep(a, f) { let j = 0; for (let i = 0; i < a.length; i++) if (f(a[i])) a[j++] = a[i]; a.length = j; }
  function update(dt) {
    const G = S.G; if (!G) return;
    G.anim += dt;
    tickFx(G, dt);
    if (G.done) return;
    if (G.demo && !G.demoOn) initDemo(G);
    if (G.phase === 'shop') { G.shopT += dt; for (const n in G.flash) G.flash[n] = Math.max(0, G.flash[n] - dt); return; }
    if (G.phase === 'sum') { G.sumT += dt; for (let i = 0; i < G.stars; i++) if (G.sumSnd <= i && G.sumT > 1.25 + i * 0.32) { G.sumSnd = i + 1; SND.play(i === 2 ? 'combo' : 'pop'); } return; }
    if (G.phase === 'end') { G.endT += dt; tickWorld(G, dt); if (G.endT > 1.6) toSummary(G); return; }
    tickDay(G, dt);
    if (G.demo) autoStep(G, dt);
  }
  function tickDay(G, dt) {
    const D = G.D, hold = G.tut && !G.tutDone && G.qi > 0; // day 1: the sun waits while the first order is taught
    if (!hold) G.t += dt;
    while (G.qi < G.queue.length && G.queue[G.qi].t <= G.t) arrive(G, G.queue[G.qi++]);
    if (G.demo && G.t >= D.dur) { G.t = 0; G.queue = schedule(DEMO, 500 + Math.floor(Math.random() * 500), false); G.qi = 0; }
    tickWorld(G, dt);
    if (G.demo) return;
    if (!G.closing && G.t >= D.dur) { G.closing = true; banner(G, S.t('noon')); SND.play('whistle'); }
    if (G.closing && G.qi >= G.queue.length && !G.custs.some(c => c.st === 'in' || c.st === 'sitdown' || c.st === 'sit' || c.st === 'drink')) endDay(G, 'noon');
  }
  function tickWorld(G, dt) {
    const k = G.kettle, j = G.jabana, f = G.fryer;
    if (k.water > 0 && k.heat < 1) { k.heat = Math.min(1, k.heat + dt / G.heatTime); if (k.heat >= 1) { SND.play('whistle'); G.press.kettle = 0.6; } }
    if (j.brewing) { j.bt += dt; if (j.bt >= G.brewTime) { j.brewing = false; j.cups = 3; SND.play('bubble'); G.press.jabana = 0.6; } }
    if (f.st === 'fry') { f.t += dt; if (f.t >= G.fryTime) { f.st = 'ready'; f.t = 0; f.n = 3; SND.play('check'); G.press.fryer = 0.6; } }
    else if (f.st === 'ready') { f.t += dt; if (f.t >= 9) { f.st = 'burnt'; f.t = 0; f.n = 0; SND.play('thud'); pop(G, ST.fryer.x, 548, S.t('burnt'), '#FFC2B0'); } }
    k.shake = Math.max(0, k.shake - dt * 2.5); j.shake = Math.max(0, j.shake - dt * 2.5); f.shake = Math.max(0, f.shake - dt * 2.5);
    for (const c of G.custs) tickCust(G, c, dt);
    keep(G.custs, c => c.st !== 'gone');
    for (const p of G.passers) { p.x += p.dir * 105 * dt; p.ph += dt * 7.5; p.t += dt; }
    keep(G.passers, p => p.x > -100 && p.x < BW + 100);
    tickRick(G, dt);
    const L = G.lady; L.rt = Math.max(0, L.rt - dt); L.joy = Math.max(0, L.joy - dt); L.sad = Math.max(0, L.sad - dt);
    for (const it of G.spots) if (it) {
      it.pop = Math.min(1, it.pop + dt * 5); it.wob = Math.max(0, it.wob - dt * 2.5);
      if (it.base && it.fill < 1 && G.anim >= it.pourAt) it.fill = Math.min(1, it.fill + dt * 3.2);
      if (it.fly) { it.fly.t += dt; if (it.fly.t >= it.fly.dur) it.fly = null; }
      if (it.slide) { it.slide.t += dt; if (it.slide.t >= it.slide.dur) it.slide = null; }
    }
    for (const n in G.press) G.press[n] = Math.max(0, G.press[n] - dt * 5);
    for (const n in G.flash) G.flash[n] = Math.max(0, G.flash[n] - dt);
    if (G.banner) { G.banner.t += dt; if (G.banner.t > G.banner.dur) G.banner = null; }
    G.box = Math.max(0, G.box - dt * 4);
    G.idle += dt;
    updateGuide(G);
  }
  function tickCust(G, c, dt) {
    c.t += dt; c.emT = Math.max(0, c.emT - dt); c.poke = Math.max(0, c.poke - dt * 2);
    if (c.st === 'in') {
      const d = SEAT_X[c.seat] - c.x, sp = 250 * dt;
      if (Math.abs(d) <= sp) { c.x = SEAT_X[c.seat]; c.st = 'sitdown'; c.t = 0; } else { c.x += Math.sign(d) * sp; c.dir = Math.sign(d); c.ph += dt * 9.5; }
    } else if (c.st === 'sitdown') {
      c.stand = Math.max(0, 1 - c.t / 0.3);
      if (c.t >= 0.3) { c.stand = 0; c.st = 'sit'; c.t = 0; SND.play('pop'); seated(G, c); }
    } else if (c.st === 'sit') {
      c.bub = Math.min(1, c.bub + dt * 4);
      // a customer being taught to the player waits kindly; a red face drains slower, so there is time to rescue it
      if (!(G.guide && G.guide.c === c)) c.pat -= dt * G.drain * (c.pat < c.patMax * 0.3 ? 0.6 : 1);
      if (c.pat <= 0) upset(G, c);
    } else if (c.st === 'drink') { if (c.t >= 1.1) pay(G, c); }
    else if (c.st === 'standup') { c.stand = Math.min(1, c.t / 0.3); if (c.t >= 0.3) { c.st = 'out'; c.t = 0; } }
    else if (c.st === 'out') { c.x += c.dir * (c.angry ? 320 : 260) * dt; c.ph += dt * 10; if (c.x < -110 || c.x > BW + 110) c.st = 'gone'; }
  }
  function tickRick(G, dt) {
    const r = G.rick;
    if (!r.on) { r.next -= dt; if (r.next <= 0) { r.on = true; r.dir = Math.random() < 0.5 ? 1 : -1; r.x = r.dir > 0 ? -150 : BW + 150; r.puff = 0; if (Math.random() < 0.3 && !G.demo) SND.play('horn'); } return; }
    r.x += r.dir * 210 * dt; r.puff -= dt;
    if (r.puff <= 0) { r.puff = 0.14; G.fx.push({ k: 'smoke', x: r.x - r.dir * 104, y: 344, vx: -r.dir * 30, vy: -14, g: 0, t: 0, life: 0.9, r: 5, col: 'rgba(120,110,100,' }); }
    if (r.x < -170 || r.x > BW + 170) { r.on = false; r.next = 9 + Math.random() * 12; }
  }
  function banner(G, s) { G.banner = { s, t: 0, dur: 2.4 }; }
  function pop(G, x, y, s, col, big) { G.pops.push({ x, y, s, col: col || '#fff', big: !!big, t: 0, life: big ? 1.5 : 1.15 }); }
  function msg(G, key) { // a short hint, at most once every 1.4 s per message
    if (G.demo) return;
    if (G.msgAt[key] != null && G.anim - G.msgAt[key] < 1.4) return;
    G.msgAt[key] = G.anim; S.toast(S.t(key), 1300);
  }

  /* ------------------------------------------------------------ customers */
  const SKIN = ['#8A5A3C', '#6E452D', '#A0694A', '#5C3A26', '#7B4E33'];
  const TOOB = [['#D9483B', '#FFD45E'], ['#2A9D8F', '#F4E7CF'], ['#E89A3A', '#8E2A16'], ['#8E5AA8', '#FFE7A8'], ['#3D7FD1', '#FFFFFF'], ['#C8457A', '#FFE0EC']];
  function palette(sp) {
    const i = Math.floor(sp.look * 997), P = { type: sp.type, skin: SKIN[i % 5], cloth: '#F7F4EE', seed: sp.look, k: 1, head: 'turban' };
    if (sp.type === 's') { P.head = 'cap'; P.bag = true; P.k = 0.9; }
    else if (sp.type === 'w') P.cloth = ['#DCE3E6', '#E9DDC4', '#D8E2D3'][i % 3];
    else if (sp.type === 'h') { P.head = 'big'; P.cloth = '#FBF9F4'; P.beard = 'white'; P.stick = true; }
    else if (sp.type === 'm') { P.vest = ['#5A3A28', '#2F3E5A', '#3E5A3A'][i % 3]; P.beard = 'dark'; }
    else if (sp.type === 'd') { P.head = 'cap2'; P.cap = ['#6F8AA6', '#B4513E', '#4E7D5B'][i % 3]; P.cloth = '#D2E2EC'; P.k = 0.96; P.keys = true; }
    else if (sp.type === 'f') { const t = TOOB[i % 6], t2 = TOOB[(i + 3) % 6]; P.toob = t[0]; P.toob2 = t[1]; P.head = 'toob'; P.kid = { type: 'kid', skin: P.skin, toob: t2[0], toob2: t2[1], head: 'toob', k: 0.6, seed: sp.look + 0.37, cloth: t2[0] }; }
    return P;
  }
  function arrive(G, sp) {
    if (sp.wave && !G.seen.wave && !G.demo) { G.seen.wave = 1; banner(G, S.t('rush')); SND.play('horn'); if (!G.rick.on) G.rick.next = 0; }
    const free = G.seatOn.filter(i => !G.seatBusy[i]);
    if (!free.length) { // the stall is full: this one strolls past behind the stools
      G.passed++; const dir = sp.side < 0.5 ? 1 : -1;
      G.passers.push({ x: dir > 0 ? -70 : BW + 70, dir, ph: 0, t: 0, pal: palette(sp) });
      return;
    }
    let seat = free[Math.floor(sp.seatR * free.length)];
    if (G.tut && G.qi === 1 && free.indexOf(2) >= 0) seat = 2;
    const near = SEAT_X[seat] < BW / 2 ? 1 : -1, dir = sp.side < 0.8 ? near : -near;
    const c = { id: ++G.cid, type: sp.type, seat, x: dir > 0 ? -60 : BW + 60, dir, st: 'in', stand: 1, ph: sp.look * 6, t: 0, bub: 0, poke: 0,
      order: sp.order.map(l => ({ d: l.d, sugar: l.sugar, ginger: l.ginger, done: false })), patMax: TYPE[sp.type].pat * G.patMul, pat: 0, wrong: 0,
      em: null, emT: 0, hold: [], pal: palette(sp), angry: false, pay: 0, tip: 0 };
    c.pat = c.patMax;
    G.seatBusy[seat] = c; G.custs.push(c);
  }
  function seated(G, c) { // the first order that needs something new is guided step by step
    if (G.demo) return;
    if (G.tut && !G.tutDone && !G.guide) { G.guide = { c, L: c.order[0], key: 'tut' }; return; }
    const nw = G.D.nw; if (!nw || G.seen[nw] || G.guide) return;
    const need = { mint: 'M', milk: 'L', coffee: 'C', karkade: 'K', luq: 'Q' }[nw];
    if (need) { const L = c.order.find(l => l.d === need); if (L) { G.seen[nw] = 1; G.guide = { c, L, key: nw }; } }
    else if (nw === 'driver' && c.type === 'd') { G.seen[nw] = 1; banner(G, S.t('driver')); }
    else if (nw === 'two' && c.order.length > 1) { G.seen[nw] = 1; banner(G, S.t('two')); }
  }
  function endGuide(G) {
    const g = G.guide; G.guide = null;
    if (g && g.key === 'tut' && !G.tutDone) { G.tutDone = true; banner(G, S.t('g_good')); }
  }
  function leave(G, c, angry) {
    if (G.seatBusy[c.seat] === c) G.seatBusy[c.seat] = null;
    c.st = 'standup'; c.t = 0; c.angry = angry; c.dir = SEAT_X[c.seat] < BW / 2 ? -1 : 1;
  }
  function upset(G, c) {
    c.em = 'angry'; c.emT = 2.2; c.pat = 0;
    leave(G, c, true);
    if (G.guide && G.guide.c === c) endGuide(G);
    if (G.demo) return;
    G.hearts--; G.upset++; G.combo = 0; G.lady.sad = 1.6;
    SND.play('hurt'); S.addShake(0.35);
    pop(G, c.x, 214, S.t('upset'), '#FFC2B0');
    if (G.hearts <= 0) endDay(G, 'hearts');
  }
  function fullServe(G, c) {
    const before = comboMult(G.combo), frac = clamp(c.pat / c.patMax, 0, 1);
    G.combo = c.wrong === 0 && frac > 0.4 ? G.combo + 1 : 0; G.best = Math.max(G.best, G.combo);
    const mult = comboMult(G.combo);
    let price = 0; for (const l of c.order) price += PRICE[l.d] + (l.ginger ? 1 : 0);
    const tip = Math.round(TYPE[c.type].tip * (1 + 0.5 * (c.order.length - 1)) * 2.4 * Math.pow(frac, 1.5) * mult);
    G.money += price + tip; G.tips += tip; G.served++;
    c.pay = price + tip; c.tip = tip; c.st = 'drink'; c.t = 0; c.em = 'happy'; c.emT = 1.8;
    G.lady.joy = 1.2;
    if (mult > before) { pop(G, c.x, 168, S.t('combo') + ' ×' + fmtMult(mult), '#FFE07A', true); SND.play('combo'); if (mult >= 2) S.hitStop(0.05); }
  }
  function pay(G, c) {
    const n = clamp(Math.round(c.pay / 3), 3, 12);
    for (let i = 0; i < n; i++) G.coins.push({ x0: c.x + (Math.random() - 0.5) * 34, y0: 318 + (Math.random() - 0.5) * 24, t: -i * 0.06, dur: 0.72 + Math.random() * 0.16, v: c.pay / n, spin: Math.random() * 6, got: false });
    pop(G, c.x, 246, '+' + S.num(c.pay), '#FFE07A', c.tip >= 6);
    SND.play('token');
    leave(G, c, false);
  }
  function endDay(G, why) {
    if (G.phase !== 'day') return;
    G.phase = 'end'; G.endT = 0; G.why = why; G.drag = null; ptr = null; G.guide = null;
    for (const c of G.custs) if (c.st === 'in' || c.st === 'sitdown' || c.st === 'sit') leave(G, c, false);
    if (why === 'hearts') banner(G, S.t('sumLost'));
  }
  function toSummary(G) {
    G.phase = 'sum'; G.sumT = 0; G.sumSnd = 0; G.moneyVis = G.money;
    G.stars = G.money >= G.goal[2] ? 3 : G.money >= G.goal[1] ? 2 : G.money >= G.goal[0] ? 1 : 0;
    G.won = G.why !== 'hearts' && G.stars >= 1;
    if (!G.demo) { shop.bank += G.money; saveShop(); }
  }
  function finish(G) {
    if (G.done || G.phase !== 'sum') return;
    G.doneAt = G.anim;
    if (G.won) S.win(G.money, G.stars);
    else S.lose(G.why === 'hearts' ? S.t('loseHearts') : S.t('loseGoal', G.goal[0]));
  }

  /* ------------------------------------------------------------ drinks */
  function canAdd(it, ing) {
    if (!it || it.fly) return false;
    switch (ing) {
      case 'tea': return it.kind === 'glass' && !it.base;
      case 'karkade': return it.kind === 'glass' && !it.base && !it.mint && !it.milk;
      case 'mint': return it.kind === 'glass' && it.base !== 'K' && !it.mint && !it.milk;
      case 'milk': return it.kind === 'glass' && it.base !== 'K' && !it.milk && !it.mint;
      case 'coffee': return it.kind === 'cup' && !it.base;
      case 'ginger': return it.kind === 'cup' && !it.ginger;
      case 'sugar': return it.kind !== 'plate' && it.sugar < 3;
    }
    return false;
  }
  function matches(it, L) {
    if (!it || it.fly) return false;
    switch (L.d) {
      case 'T': return it.kind === 'glass' && it.base === 'T' && !it.mint && !it.milk && it.sugar === L.sugar;
      case 'M': return it.kind === 'glass' && it.base === 'T' && !!it.mint && !it.milk && it.sugar === L.sugar;
      case 'L': return it.kind === 'glass' && it.base === 'T' && !!it.milk && !it.mint && it.sugar === L.sugar;
      case 'K': return it.kind === 'glass' && it.base === 'K' && it.sugar === L.sugar;
      case 'C': return it.kind === 'cup' && it.base === 'C' && (it.ginger ? 1 : 0) === L.ginger && it.sugar === L.sugar;
      case 'Q': return it.kind === 'plate';
    }
    return false;
  }
  /** Can this item still be finished into that order line by adding things? */
  function canBecome(it, L) {
    if (!it || it.fly) return false;
    if (L.d === 'Q' || it.kind === 'plate') return L.d === 'Q' && it.kind === 'plate';
    if (it.sugar > L.sugar) return false;
    if (L.d === 'C') return it.kind === 'cup' && (!it.base || it.base === 'C') && (it.ginger ? 1 : 0) <= L.ginger;
    if (it.kind !== 'glass') return false;
    if (L.d === 'K') return (!it.base || it.base === 'K') && !it.mint && !it.milk;
    if (it.base && it.base !== 'T') return false;
    return L.d === 'T' ? !it.mint && !it.milk : L.d === 'M' ? !it.milk : !it.mint;
  }
  function freeSpot(G) { for (let i = 0; i < G.nSpots; i++) if (!G.spots[i]) return i; return -1; }
  function autoSel(G) { if (G.sel >= 0 && G.spots[G.sel]) return; G.sel = -1; for (let i = 0; i < G.nSpots; i++) if (G.spots[i]) { G.sel = i; break; } }
  /** Where an ingredient goes: the selected item, or the only item that can take it. */
  function target(G, ing) {
    const s = G.sel >= 0 ? G.spots[G.sel] : null;
    if (s && canAdd(s, ing)) return G.sel;
    let one = -1, n = 0;
    for (let i = 0; i < G.nSpots; i++) if (i !== G.sel && canAdd(G.spots[i], ing)) { one = i; n++; }
    return n === 1 ? one : -1;
  }
  function noTarget(G, ing) {
    const cupIng = ing === 'coffee' || ing === 'ginger', kind = cupIng ? 'cup' : 'glass', sel = G.sel >= 0 ? G.spots[G.sel] : null;
    if (!G.spots.some(it => it && it.kind === kind)) { msg(G, cupIng ? 'needCup' : 'needGlass'); G.flash[kind] = 1.4; }
    else if (ing === 'sugar' && sel && sel.sugar >= 3) { msg(G, 'sugarMax'); sel.wob = 1; }
    else { msg(G, 'cantAdd'); if (sel) sel.wob = 1; }
    SND.play('bump');
    return false;
  }
  function reach(G, x, y) { const L = G.lady; L.rx = x; L.ry = y; L.rt = 0.34; }
  function pourFx(G, v, si) { G.pours.push({ v, si, t: 0, dur: v === 'koz' ? 0.6 : 0.62 }); }

  /* ------------------------------------------------------------ station actions (taps, the bot and the demo all come here) */
  function act(G, name) {
    if (G.phase !== 'day' || !G.on[name]) return false;
    G.idle = 0; G.press[name] = 1;
    switch (name) {
      case 'glass': case 'cup': return take(G, name);
      case 'kettle': return pourIng(G, 'tea');
      case 'karkade': case 'milk': return pourIng(G, name);
      case 'jabana': return jabanaTap(G);
      case 'mint': case 'ginger': return addIng(G, name);
      case 'sugar': return addSugar(G, 1);
      case 'scoop': return addSugar(G, 2);
      case 'zir': return refill(G);
      case 'fryer': return fryerTap(G);
      case 'basin':
        if (G.sel >= 0 && G.spots[G.sel] && !G.spots[G.sel].fly) return discard(G, G.sel, null);
        msg(G, 'needSel'); return false;
    }
    return false;
  }
  function newItem(kind, from) {
    return { kind, base: kind === 'plate' ? 'Q' : null, mint: 0, milk: 0, ginger: 0, sugar: 0, fill: kind === 'plate' ? 1 : 0, pourAt: 0, pop: 0, wob: 0, returned: false, fly: null,
      slide: { x0: from.x, y0: from.y, t: 0, dur: 0.18 } };
  }
  function take(G, kind) {
    const i = freeSpot(G);
    if (i < 0) { msg(G, 'spotsFull'); for (const it of G.spots) if (it) it.wob = 1; SND.play('bump'); return false; }
    G.spots[i] = newItem(kind, { x: ST[kind].x, y: ST[kind].y - 24 }); G.sel = i;
    reach(G, ST[kind].x, ST[kind].y - 40); SND.play('clack');
    return true;
  }
  function pourIng(G, ing) {
    const i = target(G, ing);
    if (i < 0) return noTarget(G, ing);
    if (ing === 'tea') {
      const k = G.kettle;
      if (k.water <= 0) { msg(G, 'empty'); k.shake = 1; G.flash.zir = 2.5; SND.play('bump'); return false; }
      if (k.heat < 1) { msg(G, 'cold'); k.shake = 1; SND.play('bump'); return false; }
      k.water--;
    }
    const it = G.spots[i];
    if (ing === 'milk') it.milk = 1; else { it.base = ing === 'tea' ? 'T' : 'K'; it.fill = 0; it.pourAt = G.anim + 0.17; }
    it.returned = false; G.sel = i;
    pourFx(G, ing === 'tea' ? 'kettle' : ing, i);
    SND.play('swim');
    reach(G, ST[ing === 'tea' ? 'kettle' : ing].x, ing === 'tea' ? 600 : ST[ing].y - 50);
    return true;
  }
  function jabanaTap(G) {
    const j = G.jabana;
    if (j.brewing) { msg(G, 'brewing'); j.shake = 1; SND.play('bump'); return false; }
    reach(G, ST.jabana.x, 640);
    if (j.cups <= 0) { j.brewing = true; j.bt = 0; SND.play('valve'); return true; }
    const i = target(G, 'coffee'); if (i < 0) return noTarget(G, 'coffee');
    const it = G.spots[i]; it.base = 'C'; it.fill = 0; it.pourAt = G.anim + 0.17; it.returned = false; G.sel = i; j.cups--;
    pourFx(G, 'jabana', i); SND.play('swim');
    return true;
  }
  function addIng(G, ing) {
    const i = target(G, ing); if (i < 0) return noTarget(G, ing);
    const it = G.spots[i]; it[ing] = 1; it.returned = false; G.sel = i; it.wob = 0.45;
    const x = SPOT_X[i], y = SPOT_Y - 120;
    for (let n = 0; n < (ing === 'mint' ? 4 : 2); n++) G.fx.push({ k: ing === 'mint' ? 'leaf' : 'ginger', x: x + (Math.random() - 0.5) * 26, y: y - n * 14, vx: (Math.random() - 0.5) * 30, vy: 60 + n * 10, g: 260, t: 0, life: 0.5, r: 7, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 9 });
    SND.play(ing === 'mint' ? 'bubble' : 'pop');
    reach(G, ST[ing].x, ST[ing].y - 40);
    return true;
  }
  function addSugar(G, n) {
    const i = target(G, 'sugar'); if (i < 0) return noTarget(G, 'sugar');
    const it = G.spots[i]; it.sugar = Math.min(3, it.sugar + n); it.returned = false; G.sel = i;
    G.pours.push({ v: n > 1 ? 'scoop' : 'spoon', si: i, t: 0, dur: 0.4, n: 0 });
    SND.play('bead');
    reach(G, ST[n > 1 ? 'scoop' : 'sugar'].x, 500);
    return true;
  }
  function refill(G) {
    const k = G.kettle;
    if (k.water >= k.cap) { msg(G, 'full'); SND.play('bump'); return false; }
    k.heat = k.water > 0 ? k.heat * k.water / k.cap : 0; k.water = k.cap;
    pourFx(G, 'koz', -1); SND.play('splash'); reach(G, ST.zir.x + 30, 420);
    if (G.tut && G.li === 0) G.seen.zir = 1;
    return true;
  }
  function fryerTap(G) {
    const f = G.fryer;
    reach(G, ST.fryer.x, 640);
    if (f.st === 'idle') { f.st = 'fry'; f.t = 0; SND.play('valve'); return true; }
    if (f.st === 'fry') { msg(G, 'frying'); f.shake = 1; SND.play('bump'); return false; }
    if (f.st === 'burnt') { f.st = 'idle'; f.t = 0; SND.play('thud'); for (let n = 0; n < 8; n++) G.fx.push({ k: 'smoke', x: ST.fryer.x + (Math.random() - 0.5) * 60, y: 630, vx: (Math.random() - 0.5) * 30, vy: -40 - Math.random() * 30, g: 0, t: 0, life: 1, r: 8, col: 'rgba(70,60,55,' }); return true; }
    const i = freeSpot(G);
    if (i < 0) { msg(G, 'spotsFull'); SND.play('bump'); return false; }
    G.spots[i] = newItem('plate', { x: ST.fryer.x, y: 630 }); G.sel = i; f.n--;
    if (f.n <= 0) { f.st = 'idle'; f.t = 0; }
    SND.play('pop');
    return true;
  }
  function discard(G, i, from) {
    const it = G.spots[i]; if (!it) return false;
    G.spots[i] = null; if (G.sel === i) G.sel = -1; autoSel(G);
    G.flyers.push({ it, x0: from ? from.x : SPOT_X[i], y0: from ? from.y : SPOT_Y - 30, x1: ST.basin.x, y1: ST.basin.y - 46, t: 0, dur: 0.3, c: null, lift: 60, done: false });
    SND.play('splash'); G.idle = 0; G.press.basin = 1;
    return true;
  }
  /** Give the item on spot si to customer c; `from` is where a dragged item was let go. */
  function serve(G, si, c, from) {
    const it = G.spots[si];
    if (!it || it.fly || !c || c.st !== 'sit') return false;
    G.idle = 0;
    const hx = c.x + (c.pal.kid ? 22 : 12), hy = 350, k = c.order.findIndex(l => !l.done && matches(it, l));
    if (k >= 0) {
      const L = c.order[k]; L.done = true;
      G.spots[si] = null; if (G.sel === si) G.sel = -1; autoSel(G);
      G.flyers.push({ it, x0: from ? from.x : SPOT_X[si], y0: from ? from.y : SPOT_Y - 40, x1: hx, y1: hy, t: 0, dur: from ? 0.14 : 0.28, c, lift: from ? 10 : 80, done: false });
      SND.play('check');
      if (c.order.every(l => l.done)) fullServe(G, c);
      else { c.pat = Math.min(c.patMax, c.pat + c.patMax * 0.15); c.em = 'yum'; c.emT = 0.9; }
      if (G.guide && G.guide.c === c && G.guide.L === L) endGuide(G);
      return true;
    }
    // not what they asked for: a frown, less patience, and the drink comes back to its spot
    c.wrong++; c.pat = Math.max(0.6, c.pat - c.patMax * 0.2); c.em = 'wrong'; c.emT = 1.3; c.poke = 0.5;
    G.combo = 0; it.returned = true; it.wob = 1; G.sel = si;
    it.fly = { x0: from ? from.x : hx, y0: from ? from.y : hy, t: 0, dur: from ? 0.3 : 0.5, out: !from };
    SND.play('thud'); S.addShake(0.12);
    pop(G, c.x, 206, S.t('wrong'), '#FFC2B0');
    return false;
  }

  /* ------------------------------------------------------------ guide: step-by-step pointer for a new kind of order */
  function openLines(G) {
    const out = [];
    for (const c of G.custs) if (c.st === 'sit' && c.bub > 0.6) for (const L of c.order) if (!L.done) out.push({ c, L });
    out.sort((a, b) => a.c.pat - b.c.pat);
    return out;
  }
  function updateGuide(G) {
    G.gnow = null;
    if (G.demo || G.phase !== 'day') return;
    const g = G.guide;
    if (g) { if (g.c.st !== 'sit' || g.L.done) endGuide(G); else { G.gnow = guideStep(G, g.c, g.L); return; } }
    if (G.li === 0 && G.tutDone && G.kettle.water === 0) { G.gnow = { at: 'zir', key: 'g_zir' }; return; }
    if (G.idle > 5) { // the player seems stuck: point at the obvious fix
      const open = openLines(G);
      if (G.kettle.water === 0 && open.some(o => 'TML'.indexOf(o.L.d) >= 0)) G.gnow = { at: 'zir', key: 'g_zir' };
      else if (G.fryer.st === 'burnt') G.gnow = { at: 'fryer', key: 'g_burnt' };
      else if (G.on.jabana && G.jabana.cups === 0 && !G.jabana.brewing && open.some(o => o.L.d === 'C')) G.gnow = { at: 'jabana', key: 'g_brew' };
    }
  }
  function guideStep(G, c, L) {
    let si = -1;
    if (G.sel >= 0 && canBecome(G.spots[G.sel], L)) si = G.sel;
    else for (let i = 0; i < G.nSpots; i++) if (canBecome(G.spots[i], L)) { si = i; break; }
    if (si < 0) {
      if (freeSpot(G) < 0) { for (let i = 0; i < G.nSpots; i++) if (G.spots[i] && !G.spots[i].fly) return { drag: i, to: 'basin', key: 'g_basin' }; }
      if (L.d === 'Q') { const f = G.fryer; return { at: 'fryer', key: f.st === 'ready' ? 'g_plate' : f.st === 'fry' ? 'g_fryWait' : f.st === 'burnt' ? 'g_burnt' : 'g_fry', wait: f.st === 'fry' }; }
      return L.d === 'C' ? { at: 'cup', key: 'g_cup' } : { at: 'glass', key: 'g_glass' };
    }
    const it = G.spots[si];
    if (matches(it, L)) return { drag: si, to: c, key: 'g_serve' };
    if (G.sel !== si) return { spot: si, key: it.kind === 'cup' ? 'g_cup' : 'g_glass' };
    const s = nextStep(G, it, L);
    if (s === 'wait') return !it.base && L.d === 'C' ? { at: 'jabana', key: 'g_brewWait', wait: true } : { at: 'kettle', key: 'g_wait', wait: true };
    const KEY = { kettle: 'g_kettle', mint: 'g_mint', milk: 'g_milk', ginger: 'g_ginger', karkade: 'g_karkade', sugar: 'g_sugar', scoop: 'g_sugar', zir: 'g_zir', jabana: G.jabana.cups > 0 ? 'g_jabana' : 'g_brew' };
    return s ? { at: s, key: KEY[s] } : null;
  }
  /** The next station to tap for this item and line, 'wait' if only waiting helps, or null when it is ready. */
  function nextStep(G, it, L) {
    if (L.d === 'Q') return null;
    let wait = false;
    if (!it.base) {
      if (L.d === 'K') return 'karkade';
      if (L.d === 'C') { if (G.jabana.cups > 0 || !G.jabana.brewing) return 'jabana'; wait = true; }
      else { const k = G.kettle; if (k.water === 0) return 'zir'; if (k.heat >= 1) return 'kettle'; wait = true; }
    }
    if (L.d === 'M' && !it.mint) return 'mint';
    if (L.d === 'L' && !it.milk) return 'milk';
    if (L.d === 'C' && L.ginger && !it.ginger) return 'ginger';
    if (it.sugar < L.sugar) return L.sugar - it.sugar >= 2 && G.on.scoop ? 'scoop' : 'sugar';
    return wait ? 'wait' : null;
  }

  /* ------------------------------------------------------------ auto-player (menu demo; the test bot asks it what to do) */
  function plan(G) {
    if (G.phase !== 'day') return null;
    const open = openLines(G), items = [];
    for (let i = 0; i < G.nSpots; i++) if (G.spots[i] && !G.spots[i].fly) items.push(i);
    for (const o of open) for (const i of items) if (matches(G.spots[i], o.L)) return { k: 'serve', si: i, c: o.c };
    for (const i of items) if (!open.some(o => canBecome(G.spots[i], o.L))) return { k: 'discard', si: i };
    if (G.fryer.st === 'burnt') return { k: 'act', st: 'fryer' };
    const kt = G.kettle;
    if (kt.water === 0) return { k: 'act', st: 'zir' };
    const used = {}, todo = [];
    for (const o of open) {
      let si = -1;
      for (const i of items) if (!used[i] && canBecome(G.spots[i], o.L)) { si = i; break; }
      if (si >= 0) used[si] = 1;
      todo.push({ o, si });
    }
    for (const p of todo) if (p.si >= 0) {
      const s = nextStep(G, G.spots[p.si], p.o.L);
      if (!s || s === 'wait') continue;
      const noSel = s === 'zir' || (s === 'jabana' && G.jabana.cups === 0);
      if (!noSel && G.sel !== p.si) return { k: 'sel', si: p.si };
      return { k: 'act', st: s };
    }
    for (const p of todo) if (p.si < 0) {
      const L = p.o.L;
      if (L.d === 'Q') {
        if (G.fryer.st === 'idle' || (G.fryer.st === 'ready' && freeSpot(G) >= 0)) return { k: 'act', st: 'fryer' };
        continue;
      }
      if (freeSpot(G) < 0) continue;
      if (L.d === 'C' && G.jabana.cups === 0 && !G.jabana.brewing) return { k: 'act', st: 'jabana' };
      return { k: 'act', st: L.d === 'C' ? 'cup' : 'glass' };
    }
    if (kt.water <= 2 && kt.water < kt.cap) return { k: 'act', st: 'zir' };
    if (G.on.jabana && G.jabana.cups === 0 && !G.jabana.brewing) return { k: 'act', st: 'jabana' };
    return null;
  }
  function doPlan(G, a) {
    if (!a) return false;
    if (a.k === 'serve') return serve(G, a.si, a.c, null);
    if (a.k === 'discard') return discard(G, a.si, null);
    if (a.k === 'sel') { G.sel = a.si; G.idle = 0; return true; }
    return act(G, a.st);
  }
  function autoStep(G, dt) { G.autoT -= dt; if (G.autoT > 0) return; G.autoT = 0.5 + Math.random() * 0.2; doPlan(G, plan(G)); }

  /* ------------------------------------------------------------ input: tap stations, tap or drag drinks */
  const cv = document.getElementById('board');
  let ptr = null;
  function spotAt(G, x, y) { for (let i = 0; i < G.nSpots; i++) if (G.spots[i] && !G.spots[i].fly && inRect(x, y, SPOT_HIT(i))) return i; return -1; }
  function stationAt(G, x, y) {
    let best = null, bd = 1e9;
    for (const n in ST) if (G.on[n] && inRect(x, y, ST[n].hit)) { const h = ST[n].hit, d = Math.hypot(x - h[0] - h[2] / 2, y - h[1] - h[3] / 2); if (d < bd) { bd = d; best = n; } }
    return best;
  }
  function custAt(G, x, y) {
    let best = null, bd = 1e9;
    for (const c of G.custs) {
      if (c.st !== 'sit') continue;
      const cx = c.x + (c.pal.kid ? 20 : 0);
      if (Math.abs(x - cx) <= (c.pal.kid ? 98 : 84) && y >= 176 && y <= 456) { const d = Math.abs(x - cx); if (d < bd) { bd = d; best = c; } }
    }
    return best;
  }
  function dropAt(G, x, y) { if (inRect(x, y, [1146, 560, 140, 170])) return { basin: true }; const c = custAt(G, x, y); return c ? { c } : null; }
  /** Press at board point; returns the spot index when a drink was picked up (a drag may follow). */
  function down(G, x, y) {
    if (G.demo || G.done) return -1;
    if (G.phase === 'shop') { shopTap(G, x, y); return -1; }
    if (G.phase === 'sum') { if (G.sumT > 0.5 && inRect(x, y, SUM_BTN)) { SND.play('clack'); finish(G); } return -1; }
    if (G.phase !== 'day') return -1;
    G.idle = 0;
    const si = spotAt(G, x, y);
    if (si >= 0) { G.sel = si; G.spots[si].wob = Math.max(G.spots[si].wob, 0.25); return si; }
    const st = stationAt(G, x, y);
    if (st) { act(G, st); return -1; }
    const c = custAt(G, x, y);
    if (c) { if (G.sel >= 0 && G.spots[G.sel]) serve(G, G.sel, c, null); else c.poke = 0.4; }
    return -1;
  }
  function move(G, x, y) {
    if (!ptr || ptr.si < 0 || G.phase !== 'day') return;
    if (!G.spots[ptr.si] || G.spots[ptr.si].fly) { ptr.si = -1; G.drag = null; return; }
    if (!G.drag) { if (Math.hypot(x - ptr.x, y - ptr.y) < 12) return; G.drag = { si: ptr.si, x, y, gx: x, gy: y - 44, hover: null }; }
    G.drag.x = x; G.drag.y = y; G.drag.gx = x; G.drag.gy = y - 44; G.drag.hover = dropAt(G, x, y - 44);
  }
  function up(G) {
    const d = G.drag; G.drag = null;
    if (!d || G.phase !== 'day') return;
    const it = G.spots[d.si]; if (!it) return;
    const tg = dropAt(G, d.gx, d.gy);
    if (tg && tg.c) serve(G, d.si, tg.c, { x: d.gx, y: d.gy });
    else if (tg && tg.basin) discard(G, d.si, { x: d.gx, y: d.gy });
    else it.slide = { x0: d.gx, y0: d.gy, t: 0, dur: 0.18 }; // let go elsewhere: it hops back to its spot
  }
  cv.addEventListener('pointerdown', e => {
    if (S.state !== 'play' || !S.G || (ptr && ptr.id !== e.pointerId)) return;
    const p = S.toBoard(e);
    ptr = { id: e.pointerId, x: p.x, y: p.y, si: down(S.G, p.x, p.y) };
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* capture is only a convenience */ }
  });
  cv.addEventListener('pointermove', e => { if (!ptr || ptr.id !== e.pointerId || S.state !== 'play' || !S.G) return; const p = S.toBoard(e); move(S.G, p.x, p.y); });
  cv.addEventListener('pointerup', e => { if (!ptr || ptr.id !== e.pointerId) return; ptr = null; if (S.G) { if (S.state === 'play') up(S.G); else S.G.drag = null; } });
  cv.addEventListener('pointercancel', e => { if (!ptr || ptr.id !== e.pointerId) return; ptr = null; const G = S.G; if (G && G.drag) { const it = G.spots[G.drag.si]; if (it) it.slide = { x0: G.drag.gx, y0: G.drag.gy, t: 0, dur: 0.18 }; G.drag = null; } });
  // keyboard bonus: 1-3 pick a work spot, Enter serves the picked drink to the customer who wants it
  addEventListener('keydown', e => {
    const G = S.G; if (S.state !== 'play' || !G || G.phase !== 'day') return;
    const n = { Digit1: 0, Digit2: 1, Digit3: 2 }[e.code];
    if (n != null && n < G.nSpots && G.spots[n]) G.sel = n;
    if (e.code === 'Enter' && G.sel >= 0 && G.spots[G.sel]) { const o = openLines(G).find(q => matches(G.spots[G.sel], q.L)); if (o) serve(G, G.sel, o.c, null); }
  });

  /* ------------------------------------------------------------ drawing helpers */
  let K = 1; // device pixels per board unit: cached art is painted at this scale so it stays crisp
  const SPR = {};
  function sprite(key, w, h, ax, ay, paint) {
    let s = SPR[key];
    if (s && s.k === K) return s;
    const cv2 = document.createElement('canvas'); cv2.width = Math.max(1, Math.ceil(w * K)); cv2.height = Math.max(1, Math.ceil(h * K));
    const c = cv2.getContext('2d'); c.scale(K, K); c.translate(ax, ay); c.lineJoin = 'round'; c.lineCap = 'round'; paint(c);
    s = SPR[key] = { cv: cv2, w, h, ax, ay, k: K };
    return s;
  }
  function blit(c, s, x, y, sc) { sc = sc || 1; c.drawImage(s.cv, x - s.ax * sc, y - s.ay * sc, s.w * sc, s.h * sc); }
  /** Painted art from img/mini/<name>.webp, standing on (x, y) with width w; false while it is missing. */
  function art(c, name, x, y, w) { const im = S.IMG[name]; if (!im) return false; const h = w * im.height / im.width; c.drawImage(im, x - w / 2, y - h, w, h); return true; }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, 6.2832); }
  function ink(c, fill, lw) { if (fill) { c.fillStyle = fill; c.fill(); } c.lineWidth = lw || 2.5; c.strokeStyle = INK; c.stroke(); }
  function seg(c, x0, y0, x1, y1, w, col) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function limb(c, x0, y0, x1, y1, w, col) { seg(c, x0, y0, x1, y1, w + 4.5, INK); seg(c, x0, y0, x1, y1, w, col); }
  function hand(c, x, y, skin) { c.beginPath(); c.arc(x, y, 5.5, 0, 6.2832); ink(c, skin, 2); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function starPath(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }
  function text(c, s, x, y, size, col, al, lw) {
    c.font = 'bold ' + size + 'px ' + FONT; c.textAlign = al || 'center'; c.textBaseline = 'middle';
    if (lw !== 0) { c.lineWidth = lw || Math.max(3, size * 0.17); c.strokeStyle = INK; c.strokeText(s, x, y); }
    c.fillStyle = col; c.fillText(s, x, y);
  }
  function fit(c, s, maxW, size) { let z = size; c.font = 'bold ' + z + 'px ' + FONT; while (z > 16 && c.measureText(s).width > maxW) { z -= 1; c.font = 'bold ' + z + 'px ' + FONT; } return z; }

  /* ------------------------------------------------------------ drinks */
  function glassPath(c) { c.beginPath(); c.moveTo(-17, -44); c.lineTo(-13, -4); c.quadraticCurveTo(-12.5, 0, -9, 0); c.lineTo(9, 0); c.quadraticCurveTo(12.5, 0, 13, -4); c.lineTo(17, -44); c.closePath(); }
  function drawGlass(c, x, by, s, liq, fill, mint) {
    c.save(); c.translate(x, by); c.scale(s, s);
    glassPath(c); c.fillStyle = 'rgba(226,243,251,.62)'; c.fill();
    if (liq && fill > 0.02) {
      const ly = -3 - 36 * fill;
      c.save(); glassPath(c); c.clip();
      c.fillStyle = liq; c.fillRect(-18, ly, 36, -ly + 2);
      c.fillStyle = 'rgba(255,255,255,.3)'; ell(c, 0, ly, 13 + 4 * (-ly / 44), 2.4); c.fill();
      c.restore();
    }
    if (mint) {
      seg(c, 3, -26, 8, -52, 2.2, '#3F7A2A');
      for (const q of [[2, -48, -0.8], [12, -51, 0.6], [7, -58, -0.1]]) { c.save(); c.translate(q[0], q[1]); c.rotate(q[2]); ell(c, 0, 0, 7, 4); ink(c, '#55A83C', 1.5); c.restore(); }
    }
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(-12.5, -38); c.lineTo(-10, -7); c.lineTo(-7.5, -7); c.lineTo(-9.5, -38); c.closePath(); c.fill();
    glassPath(c); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    ell(c, 0, -44, 17, 3); c.lineWidth = 2.2; c.strokeStyle = '#C99528'; c.stroke();
    c.restore();
  }
  function cupPath(c) { c.beginPath(); c.moveTo(-21, -27); c.quadraticCurveTo(-20, -4, -11, 0); c.lineTo(11, 0); c.quadraticCurveTo(20, -4, 21, -27); c.closePath(); }
  function drawCup(c, x, by, s, liq, fill) {
    c.save(); c.translate(x, by); c.scale(s, s);
    cupPath(c); c.fillStyle = '#FBF7EE'; c.fill();
    c.save(); cupPath(c); c.clip(); c.fillStyle = '#2E8B57'; c.fillRect(-24, -22, 48, 5);
    c.fillStyle = '#D8483B'; for (let i = -14; i <= 14; i += 7) { c.beginPath(); c.moveTo(i, -14); c.lineTo(i + 2.6, -11); c.lineTo(i, -8); c.lineTo(i - 2.6, -11); c.fill(); }
    c.restore();
    cupPath(c); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    const full = liq && fill > 0.05;
    ell(c, 0, -27, 21, 5.5); c.fillStyle = full ? liq : '#EDE4D3'; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
    if (full) { c.fillStyle = 'rgba(214,168,112,.6)'; ell(c, -3, -27.5, 10 * fill, 2.1); c.fill(); }
    c.restore();
  }
  function drawPlate(c, x, by, s, burnt) {
    c.save(); c.translate(x, by); c.scale(s, s);
    ell(c, 0, -5, 30, 9); ink(c, '#FBF7EE', 2.2); ell(c, 0, -6, 22, 6); c.strokeStyle = '#3D7FD1'; c.lineWidth = 1.6; c.stroke();
    for (const q of [[-12, -10], [0, -11], [12, -10], [-6, -18], [6, -18], [0, -25]]) {
      c.beginPath(); c.arc(q[0], q[1], 7, 0, 6.2832); ink(c, burnt ? '#4A2E1A' : '#E2A03A', 1.6);
      c.fillStyle = burnt ? 'rgba(255,255,255,.1)' : 'rgba(255,242,196,.65)'; ell(c, q[0] - 2, q[1] - 2.5, 2.6, 1.8); c.fill();
    }
    if (!burnt) { c.strokeStyle = 'rgba(176,98,16,.85)'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(-16, -13); c.quadraticCurveTo(-4, -25, 8, -14); c.quadraticCurveTo(12, -21, 17, -12); c.stroke(); }
    c.restore();
  }
  function badge(c, x, y, s, k) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.arc(0, 0, 10.5, 0, 6.2832); ink(c, '#FFF8EA', 2);
    if (k === 'mint') { c.rotate(-0.6); ell(c, 0, 0, 7.5, 4.3); ink(c, '#4FA63A', 1.5); seg(c, -6, 0, 6, 0, 1.2, '#2E6B22'); }
    else if (k === 'milk') { c.beginPath(); c.moveTo(0, -7.5); c.quadraticCurveTo(6.5, 0, 4.6, 3.6); c.arc(0, 3, 4.8, 0.15, Math.PI - 0.15); c.quadraticCurveTo(-6.5, 0, 0, -7.5); ink(c, '#FFFFFF', 1.6); c.fillStyle = '#8FC6EA'; ell(c, -1.7, 2.2, 1.3, 2.1); c.fill(); }
    else { c.beginPath(); c.moveTo(-7, 3); c.quadraticCurveTo(-8, -3, -3, -2); c.quadraticCurveTo(-2, -7, 2, -4); c.quadraticCurveTo(7, -5, 7, 0); c.quadraticCurveTo(6, 5, 0, 4); c.quadraticCurveTo(-4, 6, -7, 3); ink(c, '#D9B36A', 1.5); }
    c.restore();
  }
  function cubes(c, n, x, y, s) { for (let i = 0; i < n; i++) { const cx = x + (i - (n - 1) / 2) * 13 * s; rr(c, cx - 5 * s, y - 5 * s, 10 * s, 10 * s, 2.5 * s); ink(c, '#FFFFFF', 1.6); } }
  function drawItem(c, it, x, by, s, noSugar) {
    if (it.kind === 'plate') drawPlate(c, x, by, s, false);
    else if (it.kind === 'cup') drawCup(c, x, by, s, it.base ? LIQ.C : null, it.fill);
    else if (it.base) drawGlass(c, x, by, s, it.base === 'K' ? LIQ.K : it.milk ? LIQ.TL : LIQ.T, it.fill, it.mint);
    else drawGlass(c, x, by, s, it.milk ? LIQ.milk : null, it.milk ? 0.3 : 0, it.mint);
    let bx = x + 23 * s, byy = by - 50 * s;
    if (it.mint) { badge(c, bx, byy, s, 'mint'); byy += 23 * s; }
    if (it.milk) { badge(c, bx, byy, s, 'milk'); byy += 23 * s; }
    if (it.ginger) badge(c, bx, byy + 12 * s, s, 'ginger');
    if (!noSugar && it.kind !== 'plate') cubes(c, it.sugar, x, by + 10 * s, s);
  }
  function lineIcon(L) { // the order line as a finished drink, made once
    if (!L.icon) L.icon = { kind: L.d === 'C' ? 'cup' : L.d === 'Q' ? 'plate' : 'glass', base: L.d === 'C' ? 'C' : L.d === 'K' ? 'K' : L.d === 'Q' ? 'Q' : 'T', mint: L.d === 'M' ? 1 : 0, milk: L.d === 'L' ? 1 : 0, ginger: L.ginger, sugar: L.sugar, fill: 1 };
    return L.icon;
  }

  /* ------------------------------------------------------------ station art (cached sprites, anchor = base centre) */
  function pZir(c) {
    limb(c, -20, -64, -24, -4, 3.5, '#4A4A50'); limb(c, 20, -64, 24, -4, 3.5, '#4A4A50');
    ell(c, 0, -5, 30, 7); ink(c, '#9AA4AA', 2); ell(c, 0, -6, 21, 4); c.fillStyle = 'rgba(110,175,210,.75)'; c.fill();
    c.beginPath(); c.moveTo(-24, -150); c.bezierCurveTo(-30, -136, -54, -128, -52, -100); c.bezierCurveTo(-50, -74, -34, -58, -18, -54); c.lineTo(18, -54);
    c.bezierCurveTo(34, -58, 50, -74, 52, -100); c.bezierCurveTo(54, -128, 30, -136, 24, -150); c.closePath();
    c.fillStyle = '#B8653A'; c.fill();
    c.save(); c.clip(); c.fillStyle = 'rgba(110,48,20,.3)'; c.fillRect(-60, -98, 120, 50);
    c.fillStyle = 'rgba(255,214,170,.28)'; ell(c, -24, -114, 10, 24); c.fill();
    c.fillStyle = 'rgba(90,40,15,.25)'; for (const q of [[18, -88], [30, -104], [6, -76], [-10, -92], [36, -80]]) { ell(c, q[0], q[1], 3, 4); c.fill(); }
    c.restore();
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    ell(c, 0, -150, 25, 6.5); ink(c, '#A85A32', 2.5);
    ell(c, 0, -154, 30, 8); ink(c, '#8C5A2E', 2.5); ell(c, 0, -160, 7, 4); ink(c, '#6E4220', 2);
    limb(c, -34, -64, -42, -2, 4.5, '#4A4A50'); limb(c, 34, -64, 42, -2, 4.5, '#4A4A50');
    c.beginPath(); c.ellipse(0, -64, 40, 9, 0, 0, Math.PI); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.strokeStyle = '#4A4A50'; c.lineWidth = 3.5; c.stroke();
    seg(c, 42, -64, 46, -50, 2, INK); rr(c, 39, -50, 15, 17, 3); ink(c, '#C9CED3', 2); c.beginPath(); c.arc(56, -42, 5, -1.4, 1.4); c.lineWidth = 2; c.stroke();
  }
  function pKanoon(c) {
    c.beginPath(); c.moveTo(-40, 0); c.lineTo(-24, -22); c.lineTo(24, -22); c.lineTo(40, 0); c.closePath(); ink(c, '#34343A', 3);
    rr(c, -14, -34, 28, 14, 3); ink(c, '#2C2C31', 2.5);
    c.beginPath(); c.moveTo(-60, -68); c.quadraticCurveTo(-56, -36, -18, -32); c.lineTo(18, -32); c.quadraticCurveTo(56, -36, 60, -68); c.closePath(); ink(c, '#3E3E44', 3);
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-50, -62); c.quadraticCurveTo(-46, -42, -22, -38); c.stroke();
    ell(c, 0, -68, 60, 13); ink(c, '#56565D', 3); ell(c, 0, -68, 50, 9); c.fillStyle = '#1F1C1B'; c.fill();
    c.fillStyle = '#2A2522'; for (const q of [[-30, -70], [-14, -66], [2, -71], [18, -67], [32, -70], [-22, -63], [10, -63]]) { ell(c, q[0], q[1], 9, 5); c.fill(); }
  }
  function pKettle(c) {
    c.beginPath(); c.moveTo(30, -18); c.quadraticCurveTo(64, -26, 80, -64); c.lineTo(87, -60); c.quadraticCurveTo(72, -12, 34, -4); c.closePath(); ink(c, '#2A86A0', 2.5);
    c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(-48, 0, -47, -10); c.lineTo(-36, -54); c.quadraticCurveTo(-30, -66, -18, -67); c.lineTo(18, -67);
    c.quadraticCurveTo(30, -66, 36, -54); c.lineTo(47, -10); c.quadraticCurveTo(48, 0, 40, 0); c.closePath();
    c.fillStyle = '#2E90AA'; c.fill();
    c.save(); c.clip();
    c.fillStyle = 'rgba(255,255,255,.22)'; ell(c, -18, -30, 10, 22); c.fill();
    c.fillStyle = '#F4F1EA'; c.fillRect(-50, -47, 100, 9);
    c.fillStyle = '#D8483B'; for (let x = -34; x <= 34; x += 17) { c.beginPath(); c.arc(x, -42.5, 2.6, 0, 6.2832); c.fill(); }
    c.restore();
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    ell(c, 0, -68, 22, 6); ink(c, '#3FA0B8', 2.5);
    c.beginPath(); c.ellipse(0, -70, 15, 10, 0, Math.PI, 0); ink(c, '#2E90AA', 2.5);
    ell(c, 0, -82, 5, 4); ink(c, '#2B2B30', 2);
    c.strokeStyle = INK; c.lineWidth = 7.5; c.beginPath(); c.moveTo(-32, -60); c.bezierCurveTo(-34, -104, 34, -104, 32, -60); c.stroke();
    c.strokeStyle = '#46464C'; c.lineWidth = 4; c.stroke();
    rr(c, -13, -98, 26, 8, 4); ink(c, '#8A5428', 2);
  }
  function pJabana(c) {
    c.beginPath(); c.moveTo(18, -30); c.quadraticCurveTo(34, -36, 44, -58); c.lineTo(49, -55); c.quadraticCurveTo(40, -28, 22, -20); c.closePath(); ink(c, '#2E2622', 2.2);
    c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(-7, -76); c.bezierCurveTo(-36, -76, -40, -44, -24, -30); c.stroke(); c.strokeStyle = '#3A302B'; c.lineWidth = 3.5; c.stroke();
    c.beginPath(); c.arc(0, -28, 27, 0, 6.2832); ink(c, '#2F2622', 3);
    c.beginPath(); c.moveTo(-8, -50); c.lineTo(-10, -86); c.lineTo(10, -86); c.lineTo(8, -50); c.closePath(); ink(c, '#2F2622', 2.5);
    ell(c, 0, -86, 11, 4); ink(c, '#3A302B', 2);
    c.fillStyle = 'rgba(255,190,150,.22)'; ell(c, -11, -36, 6, 11); c.fill();
    c.fillStyle = '#F4E7CF'; for (const x of [-18, -9, 0, 9, 18]) { c.beginPath(); c.arc(x, -30 + x * x / 120, 1.9, 0, 6.2832); c.fill(); }
    c.strokeStyle = '#B08A4A'; c.lineWidth = 2; c.beginPath(); for (const x of [-6, -3, 0, 3, 6]) { c.moveTo(x * 0.6, -88); c.lineTo(x, -101); } c.stroke();
  }
  function pDish(c) {
    c.beginPath(); c.moveTo(-40, -12); c.quadraticCurveTo(-34, 6, 0, 8); c.quadraticCurveTo(34, 6, 40, -12); c.closePath(); ink(c, '#A9643C', 2.5);
    ell(c, 0, -12, 40, 9); ink(c, '#B87146', 2.5); ell(c, 0, -12, 32, 6); c.fillStyle = '#211C1A'; c.fill();
  }
  function pTray(c) {
    ell(c, 0, -12, 74, 22); ink(c, '#BFC5CB', 3); ell(c, 0, -14, 62, 16); c.fillStyle = '#DDE2E6'; c.fill();
    c.strokeStyle = 'rgba(120,128,136,.45)'; c.lineWidth = 1.5; ell(c, 0, -14, 52, 12); c.stroke();
    for (const q of [[-24, -20], [24, -20], [-46, -8], [0, -6], [46, -8]]) drawGlass(c, q[0], q[1], 0.62, null, 0, 0);
  }
  function pCups(c) {
    ell(c, 0, -9, 52, 15); ink(c, '#C68C52', 2.6); ell(c, 0, -10, 42, 10); c.fillStyle = '#D9A26A'; c.fill();
    for (const q of [[0, -16], [-25, -6], [25, -6]]) drawCup(c, q[0], q[1], 0.72, null, 0);
  }
  function pSugar(c) {
    c.beginPath(); c.moveTo(-32, -62); c.lineTo(-32, 0); c.ellipse(0, 0, 32, 9, 0, Math.PI, 0, true); c.lineTo(32, -62); c.closePath(); c.fillStyle = '#C8342A'; c.fill();
    c.save(); c.clip(); c.fillStyle = '#F4E7CF'; c.fillRect(-34, -44, 68, 18);
    c.fillStyle = '#2E8B57'; for (let x = -24; x <= 24; x += 16) { c.beginPath(); c.arc(x, -35, 4, 0, 6.2832); c.fill(); }
    c.fillStyle = '#E2B33C'; for (let x = -16; x <= 16; x += 16) { c.beginPath(); c.arc(x, -35, 2.6, 0, 6.2832); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-26, -60, 7, 58); c.restore();
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    ell(c, 0, -62, 32, 9); ink(c, '#A82A22', 2.5); ell(c, 0, -63, 27, 6.5); c.fillStyle = '#FFFFFF'; c.fill();
    c.fillStyle = 'rgba(160,170,180,.5)'; for (const q of [[-10, -63], [6, -61], [14, -65], [-3, -66]]) { c.fillRect(q[0], q[1], 2, 2); }
    seg(c, 6, -64, 26, -98, 7.5, INK); seg(c, 6, -64, 26, -98, 4, '#C9CED3');
  }
  function pScoop(c) {
    c.beginPath(); c.moveTo(-34, -4); c.quadraticCurveTo(-38, -40, -24, -48); c.lineTo(24, -48); c.quadraticCurveTo(38, -40, 34, -4); c.quadraticCurveTo(0, 6, -34, -4); c.closePath(); ink(c, '#D9C08A', 2.6);
    c.strokeStyle = 'rgba(140,110,60,.5)'; c.lineWidth = 1.4; for (let y = -40; y < -4; y += 8) { c.beginPath(); c.moveTo(-32, y); c.lineTo(32, y + 2); c.stroke(); }
    ell(c, 0, -48, 25, 7); ink(c, '#FFFFFF', 2.2);
    c.save(); c.translate(6, -54); c.rotate(-0.5); rr(c, -14, -8, 24, 16, 6); ink(c, '#D9A93A', 2.2); seg(c, 10, 0, 34, 0, 8, INK); seg(c, 10, 0, 34, 0, 4.5, '#B08A2A'); c.restore();
  }
  function pMint(c) {
    c.beginPath(); c.moveTo(-18, -40); c.lineTo(-15, -2); c.quadraticCurveTo(0, 4, 15, -2); c.lineTo(18, -40); c.closePath(); c.fillStyle = 'rgba(200,232,246,.7)'; c.fill(); c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    c.fillStyle = 'rgba(120,190,230,.45)'; c.fillRect(-16, -24, 32, 20);
    for (const s of [-8, -3, 2, 7]) seg(c, s, -6, s * 1.6, -58, 2.4, '#4E7D2E');
    const L = [[-22, -62, -0.7], [-10, -74, -0.3], [4, -78, 0.1], [17, -70, 0.5], [26, -58, 0.9], [-26, -48, -1.1], [-12, -56, -0.5], [10, -58, 0.4], [22, -46, 1.1], [0, -64, 0]];
    for (const q of L) { c.save(); c.translate(q[0], q[1]); c.rotate(q[2]); ell(c, 0, 0, 12, 7); ink(c, q[0] % 3 ? '#4FA63A' : '#3E9230', 1.8); seg(c, -9, 0, 9, 0, 1.2, 'rgba(30,80,20,.6)'); c.restore(); }
    seg(c, -9, -30, 9, -30, 3.5, '#C8342A');
  }
  function pMilk(c) {
    seg(c, -40, -40, -50, -34, 6, INK); seg(c, 40, -40, 50, -34, 6, INK);
    c.beginPath(); c.moveTo(-38, -46); c.lineTo(-34, -6); c.quadraticCurveTo(-32, 0, -24, 0); c.lineTo(24, 0); c.quadraticCurveTo(32, 0, 34, -6); c.lineTo(38, -46); c.closePath(); ink(c, '#C3C9CE', 3);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-28, -42, 8, 36);
    ell(c, 0, -46, 38, 10); ink(c, '#D6DBDF', 2.5); ell(c, 0, -46, 32, 7); c.fillStyle = '#FFFDF5'; c.fill();
    seg(c, 10, -48, 30, -76, 6, INK); seg(c, 10, -48, 30, -76, 3, '#9AA2A8');
  }
  function pGinger(c) {
    ell(c, 0, -10, 46, 13); ink(c, '#D7B06A', 2.6); c.strokeStyle = 'rgba(140,100,40,.45)'; c.lineWidth = 1.4; ell(c, 0, -10, 34, 9); c.stroke(); ell(c, 0, -10, 20, 5); c.stroke();
    const root = (x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.beginPath(); c.moveTo(-16, 4); c.quadraticCurveTo(-18, -6, -9, -5); c.quadraticCurveTo(-7, -14, 0, -8); c.quadraticCurveTo(8, -12, 12, -4); c.quadraticCurveTo(20, -2, 16, 5); c.quadraticCurveTo(0, 10, -16, 4); ink(c, '#DDB56E', 2); c.strokeStyle = 'rgba(150,110,50,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-6, -2); c.lineTo(-4, 3); c.moveTo(5, -4); c.lineTo(6, 2); c.stroke(); c.restore(); };
    root(-16, -16, 1, -0.2); root(14, -14, 0.9, 0.3); root(0, -26, 0.85, 0.05);
    c.beginPath(); c.arc(30, -8, 6, 0, 6.2832); ink(c, '#F2DFA6', 1.6);
  }
  function pJug(c) {
    c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(30, -90); c.bezierCurveTo(58, -88, 58, -40, 28, -30); c.stroke(); c.strokeStyle = 'rgba(220,240,250,.9)'; c.lineWidth = 4; c.stroke();
    c.beginPath(); c.moveTo(-30, -104); c.lineTo(-34, -8); c.quadraticCurveTo(-33, 0, -24, 0); c.lineTo(24, 0); c.quadraticCurveTo(33, 0, 34, -8); c.lineTo(30, -104); c.quadraticCurveTo(38, -112, 40, -116); c.lineTo(-30, -112); c.closePath();
    c.fillStyle = 'rgba(214,238,248,.6)'; c.fill();
    c.save(); c.clip(); c.fillStyle = LIQ.K; c.fillRect(-40, -84, 80, 90);
    c.fillStyle = 'rgba(255,255,255,.5)'; for (const q of [[-14, -84], [6, -86], [-2, -76]]) { rr(c, q[0], q[1] - 6, 13, 12, 3); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-26, -100, 7, 96);
    c.fillStyle = 'rgba(255,255,255,.75)'; for (const q of [[14, -60], [20, -40], [-8, -48], [8, -24], [-18, -30]]) { ell(c, q[0], q[1], 1.6, 2.4); c.fill(); }
    c.restore();
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  }
  function pFryer(c) {
    c.beginPath(); c.moveTo(-42, 0); c.lineTo(-34, -40); c.lineTo(34, -40); c.lineTo(42, 0); c.closePath(); ink(c, '#3A3A40', 3);
    c.fillStyle = '#E8652A'; rr(c, -20, -30, 40, 14, 4); c.fill(); c.fillStyle = '#FFC24A'; rr(c, -14, -27, 28, 7, 3); c.fill();
    c.beginPath(); c.moveTo(-64, -58); c.quadraticCurveTo(-56, -30, 0, -30); c.quadraticCurveTo(56, -30, 64, -58); c.closePath(); ink(c, '#2B2B2F', 3);
    seg(c, 62, -58, 84, -66, 9, INK); seg(c, 62, -58, 84, -66, 5, '#6B4A2C');
    ell(c, 0, -58, 64, 16); ink(c, '#3C3C42', 3); ell(c, 0, -58, 55, 12); c.fillStyle = '#E6B64A'; c.fill();
  }
  function pBasin(c) {
    c.beginPath(); c.moveTo(-58, -40); c.quadraticCurveTo(-50, -4, -30, 0); c.lineTo(30, 0); c.quadraticCurveTo(50, -4, 58, -40); c.closePath(); ink(c, '#F1F3F4', 3);
    c.fillStyle = '#E0483B'; for (const x of [-26, 0, 26]) { c.beginPath(); c.arc(x, -20, 4, 0, 6.2832); c.fill(); }
    ell(c, 0, -40, 58, 15); ink(c, '#2F6DB5', 3); ell(c, 0, -40, 50, 11); c.fillStyle = '#BFD9E5'; c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)'; for (const q of [[-24, -42, 5], [-14, -38, 3.5], [18, -43, 4.5], [28, -39, 3], [4, -36, 3]]) { c.beginPath(); c.arc(q[0], q[1], q[2], 0, 6.2832); c.fill(); }
  }
  function pBox(c) {
    rr(c, -32, -38, 64, 38, 5); ink(c, '#2D69A6', 3);
    c.fillStyle = '#E2B33C'; c.fillRect(-32, -38, 64, 5); c.fillRect(-32, -6, 64, 4); c.fillRect(-4, -38, 8, 38);
    c.fillStyle = '#F4E7CF'; for (const x of [-18, 18]) { c.beginPath(); c.arc(x, -20, 5, 0, 6.2832); c.fill(); } c.fillStyle = '#D8483B'; for (const x of [-18, 18]) { c.beginPath(); c.arc(x, -20, 2.2, 0, 6.2832); c.fill(); }
    rr(c, -32, -38, 64, 38, 5); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    rr(c, -12, -43, 24, 6, 2); ink(c, '#1E4E80', 2); seg(c, -7, -40, 7, -40, 2, '#0D2340');
  }
  function pStool(c) {
    limb(c, -16, 6, -18, 34, 3.5, '#8A5A2C'); limb(c, 16, 6, 18, 34, 3.5, '#8A5A2C');
    limb(c, -26, 6, -32, 40, 4.5, '#9A6634'); limb(c, 26, 6, 32, 40, 4.5, '#9A6634'); seg(c, -28, 24, 28, 24, 3, '#7A4A22');
    rr(c, -35, -6, 70, 14, 5); ink(c, '#D7B26E', 2.5);
    c.save(); rr(c, -35, -6, 70, 14, 5); c.clip(); c.strokeStyle = 'rgba(150,105,40,.6)'; c.lineWidth = 1.6; c.beginPath();
    for (let x = -40; x < 40; x += 7) { c.moveTo(x, -6); c.lineTo(x + 10, 8); c.moveTo(x + 10, -6); c.lineTo(x, 8); } c.stroke(); c.restore();
  }
  function pRick(c) { // a Khartoum rickshaw facing right
    const wheel = (x, r) => { c.beginPath(); c.arc(x, -r, r, 0, 6.2832); ink(c, '#262628', 3); c.beginPath(); c.arc(x, -r, r * 0.45, 0, 6.2832); ink(c, '#B8BEC4', 2); };
    wheel(-62, 17);
    c.beginPath(); c.moveTo(-92, -26); c.lineTo(-96, -78); c.quadraticCurveTo(-94, -90, -80, -90); c.lineTo(30, -90); c.quadraticCurveTo(60, -88, 76, -60); c.lineTo(92, -34); c.quadraticCurveTo(96, -22, 84, -20); c.lineTo(-86, -20); c.closePath(); ink(c, '#2F7FC1', 3);
    c.fillStyle = '#F2C230'; c.fillRect(-94, -46, 182, 8);
    c.beginPath(); c.moveTo(34, -84); c.quadraticCurveTo(58, -82, 68, -62); c.lineTo(36, -62); c.closePath(); ink(c, '#BFE3F2', 2);
    rr(c, -78, -80, 70, 34, 6); ink(c, '#F4E7CF', 2);
    c.beginPath(); c.arc(20, -74, 10, 0, 6.2832); ink(c, '#6E452D', 2); c.beginPath(); c.moveTo(10, -78); c.quadraticCurveTo(20, -94, 30, -78); c.closePath(); ink(c, '#FFFFFF', 2);
    c.beginPath(); c.moveTo(-100, -92); c.lineTo(-98, -110); c.quadraticCurveTo(-40, -122, 36, -110); c.lineTo(40, -92); c.closePath(); ink(c, '#2B2B30', 3);
    seg(c, -96, -92, -94, -20, 3, INK); seg(c, 36, -92, 34, -84, 3, INK);
    c.beginPath(); c.arc(90, -40, 4.5, 0, 6.2832); ink(c, '#FFE07A', 1.6);
    wheel(70, 16); wheel(-46, 17);
  }
  function pCoin(c) { c.beginPath(); c.arc(0, 0, 11, 0, 6.2832); ink(c, '#F4C845', 2.2); c.beginPath(); c.arc(0, 0, 6.5, 0, 6.2832); c.strokeStyle = '#C98A1E'; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(255,250,210,.9)'; ell(c, -3.5, -4, 2.6, 1.6); c.fill(); }
  function pGlow(c) { const g = c.createRadialGradient(0, 0, 2, 0, 0, 60); g.addColorStop(0, 'rgba(255,170,60,.85)'); g.addColorStop(0.5, 'rgba(255,110,30,.35)'); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.fillRect(-60, -60, 120, 120); }
  function pSun(c) {
    const g = c.createRadialGradient(0, 0, 10, 0, 0, 70); g.addColorStop(0, 'rgba(255,240,170,.9)'); g.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = g; c.fillRect(-70, -70, 140, 140);
    c.beginPath(); c.arc(0, 0, 25, 0, 6.2832); c.fillStyle = '#FFD54A'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#E39A2A'; c.stroke();
    c.strokeStyle = '#B5651E'; c.lineWidth = 2.4; c.beginPath(); c.arc(-8, -2, 4, 1.15 * Math.PI, 1.85 * Math.PI); c.moveTo(12, -2); c.arc(8, -2, 4, 1.15 * Math.PI, 1.85 * Math.PI); c.moveTo(-8, 7); c.quadraticCurveTo(0, 14, 8, 7); c.stroke();
    c.fillStyle = 'rgba(240,120,80,.35)'; ell(c, -14, 6, 4, 2.6); c.fill(); ell(c, 14, 6, 4, 2.6); c.fill();
  }
  const SP = { // key: [w, h, anchor x, anchor y, painter]
    zir: [150, 180, 75, 172, pZir], kanoon: [140, 92, 70, 84, pKanoon], kettle: [150, 120, 56, 112, pKettle], jabana: [96, 112, 42, 106, pJabana], dish: [96, 34, 48, 22, pDish],
    glass: [164, 72, 82, 52, pTray], cup: [116, 58, 58, 44, pCups], sugar: [92, 112, 46, 104, pSugar], scoop: [92, 92, 46, 80, pScoop], mint: [104, 120, 52, 104, pMint],
    milk: [116, 88, 58, 80, pMilk], ginger: [104, 64, 52, 48, pGinger], karkade: [104, 132, 48, 122, pJug], fryer: [160, 112, 74, 102, pFryer], basin: [130, 84, 65, 74, pBasin],
    box: [80, 60, 40, 52, pBox], stool: [84, 56, 42, 14, pStool], rick: [230, 140, 112, 132, pRick], coin: [28, 28, 14, 14, pCoin], glow: [120, 120, 60, 60, pGlow], sun: [140, 140, 70, 70, pSun]
  };
  const spr = k => { const d = SP[k]; return sprite(k, d[0], d[1], d[2], d[3], d[4]); };

  /* ------------------------------------------------------------ people */
  function drawPerson(c, P, x, y, st, o) {
    const im = S.IMG['tea_c_' + P.type + (st < 0.5 ? '_sit' : '')];
    const k = P.k || 1, walk = !!o.walk, ph = o.ph || 0, sw = walk ? Math.sin(ph) : 0;
    const bob = walk ? -Math.abs(Math.sin(ph)) * 3 : Math.sin(o.t * 1.7 + P.seed * 9) * 0.7;
    c.save(); c.translate(x, y); c.scale(k, k);
    if (walk) c.rotate((o.dir || 1) * 0.035);
    if (im) { const w = st < 0.5 ? 96 : 84, h = w * im.height / im.width; c.drawImage(im, -w / 2, -h + bob, w, h); c.restore(); return; }
    const shY = lerp(-86, -120, st) + bob, hdY = lerp(-109, -144, st) + bob, cloth = P.toob || P.cloth, mood = o.mood || 0;
    const tap = !walk && mood === 2 ? Math.abs(Math.sin(o.t * 9)) * 2.5 : 0;
    c.fillStyle = '#4B2F1D';
    ell(c, -9 + sw * 7, -2 - (walk ? Math.max(0, sw) * 3 : 0), 8, 3.6); c.fill();
    ell(c, 9 - sw * 7, -2 - (walk ? Math.max(0, -sw) * 3 : tap), 8, 3.6); c.fill();
    if (P.stick) limb(c, 37, -2, 31 + st * 4, shY + 2, 3.5, '#8A5A2C');
    const wy = lerp(-54, -70, st) + bob * 0.6, ky = lerp(-34, -36, st), kx = lerp(34, 26, st), hx = lerp(31, 29, st);
    c.beginPath();
    c.moveTo(-hx, -3); c.quadraticCurveTo(-kx - 2, ky + 10, -kx, ky); c.quadraticCurveTo(-25, wy + 8, -24, wy);
    c.quadraticCurveTo(-26, shY + 4, -15, shY - 1); c.quadraticCurveTo(0, shY - 7, 15, shY - 1);
    c.quadraticCurveTo(26, shY + 4, 24, wy); c.quadraticCurveTo(25, wy + 8, kx, ky); c.quadraticCurveTo(kx + 2, ky + 10, hx, -3);
    c.quadraticCurveTo(0, 1, -hx, -3); c.closePath();
    c.fillStyle = cloth; c.fill();
    c.save(); c.clip();
    if (P.toob) {
      c.fillStyle = P.toob2; c.globalAlpha = 0.55;
      for (let yy = shY + 10, r = 0; yy < 0; yy += 13, r++) for (let xx = -30 + (r & 1) * 6; xx < 32; xx += 12) { c.beginPath(); c.arc(xx, yy, 1.8, 0, 6.2832); c.fill(); }
      c.globalAlpha = 1; seg(c, -26, shY + 2, 30, wy + 22, 7, P.toob2); seg(c, -26, shY + 9, 30, wy + 29, 1.5, 'rgba(43,26,18,.35)');
    } else {
      c.strokeStyle = 'rgba(43,26,18,.28)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, shY + 1); c.lineTo(0, shY + 17);
      if (st < 0.5) { c.moveTo(-7, ky + 8); c.lineTo(0, -5); c.lineTo(7, ky + 8); } c.stroke();
      if (P.vest) {
        c.fillStyle = P.vest;
        c.beginPath(); c.moveTo(-25, shY + 2); c.lineTo(-5, shY); c.lineTo(-3, wy + 6); c.lineTo(-26, wy + 6); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(25, shY + 2); c.lineTo(5, shY); c.lineTo(3, wy + 6); c.lineTo(26, wy + 6); c.closePath(); c.fill();
        c.fillStyle = '#E2B33C'; for (let b = 0; b < 3; b++) { c.beginPath(); c.arc(-7, shY + 10 + b * 9, 1.6, 0, 6.2832); c.fill(); }
      }
      if (P.bag) seg(c, -22, shY + 2, 24, wy + 12, 4, '#7A4A22');
    }
    c.restore();
    c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke();
    let lx = -22, ly = -38, rx = 22, ry = -38;
    if (st > 0.5) { lx = -27 - sw * 5; ly = shY + 56; rx = 27 + sw * 5; ry = shY + 56; }
    const sip = o.sip || 0;
    if (sip > 0) { rx = lerp(rx, 9, sip); ry = lerp(ry, hdY + 18, sip); }
    limb(c, -19, shY + 7, lx, ly, 8.5, cloth); hand(c, lx, ly, P.skin);
    if (P.keys && st > 0.5) { c.strokeStyle = '#B8B8B8'; c.lineWidth = 1.6; c.beginPath(); c.arc(lx, ly + 8, 3.5, 0, 6.2832); c.stroke(); seg(c, lx + 2, ly + 10, lx + 4, ly + 16, 2, '#C9A23A'); }
    limb(c, 19, shY + 7, rx, ry, 8.5, cloth);
    if (o.hold && sip > 0.05) drawItem(c, o.hold, rx + 1, ry + 6, 0.55, true);
    hand(c, rx, ry, P.skin);
    drawHead(c, P, 0, hdY, o);
    c.restore();
  }
  function drawHead(c, P, x, y, o) {
    const toob = P.head === 'toob', mood = o.mood || 0, lk = clamp(o.look || 0, -1, 1) * 2.4, ey = y + 1;
    if (toob) { ell(c, x, y - 2, 25, 27); ink(c, P.toob, 2.6); }
    else { ell(c, x - 19, y + 2, 4.5, 6); ink(c, P.skin, 2); ell(c, x + 19, y + 2, 4.5, 6); ink(c, P.skin, 2); }
    if (toob) { ell(c, x, y + 2, 15.5, 18); ink(c, P.skin, 2); c.strokeStyle = P.toob2; c.lineWidth = 2.5; ell(c, x, y + 2, 18.4, 20.8); c.stroke(); }
    else { c.beginPath(); c.arc(x, y, 19.5, 0, 6.2832); ink(c, P.skin, 2.6); }
    if (P.beard) {
      const by = P.beard === 'white' ? 30 : 21;
      c.beginPath(); c.moveTo(x - 14, y + 2); c.quadraticCurveTo(x - 13, y + by - 3, x, y + by); c.quadraticCurveTo(x + 13, y + by - 3, x + 14, y + 2); c.quadraticCurveTo(x, y + 13, x - 14, y + 2);
      ink(c, P.beard === 'white' ? '#F4F4F2' : '#2E2018', 2);
    }
    const blink = ((o.t + P.seed * 7) % 4.3) < 0.13;
    c.strokeStyle = INK; c.lineWidth = 2;
    if (mood === 3) { c.beginPath(); c.arc(x - 7, ey + 1.5, 3.6, 1.15 * Math.PI, 1.85 * Math.PI); c.moveTo(x + 10.6, ey + 0.4); c.arc(x + 7, ey + 1.5, 3.6, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke(); }
    else if (blink) { c.beginPath(); c.moveTo(x - 10 + lk, ey); c.lineTo(x - 4 + lk, ey); c.moveTo(x + 4 + lk, ey); c.lineTo(x + 10 + lk, ey); c.stroke(); }
    else { c.fillStyle = INK; ell(c, x - 7 + lk, ey, 2.6, 3.4); c.fill(); ell(c, x + 7 + lk, ey, 2.6, 3.4); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - 6.2 + lk, ey - 1.2, 0.9, 0, 6.2832); c.arc(x + 7.8 + lk, ey - 1.2, 0.9, 0, 6.2832); c.fill(); }
    c.strokeStyle = P.beard === 'white' ? '#E2E2E2' : INK; c.lineWidth = 2; c.beginPath();
    if (mood === 2) { c.moveTo(x - 11, ey - 8); c.lineTo(x - 4, ey - 5); c.moveTo(x + 11, ey - 8); c.lineTo(x + 4, ey - 5); }
    else { c.moveTo(x - 11, ey - 6); c.quadraticCurveTo(x - 7, ey - 9, x - 3, ey - 7); c.moveTo(x + 11, ey - 6); c.quadraticCurveTo(x + 7, ey - 9, x + 3, ey - 7); }
    c.stroke();
    const my = y + 10; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath();
    if (mood === 0 || mood === 3) c.arc(x, my - 3, mood === 3 ? 7 : 6, 0.22 * Math.PI, 0.78 * Math.PI); else if (mood === 1) { c.moveTo(x - 4.5, my); c.lineTo(x + 4.5, my); } else c.arc(x, my + 5, 5.5, 1.22 * Math.PI, 1.78 * Math.PI);
    c.stroke();
    if (mood === 0 || mood === 3) { c.fillStyle = 'rgba(230,110,90,.3)'; ell(c, x - 12, y + 7, 4, 2.6); c.fill(); ell(c, x + 12, y + 7, 4, 2.6); c.fill(); }
    if (P.beard) { c.strokeStyle = P.beard === 'white' ? '#F4F4F2' : '#2E2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 7, my - 4); c.quadraticCurveTo(x, my - 7.5, x + 7, my - 4); c.stroke(); }
    if (P.head === 'turban' || P.head === 'big') {
      const b = P.head === 'big' ? 1.14 : 1;
      c.beginPath(); c.moveTo(x - 21 * b, y - 5); c.quadraticCurveTo(x - 25 * b, y - 31 * b, x, y - 34 * b); c.quadraticCurveTo(x + 25 * b, y - 31 * b, x + 21 * b, y - 5); c.quadraticCurveTo(x, y - 12, x - 21 * b, y - 5); c.closePath();
      ink(c, '#FFFFFF', 2.4);
      c.strokeStyle = 'rgba(110,125,140,.45)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 19 * b, y - 12); c.quadraticCurveTo(x, y - 22 * b, x + 20 * b, y - 15); c.moveTo(x - 16 * b, y - 21 * b); c.quadraticCurveTo(x + 2, y - 31 * b, x + 17 * b, y - 25 * b); c.stroke();
    } else if (P.head === 'cap' || P.head === 'cap2') {
      c.beginPath(); c.moveTo(x - 18, y - 9); c.quadraticCurveTo(x - 18, y - 27, x, y - 27); c.quadraticCurveTo(x + 18, y - 27, x + 18, y - 9); c.closePath(); ink(c, P.head === 'cap' ? '#FFFFFF' : P.cap, 2.2);
      c.fillStyle = P.head === 'cap' ? '#C9B79A' : 'rgba(255,255,255,.6)'; for (let i = -12; i <= 12; i += 6) { c.beginPath(); c.arc(x + i, y - 13, 1.2, 0, 6.2832); c.fill(); }
    } else if (toob) { c.strokeStyle = 'rgba(43,26,18,.3)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 20, y - 14); c.quadraticCurveTo(x, y - 26, x + 21, y - 12); c.stroke(); }
  }

  /* ------------------------------------------------------------ the tea lady (seated, facing her stations) */
  const LADY_TOOB = '#E0552E', LADY_TOOB2 = '#FFD45E', LADY_SKIN = '#7A4B2E';
  function reachAmt(L) { const r = L.rt; return r <= 0 ? 0 : r > 0.22 ? easeOut((0.34 - r) / 0.12) : r > 0.1 ? 1 : easeOut(r / 0.1); }
  function ladyFrame(c, G) { const a = reachAmt(G.lady); c.translate(LADY.x, LADY.y); c.rotate(a * 0.06); return a; }
  function drawLadyBody(c, G) {
    const L = G.lady, t = G.anim;
    c.save();
    if (S.IMG.tea_lady) { const a = ladyFrame(c, G); art(c, 'tea_lady', 0, 72, 230); c.restore(); return a; }
    c.translate(LADY.x, LADY.y);
    blit(c, spr('stool'), 0, 0, 1.15);
    c.rotate(reachAmt(L) * 0.06); c.scale(1, 1 + Math.sin(t * 1.8) * 0.01);
    c.beginPath(); c.moveTo(-44, 72); c.quadraticCurveTo(-58, 30, -48, -16); c.quadraticCurveTo(-46, -62, -30, -84); c.quadraticCurveTo(-8, -98, 16, -92);
    c.quadraticCurveTo(34, -84, 38, -56); c.quadraticCurveTo(42, -26, 56, -16); c.quadraticCurveTo(84, -12, 98, -4); c.quadraticCurveTo(108, 8, 96, 18);
    c.quadraticCurveTo(88, 44, 92, 66); c.lineTo(100, 72); c.closePath();
    c.fillStyle = LADY_TOOB; c.fill();
    c.save(); c.clip();
    c.fillStyle = LADY_TOOB2; c.globalAlpha = 0.6;
    for (let yy = -80, r = 0; yy < 72; yy += 15, r++) for (let xx = -50 + (r & 1) * 8; xx < 104; xx += 16) { c.beginPath(); c.arc(xx, yy, 2.2, 0, 6.2832); c.fill(); }
    c.globalAlpha = 1; seg(c, 30, -86, -54, 8, 11, '#8E2A16'); seg(c, 30, -86, -54, 8, 3, LADY_TOOB2);
    c.restore();
    c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    ell(c, 96, 70, 11, 5); ink(c, '#4B2F1D', 2); ell(c, 82, 71, 10, 4.5); ink(c, '#4B2F1D', 2);
    c.beginPath(); c.arc(44, -14, 7, 0, 6.2832); ink(c, LADY_SKIN, 2);
    // head: the toob over the hair, a kind face
    ell(c, 6, -118, 33, 36); ink(c, LADY_TOOB, 3);
    ell(c, 15, -112, 21, 25); ink(c, LADY_SKIN, 2.4);
    c.strokeStyle = LADY_TOOB2; c.lineWidth = 3; ell(c, 15, -112, 23.5, 27.5); c.stroke();
    const joy = L.joy > 0, sad = L.sad > 0, lk = clamp((L.rx - LADY.x) / 400, -1, 1) * 2 * (L.rt > 0 ? 1 : 0), blink = (t % 3.7) < 0.12;
    c.strokeStyle = INK; c.lineWidth = 2.2;
    if (joy) { c.beginPath(); c.arc(8, -112, 4, 1.15 * Math.PI, 1.85 * Math.PI); c.moveTo(28, -113); c.arc(24, -112, 4, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke(); }
    else if (blink) { c.beginPath(); c.moveTo(5, -113); c.lineTo(11, -113); c.moveTo(21, -113); c.lineTo(27, -113); c.stroke(); }
    else { c.fillStyle = INK; ell(c, 8 + lk, -113, 2.8, 3.6); c.fill(); ell(c, 24 + lk, -113, 2.8, 3.6); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(9 + lk, -114.3, 1, 0, 6.2832); c.arc(25 + lk, -114.3, 1, 0, 6.2832); c.fill(); }
    c.beginPath();
    if (sad) { c.moveTo(3, -121); c.lineTo(11, -123); c.moveTo(29, -121); c.lineTo(21, -123); } else { c.moveTo(3, -120); c.quadraticCurveTo(8, -124, 13, -121); c.moveTo(19, -121); c.quadraticCurveTo(24, -124, 29, -120); }
    c.stroke();
    c.beginPath(); c.moveTo(30, -110); c.quadraticCurveTo(34, -104, 29, -102); c.stroke();
    c.beginPath(); if (sad) c.arc(18, -92, 5, 1.2 * Math.PI, 1.8 * Math.PI); else c.arc(18, -101, joy ? 8 : 6, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke();
    c.fillStyle = 'rgba(230,110,90,.3)'; ell(c, 4, -103, 4.5, 2.8); c.fill(); ell(c, 30, -103, 4, 2.6); c.fill();
    c.fillStyle = '#E2B33C'; c.beginPath(); c.arc(27, -104, 1.4, 0, 6.2832); c.fill();
    c.restore();
  }
  function drawLadyArm(c, G) {
    if (S.IMG.tea_lady) return;
    const L = G.lady, t = G.anim, a = reachAmt(L);
    c.save(); ladyFrame(c, G);
    const sx = 26, sy = -74;
    let hx = 66, hy = -18;
    const fan = a === 0 && G.phase === 'day' && G.kettle.water > 0 && G.kettle.heat < 1;
    if (fan) { hx = 140 + Math.sin(t * 14) * 4; hy = -36; }
    if (a > 0) {
      const ang = -a * 0.06, dx0 = L.rx - LADY.x, dy0 = L.ry - LADY.y, dx = dx0 * Math.cos(ang) - dy0 * Math.sin(ang), dy = dx0 * Math.sin(ang) + dy0 * Math.cos(ang);
      const vx = dx - sx, vy = dy - sy, d = Math.hypot(vx, vy) || 1, len = Math.min(d, 178);
      hx = lerp(hx, sx + vx / d * len, a); hy = lerp(hy, sy + vy / d * len, a);
    }
    const mx = (sx + hx) / 2, my = (sy + hy) / 2 + 22;
    c.lineCap = 'round';
    c.strokeStyle = INK; c.lineWidth = 17; c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(mx, my, hx, hy); c.stroke();
    c.strokeStyle = LADY_TOOB; c.lineWidth = 12.5; c.stroke();
    if (fan) {
      c.save(); c.translate(hx, hy); c.rotate(Math.sin(t * 14) * 0.45 - 0.3);
      seg(c, 0, 0, 0, -12, 4, '#6B4A2C'); rr(c, -16, -44, 32, 34, 7); ink(c, '#D9B26A', 2.2);
      c.strokeStyle = 'rgba(140,100,40,.55)'; c.lineWidth = 1.3; c.beginPath(); for (let i = -12; i <= 12; i += 6) { c.moveTo(i, -42); c.lineTo(i, -12); } for (let j = -38; j <= -14; j += 6) { c.moveTo(-14, j); c.lineTo(14, j); } c.stroke();
      c.restore();
    }
    c.beginPath(); c.arc(hx, hy, 7.5, 0, 6.2832); ink(c, LADY_SKIN, 2.2);
    c.fillStyle = '#A8432A'; for (const q of [[-2, -2], [2, 1], [-1, 3]]) { c.beginPath(); c.arc(hx + q[0], hy + q[1], 1, 0, 6.2832); c.fill(); }
    c.restore();
  }

  /* ------------------------------------------------------------ background (pre-rendered per day and screen scale) */
  let bg = null, bgKey = '';
  function bgFor(G) {
    const key = [K, G.D.hot ? 1 : 0, G.seatOn.length, G.up.umbrella ? 1 : 0, G.up.radio ? 1 : 0, S.IMG.tea_bg ? 1 : 0, S.IMG.tea_stool ? 1 : 0].join('|');
    if (bg && key === bgKey) return bg;
    bgKey = key;
    bg = bg || document.createElement('canvas'); bg.width = Math.round(BW * K); bg.height = Math.round(BH * K);
    const c = bg.getContext('2d'); c.setTransform(K, 0, 0, K, 0, 0); c.lineJoin = 'round'; c.lineCap = 'round';
    if (S.IMG.tea_bg) c.drawImage(S.IMG.tea_bg, 0, 0, BW, BH); else paintScene(c, !!G.D.hot);
    if (G.up.umbrella && !art(c, 'tea_umbrella', 1196, 448, 300)) paintUmbrella(c);
    for (const i of G.seatOn) { if (!art(c, 'tea_stool', SEAT_X[i], FLOOR_Y + 2, 84)) { c.fillStyle = 'rgba(80,50,25,.22)'; ell(c, SEAT_X[i], FLOOR_Y + 2, 40, 7); c.fill(); blit(c, spr('stool'), SEAT_X[i], SEAT_Y); } }
    if (G.up.radio && !art(c, 'tea_radio', 152, 290, 60)) paintRadio(c);
    return bg;
  }
  function paintScene(c, hot) {
    const R = rng(42);
    let g = c.createLinearGradient(0, 0, 0, 250);
    g.addColorStop(0, hot ? '#EFBE7A' : '#8ECBE8'); g.addColorStop(0.6, hot ? '#F9DBA8' : '#D6ECEF'); g.addColorStop(1, hot ? '#FFEFD0' : '#FBEBC9');
    c.fillStyle = g; c.fillRect(0, 0, BW, 250);
    if (hot) { const h = c.createRadialGradient(1010, 50, 10, 1010, 50, 420); h.addColorStop(0, 'rgba(255,250,225,.9)'); h.addColorStop(1, 'rgba(255,250,225,0)'); c.fillStyle = h; c.fillRect(560, 0, 720, 250); }
    else for (const q of [[690, 96, 1], [1080, 70, 0.8], [420, 78, 0.7], [1230, 128, 0.55]]) {
      c.fillStyle = 'rgba(255,255,255,.85)'; const s = q[2];
      for (const b of [[0, 0, 24], [26, -12, 30], [58, -2, 24], [30, 6, 26], [-20, 6, 18]]) { c.beginPath(); c.arc(q[0] + b[0] * s, q[1] + b[1] * s, b[2] * s, 0, 6.2832); c.fill(); }
    }
    // far city: flat roofs, a dome and the minaret where the noon sun stops
    c.fillStyle = hot ? '#E9C796' : '#E3CDA8';
    for (const q of [[520, 70, 38], [600, 90, 24], [700, 64, 46], [770, 80, 30], [860, 70, 22], [1080, 70, 40], [1160, 60, 28], [1230, 60, 44]]) c.fillRect(q[0], 172 - q[2], q[1], q[2]);
    c.beginPath(); c.arc(940, 150, 26, Math.PI, 0); c.fill(); c.fillRect(912, 148, 56, 24);
    c.fillRect(1004, 76, 18, 96); ell(c, 1013, 100, 17, 5); c.fill(); c.beginPath(); c.moveTo(1004, 77); c.lineTo(1013, 58); c.lineTo(1022, 77); c.fill();
    c.strokeStyle = hot ? '#E9C796' : '#E3CDA8'; c.lineWidth = 2.5; c.beginPath(); c.arc(1013, 52, 4.5, 0.6, 5.2); c.stroke();
    c.strokeStyle = 'rgba(160,130,90,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(650, 172); c.quadraticCurveTo(660, 120, 640, 96); c.moveTo(1250, 172); c.quadraticCurveTo(1240, 126, 1262, 104); c.stroke();
    c.strokeStyle = 'rgba(120,140,90,.45)'; c.lineWidth = 4; for (const p of [[640, 96], [1262, 104]]) for (let a = 0; a < 6; a++) { const an = -Math.PI + a * Math.PI / 5; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + Math.cos(an) * 24, p[1] + Math.sin(an) * 14 - 8, p[0] + Math.cos(an) * 40, p[1] + Math.sin(an) * 10 + 10); c.stroke(); }
    // wires and two birds
    c.strokeStyle = 'rgba(60,40,30,.45)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(1280, 118); c.quadraticCurveTo(900, 168, 540, 132); c.moveTo(1280, 130); c.quadraticCurveTo(900, 182, 540, 146); c.stroke();
    c.fillStyle = 'rgba(50,35,30,.7)'; for (const b of [[760, 150], [790, 152]]) { ell(c, b[0], b[1] - 4, 5, 4); c.fill(); c.beginPath(); c.arc(b[0] + 4, b[1] - 9, 2.6, 0, 6.2832); c.fill(); }
    // the wall: mud plaster, a Nubian triangle frieze, a green door, a window and a faded painted sign
    const y0 = 172, y1 = 350;
    c.fillStyle = '#E3BB8C'; c.fillRect(0, y0, BW, y1 - y0);
    for (let i = 0; i < 220; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,240,215,.12)' : 'rgba(160,100,55,.09)'; ell(c, R() * BW, y0 + R() * (y1 - y0), 14 + R() * 50, 6 + R() * 20); c.fill(); }
    for (const q of [[330, 296, 74, 34], [1110, 206, 56, 28], [600, 318, 62, 24]]) {
      c.save(); ell(c, q[0] + q[2] / 2, q[1] + q[3] / 2, q[2] / 2, q[3] / 2); c.clip(); c.fillStyle = '#C98A5E'; c.fillRect(q[0], q[1], q[2], q[3]);
      c.strokeStyle = 'rgba(120,60,30,.55)'; c.lineWidth = 1.5; for (let y = q[1]; y < q[1] + q[3]; y += 9) { c.beginPath(); c.moveTo(q[0], y); c.lineTo(q[0] + q[2], y); c.stroke(); for (let x = q[0] + ((y / 9) & 1) * 9; x < q[0] + q[2]; x += 18) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 9); c.stroke(); } }
      c.restore();
    }
    c.fillStyle = '#CF9E70'; c.fillRect(0, y0 - 14, BW, 18);
    c.fillStyle = '#F4E7CF'; for (let x = 0; x < BW; x += 28) { c.beginPath(); c.moveTo(x, y0 + 4); c.lineTo(x + 14, y0 - 10); c.lineTo(x + 28, y0 + 4); c.fill(); }
    seg(c, 0, y0 + 4, BW, y0 + 4, 2, 'rgba(43,26,18,.35)'); seg(c, 0, y0 - 14, BW, y0 - 14, 2, 'rgba(43,26,18,.3)');
    g = c.createLinearGradient(0, y1 - 34, 0, y1); g.addColorStop(0, 'rgba(150,90,50,0)'); g.addColorStop(1, 'rgba(150,90,50,.35)'); c.fillStyle = g; c.fillRect(0, y1 - 34, BW, 34);
    // door
    rr(c, 742, 210, 104, 142, 4); ink(c, '#2F6A4E', 3);
    for (const dx of [748, 798]) { rr(c, dx, 236, 44, 112, 3); ink(c, '#3F8A63', 2); c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 2; for (let y = 252; y < 346; y += 18) { c.beginPath(); c.moveTo(dx + 4, y); c.lineTo(dx + 40, y); c.stroke(); } c.fillStyle = '#25543D'; for (let y = 244; y < 346; y += 18) { c.beginPath(); c.arc(dx + 6, y, 1.6, 0, 6.2832); c.arc(dx + 38, y, 1.6, 0, 6.2832); c.fill(); } }
    c.beginPath(); c.arc(794, 236, 44, Math.PI, 0); c.closePath(); ink(c, '#3F8A63', 2);
    c.strokeStyle = '#25543D'; c.lineWidth = 2; c.beginPath(); for (let a = 0; a <= 6; a++) { const an = Math.PI + a * Math.PI / 6; c.moveTo(794, 236); c.lineTo(794 + Math.cos(an) * 40, 236 + Math.sin(an) * 40); } c.stroke();
    seg(c, 786, 296, 786, 306, 3, '#E2B33C'); seg(c, 802, 296, 802, 306, 3, '#E2B33C');
    // window
    rr(c, 516, 222, 88, 68, 4); ink(c, '#3D6E9C', 3); rr(c, 524, 230, 72, 52, 2); ink(c, '#5E7F8E', 2);
    c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.moveTo(530, 280); c.lineTo(548, 232); c.lineTo(556, 232); c.lineTo(538, 280); c.fill();
    c.strokeStyle = '#2B4F72'; c.lineWidth = 2.5; c.beginPath(); for (let x = 536; x < 596; x += 12) { c.moveTo(x, 230); c.lineTo(x, 282); } c.moveTo(524, 256); c.lineTo(596, 256); c.stroke();
    rr(c, 510, 288, 100, 7, 2); ink(c, '#C9976A', 2);
    // faded painted sign (shapes only, nothing to read)
    c.save(); c.globalAlpha = 0.5; rr(c, 884, 198, 248, 92, 10); c.fillStyle = '#86BFB4'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#A65A48'; c.stroke();
    c.fillStyle = '#A65A48'; c.beginPath(); c.moveTo(912, 274); c.lineTo(916, 226); c.lineTo(944, 226); c.lineTo(948, 274); c.closePath(); c.fill(); ell(c, 930, 276, 26, 6); c.fill();
    c.fillStyle = '#FFF3DE'; rr(c, 968, 216, 140, 16, 8); c.fill(); rr(c, 968, 244, 112, 12, 6); c.fill(); rr(c, 968, 266, 128, 10, 5); c.fill();
    c.restore();
    c.fillStyle = '#E3BB8C'; for (const q of [[1100, 210, 16, 10], [930, 284, 20, 8], [1040, 270, 12, 9]]) { ell(c, q[0], q[1], q[2], q[3]); c.fill(); }
    // street
    g = c.createLinearGradient(0, y1, 0, 462); g.addColorStop(0, '#D9B27F'); g.addColorStop(1, '#CB9D66'); c.fillStyle = g; c.fillRect(0, y1, BW, 112);
    seg(c, 0, y1 + 2, BW, y1 + 2, 4, 'rgba(110,70,40,.3)');
    c.strokeStyle = 'rgba(120,80,40,.14)'; c.lineWidth = 6; for (const yy of [376, 396]) { c.beginPath(); for (let x = 0; x <= BW; x += 40) c.lineTo(x, yy + Math.sin(x * 0.01 + yy) * 3); c.stroke(); }
    c.fillStyle = 'rgba(110,70,40,.22)'; for (let i = 0; i < 60; i++) { ell(c, R() * BW, 356 + R() * 100, 2 + R() * 3, 1.4 + R() * 1.5); c.fill(); }
    c.fillStyle = 'rgba(80,50,25,.16)'; ell(c, 250, 452, 320, 50); c.fill();
    c.fillStyle = 'rgba(255,236,190,.12)'; for (let i = 0; i < 14; i++) { ell(c, 30 + R() * 460, 412 + R() * 70, 10 + R() * 16, 3 + R() * 4); c.fill(); }
    // neem tree
    c.beginPath(); c.moveTo(104, 454); c.quadraticCurveTo(128, 434, 132, 380); c.lineTo(138, 236); c.quadraticCurveTo(140, 176, 118, 130); c.lineTo(140, 124);
    c.quadraticCurveTo(160, 166, 164, 206); c.quadraticCurveTo(204, 156, 254, 136); c.lineTo(262, 150); c.quadraticCurveTo(200, 186, 170, 254); c.lineTo(168, 382); c.quadraticCurveTo(172, 434, 198, 454); c.closePath();
    ink(c, '#7A5233', 3);
    c.strokeStyle = 'rgba(43,26,18,.32)'; c.lineWidth = 2; c.beginPath(); c.moveTo(146, 440); c.quadraticCurveTo(140, 380, 148, 300); c.moveTo(160, 430); c.quadraticCurveTo(156, 350, 162, 270); c.moveTo(152, 250); c.quadraticCurveTo(148, 200, 132, 150); c.stroke();
    const blobs = [];
    for (let i = 0; i < 30; i++) { const r = 44 + R() * 40, x = -30 + R() * 570, y = Math.min(-36 + R() * 190, 232 - r - (x > 420 ? 50 : 0)); blobs.push([x, y, r]); }
    c.strokeStyle = INK; c.lineWidth = 6; for (const b of blobs) { c.beginPath(); c.arc(b[0], b[1] + 10, b[2], 0, 6.2832); c.stroke(); }
    c.fillStyle = '#3B6E2C'; for (const b of blobs) { c.beginPath(); c.arc(b[0], b[1] + 10, b[2], 0, 6.2832); c.fill(); }
    c.fillStyle = '#4E8A38'; for (const b of blobs) { c.beginPath(); c.arc(b[0], b[1], b[2] * 0.9, 0, 6.2832); c.fill(); }
    c.fillStyle = '#6AA845'; for (const b of blobs) { c.beginPath(); c.arc(b[0] - b[2] * 0.2, b[1] - b[2] * 0.28, b[2] * 0.5, 0, 6.2832); c.fill(); }
    c.fillStyle = 'rgba(160,210,110,.55)'; for (let i = 0; i < 160; i++) { const b = blobs[i % blobs.length], a = R() * 6.28, d = R() * b[2] * 0.8; c.save(); c.translate(b[0] + Math.cos(a) * d, b[1] + Math.sin(a) * d * 0.8); c.rotate(R() * 3); ell(c, 0, 0, 6, 2.4); c.fill(); c.restore(); }
    // foreground: ground, the palm-frond mat (برش) and the low table
    g = c.createLinearGradient(0, 456, 0, BH); g.addColorStop(0, '#CDA06A'); g.addColorStop(1, '#B98A55'); c.fillStyle = g; c.fillRect(0, 456, BW, BH - 456);
    seg(c, 0, 457, BW, 457, 3, 'rgba(110,70,40,.25)');
    c.save(); c.beginPath(); c.moveTo(10, 588); c.lineTo(468, 588); c.lineTo(478, BH); c.lineTo(0, BH); c.closePath(); c.clip();
    for (let y = 588, i = 0; y < BH; y += 12, i++) { c.fillStyle = i % 2 ? '#D3A85E' : '#E2C07A'; c.fillRect(0, y, 480, 12); if (i % 4 === 1) { c.fillStyle = i % 8 === 1 ? 'rgba(190,60,50,.55)' : 'rgba(60,120,80,.5)'; c.fillRect(0, y + 4, 480, 4); } }
    c.strokeStyle = 'rgba(140,100,40,.35)'; c.lineWidth = 1.3; c.beginPath(); for (let x = 0; x < 480; x += 14) for (let y = 588; y < BH; y += 24) { c.moveTo(x, y); c.lineTo(x + 7, y + 12); c.lineTo(x + 14, y); } c.stroke();
    c.restore();
    c.beginPath(); c.moveTo(10, 588); c.lineTo(468, 588); c.lineTo(478, BH); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke();
    c.beginPath(); c.moveTo(472, 468); c.lineTo(BW + 4, 468); c.lineTo(BW + 4, 706); c.lineTo(458, 706); c.closePath(); ink(c, '#B97C45', 3);
    c.strokeStyle = 'rgba(110,60,25,.35)'; c.lineWidth = 2; for (const yy of [528, 588, 648]) { c.beginPath(); c.moveTo(468 - (yy - 468) * 0.06, yy); c.lineTo(BW, yy); c.stroke(); }
    c.strokeStyle = 'rgba(255,230,190,.16)'; c.lineWidth = 1.5; for (let i = 0; i < 40; i++) { const x = 480 + R() * 780, y = 474 + R() * 226; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20, y - 3, x + 44, y); c.stroke(); }
    c.fillStyle = '#8A5228'; c.fillRect(458, 706, BW - 456, 14); seg(c, 458, 706, BW, 706, 2.5, INK);
  }
  function paintUmbrella(c) {
    limb(c, 1196, 446, 1196, 132, 4, '#8A8F96');
    c.save(); c.beginPath(); c.moveTo(1040, 140); c.quadraticCurveTo(1196, 40, 1352, 140); c.closePath(); c.clip();
    for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#FFF4DE' : '#E0483B'; c.beginPath(); c.moveTo(1196, 76); c.lineTo(1030 + i * 40, 142); c.lineTo(1070 + i * 40, 142); c.closePath(); c.fill(); }
    c.restore();
    c.beginPath(); c.moveTo(1040, 140); c.quadraticCurveTo(1196, 40, 1352, 140); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    c.fillStyle = '#E0483B'; for (let x = 1046; x < 1300; x += 26) { c.beginPath(); c.arc(x + 13, 140, 13, 0, Math.PI); c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
    c.beginPath(); c.arc(1196, 80, 6, 0, 6.2832); ink(c, '#E2B33C', 2);
  }
  function paintRadio(c) {
    seg(c, 138, 270, 152, 246, 2, INK); seg(c, 166, 270, 152, 246, 2, INK); c.beginPath(); c.arc(152, 244, 3, 0, 6.2832); ink(c, '#8A8F96', 1.5);
    rr(c, 124, 270, 56, 38, 7); ink(c, '#8A4E2A', 2.6); c.beginPath(); c.arc(140, 289, 11, 0, 6.2832); ink(c, '#E9D9B8', 2);
    c.fillStyle = '#8A4E2A'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(134 + (i % 3) * 6, 283 + ((i / 3) | 0) * 6, 1.4, 0, 6.2832); c.fill(); }
    c.beginPath(); c.arc(166, 284, 5, 0, 6.2832); ink(c, '#E2B33C', 1.8); rr(c, 158, 294, 16, 6, 2); ink(c, '#F4E7CF', 1.5); seg(c, 172, 270, 190, 238, 2, INK);
  }

  /* ------------------------------------------------------------ effects over time */
  const VES = { // flying vessels: home = rotation centre, rc = centre-to-base, tip = spout from the centre, tilt angle
    kettle: { home: [288, 610], rc: 36, tip: [85, -26], tilt: 0.8, col: LIQ.T, w: 5 },
    jabana: { home: [414, 660], rc: 40, tip: [47, -17], tilt: 1.0, col: LIQ.C, w: 4 },
    milk: { home: [1086, 532], rc: 30, tip: [38, -16], tilt: 0.95, col: '#FFFDF5', w: 4.5 },
    karkade: { home: [964, 646], rc: 60, tip: [40, -56], tilt: 0.85, col: LIQ.K, w: 5 },
    koz: { home: [130, 388], rc: 8, tip: [10, -9], tilt: 1.4, col: LIQ.W, w: 5 }
  };
  const kettleSc = G => G.up.kettle ? 1.12 : 1;
  function mouthOf(G, p) { return p.v === 'koz' ? [288, 646 - 72 * kettleSc(G)] : [SPOT_X[p.si], SPOT_Y - 58]; }
  function vesselPos(G, p) { // where a flying vessel is now: [x, y, angle, pouring 0..1]
    const V = VES[p.v], u = clamp(p.t / p.dur, 0, 1), m = mouthOf(G, p), ca = Math.cos(V.tilt), sa = Math.sin(V.tilt);
    const px = m[0] - (V.tip[0] * ca - V.tip[1] * sa), py = m[1] - 62 - (V.tip[0] * sa + V.tip[1] * ca);
    let k, a, s = 0;
    if (u < 0.28) { k = easeOut(u / 0.28); a = V.tilt * k; }
    else if (u < 0.72) { k = 1; a = V.tilt + Math.sin(u * 40) * 0.02; s = 1; }
    else { k = 1 - easeInOut((u - 0.72) / 0.28); a = V.tilt * k; }
    return [lerp(V.home[0], px, k), lerp(V.home[1], py, k), a, s];
  }
  function tickFx(G, dt) {
    for (const p of G.fx) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt; if (p.vr) p.rot += p.vr * dt; }
    keep(G.fx, p => p.t < p.life);
    for (const p of G.pops) p.t += dt; keep(G.pops, p => p.t < p.life);
    for (const p of G.pours) {
      p.t += dt;
      if (p.v === 'spoon' || p.v === 'scoop') { if (!p.n && p.t > p.dur * 0.45) { p.n = 1; for (let i = 0; i < 7; i++) G.fx.push({ k: 'grain', x: SPOT_X[p.si] + (Math.random() - 0.5) * 12, y: SPOT_Y - 84, vx: (Math.random() - 0.5) * 30, vy: 40, g: 600, t: 0, life: 0.28, r: 2 }); } }
      else if (p.t > p.dur * 0.3 && p.t < p.dur * 0.72 && Math.random() < 0.5) { const m = mouthOf(G, p); G.fx.push({ k: 'drop', x: m[0] + (Math.random() - 0.5) * 10, y: m[1] - 2, vx: (Math.random() - 0.5) * 90, vy: -60 - Math.random() * 60, g: 700, t: 0, life: 0.3, r: 2.2, col: VES[p.v].col }); }
    }
    keep(G.pours, p => p.t < p.dur);
    for (const f of G.flyers) {
      f.t += dt;
      if (!f.done && f.t >= f.dur) { f.done = true; if (f.c) f.c.hold.push(f.it); else { SND.play('splash'); for (let i = 0; i < 9; i++) G.fx.push({ k: 'drop', x: ST.basin.x + (Math.random() - 0.5) * 50, y: ST.basin.y - 48, vx: (Math.random() - 0.5) * 160, vy: -80 - Math.random() * 120, g: 700, t: 0, life: 0.45, r: 3, col: '#9FD0E8' }); } }
    }
    keep(G.flyers, f => f.t < f.dur);
    for (const q of G.coins) { q.t += dt; if (!q.got && q.t >= q.dur) { q.got = true; G.moneyVis = Math.min(G.money, G.moneyVis + q.v); G.box = 1; SND.play('clack'); } }
    keep(G.coins, q => !q.got);
    if (!G.coins.length && G.phase === 'day' && G.moneyVis < G.money && !G.custs.some(c => c.st === 'drink')) G.moneyVis = G.money;
    G.amb = (G.amb || 0) + dt; if (G.amb < 0.09 || G.phase === 'shop') return; G.amb = 0;
    const k = G.kettle, sc = kettleSc(G);
    if (k.heat >= 1 && k.water > 0 && !G.pours.some(p => p.v === 'kettle')) G.fx.push({ k: 'steam', x: 288 + 86 * sc, y: 646 - 66 * sc, vx: 10 + Math.random() * 10, vy: -36, g: 0, t: 0, life: 1.1, r: 5 });
    if (G.on.jabana && G.jabana.cups > 0 && Math.random() < 0.35) G.fx.push({ k: 'steam', x: 414 + (Math.random() - 0.5) * 8, y: 600, vx: (Math.random() - 0.5) * 10, vy: -26, g: 0, t: 0, life: 1, r: 3.5 });
    const f = G.fryer;
    if (G.on.fryer && f.st !== 'idle') G.fx.push(f.st === 'burnt' ? { k: 'smoke', x: 1090 + (Math.random() - 0.5) * 70, y: 646, vx: (Math.random() - 0.5) * 20, vy: -40, g: 0, t: 0, life: 1.1, r: 7, col: 'rgba(70,60,55,' } : { k: 'steam', x: 1090 + (Math.random() - 0.5) * 70, y: 648, vx: (Math.random() - 0.5) * 10, vy: -34, g: 0, t: 0, life: 0.8, r: 4 });
    if (Math.random() < (G.up.coals ? 0.5 : 0.25)) G.fx.push({ k: 'spark', x: 288 + (Math.random() - 0.5) * 70, y: 642, vx: (Math.random() - 0.5) * 30, vy: -60 - Math.random() * 50, g: 40, t: 0, life: 0.7, r: 1.8 });
    if (G.up.radio && Math.random() < 0.07) G.fx.push({ k: 'note', x: 184, y: 276, vx: 14 + Math.random() * 12, vy: -24, g: 0, t: 0, life: 1.8, r: 6 });
    for (const c of G.custs) if ((c.st === 'in' || c.st === 'out') && Math.random() < 0.3) G.fx.push({ k: 'dust', x: c.x, y: FLOOR_Y, vx: -c.dir * 20, vy: -12, g: 0, t: 0, life: 0.5, r: 4 });
  }

  /* ------------------------------------------------------------ frame */
  const ART = { zir: 'tea_zir', kanoon: 'tea_kanoon', kettle: 'tea_kettle', jabana: 'tea_jabana', dish: 'tea_dish', glass: 'tea_tray', cup: 'tea_cups', sugar: 'tea_sugar', scoop: 'tea_scoop', mint: 'tea_mint', milk: 'tea_milk', ginger: 'tea_ginger', karkade: 'tea_karkade', fryer: 'tea_fryer', basin: 'tea_basin', box: 'tea_box' };
  function stn(c, k, x, y, p, sc) { // station art k standing on (x, y), squashed a little when pressed
    sc = sc || 1; p = p || 0;
    c.save(); c.translate(x, y); c.scale(sc * (1 + 0.08 * p), sc * (1 - 0.07 * p));
    if (!art(c, ART[k], 0, 0, SP[k][0])) blit(c, spr(k), 0, 0);
    c.restore();
  }
  function glowAt(c, G, name, x, y, rx) { // a soft pulsing ring under a station that needs attention
    const g = G.gnow, on = (G.flash[name] || 0) > 0 || (g && g.at === name);
    if (!on) return;
    const a = 0.45 + 0.35 * Math.sin(G.anim * 7);
    c.fillStyle = 'rgba(255,214,90,' + (a * 0.55).toFixed(3) + ')'; ell(c, x, y, rx, rx * 0.32); c.fill();
    c.strokeStyle = 'rgba(255,200,60,' + a.toFixed(3) + ')'; c.lineWidth = 4; ell(c, x, y, rx + 4, rx * 0.32 + 3); c.stroke();
  }
  function ring(c, x, y, r, f, col) {
    c.beginPath(); c.arc(x, y, r + 3, 0, 6.2832); c.fillStyle = 'rgba(255,253,246,.92)'; c.fill(); c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    c.beginPath(); c.arc(x, y, r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(f, 0, 1)); c.lineWidth = 5; c.strokeStyle = col; c.stroke();
  }
  function dropIcon(c, x, y, r, full) {
    c.beginPath(); c.moveTo(x, y - r * 1.5); c.quadraticCurveTo(x + r, y - r * 0.3, x + r * 0.95, y + r * 0.2); c.arc(x, y + r * 0.2, r * 0.95, 0, Math.PI); c.quadraticCurveTo(x - r, y - r * 0.3, x, y - r * 1.5);
    ink(c, full ? '#4FA8E0' : 'rgba(255,255,255,.55)', 1.6);
  }
  function drawStations(c, G) {
    const t = G.anim, P = G.press, on = G.on;
    const away = v => { for (const p of G.pours) if (p.v === v) return true; return false; };
    glowAt(c, G, 'zir', ST.zir.x, ST.zir.y - 2, 50); stn(c, 'zir', ST.zir.x, ST.zir.y, P.zir);
    drawLadyBody(c, G);
    // kanoon with glowing coals, heat meter and the kettle
    const k = G.kettle, sc = kettleSc(G), heat = k.water > 0 ? k.heat : 0;
    glowAt(c, G, 'kettle', 288, 706, 70); stn(c, 'kanoon', 288, 712, 0);
    c.save(); c.globalAlpha = 0.55 + 0.25 * Math.sin(t * 9) * Math.sin(t * 5.3) + (G.up.coals ? 0.2 : 0); blit(c, spr('glow'), 288, 640, 1.1); c.restore();
    c.fillStyle = 'rgba(255,' + (120 + Math.floor(60 * Math.sin(t * 7))) + ',40,.9)'; for (const q of [[-26, -69], [-8, -66], [12, -70], [28, -66]]) { ell(c, 288 + q[0], 712 + q[1], 5, 2); c.fill(); }
    rr(c, 254, 656, 68, 12, 6); ink(c, '#2A2220', 2);
    if (heat > 0.01) { rr(c, 256, 658, 64 * heat, 8, 4); c.fillStyle = heat >= 1 ? '#FF5A2A' : '#F2A23A'; c.fill(); }
    c.beginPath(); c.moveTo(240, 672); c.quadraticCurveTo(232, 664, 240, 652); c.quadraticCurveTo(242, 660, 247, 662); c.quadraticCurveTo(250, 670, 240, 672); ink(c, heat >= 1 ? '#FF6A2A' : '#F2A23A', 1.6);
    if (!away('kettle')) {
      const jig = k.shake > 0 ? Math.sin(t * 60) * 3 * k.shake : heat >= 1 ? Math.sin(t * 40) * 0.6 : 0;
      stn(c, 'kettle', 288 + jig, 646, P.kettle, sc);
    }
    const n = k.cap, gap = n > 6 ? 11.5 : 15, wy = 646 - 112 * sc;
    for (let i = 0; i < n; i++) dropIcon(c, 288 + (i - (n - 1) / 2) * gap, wy, n > 6 ? 4.2 : 5, i < k.water);
    if (k.water === 0) { const a = 0.5 + 0.5 * Math.sin(t * 8); c.globalAlpha = a; text(c, '!', 288, wy - 22, 30, '#FF5A2A'); c.globalAlpha = 1; }
    // jabana on its coal dish
    if (on.jabana) {
      const j = G.jabana;
      glowAt(c, G, 'jabana', 414, 708, 48); stn(c, 'dish', 414, 712, 0);
      c.save(); c.globalAlpha = 0.5 + 0.2 * Math.sin(t * 8); blit(c, spr('glow'), 414, 700, 0.6); c.restore();
      if (!away('jabana')) stn(c, 'jabana', 414 + (j.brewing ? Math.sin(t * 50) * 1.2 : j.shake > 0 ? Math.sin(t * 60) * 3 * j.shake : 0), 702, P.jabana);
      if (j.brewing) ring(c, 414, 580, 15, j.bt / G.brewTime, '#7A4A22');
      else for (let i = 0; i < 3; i++) { c.globalAlpha = i < j.cups ? 1 : 0.3; drawCup(c, 396 + i * 18, 590, 0.38, i < j.cups ? LIQ.C : null, 1); c.globalAlpha = 1; }
    }
    drawLadyArm(c, G);
    // the back row on the table
    const back = ['glass', 'cup', 'sugar', 'scoop', 'mint', 'milk', 'ginger'];
    for (const s of back) {
      if (!on[s]) continue;
      if (s === 'milk' && away('milk')) continue;
      glowAt(c, G, s, ST[s].x, ST[s].y - 4, 54);
      stn(c, s, ST[s].x, ST[s].y, P[s]);
      if (s === 'scoop') { c.beginPath(); c.arc(ST.scoop.x + 30, ST.scoop.y - 74, 15, 0, 6.2832); ink(c, '#FFE07A', 2); text(c, '×' + S.num(2), ST.scoop.x + 30, ST.scoop.y - 74, 17, INK, 'center', 0); }
    }
    // work spots
    for (let i = 0; i < G.nSpots; i++) {
      const x = SPOT_X[i], it = G.spots[i], sel = G.sel === i && it && !(G.drag && G.drag.si === i);
      if (sel) { const a = 0.6 + 0.4 * Math.sin(t * 6); c.fillStyle = 'rgba(255,214,90,' + (a * 0.5).toFixed(3) + ')'; ell(c, x, SPOT_Y + 2, 64, 22); c.fill(); }
      ell(c, x, SPOT_Y + 2, 52, 15); ink(c, '#D8B36A', 2.4);
      c.strokeStyle = 'rgba(140,100,40,.5)'; c.lineWidth = 1.4; ell(c, x, SPOT_Y + 2, 40, 11); c.stroke(); ell(c, x, SPOT_Y + 2, 26, 7); c.stroke();
      if (sel) { c.strokeStyle = '#FFB300'; c.lineWidth = 4; ell(c, x, SPOT_Y + 2, 56, 18); c.stroke(); }
      if (!it) { c.globalAlpha = 0.35; text(c, '+', x, SPOT_Y + 1, 22, '#7A5A2A', 'center', 0); c.globalAlpha = 1; continue; }
      if (G.drag && G.drag.si === i) continue;
      let px = x, py = SPOT_Y - 2 - (sel ? 5 : 0);
      if (it.fly) {
        const f = it.fly, u = clamp(f.t / f.dur, 0, 1);
        const v = f.out ? (u < 0.5 ? u * 2 : 2 - u * 2) : 1 - u, e = easeInOut(v);
        px = lerp(x, f.x0, e); py = lerp(py, f.y0, e) - 40 * Math.sin(Math.PI * e);
      } else if (it.slide) { const u = easeOut(clamp(it.slide.t / it.slide.dur, 0, 1)); px = lerp(it.slide.x0, x, u); py = lerp(it.slide.y0, py, u) - 30 * Math.sin(Math.PI * u); }
      c.save(); c.translate(px, py); c.rotate(Math.sin(t * 40) * 0.12 * it.wob); const ps = easeBack(clamp(it.pop, 0, 1)); c.scale(ps, ps);
      drawItem(c, it, 0, 0, 1.25);
      c.restore();
      if (it.returned && !it.fly) { c.beginPath(); c.arc(x - 32, SPOT_Y - 58, 11, 0, 6.2832); ink(c, '#E0483B', 2); seg(c, x - 37, SPOT_Y - 63, x - 27, SPOT_Y - 53, 3, '#fff'); seg(c, x - 27, SPOT_Y - 63, x - 37, SPOT_Y - 53, 3, '#fff'); }
      if (sel && !it.fly) { const b = Math.sin(t * 7) * 4; c.beginPath(); c.moveTo(x - 10, SPOT_Y - 104 + b); c.lineTo(x + 10, SPOT_Y - 104 + b); c.lineTo(x, SPOT_Y - 92 + b); c.closePath(); ink(c, '#FFC23A', 2); }
    }
    // front row
    if (on.karkade && !away('karkade')) { glowAt(c, G, 'karkade', ST.karkade.x, ST.karkade.y - 2, 50); stn(c, 'karkade', ST.karkade.x, ST.karkade.y, P.karkade); }
    if (on.fryer) drawFryer(c, G);
    const hov = G.drag && G.drag.hover && G.drag.hover.basin;
    if (hov || (G.sel >= 0 && G.spots[G.sel] && G.spots[G.sel].returned)) { const a = hov ? 0.8 : 0.35 + 0.25 * Math.sin(t * 6); c.fillStyle = 'rgba(120,190,255,' + a.toFixed(3) + ')'; ell(c, ST.basin.x, ST.basin.y - 34, 74, 28); c.fill(); }
    glowAt(c, G, 'basin', ST.basin.x, ST.basin.y - 4, 60); stn(c, 'basin', ST.basin.x, ST.basin.y, P.basin, hov ? 1.08 : 1);
    stn(c, 'box', BOX.x, BOX.y, G.box * 0.8, 1 + G.box * 0.1);
  }
  function drawFryer(c, G) {
    const f = G.fryer, t = G.anim, x = ST.fryer.x, y = ST.fryer.y, sh = f.shake > 0 ? Math.sin(t * 60) * 3 * f.shake : 0;
    glowAt(c, G, 'fryer', x, y - 4, 64);
    stn(c, 'fryer', x + sh, y, G.press.fryer);
    if (f.st === 'fry' || f.st === 'ready' || f.st === 'burnt') {
      const col = f.st === 'fry' ? '#F2D28A' : f.st === 'ready' ? '#D98E2A' : '#4A2E1A';
      for (let i = 0; i < 6; i++) { const bx = x + sh - 34 + i * 14, by = y - 60 + (i % 2) * 5 + (f.st === 'fry' ? Math.sin(t * 9 + i) * 1.6 : 0); c.beginPath(); c.arc(bx, by, 6.5, 0, 6.2832); ink(c, col, 1.6); }
      if (f.st === 'fry') { c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 4; i++) { const u = (t * 2 + i * 0.27) % 1; c.beginPath(); c.arc(x - 40 + i * 26, y - 58 - u * 4, 2 * (1 - u) + 0.5, 0, 6.2832); c.fill(); } ring(c, x, 590, 15, f.t / G.fryTime, '#E2A03A'); }
      if (f.st === 'ready') { ring(c, x, 590, 15, f.t / 9, f.t > 6 ? '#E0483B' : '#F2C230'); for (let i = 0; i < f.n; i++) drawPlate(c, x - 18 + i * 18, 622, 0.36, false); }
      if (f.st === 'burnt') { const a = 0.6 + 0.4 * Math.sin(t * 8); c.globalAlpha = a; text(c, '!', x, 584, 30, '#FF5A2A'); c.globalAlpha = 1; }
    }
  }
  function drawSun(c, G) {
    const f = G.phase === 'shop' ? 0 : clamp(G.t / G.D.dur, 0, 1);
    const q = (a, b, d, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * d;
    c.fillStyle = 'rgba(255,255,255,.8)';
    for (let i = Math.ceil(f * 16); i <= 16; i++) { const u = i / 16; c.beginPath(); c.arc(q(600, 820, 1013, u), q(156, 24, 40, u), 2.8, 0, 6.2832); c.fill(); }
    const x = q(600, 820, 1013, f), y = q(156, 24, 40, f), late = f > 0.85 && G.phase === 'day' ? 1 + Math.sin(G.anim * 8) * 0.06 : 1;
    c.save(); c.translate(x, y); c.rotate(G.anim * 0.3);
    c.fillStyle = '#FFC93A'; for (let i = 0; i < 10; i++) { c.rotate(Math.PI / 5); c.beginPath(); c.moveTo(-5, -30 * late); c.lineTo(0, -42 * late); c.lineTo(5, -30 * late); c.fill(); }
    c.restore();
    if (!art(c, 'tea_sun', x, y + 28, 60)) blit(c, spr('sun'), x, y, late);
  }
  function moodOf(cu) {
    if (cu.emT > 0 && cu.em === 'happy') return 3;
    if (cu.emT > 0 && (cu.em === 'wrong' || cu.em === 'angry')) return 2;
    if (cu.angry) return 2;
    if (cu.st !== 'sit') return 0;
    const f = cu.pat / cu.patMax; return f > 0.6 ? 0 : f > 0.3 ? 1 : 2;
  }
  function heart(c, x, y, s) { c.beginPath(); c.moveTo(x, y + 6 * s); c.bezierCurveTo(x - 12 * s, y - 2 * s, x - 6 * s, y - 11 * s, x, y - 4 * s); c.bezierCurveTo(x + 6 * s, y - 11 * s, x + 12 * s, y - 2 * s, x, y + 6 * s); ink(c, '#E8504A', 1.6); }
  function drawCust(c, G, cu) {
    const t = G.anim, walk = cu.st === 'in' || cu.st === 'out', mood = moodOf(cu);
    const look = G.drag ? clamp((G.drag.gx - cu.x) / 160, -1, 1) : walk ? cu.dir : cu.st === 'sit' ? -0.6 : 0;
    const sip = cu.st === 'drink' ? Math.sin(Math.min(1, cu.t / 1.1) * Math.PI) : 0;
    const shake = cu.poke > 0 ? Math.sin(t * 50) * 3 * cu.poke : 0;
    const kid = cu.pal.kid;
    const ko = { walk, ph: cu.ph * 1.2 + 1, dir: cu.dir, mood, t: t + 0.4, look, sip: cu.st === 'drink' ? sip : 0, hold: cu.hold[1] };
    if (kid && walk) drawPerson(c, kid, cu.x - cu.dir * 42, FLOOR_Y + 3, 1, ko);
    drawPerson(c, cu.pal, cu.x + shake, FLOOR_Y, cu.stand, { walk, ph: cu.ph, dir: cu.dir, mood, t, look, sip, hold: cu.hold[0] });
    if (kid && !walk) drawPerson(c, kid, cu.x + 46, FLOOR_Y + 2, 1, ko);
    if (cu.emT > 0 && cu.em) {
      const u = 1 - cu.emT / (cu.em === 'happy' ? 1.8 : cu.em === 'angry' ? 2.2 : 1.3), ex = cu.x + (kid ? 22 : 0) + 30, ey = 262 - u * 26;
      c.globalAlpha = clamp(cu.emT * 2, 0, 1);
      if (cu.em === 'happy') { heart(c, ex, ey, 1.1); heart(c, ex - 56, ey + 12 - u * 10, 0.8); }
      else if (cu.em === 'yum') { starPath(c, ex, ey, 10); ink(c, '#FFE07A', 1.6); }
      else if (cu.em === 'wrong') { c.beginPath(); c.arc(ex, ey, 13, 0, 6.2832); ink(c, '#FFF8EA', 2); seg(c, ex - 5, ey - 5, ex + 5, ey + 5, 3, '#E0483B'); seg(c, ex + 5, ey - 5, ex - 5, ey + 5, 3, '#E0483B'); }
      else if (cu.em === 'angry') { c.beginPath(); c.arc(ex, ey, 12, 0, 6.2832); c.arc(ex + 12, ey + 4, 9, 0, 6.2832); c.arc(ex - 11, ey + 4, 8, 0, 6.2832); ink(c, '#5A5560', 2); c.strokeStyle = '#FFD45E'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(ex - 6, ey - 2); c.lineTo(ex, ey + 4); c.lineTo(ex + 2, ey - 3); c.lineTo(ex + 8, ey + 3); c.stroke(); }
      c.globalAlpha = 1;
    }
  }
  function face(c, x, y, f, mood) {
    c.beginPath(); c.arc(x, y, 19, 0, 6.2832); ink(c, '#FFFDF6', 2);
    c.beginPath(); c.arc(x, y, 15.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); c.strokeStyle = ['#5DBB4A', '#F2B230', '#E0483B'][mood]; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(x, y, 10.5, 0, 6.2832); ink(c, ['#A6DD76', '#F6CE4A', '#F27E52'][mood], 1.8);
    c.fillStyle = INK; c.beginPath(); c.arc(x - 3.8, y - 2, 1.6, 0, 6.2832); c.arc(x + 3.8, y - 2, 1.6, 0, 6.2832); c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath();
    if (mood === 0) c.arc(x, y + 1, 4.2, 0.2 * Math.PI, 0.8 * Math.PI); else if (mood === 1) { c.moveTo(x - 3.5, y + 4); c.lineTo(x + 3.5, y + 4); } else c.arc(x, y + 7.5, 4, 1.25 * Math.PI, 1.75 * Math.PI);
    c.stroke();
  }
  function drawBubble(c, G, cu) {
    const n = cu.order.length, w = n > 1 ? 178 : 108, h = 98, x = cu.x + (cu.pal.kid ? 22 : 0), by = 282;
    const f = clamp(cu.pat / cu.patMax, 0, 1), mood = f > 0.6 ? 0 : f > 0.3 ? 1 : 2;
    const hov = G.drag && G.drag.hover && G.drag.hover.c === cu, it = G.drag ? G.spots[G.drag.si] : null;
    const want = hov && it && cu.order.some(l => !l.done && matches(it, l));
    const sc = easeBack(clamp(cu.bub, 0, 1)) * (1 + cu.poke * 0.12 + (hov ? 0.06 : 0)), shake = mood === 2 ? Math.sin(G.anim * 26) * 1.5 : 0;
    c.save(); c.translate(x + shake, by); c.scale(sc, sc);
    c.fillStyle = 'rgba(43,26,18,.18)'; rr(c, -w / 2 + 3, -h + 5, w, h, 22); c.fill();
    rr(c, -w / 2, -h, w, h, 22); c.fillStyle = '#FFFDF6'; c.fill();
    c.beginPath(); c.moveTo(-12, -2); c.lineTo(0, 13); c.lineTo(12, -2); c.closePath(); c.fill();
    const edge = hov ? (want ? '#3FAE4A' : '#E2B33C') : mood === 2 ? '#C8342A' : INK;
    rr(c, -w / 2, -h, w, h, 22); c.lineWidth = hov ? 5 : 3; c.strokeStyle = edge; c.stroke();
    c.fillStyle = '#FFFDF6'; c.fillRect(-11, -4, 22, 5);
    c.beginPath(); c.moveTo(-12, -0.5); c.lineTo(0, 13); c.lineTo(12, -0.5); c.stroke();
    for (let i = 0; i < n; i++) {
      const L = cu.order[i], lx = n > 1 ? (i ? 44 : -44) : -6;
      if (L.done) c.globalAlpha = 0.35;
      drawItem(c, lineIcon(L), lx, -38, 0.95, true); cubes(c, L.sugar, lx, -15, 1.05);
      c.globalAlpha = 1;
      if (L.done) { c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(lx - 12, -52); c.lineTo(lx - 2, -40); c.lineTo(lx + 16, -64); c.stroke(); c.strokeStyle = '#4CB848'; c.lineWidth = 4; c.stroke(); }
    }
    if (n > 1) text(c, '+', 0, -50, 26, '#7A5A2A', 'center', 0);
    face(c, w / 2 - 6, -h + 4, f, mood);
    c.restore();
  }
  function drawHand(c, x, y, press) { // a white glove pointing down at (x, y)
    c.save(); c.translate(x, y - press * 8); c.rotate(-0.35);
    rr(c, -6, -42, 12, 36, 6); ink(c, '#FFFFFF', 2.4);
    rr(c, -16, -70, 36, 34, 13); ink(c, '#FFFFFF', 2.4);
    c.beginPath(); c.ellipse(-16, -50, 6, 11, -0.5, 0, 6.2832); ink(c, '#FFFFFF', 2.2);
    c.fillStyle = '#FFFFFF'; c.fillRect(-4, -42, 8, 6);
    c.restore();
  }
  function label(c, s, x, y) {
    c.font = 'bold 24px ' + FONT; const w = c.measureText(s).width + 30; x = clamp(x, w / 2 + 8, BW - w / 2 - 8);
    rr(c, x - w / 2, y - 21, w, 42, 18); ink(c, 'rgba(255,253,244,.96)', 3); text(c, s, x, y + 1, 24, '#13294B', 'center', 0);
  }
  function drawGuide(c, G) {
    const g = G.gnow; if (!g || G.phase !== 'day') return;
    const t = G.anim;
    let x, y;
    if (g.drag != null) {
      const u = (t % 1.5) / 1.1, k = easeInOut(clamp(u, 0, 1)), sx = SPOT_X[g.drag], sy = SPOT_Y - 40;
      const tx = g.to === 'basin' ? ST.basin.x : g.to.x + (g.to.pal.kid ? 22 : 0), ty = g.to === 'basin' ? ST.basin.y - 50 : 340;
      x = lerp(sx, tx, k); y = lerp(sy, ty, k) - 60 * Math.sin(Math.PI * k);
      c.globalAlpha = 0.55; const it = G.spots[g.drag]; if (it) drawItem(c, it, x, y - 6, 1.1, true); c.globalAlpha = 1;
      drawHand(c, x + 6, y + 12, 0);
      label(c, S.t(g.key), (sx + tx) / 2, 470);
      return;
    }
    if (g.at) { const h = ST[g.at].hit; x = h[0] + h[2] / 2; y = h[1] + h[3] * 0.42; } else { x = SPOT_X[g.spot]; y = SPOT_Y - 44; }
    if (!g.wait) drawHand(c, x + 4, y, Math.max(0, Math.sin(t * 6)));
    label(c, S.t(g.key), x, y - (g.wait ? 50 : 104));
  }
  function drawPours(c, G) {
    for (const p of G.pours) {
      const u = clamp(p.t / p.dur, 0, 1);
      if (p.v === 'spoon' || p.v === 'scoop') {
        const k = u < 0.4 ? easeOut(u / 0.4) : u < 0.65 ? 1 : 1 - easeInOut((u - 0.65) / 0.35), from = ST[p.v === 'scoop' ? 'scoop' : 'sugar'];
        const x = lerp(from.x, SPOT_X[p.si] + 8, k), y = lerp(from.y - 64, SPOT_Y - 92, k), a = u > 0.38 && u < 0.7 ? 1.2 : 0.2;
        c.save(); c.translate(x, y); c.rotate(a * k);
        seg(c, 0, 0, 30, -14, 7, INK); seg(c, 0, 0, 30, -14, 3.5, p.v === 'scoop' ? '#B08A2A' : '#C9CED3');
        ell(c, -6, 2, p.v === 'scoop' ? 13 : 9, p.v === 'scoop' ? 8 : 6); ink(c, p.v === 'scoop' ? '#D9A93A' : '#D6DBDF', 2);
        if (u < 0.45) { ell(c, -6, -1, p.v === 'scoop' ? 9 : 6, 3.5); c.fillStyle = '#fff'; c.fill(); }
        c.restore();
        continue;
      }
      const V = VES[p.v], pos = vesselPos(G, p);
      if (pos[3] && u > 0.3 && u < 0.7) {
        const ca = Math.cos(pos[2]), sa = Math.sin(pos[2]), tx = pos[0] + V.tip[0] * ca - V.tip[1] * sa, ty = pos[1] + V.tip[0] * sa + V.tip[1] * ca, m = mouthOf(G, p);
        const grow = clamp((u - 0.3) / 0.08, 0, 1), shrink = clamp((0.7 - u) / 0.08, 0, 1), y1 = lerp(ty, m[1], grow), y0 = lerp(m[1], ty, shrink);
        c.strokeStyle = INK; c.lineWidth = V.w + 3; c.beginPath(); c.moveTo(tx, y0); c.quadraticCurveTo(tx + 6, (y0 + y1) / 2, m[0], y1); c.stroke();
        c.strokeStyle = V.col; c.lineWidth = V.w; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(tx - 1, y0); c.quadraticCurveTo(tx + 4, (y0 + y1) / 2, m[0] - 1, y1); c.stroke();
      }
      c.save(); c.translate(pos[0], pos[1]); c.rotate(pos[2]);
      if (p.v === 'koz') { rr(c, -9, -10, 18, 20, 4); ink(c, '#C9CED3', 2.2); c.beginPath(); c.arc(11, 0, 6, -1.4, 1.4); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke(); }
      else if (p.v === 'kettle') { c.scale(kettleSc(G), kettleSc(G)); stn(c, 'kettle', 0, V.rc, 0); }
      else stn(c, p.v, 0, V.rc, 0);
      c.restore();
    }
  }
  function drawFx(c, G) {
    for (const p of G.fx) {
      const a = 1 - p.t / p.life;
      if (p.k === 'steam' || p.k === 'smoke' || p.k === 'dust') {
        const r = p.r * (1 + p.t / p.life * 1.8);
        c.fillStyle = p.k === 'steam' ? 'rgba(255,255,255,' + (a * 0.6).toFixed(3) + ')' : p.k === 'dust' ? 'rgba(200,160,110,' + (a * 0.5).toFixed(3) + ')' : p.col + (a * 0.55).toFixed(3) + ')';
        c.beginPath(); c.arc(p.x, p.y, r, 0, 6.2832); c.fill();
      } else if (p.k === 'leaf' || p.k === 'ginger') { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); ell(c, 0, 0, p.k === 'leaf' ? 8 : 5, p.k === 'leaf' ? 4.5 : 4); ink(c, p.k === 'leaf' ? '#55A83C' : '#DDB56E', 1.4); c.restore(); }
      else if (p.k === 'note') { c.globalAlpha = a; c.fillStyle = INK; ell(c, p.x, p.y, 4.5, 3.5); c.fill(); seg(c, p.x + 4, p.y, p.x + 4, p.y - 14, 2, INK); seg(c, p.x + 4, p.y - 14, p.x + 10, p.y - 10, 2, INK); c.globalAlpha = 1; }
      else { c.globalAlpha = a; c.fillStyle = p.k === 'grain' ? '#FFFFFF' : p.k === 'spark' ? '#FFB347' : p.col || '#fff'; if (p.k === 'grain') c.fillRect(p.x - 1.5, p.y - 1.5, 3, 3); else { c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.2832); c.fill(); } c.globalAlpha = 1; }
    }
  }
  function draw(c) {
    const G = S.G; if (!G) return;
    const t = G.anim;
    c.direction = S.lang() === 'ar' ? 'rtl' : 'ltr'; c.lineJoin = 'round'; c.lineCap = 'round';
    c.save(); c.beginPath(); c.rect(0, 0, BW, BH); c.clip(); // walkers and the rickshaw enter from outside the board
    c.drawImage(bgFor(G), 0, 0, BW, BH);
    drawSun(c, G);
    if (G.rick.on) { c.save(); c.translate(G.rick.x, (S.IMG.tea_bg ? 424 : 362) + Math.sin(t * 22) * 0.8); if (G.rick.dir < 0) c.scale(-1, 1); if (!art(c, 'tea_rickshaw', 0, 0, 230)) blit(c, spr('rick'), 0, 0); c.restore(); }
    for (const p of G.passers) { c.save(); c.translate(p.x, 376); c.scale(0.8, 0.8); drawPerson(c, p.pal, 0, 0, 1, { walk: true, ph: p.ph, dir: p.dir, mood: 0, t, look: p.dir }); c.restore(); }
    for (const cu of G.custs) if (cu.st !== 'in' && cu.st !== 'out') drawCust(c, G, cu);
    for (const cu of G.custs) if (cu.st === 'in' || cu.st === 'out') drawCust(c, G, cu);
    for (const cu of G.custs) if (cu.st === 'sit') drawBubble(c, G, cu);
    drawStations(c, G);
    drawPours(c, G);
    for (const f of G.flyers) { const u = easeInOut(clamp(f.t / f.dur, 0, 1)); drawItem(c, f.it, lerp(f.x0, f.x1, u), lerp(f.y0, f.y1, u) - f.lift * 4 * u * (1 - u), lerp(1.2, 0.8, u), true); }
    drawFx(c, G);
    if (G.drag) {
      const d = G.drag, it = G.spots[d.si];
      if (it) { c.fillStyle = 'rgba(43,26,18,.22)'; ell(c, d.x, d.y + 6, 26, 8); c.fill(); drawItem(c, it, d.gx, d.gy + 30, 1.4); }
    }
    for (const q of G.coins) {
      if (q.t < 0) continue;
      const u = clamp(q.t / q.dur, 0, 1), x = lerp(q.x0, BOX.x, u), y = lerp(q.y0, BOX.y - 30, u) - 170 * Math.sin(Math.PI * u) * (1 - u * 0.4);
      c.save(); c.translate(x, y); c.scale(Math.max(0.15, Math.abs(Math.cos(q.spin + q.t * 12))), 1); blit(c, spr('coin'), 0, 0); c.restore();
    }
    for (const p of G.pops) {
      const u = p.t / p.life, s = p.big ? easeBack(clamp(p.t / 0.25, 0, 1)) : 1;
      c.globalAlpha = clamp((1 - u) * 2.2, 0, 1); c.save(); c.translate(p.x, p.y - u * 46); c.scale(s, s); text(c, p.s, 0, 0, p.big ? 34 : 26, p.col); c.restore(); c.globalAlpha = 1;
    }
    drawGuide(c, G);
    if (G.banner) {
      const b = G.banner, u = b.t / b.dur, k = u < 0.15 ? easeBack(u / 0.15) : u > 0.85 ? 1 - (u - 0.85) / 0.15 : 1;
      c.font = 'bold 34px ' + FONT; const w = Math.max(420, c.measureText(b.s).width + 90);
      c.save(); c.translate(640, 132); c.scale(k, Math.max(0.01, k)); c.globalAlpha = clamp(k, 0, 1);
      rr(c, -w / 2, -32, w, 64, 26); c.fillStyle = 'rgba(19,41,75,.94)'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#E2B33C'; c.stroke();
      text(c, b.s, 0, 2, 34, '#FFE07A'); c.restore(); c.globalAlpha = 1;
    }
    if (G.phase === 'shop') drawShop(c, G);
    else if (G.phase === 'sum') { const f = G.done ? 1 - (G.anim - G.doneAt) / 0.4 : 1; if (f > 0) { c.globalAlpha = f; drawSum(c, G); c.globalAlpha = 1; } }
    c.restore();
  }

  /* ------------------------------------------------------------ panels: the morning shop and the noon summary */
  const PIMG = {};
  ['panel', 'pill_gold', 'pill_cream'].forEach(n => { const im = new Image(); im.onload = () => { PIMG[n] = im; }; im.src = 'img/ui/' + n + '.png'; });
  function panel(c, x, y, w, h) {
    const im = PIMG.panel, b = 46;
    if (!im) { rr(c, x, y, w, h, 28); ink(c, '#FFF6E4', 4); return; }
    const sw = im.width * 0.12, sh = im.height * 0.12, iw = im.width, ih = im.height;
    c.drawImage(im, sw, sh, iw - 2 * sw, ih - 2 * sh, x + b, y + b, w - 2 * b, h - 2 * b);
    c.drawImage(im, sw, 0, iw - 2 * sw, sh, x + b, y, w - 2 * b, b); c.drawImage(im, sw, ih - sh, iw - 2 * sw, sh, x + b, y + h - b, w - 2 * b, b);
    c.drawImage(im, 0, sh, sw, ih - 2 * sh, x, y + b, b, h - 2 * b); c.drawImage(im, iw - sw, sh, sw, ih - 2 * sh, x + w - b, y + b, b, h - 2 * b);
    c.drawImage(im, 0, 0, sw, sh, x, y, b, b); c.drawImage(im, iw - sw, 0, sw, sh, x + w - b, y, b, b);
    c.drawImage(im, 0, ih - sh, sw, sh, x, y + h - b, b, b); c.drawImage(im, iw - sw, ih - sh, sw, sh, x + w - b, y + h - b, b, b);
  }
  function pill(c, gold, r, s, size) {
    const im = PIMG[gold ? 'pill_gold' : 'pill_cream'], [x, y, w, h] = r;
    if (im) { const cw = im.width * 0.29, cap = h * cw / im.height; c.drawImage(im, cw, 0, im.width - 2 * cw, im.height, x + cap - 1, y, w - 2 * cap + 2, h); c.drawImage(im, 0, 0, cw, im.height, x, y, cap, h); c.drawImage(im, im.width - cw, 0, cw, im.height, x + w - cap, y, cap, h); }
    else { rr(c, x, y, w, h, h / 2); ink(c, gold ? '#FFD45E' : '#FFF6E4', 3); }
    text(c, s, x + w / 2, y + h / 2 + 1, size || 30, '#13294B', 'center', 0);
  }
  function iconSt(c, k, x, y, box) { const s = spr(k), sc = box / Math.max(s.w, s.h); blit(c, s, x - (s.w / 2 - s.ax) * sc, y - (s.h / 2 - s.ay) * sc, sc); }
  function upIcon(c, id, x, y) {
    if (id === 'scoop' || id === 'kettle') iconSt(c, id, x, y, 74);
    else if (id === 'coals') { iconSt(c, 'kanoon', x, y + 8, 70); c.save(); c.globalAlpha = 0.9; blit(c, spr('glow'), x, y - 4, 0.7); c.restore(); }
    else if (id === 'radio') { c.save(); c.translate(x - 152, y - 280); paintRadio(c); c.restore(); }
    else if (id === 'umbrella') { c.save(); c.translate(x, y + 30); c.scale(0.24, 0.24); c.translate(-1196, -330); paintUmbrella(c); c.restore(); }
    else if (id === 'stools') { blit(c, spr('stool'), x - 22, y + 2, 0.62); blit(c, spr('stool'), x + 22, y + 10, 0.62); }
    else { ell(c, x, y + 22, 32, 10); ink(c, '#D8B36A', 2); drawGlass(c, x - 4, y + 22, 0.9, LIQ.T, 1, 0); c.beginPath(); c.arc(x + 24, y - 16, 13, 0, 6.2832); ink(c, '#FFE07A', 2); text(c, S.num(3), x + 24, y - 15, 18, INK, 'center', 0); }
  }
  const SHOP_BTN = [450, 624, 380, 74], SUM_BTN = [450, 616, 380, 74];
  const showShop = () => shop.bank > 0 || UPS.some(u => shop.own[u.id]);
  function shopCards() {
    const rtl = S.lang() === 'ar', cw = 246, ch = 136, gx = 12, x0 = 640 - (4 * cw + 3 * gx) / 2, y0 = 334;
    const cards = UPS.map((u, i) => { const col = i % 4, row = (i / 4) | 0; return { u, r: [rtl ? x0 + (3 - col) * (cw + gx) : x0 + col * (cw + gx), y0 + row * (ch + 10), cw, ch] }; });
    cards.bank = [rtl ? x0 : x0 + 3 * (cw + gx), y0 + ch + 10, cw, ch];
    return cards;
  }
  const RECIPE = { tut: ['glass', 'kettle', 'sugar'], mint: ['glass', 'kettle', 'mint', 'sugar'], milk: ['glass', 'kettle', 'milk', 'sugar'], coffee: ['cup', 'jabana', 'ginger', 'sugar'], karkade: ['glass', 'karkade', 'sugar'], luq: ['fryer'] };
  const RESULT = { tut: { d: 'T', sugar: 1, ginger: 0 }, mint: { d: 'M', sugar: 2, ginger: 0 }, milk: { d: 'L', sugar: 2, ginger: 0 }, coffee: { d: 'C', sugar: 1, ginger: 1 }, karkade: { d: 'K', sugar: 1, ginger: 0 }, luq: { d: 'Q', sugar: 0, ginger: 0 } };
  function shopTap(G, x, y) {
    if (G.shopT < 0.3) return;
    if (inRect(x, y, SHOP_BTN)) { startDay(G); return; }
    if (!showShop()) return;
    for (const cd of shopCards()) if (inRect(x, y, cd.r)) { buy(G, cd.u); return; }
  }
  function buy(G, u) {
    if (shop.own[u.id]) return false;
    if (shop.bank < u.cost) { G.flash['u_' + u.id] = 0.7; SND.play('bump'); S.toast(S.t('noMoney'), 1100); return false; }
    shop.bank -= u.cost; shop.own[u.id] = true; saveShop(); applyUps(G);
    G.flash['u_' + u.id] = 1.2; SND.play('power'); S.toast(S.t('u_' + u.id) + ' — ' + S.t('bought'), 1200);
    for (let i = 0; i < 16; i++) G.fx.push({ k: 'drop', x: 640 + (Math.random() - 0.5) * 300, y: 380, vx: (Math.random() - 0.5) * 300, vy: -200 - Math.random() * 200, g: 700, t: 0, life: 0.8, r: 3.5, col: '#FFD45E' });
    return true;
  }
  function startDay(G) {
    if (G.phase !== 'shop') return;
    applyUps(G); G.phase = 'day'; G.kettle.heat = 0.55; SND.play('check');
    banner(G, G.D.hot ? S.t('hot') : S.t('day', G.li + 1) + ' — ' + S.t('names')[G.li]);
  }
  function drawShop(c, G) {
    c.fillStyle = 'rgba(20,14,10,.4)'; c.fillRect(0, 0, BW, BH);
    const s = easeBack(clamp(G.shopT / 0.35, 0, 1)), rtl = S.lang() === 'ar', full = showShop(), nw = G.D.nw, t = G.anim;
    c.save(); c.translate(640, 400); c.scale(s, s); c.translate(-640, -400);
    panel(c, 92, 100, 1096, 618);
    text(c, S.t('day', G.li + 1) + ' — ' + S.t('names')[G.li], 640, 158, 40, '#13294B', 'center', 0);
    // what is new today (or a tip), and today's goals
    const ax = rtl ? 862 : 418, gx0 = rtl ? 418 : 862, ty = full ? 214 : 236;
    rr(c, ax - 224, ty - 34, 448, 140, 18); c.fillStyle = 'rgba(255,248,232,.85)'; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(43,26,18,.35)'; c.stroke();
    rr(c, gx0 - 224, ty - 34, 448, 140, 18); c.fill(); c.stroke();
    if (nw && RECIPE[nw]) {
      text(c, S.t('newToday') + ': ' + S.t('n_' + nw), ax, ty - 8, 26, '#A8432A', 'center', 0);
      const R = RECIPE[nw], n = R.length, step = 66, x0 = ax - ((n + 1) * step + 20) / 2 + step / 2;
      const order = rtl ? R.slice().reverse() : R;
      order.forEach((k, i) => { const x = x0 + i * step; iconSt(c, k, x, ty + 58, 60); if (k === 'ginger') text(c, S.t('optional'), x, ty + 96, 15, '#7A5A2A', 'center', 0); if (i < n - 1) text(c, '+', x + step / 2, ty + 58, 26, '#7A5A2A', 'center', 0); });
      const rx = rtl ? x0 - step + 4 : x0 + n * step - 4, eqx = rtl ? x0 - step / 2 - 6 : x0 + n * step - step / 2 + 6;
      text(c, '=', eqx + (rtl ? 6 : -6), ty + 58, 28, '#7A5A2A', 'center', 0);
      drawItem(c, lineIcon(RESULT[nw]), rx + (rtl ? -14 : 14), ty + 82, 1);
    } else {
      const s2 = nw ? S.t('n_' + nw) : S.t('tip' + (G.li % 5));
      text(c, nw ? S.t('newToday') : S.t('tipLabel'), ax, ty - 6, 26, '#A8432A', 'center', 0);
      const z = fit(c, s2, 410, 28); text(c, s2, ax, ty + 48, z, '#13294B', 'center', 0);
    }
    text(c, S.t('goals'), gx0, ty - 8, 26, '#A8432A', 'center', 0);
    for (let i = 0; i < 3; i++) {
      const x = gx0 + (rtl ? 1 - i : i - 1) * 132;
      for (let j = 0; j <= i; j++) { starPath(c, x + (j - i / 2) * 26, ty + 40, 13); ink(c, '#F2C230', 2); }
      blit(c, spr('coin'), x - 34, ty + 80, 0.9); text(c, S.num(G.goal[i]), x + 8, ty + 81, 30, '#13294B', 'center', 0);
    }
    if (full) {
      const cards = shopCards();
      for (const cd of cards) {
        const [x, y, w, h] = cd.r, u = cd.u, own = !!shop.own[u.id], can = !own && shop.bank >= u.cost, fl = G.flash['u_' + u.id] || 0;
        rr(c, x, y, w, h, 16); c.fillStyle = own ? '#E3F1CF' : can ? '#FFF9EC' : '#EFE3CC'; c.fill(); c.lineWidth = can ? 3.5 : 2.5; c.strokeStyle = fl > 0 ? (own ? '#3FAE4A' : '#E0483B') : INK; c.stroke();
        const ix = rtl ? x + w - 46 : x + 46, tx = rtl ? x + w - 90 : x + 90, al = rtl ? 'right' : 'left';
        c.globalAlpha = own || can ? 1 : 0.6; upIcon(c, u.id, ix, y + 58); c.globalAlpha = 1;
        const nm = S.t('u_' + u.id), ef = S.t('e_' + u.id);
        text(c, nm, tx, y + 36, fit(c, nm, w - 100, 24), '#13294B', al, 0);
        text(c, ef, tx, y + 70, fit(c, ef, w - 100, 21), '#6B4A2C', al, 0);
        if (own) text(c, '✓ ' + S.t('owned'), x + w / 2, y + h - 24, 24, '#2E8B3A', 'center', 0);
        else { const pr = [x + w / 2 - 64, y + h - 46, 128, 38]; rr(c, pr[0], pr[1], pr[2], pr[3], 19); ink(c, can ? '#FFD45E' : '#E6D8BE', 2.2); blit(c, spr('coin'), pr[0] + 26, pr[1] + 19, 0.85); text(c, S.num(u.cost), pr[0] + 76, pr[1] + 20, 24, can ? '#13294B' : '#8A7A66', 'center', 0); }
      }
      const b = cards.bank;
      rr(c, b[0], b[1], b[2], b[3], 16); c.fillStyle = '#FFF1C9'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#C99528'; c.stroke();
      text(c, S.t('bank'), b[0] + b[2] / 2, b[1] + 22, 22, '#6B4A2C', 'center', 0);
      blit(c, spr('box'), b[0] + b[2] / 2, b[1] + 84, 0.9);
      text(c, S.num(shop.bank), b[0] + b[2] / 2, b[1] + 110, 32, '#13294B', 'center', 0);
    } else {
      const s3 = S.t('introLine'), z = fit(c, s3, 960, 32);
      text(c, s3, 640, 440, z, '#13294B', 'center', 0);
      text(c, S.t('shopHint'), 640, 500, 22, '#8A6A4A', 'center', 0);
      drawItem(c, lineIcon(RESULT.tut), 520, 580, 1.1); drawItem(c, lineIcon({ d: 'T', sugar: 2, ginger: 0 }), 760, 580, 1.1);
    }
    const pulse = 1 + Math.sin(t * 4) * 0.02;
    c.save(); c.translate(640, SHOP_BTN[1] + SHOP_BTN[3] / 2); c.scale(pulse, pulse); c.translate(-640, -(SHOP_BTN[1] + SHOP_BTN[3] / 2)); pill(c, true, SHOP_BTN, S.t('start'), 32); c.restore();
    c.restore();
  }
  function drawSum(c, G) {
    c.fillStyle = 'rgba(20,14,10,.42)'; c.fillRect(0, 0, BW, BH);
    const s = easeBack(clamp(G.sumT / 0.35, 0, 1)), rtl = S.lang() === 'ar';
    c.save(); c.translate(640, 400); c.scale(s, s); c.translate(-640, -400);
    panel(c, 250, 92, 780, 620);
    text(c, G.why === 'hearts' ? S.t('sumLost') : S.t('sumTitle'), 640, 150, 40, '#13294B', 'center', 0);
    for (let i = 0; i < 3; i++) {
      const got = i < G.stars, k = got ? easeBack(clamp((G.sumT - 1.25 - i * 0.32) / 0.3, 0, 1)) : 1, x = 640 + (i - 1) * 86;
      starPath(c, x, 222, 34); ink(c, 'rgba(43,26,18,.12)', 2.5);
      if (got && k > 0) { starPath(c, x, 222, 34 * k); ink(c, '#F2C230', 3); }
    }
    const f = clamp((G.sumT - 0.3) / 0.9, 0, 1), rows = [[S.t('served'), G.served], [S.t('tips'), G.tips], [S.t('bestCombo'), G.best], [S.t('earned'), G.money]];
    const lx = rtl ? 920 : 360, vx = rtl ? 360 : 920;
    rows.forEach((r, i) => {
      const y = 296 + i * 58, big = i === 3;
      if (big) { rr(c, 330, y - 26, 620, 52, 18); c.fillStyle = 'rgba(255,214,94,.35)'; c.fill(); }
      text(c, r[0], lx, y, big ? 30 : 26, '#13294B', rtl ? 'right' : 'left', 0);
      text(c, S.num(Math.round(r[1] * f)), vx, y, big ? 34 : 28, big ? '#A8432A' : '#13294B', rtl ? 'left' : 'right', 0);
      if (i === 1 || i === 3) blit(c, spr('coin'), vx + (rtl ? -24 : 24), y, 0.9);
    });
    text(c, S.t('toBank') + ': ' + S.num(shop.bank), 640, 548, 24, '#6B4A2C', 'center', 0);
    if (G.sumT > 0.5) pill(c, true, SUM_BTN, S.t('cont'), 32);
    c.restore();
  }

  /* ------------------------------------------------------------ shell */
  S = MINI({
    id: 'tea', TXT, levels: LEVELS, keys: [2, 0, 5, 7], edge: '#6B4424',
    start, update, draw,
    hud: G => ({ score: Math.round(G.moneyVis), lives: G.hearts, prog: G.goal ? Math.min(1, G.moneyVis / G.goal[2]) : 0, extra: comboMult(G.combo) > 1 ? '×' + fmtMult(comboMult(G.combo)) : '' }),
    resize: sc => { K = clamp(sc, 0.5, 2.5); bgKey = ''; }
  });
  S.loadImgs(['tea_bg', 'tea_lady', 'tea_zir', 'tea_kanoon', 'tea_kettle', 'tea_jabana', 'tea_dish', 'tea_tray', 'tea_cups', 'tea_sugar', 'tea_scoop', 'tea_mint', 'tea_milk', 'tea_ginger',
    'tea_karkade', 'tea_fryer', 'tea_basin', 'tea_box', 'tea_stool', 'tea_umbrella', 'tea_radio', 'tea_rickshaw', 'tea_sun',
    ...['s', 'w', 'h', 'm', 'd', 'f'].map(k => 'tea_c_' + k), ...['s', 'w', 'h', 'm', 'd', 'f'].map(k => 'tea_c_' + k + '_sit'), 'tea_c_kid'], () => { bgKey = ''; });
  S.boot();
  /** Test hook: state, geometry and the same entry points the pointer uses (board coordinates). */
  window.__tea = {
    S, get G() { return S.G; }, LEVELS, DAYS, GOALS, UPS, ST, SPOT_X, SPOT_Y, SEAT_X, SPOT_HIT,
    step: dt => S.step(dt),
    tap: (x, y) => { const G = S.G; ptr = { id: -1, x, y, si: down(G, x, y) }; ptr = null; if (G.drag) up(G); },
    drag: (x0, y0, x1, y1) => { const G = S.G; ptr = { id: -1, x: x0, y: y0, si: down(G, x0, y0) }; for (let i = 1; i <= 6; i++) move(G, lerp(x0, x1, i / 6), lerp(y0, y1, i / 6)); ptr = null; up(G); },
    plan: () => plan(S.G), act: n => act(S.G, n), serve: (si, c) => serve(S.G, si, c, null), matches, canBecome, openLines: () => openLines(S.G),
    startDay: () => startDay(S.G), buy: id => buy(S.G, UPS.find(u => u.id === id)), finish: () => finish(S.G),
    perf: n => { const c = document.getElementById('board').getContext('2d'), t0 = performance.now(); for (let i = 0; i < (n || 30); i++) draw(c); return (performance.now() - t0) / (n || 30); },
    shop: () => shop, setShop: o => { shop = { bank: o.bank || 0, own: Object.assign({}, o.own || {}) }; saveShop(); }
  };
})();
