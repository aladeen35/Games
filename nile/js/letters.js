/* The Letter Tree (شجرة الحروف) — an educational word-catching game in the world of Nile Adventure.
   Arabic letters ripen as nabq fruits on a big sidr tree and fall; the fennec catches them in its woven
   basket in the right order to spell the word of the picture on the sign. Look-alike letters (ب ت ث ن ي,
   ج ح خ, د ذ, ر ز ...) fall as distractors; a wrong catch costs one of three leaves. Board space 1280x720. */
(function () {
  'use strict';
  const TXT = {
    ar: {
      title: 'شجرة الحروف', subtitle: 'نبق السدرة', win: 'أحسنت! اكتملت الكلمات',
      story: 'نضج نبق السدرة الكبيرة، وعلى كل نبقة حرف! ساعد الفنك على التقاط الحروف بالترتيب في قفّته ليكتب كلمة الصورة، واجمع الكلمات في ألبومك.',
      how1: 'اسحب إصبعك يمينًا ويسارًا في أي مكان على الشاشة ليتحرك الفنك بقفّته، أو استخدم الأسهم.',
      how2: 'انظر إلى الصورة والكلمة في اللوحة، والتقط الحرف التالي الذي تحتاجه. الكلمة تُكتب من اليمين إلى اليسار.',
      how3: 'انتبه للحروف المتشابهة ونقاطها: ب ت ث ن ي، ج ح خ، د ذ، ر ز، س ش… الحرف الخطأ يُسقط ورقة من أوراقك الثلاث.',
      how4: 'إن فاتك الحرف المطلوب فلا بأس، سيعود قريبًا. أكمل كلمات المرحلة لتربح، وكل كلمة تدخل ألبومك.',
      names: ['في البيت', 'مائدتنا', 'حيوانات', 'الطبيعة', 'أكلنا', 'المزرعة', 'غرفتي', 'حديقة وسماء', 'مطبخ أمي', 'حيوانات وطيور',
        'أدوات البيت', 'على النيل', 'رياح الصحراء', 'ملابسنا', 'حيوانات البرية', 'الطقس', 'مدن الشرق', 'مدن النيل', 'كردفان ودارفور', 'الرحلة الكبرى'],
      oops: 'أوه!', praise: ['أحسنت!', 'رائع!', 'ممتاز!', 'عظيم!'], perfect: 'بلا أخطاء!',
      dragHint: 'اسحب إصبعك يمينًا ويسارًا في أي مكان', catchHint: 'التقط حرف «{c}»',
      albumNew: 'كلمة جديدة في الألبوم!', album: 'ألبوم الكلمات', albumBtn: 'ألبوم الكلمات', newTag: 'جديدة',
      cats: { food: 'أطعمة', animal: 'حيوانات', nature: 'طبيعة', home: 'البيت', place: 'مدن' },
      overMsg: 'لا بأس! انظر إلى نقاط الحروف جيدًا، وستنجح في المرة القادمة', wind: 'انتبه للرياح!', levelWords: 'كلمات المرحلة'
    },
    en: {
      title: 'The Letter Tree', subtitle: 'Fruits of the Sidr', win: 'Well done! Words complete',
      story: 'The big sidr tree is full of ripe nabq fruits, and each one carries a letter! Help the fennec catch the letters in order in its basket to spell the picture\'s word, and collect the words in your album.',
      how1: 'Drag left and right anywhere on the screen to move the fennec and its basket, or use the arrow keys.',
      how2: 'Look at the picture and the word on the sign, then catch the next letter it needs. Arabic is written from right to left.',
      how3: 'Watch out for look-alike letters and their dots: ب ت ث ن ي, ج ح خ, د ذ, ر ز, س ش… A wrong letter costs one of your three leaves.',
      how4: 'Missed the letter you need? No problem, it comes back soon. Finish the level\'s words to win; every word goes into your album.',
      names: ['At Home', 'Our Table', 'Animals', 'Nature', 'Our Food', 'The Farm', 'My Room', 'Garden & Sky', 'Mum\'s Kitchen', 'Animals & Birds',
        'Home Things', 'On the Nile', 'Desert Winds', 'Our Clothes', 'Wild Animals', 'Weather', 'Eastern Cities', 'Nile Cities', 'Kordofan & Darfur', 'The Grand Journey'],
      oops: 'Oops!', praise: ['Well done!', 'Great!', 'Excellent!', 'Super!'], perfect: 'No mistakes!',
      dragHint: 'Drag left and right anywhere', catchHint: 'Catch the letter «{c}»',
      albumNew: 'New word in the album!', album: 'Word album', albumBtn: 'Word album', newTag: 'new',
      cats: { food: 'Food', animal: 'Animals', nature: 'Nature', home: 'Home', place: 'Cities' },
      overMsg: 'No worries! Look closely at the dots of the letters, you\'ll get it next time.', wind: 'Mind the wind!', levelWords: 'Words of this level'
    }
  };

  /* -------------------------------------------------------------- words */
  // [word, art id, English meaning, album category]; vowel-free standard spelling, checked letter by letter
  const WL = [
    ['دار', 'dar', 'house', 'home'], ['باب', 'bab', 'door', 'home'], ['كوب', 'kob', 'cup', 'home'],
    ['فول', 'ful', 'fava beans', 'food'], ['بلح', 'balah', 'dates', 'food'], ['شاي', 'shay', 'tea', 'food'],
    ['جمل', 'jamal', 'camel', 'animal'], ['فنك', 'fanak', 'fennec', 'animal'], ['سمك', 'samak', 'fish', 'animal'],
    ['نيل', 'nil', 'the Nile', 'nature'], ['شمس', 'shams', 'sun', 'nature'], ['قمر', 'qamar', 'moon', 'nature'], ['ورد', 'ward', 'roses', 'nature'],
    ['بطيخ', 'battikh', 'watermelon', 'food'], ['جبنة', 'jibna', 'cheese', 'food'], ['بيضة', 'bayda', 'egg', 'food'], ['كسرة', 'kisra', 'kisra bread', 'food'],
    ['حمار', 'himar', 'donkey', 'animal'], ['بقرة', 'baqara', 'cow', 'animal'], ['خروف', 'kharuf', 'sheep', 'animal'], ['حصان', 'hisan', 'horse', 'animal'],
    ['سرير', 'sarir', 'bed', 'home'], ['كرسي', 'kursi', 'chair', 'home'], ['ساعة', 'saa', 'clock', 'home'], ['شباك', 'shubbak', 'window', 'home'],
    ['نخلة', 'nakhla', 'palm tree', 'nature'], ['زهرة', 'zahra', 'flower', 'nature'], ['نجمة', 'najma', 'star', 'nature'], ['غيمة', 'ghayma', 'cloud', 'nature'],
    ['ليمون', 'laymun', 'lemon', 'food'], ['بامية', 'bamya', 'okra', 'food'], ['عصيدة', 'asida', 'asida porridge', 'food'], ['طماطم', 'tamatim', 'tomatoes', 'food'],
    ['زرافة', 'zarafa', 'giraffe', 'animal'], ['تمساح', 'timsah', 'crocodile', 'animal'], ['نعامة', 'naama', 'ostrich', 'animal'], ['عصفور', 'asfur', 'sparrow', 'animal'],
    ['مفتاح', 'miftah', 'key', 'home'], ['مروحة', 'marwaha', 'fan', 'home'], ['فانوس', 'fanus', 'lantern', 'home'], ['ملعقة', 'milaqa', 'spoon', 'home'],
    ['ساقية', 'saqiya', 'waterwheel', 'home'], ['فلوكة', 'faluka', 'felucca boat', 'home'], ['جزيرة', 'jazira', 'island', 'nature'], ['صنارة', 'sinnara', 'fishing rod', 'home'],
    ['واحة', 'waha', 'oasis', 'nature'], ['خيمة', 'khayma', 'tent', 'home'], ['عقرب', 'aqrab', 'scorpion', 'animal'], ['رمال', 'rimal', 'sand dunes', 'nature'],
    ['عمامة', 'imama', 'turban', 'home'], ['طاقية', 'taqiya', 'cap', 'home'], ['مركوب', 'markub', 'markoob shoes', 'home'], ['جلابية', 'jallabiya', 'jalabiya robe', 'home'],
    ['فيل', 'fil', 'elephant', 'animal'], ['قرد', 'qird', 'monkey', 'animal'], ['ثعلب', 'thalab', 'fox', 'animal'], ['قنفذ', 'qunfudh', 'hedgehog', 'animal'],
    ['مطر', 'matar', 'rain', 'nature'], ['برق', 'barq', 'lightning', 'nature'], ['عاصفة', 'asifa', 'storm', 'nature'], ['قوس قزح', 'rainbow', 'rainbow', 'nature'],
    ['كسلا', 'kassala', 'Kassala', 'place'], ['سواكن', 'suakin', 'Suakin', 'place'], ['أركويت', 'erkowit', 'Erkowit', 'place'], ['القضارف', 'gedaref', 'Gedaref', 'place'],
    ['سنار', 'sennar', 'Sennar', 'place'], ['عطبرة', 'atbara', 'Atbara', 'place'], ['دنقلا', 'dongola', 'Dongola', 'place'], ['الخرطوم', 'khartoum', 'Khartoum', 'place'], ['أم درمان', 'omdurman', 'Omdurman', 'place'],
    ['نيالا', 'nyala', 'Nyala', 'place'], ['الأبيض', 'obeid', 'El Obeid', 'place'], ['كادقلي', 'kadugli', 'Kadugli', 'place'], ['الفاشر', 'fasher', 'El Fasher', 'place'], ['الجنينة', 'geneina', 'El Geneina', 'place'],
    ['مروي', 'meroe', 'Meroe', 'place'], ['طاحونة', 'tahuna', 'mill', 'home'], ['عنقريب', 'angareeb', 'angareeb bed', 'home'], ['الدمازين', 'damazin', 'Ed Damazin', 'place'], ['فرس النهر', 'hippo', 'hippo', 'animal']
  ];
  const WORDS = {};
  WL.forEach(([w, id, en, cat], i) => {
    const chars = Array.from(w), letters = [], ci = [];
    chars.forEach((ch, k) => { if (ch !== ' ') { letters.push(ch); ci.push(k); } });
    WORDS[w] = { w, id, en, cat, i, chars, letters, ci };
  });

  /* ------------------------------------------------------------- levels */
  // words, fall speed (units/s), seconds between drops, chance the next drop is the needed letter,
  // number of look-alike letters, fruits on the tree, wind gust strength
  const LV = [
    [['دار', 'باب', 'كوب'], 100, 2.2, 0.55, 1, 5, 0],
    [['فول', 'بلح', 'شاي'], 106, 2.1, 0.52, 2, 6, 0],
    [['جمل', 'فنك', 'سمك'], 112, 2.0, 0.5, 2, 6, 0],
    [['نيل', 'شمس', 'قمر', 'ورد'], 118, 1.9, 0.48, 2, 7, 0],
    [['بطيخ', 'جبنة', 'بيضة', 'كسرة'], 124, 1.85, 0.46, 2, 7, 0],
    [['حمار', 'بقرة', 'خروف', 'حصان'], 130, 1.8, 0.45, 3, 7, 0],
    [['سرير', 'كرسي', 'ساعة', 'شباك'], 136, 1.75, 0.44, 3, 7, 0],
    [['نخلة', 'زهرة', 'نجمة', 'غيمة'], 142, 1.7, 0.43, 3, 8, 0],
    [['ليمون', 'بامية', 'عصيدة', 'طماطم'], 146, 1.65, 0.42, 3, 8, 0],
    [['زرافة', 'تمساح', 'نعامة', 'عصفور'], 150, 1.6, 0.41, 4, 8, 0],
    [['مفتاح', 'مروحة', 'فانوس', 'ملعقة'], 154, 1.55, 0.4, 4, 9, 0],
    [['ساقية', 'فلوكة', 'جزيرة', 'صنارة'], 158, 1.5, 0.4, 4, 9, 0],
    [['واحة', 'خيمة', 'عقرب', 'رمال'], 168, 1.45, 0.4, 3, 8, 60],
    [['عمامة', 'طاقية', 'مركوب', 'جلابية'], 174, 1.4, 0.38, 4, 9, 75],
    [['فيل', 'قرد', 'ثعلب', 'قنفذ'], 182, 1.35, 0.38, 4, 9, 85],
    [['مطر', 'برق', 'عاصفة', 'قوس قزح'], 188, 1.3, 0.37, 4, 9, 95],
    [['كسلا', 'سواكن', 'أركويت', 'القضارف'], 184, 1.35, 0.38, 4, 9, 85],
    [['سنار', 'عطبرة', 'دنقلا', 'الخرطوم', 'أم درمان'], 190, 1.3, 0.37, 4, 9, 95],
    [['نيالا', 'الأبيض', 'كادقلي', 'الفاشر', 'الجنينة'], 196, 1.25, 0.36, 4, 9, 100],
    [['مروي', 'طاحونة', 'عنقريب', 'الدمازين', 'فرس النهر'], 202, 1.2, 0.35, 4, 9, 110]
  ];
  // levels 9+ add the second ring of look-alikes; from level 17 the slots no longer show the letters (read the word)
  const LEVELS = LV.map((a, i) => ({ name: i, words: a[0], v: a[1], gap: a[2], p: a[3], nd: a[4], hang: a[5], wind: a[6], t2: i >= 8, ghost: i < 16, mg: i < 4 ? 2 : 3, tut: i === 0 }));

  /* ------------------------------------------------- look-alike letters */
  // tier 1: the letter families of the brief (most similar first); tier 2: further look-alikes for later levels
  const T1 = { 'ب': 'تثني', 'ت': 'ثبني', 'ث': 'تبني', 'ن': 'بتيث', 'ي': 'بنتث', 'ج': 'حخ', 'ح': 'جخ', 'خ': 'حج', 'د': 'ذ', 'ذ': 'د', 'ر': 'ز', 'ز': 'ر',
    'س': 'ش', 'ش': 'س', 'ص': 'ض', 'ض': 'ص', 'ط': 'ظ', 'ظ': 'ط', 'ع': 'غ', 'غ': 'ع', 'ف': 'ق', 'ق': 'ف', 'ه': 'ة', 'ة': 'ه',
    'ا': 'ل', 'أ': 'اإ', 'ل': 'اك', 'ك': 'ل', 'م': 'و', 'و': 'مر' };
  const T2 = { 'د': 'رز', 'ذ': 'زر', 'ر': 'دو', 'ز': 'ذو', 'س': 'ص', 'ش': 'ض', 'ص': 'سط', 'ض': 'شظ', 'ط': 'صك', 'ع': 'ح', 'غ': 'خ', 'ف': 'ن', 'ق': 'ن',
    'ه': 'م', 'ة': 'ت', 'ا': 'كأ', 'ك': 'ط', 'م': 'ه', 'ج': 'ع', 'ح': 'ع', 'خ': 'غ', 'أ': 'ل', 'ل': 'أ' };
  function distractors(need, L) {
    const s = (T1[need] || '') + (L.t2 ? (T2[need] || '') : ''), out = [];
    for (const ch of s) if (ch !== need && out.indexOf(ch) < 0) out.push(ch);
    if (!out.length) out.push(need === 'ب' ? 'ت' : 'ب');
    return out.slice(0, L.nd);
  }
  // letters that never join the letter after them (the partial word ends without a tatweel after these)
  const RJ = 'اأإآدذرزوؤةء';

  /* ------------------------------------------------------------ helpers */
  const TAU = Math.PI * 2, INK = '#2B1A12';
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, k) => a + (b - a) * k;
  const easeOut = k => 1 - Math.pow(1 - k, 3);
  const easeInOut = k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const easeBack = k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); }
  function fs(c, fill, lw) { c.fillStyle = fill; c.fill(); if (lw !== 0) { c.lineWidth = lw || 2.6; c.strokeStyle = INK; c.stroke(); } }
  const PATHS = {};
  const P = d => PATHS[d] || (PATHS[d] = new Path2D(d));
  function pf(c, d, fill, lw) { const p = P(d); c.fillStyle = fill; c.fill(p); if (lw !== 0) { c.lineWidth = lw || 2.6; c.strokeStyle = INK; c.stroke(p); } }
  function ln(c, d, col, lw) { c.strokeStyle = col; c.lineWidth = lw; c.stroke(P(d)); }
  function poly(c, pts, fill, lw) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); fs(c, fill, lw); }
  function sh(c, y, rx) { c.fillStyle = 'rgba(90,50,20,.16)'; ell(c, 0, y, rx, rx * 0.15); c.fill(); }
  function sky(c, a, b) { const g = c.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(-50, -50, 100, 100); }
  function cloud(c, x, y, s, col) { c.fillStyle = col || '#FFFFFF'; for (const [dx, dy, r] of [[-10, 2, 7], [-3, -3, 9], [6, -1, 8], [12, 3, 6], [0, 4, 7]]) { circ(c, x + dx * s, y + dy * s, r * s); c.fill(); } }
  function palm(c, x, y, h, lean) { // a small date palm for scenes
    c.strokeStyle = INK; c.lineWidth = h * 0.12 + 2.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * 0.4, y - h * 0.55, x + lean, y - h); c.stroke();
    c.strokeStyle = '#8C5A2E'; c.lineWidth = h * 0.12; c.stroke();
    const tx = x + lean, ty = y - h;
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.62, L = h * 0.5; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a - 0.35) * L * 0.6, ty + Math.sin(a - 0.35) * L * 0.6 - 4, tx + Math.cos(a) * L, ty + Math.sin(a) * L + L * 0.45); c.quadraticCurveTo(tx + Math.cos(a + 0.3) * L * 0.5, ty + Math.sin(a + 0.3) * L * 0.5, tx, ty); fs(c, i % 2 ? '#3E8E2E' : '#4FA338', 1.4); }
  }
  function hut(c, x, y, s) { // a round tukul hut with a straw cone roof
    rr(c, x - 9 * s, y - 12 * s, 18 * s, 12 * s, 2 * s); fs(c, '#C98A4E', 1.8);
    poly(c, [x - 13 * s, y - 11 * s, x, y - 27 * s, x + 13 * s, y - 11 * s], '#D9B45A', 1.8);
    rr(c, x - 3 * s, y - 8 * s, 6 * s, 8 * s, 2 * s); fs(c, '#5A3420', 0);
  }
  function water(c, y, col) { pf(c, `M-50 ${y} Q-25 ${y - 6} 0 ${y} Q25 ${y + 6} 50 ${y} L50 50 L-50 50 Z`, col || '#3E9AD8', 0); ln(c, `M-40 ${y + 12} Q-30 ${y + 9} -20 ${y + 12} M8 ${y + 18} Q18 ${y + 15} 28 ${y + 18}`, 'rgba(255,255,255,.7)', 2); }

  /* ----------------------------------------------- pictures of the words */
  // each draws into a 100x100 box centred on 0,0 (cream card behind; scenes paint their own sky)
  const PIC = {
    'دار': c => {
      sh(c, 42, 46);
      pf(c, 'M-40 40 L-40 -8 L40 -8 L40 40 Z', '#E9B57E');
      for (let x = -44; x < 44; x += 11) poly(c, [x, -15, x + 5.5, -24, x + 11, -15], '#D4945A', 2);
      pf(c, 'M-44 -8 L-44 -16 L44 -16 L44 -8 Z', '#D4945A');
      for (let x = -36; x < 36; x += 12) poly(c, [x, -1, x + 6, -6, x + 12, -1], '#FFF8EA', 0);
      pf(c, 'M-11 40 L-11 12 Q-11 2 0 2 Q11 2 11 12 L11 40 Z', '#2A7FE0');
      ln(c, 'M0 4 L0 40', INK, 2); c.fillStyle = '#F2C230'; circ(c, -4, 24, 1.8); c.fill(); circ(c, 4, 24, 1.8); c.fill();
      rr(c, -33, 7, 13, 13, 2); fs(c, '#6B3E1A'); rr(c, 20, 7, 13, 13, 2); fs(c, '#6B3E1A');
    },
    'باب': c => {
      c.fillStyle = '#F3D9A4'; c.fillRect(-50, -50, 100, 100);
      pf(c, 'M-32 50 L-32 -14 Q-32 -44 0 -44 Q32 -44 32 -14 L32 50 Z', '#FFF8EA');
      pf(c, 'M-25 50 L-25 -12 Q-25 -37 0 -37 Q25 -37 25 -12 L25 50 Z', '#1E88C8');
      ln(c, 'M0 -37 L0 50', INK, 2.4);
      for (let x = -22; x < 22; x += 11) poly(c, [x, -6, x + 5.5, -15, x + 11, -6], '#F2C230', 1.4);
      c.fillStyle = '#F2C230'; for (const y of [6, 18, 30, 42]) for (const x of [-17, -9, 9, 17]) { circ(c, x, y, 1.9); c.fill(); }
      c.strokeStyle = '#F2C230'; c.lineWidth = 2.2; circ(c, -5, 15, 3.6); c.stroke(); circ(c, 5, 15, 3.6); c.stroke();
    },
    'كوب': c => {
      sh(c, 42, 40); ell(c, 0, 38, 40, 7); fs(c, '#E8EEF5');
      c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(24, -6); c.bezierCurveTo(46, -8, 46, 24, 20, 22); c.stroke(); c.strokeStyle = '#4F9FDB'; c.lineWidth = 4.4; c.stroke();
      pf(c, 'M-28 -18 L28 -18 L23 30 Q21 36 14 36 L-14 36 Q-21 36 -23 30 Z', '#4F9FDB');
      pf(c, 'M-27.2 -10 L27.2 -10 L26.4 -2 L-26.4 -2 Z', '#FFF8EA', 0);
      ell(c, 0, -18, 28, 6); fs(c, '#7A4A22');
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-17, 4); c.lineTo(-14, 28); c.stroke();
    },
    'فول': c => {
      sh(c, 41, 44);
      pf(c, 'M-44 -2 Q-42 36 0 38 Q42 36 44 -2 Z', '#B5532C');
      ln(c, 'M-40 14 Q0 24 40 14', '#8C3E1E', 3);
      ell(c, 0, -2, 44, 11); fs(c, '#8C3E1E'); ell(c, 0, -3, 38, 8); fs(c, '#6E3414', 0);
      const R = rng(5); c.lineWidth = 1.3; c.strokeStyle = INK;
      for (let i = 0; i < 24; i++) { const a = R() * TAU, d = Math.sqrt(R()); ell(c, Math.cos(a) * d * 31, -3 + Math.sin(a) * d * 6, 4.4, 2.9, R()); c.fillStyle = R() < 0.5 ? '#9A5A2A' : '#B8743A'; c.fill(); c.stroke(); }
      c.strokeStyle = '#F0C94A'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-20, -4); c.quadraticCurveTo(0, 2, 18, -6); c.stroke();
      c.fillStyle = '#3E9B3A'; for (const [x, y] of [[-8, -6], [6, -2], [14, -5], [-16, -1], [24, -3]]) { circ(c, x, y, 1.7); c.fill(); }
    },
    'بلح': c => {
      c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(2, -50); c.quadraticCurveTo(7, -36, 0, -24); c.stroke(); c.strokeStyle = '#D9A441'; c.lineWidth = 5; c.stroke();
      c.strokeStyle = '#D9A441'; c.lineWidth = 2;
      for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(0, -24); c.quadraticCurveTo(i * 8, -14, i * 11, 32); c.stroke(); }
      for (const [x, y] of [[-26, 8], [-17, -3], [-7, -11], [5, -12], [15, -4], [25, 7], [-21, 22], [-9, 13], [3, 3], [14, 16], [26, 23], [-13, 32], [1, 25], [13, 33], [-1, 41]]) {
        ell(c, x, y, 6.6, 9, x * 0.012); fs(c, y > 10 ? '#A8431B' : '#C2571E', 2); c.fillStyle = 'rgba(255,220,170,.55)'; ell(c, x - 2, y - 3, 1.6, 3); c.fill();
      }
    },
    'شاي': c => {
      sh(c, 43, 46);
      c.save(); c.translate(16, 0);                                   // enamel teapot (كفتيرة)
      pf(c, 'M10 6 Q26 2 30 -16 L35 -15 Q32 10 14 20 Z', '#2A7FE0', 2.2);
      pf(c, 'M-15 34 Q-24 8 -10 -6 L10 -6 Q24 8 15 34 Z', '#2A7FE0');
      c.lineWidth = 3.4; c.strokeStyle = INK; c.beginPath(); c.moveTo(-9, -5); c.quadraticCurveTo(0, -26, 9, -5); c.stroke();
      ell(c, 0, -6, 11, 3.4); fs(c, '#1E6AB0', 2); circ(c, 0, -10, 2.6); fs(c, '#E2B33C', 1.6);
      c.fillStyle = '#FFF8EA'; for (const [x, y] of [[-6, 12], [5, 18], [-2, 24], [7, 8]]) { circ(c, x, y, 2.3); c.fill(); }
      c.restore();
      ell(c, -20, 41, 22, 5); fs(c, '#FFF8EA');                       // small tea glass on its saucer
      const gl = 'M-32 2 L-8 2 L-11 39 L-29 39 Z';
      c.fillStyle = 'rgba(255,255,255,.6)'; c.fill(P(gl));
      c.save(); c.clip(P(gl)); c.fillStyle = '#8E2E10'; c.fillRect(-40, 9, 40, 40); c.restore();
      c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke(P(gl));
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-27, 12); c.lineTo(-25, 34); c.stroke();
      pf(c, 'M-12 2 Q-4 -12 4 -10 Q0 0 -12 2 Z', '#3E9B3A', 1.8);
      c.strokeStyle = 'rgba(150,150,160,.6)'; c.lineWidth = 2.6; c.lineCap = 'round';
      for (const x of [-26, -16]) { c.beginPath(); c.moveTo(x, -4); c.bezierCurveTo(x - 6, -12, x + 6, -18, x, -26); c.stroke(); }
    },
    'جمل': c => {
      sh(c, 45, 40);
      for (const x of [-16, -8, 14, 22]) { rr(c, x - 3, 10, 6, 34, 3); fs(c, '#C88E4A', 2); }
      c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 15; c.beginPath(); c.moveTo(-18, 2); c.quadraticCurveTo(-30, -10, -34, -28); c.stroke(); c.strokeStyle = '#D9A15A'; c.lineWidth = 10; c.stroke();
      pf(c, 'M-24 6 Q-26 -8 -14 -12 Q-2 -36 12 -14 Q24 -12 28 2 Q30 16 16 18 L-14 18 Q-26 18 -24 6 Z', '#D9A15A');
      pf(c, 'M-10 -14 Q2 -32 14 -14 L16 -4 L-12 -4 Z', '#C8342A', 2); ln(c, 'M-12 -5 L16 -5', '#F2C230', 2.4);
      ell(c, -38, -32, 11, 7, -0.25); fs(c, '#D9A15A'); ell(c, -46, -29, 4, 3.4, -0.2); fs(c, '#C88E4A', 1.6);
      pf(c, 'M-33 -38 L-30 -44 L-28 -37 Z', '#C88E4A', 1.6); circ(c, -38, -34, 1.7); c.fillStyle = INK; c.fill();
      ln(c, 'M28 2 Q34 10 31 20', INK, 2.4);
    },
    'فنك': c => {
      pf(c, 'M-12 -10 L-42 -46 L-30 -2 Z', '#F0C27D'); pf(c, 'M-15 -12 L-36 -38 L-28 -6 Z', '#F7A8A0', 0);
      pf(c, 'M12 -10 L42 -46 L30 -2 Z', '#F0C27D'); pf(c, 'M15 -12 L36 -38 L28 -6 Z', '#F7A8A0', 0);
      pf(c, 'M-30 2 Q-32 -24 0 -24 Q32 -24 30 2 Q28 28 0 33 Q-28 28 -30 2 Z', '#F0C27D');
      pf(c, 'M-14 14 Q-16 2 0 2 Q16 2 14 14 Q8 26 0 26 Q-8 26 -14 14 Z', '#FFF4E0', 0);
      ell(c, 0, 9, 5, 3.6); c.fillStyle = INK; c.fill();
      for (const s of [-1, 1]) { ell(c, s * 12, -6, 4, 5.4); c.fillStyle = INK; c.fill(); circ(c, s * 12 + 1.4, -8, 1.5); c.fillStyle = '#fff'; c.fill(); c.fillStyle = 'rgba(247,120,110,.35)'; ell(c, s * 20, 8, 5, 3); c.fill(); }
      ln(c, 'M-5 16 Q0 20 5 16', INK, 2);
      pf(c, 'M-20 29 Q0 38 20 29 L22 37 Q0 47 -22 37 Z', '#2A7FE0', 2); circ(c, 0, 41, 4); fs(c, '#E2B33C', 1.6);
    },
    'سمك': c => {
      c.strokeStyle = 'rgba(79,159,219,.6)'; c.lineWidth = 1.6; for (const [x, y, r] of [[-38, -30, 4], [-30, -40, 2.6], [-42, -42, 2]]) { circ(c, x, y, r); c.stroke(); }
      pf(c, 'M28 0 L46 -16 L42 0 L46 16 Z', '#3A86C8');
      pf(c, 'M-8 -19 Q6 -34 16 -15 Z', '#3A86C8', 2);
      pf(c, 'M-40 0 Q-24 -24 8 -20 Q30 -14 32 0 Q30 14 8 20 Q-24 24 -40 0 Z', '#4F9FDB');
      pf(c, 'M-36 4 Q-20 18 8 16 Q26 12 30 4 Q4 10 -36 4 Z', '#BFE3F7', 0);
      c.strokeStyle = 'rgba(30,80,140,.35)'; c.lineWidth = 1.6; for (const x of [-6, 4, 14]) for (const y of [-8, 2]) { c.beginPath(); c.arc(x, y, 5, -1.2, 1.2); c.stroke(); }
      circ(c, -26, -4, 4.4); fs(c, '#FFFFFF', 1.6); circ(c, -27, -4, 2.2); c.fillStyle = INK; c.fill();
      ln(c, 'M-38 5 Q-34 7 -31 5', INK, 1.6);
      pf(c, 'M-2 6 Q7 12 4 19 Q-4 15 -2 6 Z', '#3A86C8', 1.6);
    },
    'نيل': c => {
      sky(c, '#BFE6F5', '#E9F6FA');
      pf(c, 'M-50 -8 Q-20 -14 10 -9 Q30 -6 50 -10 L50 4 L-50 4 Z', '#E8C78A', 0);
      palm(c, 30, -6, 30, 4); palm(c, -36, -6, 22, -3);
      pf(c, 'M-50 0 Q-37 -8 -25 0 T0 0 T25 0 T50 0 L50 50 L-50 50 Z', '#3E9AD8', 0);
      pf(c, 'M-50 16 Q-37 8 -25 16 T0 16 T25 16 T50 16 L50 50 L-50 50 Z', '#2A7FC0', 0);
      pf(c, 'M-50 32 Q-37 24 -25 32 T0 32 T25 32 T50 32 L50 50 L-50 50 Z', '#1E6AA8', 0);
      ln(c, 'M-44 8 Q-37 4 -30 8 M-6 9 Q1 5 8 9 M24 24 Q31 20 38 24 M-24 26 Q-17 22 -10 26 M2 40 Q9 36 16 40', 'rgba(255,255,255,.75)', 2.2);
    },
    'شمس': c => {
      sky(c, '#BFE6F5', '#FFF4D6');
      c.fillStyle = '#FFB52E'; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; poly(c, [Math.cos(a - 0.14) * 30, Math.sin(a - 0.14) * 30, Math.cos(a) * 46, Math.sin(a) * 46, Math.cos(a + 0.14) * 30, Math.sin(a + 0.14) * 30], '#FFB52E', 1.8); }
      circ(c, 0, 0, 30); fs(c, '#FFD23F');
      ln(c, 'M-15 -6 Q-11 -11 -7 -6 M7 -6 Q11 -11 15 -6', INK, 2.6); ln(c, 'M-10 8 Q0 17 10 8', INK, 2.6);
      c.fillStyle = 'rgba(247,120,90,.4)'; ell(c, -18, 4, 5, 3); c.fill(); ell(c, 18, 4, 5, 3); c.fill();
    },
    'قمر': c => {
      c.fillStyle = '#1F3B73'; c.fillRect(-50, -50, 100, 100);
      c.fillStyle = '#FFF3C4'; for (const [x, y, r] of [[-36, -34, 2.2], [-26, 30, 1.6], [34, -38, 1.8], [38, 30, 2.2], [-40, 4, 1.4]]) { circ(c, x, y, r); c.fill(); }
      circ(c, 4, -2, 30); fs(c, '#FFF3C4');
      c.fillStyle = 'rgba(214,196,140,.6)'; for (const [x, y, r] of [[-8, -12, 6], [14, 6, 8], [-4, 14, 4], [16, -16, 3.6]]) { circ(c, x, y, r); c.fill(); }
    },
    'ورد': c => {
      c.lineCap = 'round';
      for (const [x0, x1] of [[-12, -18], [12, 16], [0, 0]]) { c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(x0 * 0.5, 46); c.quadraticCurveTo(x0, 20, x1, -6); c.stroke(); c.strokeStyle = '#3E8E2E'; c.lineWidth = 3.4; c.stroke(); }
      pf(c, 'M-4 30 Q-22 22 -26 30 Q-16 38 -4 30 Z', '#4FA338', 1.8); pf(c, 'M4 22 Q22 12 28 20 Q18 30 4 22 Z', '#4FA338', 1.8);
      const rose = (x, y, r, col) => { circ(c, x, y, r); fs(c, col); c.strokeStyle = 'rgba(110,10,20,.6)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * 0.6, 0.4, 4.2); c.stroke(); c.beginPath(); c.arc(x + 1, y - 1, r * 0.3, 2.5, 6.6); c.stroke(); };
      rose(-18, -12, 14, '#E0483B'); rose(17, -10, 13, '#D93A50'); rose(0, -26, 15, '#E8463C');
    },
    'بطيخ': c => {
      sh(c, 42, 46);
      ell(c, 10, -12, 34, 26); fs(c, '#3E8E2E');
      c.save(); ell(c, 10, -12, 34, 26); c.clip(); c.strokeStyle = '#2B6B22'; c.lineWidth = 3.4; for (const x of [-14, -2, 10, 22, 34]) { c.beginPath(); c.moveTo(x, -40); c.quadraticCurveTo(x + 7, -12, x, 16); c.stroke(); } c.restore();
      ell(c, 10, -12, 34, 26); c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke();
      pf(c, 'M-44 8 A40 34 0 0 0 36 8 Z', '#3E8E2E');
      pf(c, 'M-39 8 A35 29 0 0 0 31 8 Z', '#F2F7D8', 0);
      pf(c, 'M-35 8 A31 25 0 0 0 27 8 Z', '#E8463C', 0);
      ln(c, 'M-44 8 L36 8', INK, 2.6);
      c.fillStyle = INK; for (const [x, y] of [[-20, 15], [-6, 21], [8, 15], [-13, 27], [3, 28], [15, 22]]) { ell(c, x, y, 1.9, 3.1, 0.3); c.fill(); }
    },
    'جبنة': c => {
      sh(c, 40, 44);
      pf(c, 'M-44 6 L20 -26 L46 -10 Z', '#FFE07A');
      pf(c, 'M-44 6 L46 -10 L46 24 L-44 36 Z', '#F5C842');
      c.fillStyle = '#D9A520'; for (const [x, y, rx, ry] of [[-14, 20, 6, 4], [16, 13, 5, 3.6], [32, 19, 3.4, 2.6], [-30, 26, 3.6, 2.6], [2, 27, 3, 2.2], [10, -8, 4.4, 2.2], [-8, -1, 3, 1.6]]) { ell(c, x, y, rx, ry); c.fill(); }
    },
    'بيضة': c => {
      ell(c, 0, 30, 44, 14); fs(c, '#B07A3A');
      ell(c, 14, 8, 17, 22, 0.55); fs(c, '#F4E2C4');
      ell(c, -8, -4, 22, 30); fs(c, '#FFF8EA');
      c.fillStyle = 'rgba(255,255,255,.95)'; ell(c, -16, -16, 5, 9, 0.2); c.fill();
      pf(c, 'M-44 30 Q0 50 44 30 Q42 42 0 46 Q-42 42 -44 30 Z', '#C8924E');
      c.strokeStyle = '#7A4A1C'; c.lineWidth = 1.6; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-38 + i * 10, 36); c.quadraticCurveTo(-33 + i * 10, 44, -28 + i * 10, 37); c.stroke(); }
    },
    'كسرة': c => {
      ell(c, 0, 26, 48, 18); fs(c, '#E8B04A');
      c.lineWidth = 3; c.strokeStyle = '#C8342A'; ell(c, 0, 26, 38, 13); c.stroke(); c.strokeStyle = '#2E8B57'; ell(c, 0, 26, 27, 9); c.stroke();
      for (const [dx, dy, s] of [[-5, 14, 1], [6, 7, 0.9], [-2, 0, 0.8]]) {
        c.save(); c.translate(dx, dy); c.scale(s, s);
        pf(c, 'M-34 10 Q-32 -22 0 -24 Q32 -22 34 10 Q0 16 -34 10 Z', '#EED9A8');
        const R = rng(9 + dy); c.fillStyle = 'rgba(176,122,58,.5)'; for (let i = 0; i < 14; i++) { circ(c, (R() - 0.5) * 50, -14 + R() * 20, 1 + R()); c.fill(); }
        ln(c, 'M-30 6 Q0 10 30 6', 'rgba(120,80,40,.5)', 1.4);
        c.restore();
      }
    },
    'حمار': c => {
      sh(c, 45, 38);
      for (const x of [-16, -8, 14, 22]) { rr(c, x - 3, 10, 6, 32, 3); fs(c, '#8E949C', 2); rr(c, x - 3.4, 39, 7, 5, 2); fs(c, '#4A4F57', 0); }
      pf(c, 'M28 0 Q36 8 34 22', 'rgba(0,0,0,0)', 2.4); circ(c, 34, 24, 3); fs(c, '#4A4F57', 1.4);
      pf(c, 'M-24 0 Q-24 -14 -8 -14 L16 -14 Q30 -14 30 2 Q30 16 16 16 L-12 16 Q-24 16 -24 0 Z', '#A3A9B1');
      pf(c, 'M-14 -8 Q-24 -18 -27 -30 L-35 -28 Q-33 -14 -22 4 Z', '#A3A9B1');
      pf(c, 'M-33 -36 L-31 -49 L-27 -35 Z', '#A3A9B1', 1.8); pf(c, 'M-29 -36 L-21 -48 L-24 -33 Z', '#A3A9B1', 1.8);
      pf(c, 'M-34 -38 Q-46 -32 -45 -22 Q-44 -15 -36 -17 Q-27 -21 -27 -31 Q-28 -38 -34 -38 Z', '#A3A9B1');
      pf(c, 'M-45 -23 Q-44 -15 -37 -16 Q-41 -21 -45 -23 Z', '#E8E4DC', 0);
      ln(c, 'M-26 -34 Q-19 -22 -12 -12', '#4A4F57', 4); circ(c, -36, -30, 1.7); c.fillStyle = INK; c.fill();
      pf(c, 'M-18 12 Q4 20 26 12 L26 16 L-18 16 Z', '#E8E4DC', 0);
    },
    'بقرة': c => {
      sh(c, 45, 40);
      for (const x of [-18, -9, 14, 23]) { rr(c, x - 3.5, 10, 7, 30, 3); fs(c, '#F4F1EA', 2); rr(c, x - 3.8, 37, 7.6, 6, 2); fs(c, '#4A3A30', 0); }
      const body = 'M-26 0 Q-26 -16 -8 -16 L18 -16 Q32 -16 32 2 Q32 16 18 16 L-12 16 Q-26 16 -26 0 Z';
      pf(c, body, '#F4F1EA'); c.save(); c.clip(P(body)); c.fillStyle = '#3A2E2A'; ell(c, 0, -8, 9, 7); c.fill(); ell(c, 22, 6, 9, 8); c.fill(); ell(c, -18, 10, 6, 5); c.fill(); c.restore(); c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke(P(body));
      pf(c, 'M-22 -8 Q-30 -16 -32 -24 L-40 -20 Q-36 -8 -24 4 Z', '#F4F1EA');
      pf(c, 'M-34 -34 Q-46 -30 -46 -18 Q-46 -10 -36 -12 Q-28 -16 -28 -26 Q-28 -34 -34 -34 Z', '#F4F1EA');
      ell(c, -42, -13, 6, 4.4); fs(c, '#F7B5A8', 1.8); c.fillStyle = INK; circ(c, -44, -13, 1); c.fill(); circ(c, -40, -13, 1); c.fill();
      pf(c, 'M-35 -34 Q-40 -44 -34 -46 Q-36 -40 -32 -35 Z', '#E8D8B0', 1.6); pf(c, 'M-29 -33 Q-24 -43 -18 -42 Q-23 -38 -26 -32 Z', '#E8D8B0', 1.6);
      ell(c, -24, -30, 5, 3, 0.5); fs(c, '#F4F1EA', 1.6); circ(c, -36, -25, 1.7); c.fillStyle = INK; c.fill();
      ln(c, 'M32 0 Q38 8 36 20', INK, 2.2); circ(c, 36, 22, 3); fs(c, '#3A2E2A', 1.2);
    },
    'خروف': c => {
      sh(c, 45, 40);
      for (const x of [-16, -7, 12, 21]) { rr(c, x - 3, 14, 6, 28, 3); fs(c, '#4A3E38', 2); }
      c.fillStyle = '#FFFDF5'; c.strokeStyle = INK; c.lineWidth = 2.4;
      const puffs = [[-24, 4, 12], [-12, -8, 13], [4, -10, 13], [20, -4, 12], [26, 8, 11], [12, 12, 12], [-4, 12, 12], [-18, 14, 11]];
      for (const [x, y, r] of puffs) { circ(c, x, y, r); c.stroke(); } for (const [x, y, r] of puffs) { circ(c, x, y, r); c.fill(); }
      ell(c, 0, 2, 26, 16); c.fill();
      ell(c, -32, -14, 10, 13, 0.3); fs(c, '#4A3E38');
      ell(c, -40, -20, 6, 3, -0.5); fs(c, '#4A3E38', 1.6); ell(c, -24, -22, 6, 3, 0.4); fs(c, '#4A3E38', 1.6);
      circ(c, -30, -22, 8); fs(c, '#FFFDF5', 1.8);
      circ(c, -35, -14, 1.8); c.fillStyle = '#fff'; c.fill(); circ(c, -29, -14, 1.8); c.fill();
    },
    'حصان': c => {
      sh(c, 45, 40);
      for (const x of [-16, -8, 14, 22]) { rr(c, x - 3, 8, 6, 34, 3); fs(c, '#8A4A22', 2); rr(c, x - 3.4, 39, 7, 5, 2); fs(c, INK, 0); }
      pf(c, 'M28 -4 Q42 0 38 26 Q32 14 28 6 Z', '#4A2A16', 2);
      pf(c, 'M-24 -2 Q-24 -16 -8 -16 L16 -16 Q30 -16 30 0 Q30 14 16 14 L-12 14 Q-24 14 -24 -2 Z', '#9C5A2E');
      pf(c, 'M-16 -10 Q-22 -24 -26 -36 L-36 -32 Q-32 -16 -22 2 Z', '#9C5A2E');
      pf(c, 'M-32 -44 Q-48 -34 -46 -24 Q-44 -17 -36 -20 Q-26 -26 -26 -36 Q-26 -44 -32 -44 Z', '#9C5A2E');
      pf(c, 'M-29 -43 L-27 -50 L-24 -41 Z', '#9C5A2E', 1.6);
      pf(c, 'M-26 -42 Q-14 -34 -10 -14 Q-16 -22 -22 -28 Q-22 -36 -26 -42 Z', '#4A2A16', 1.8);
      circ(c, -35, -33, 1.8); c.fillStyle = INK; c.fill(); circ(c, -44, -25, 1.1); c.fill();
    },
    'سرير': c => {
      sh(c, 42, 46);
      rr(c, 37, 14, 7, 24, 2); fs(c, '#8C5A2E'); rr(c, -31, 14, 7, 24, 2); fs(c, '#8C5A2E');
      rr(c, -45, -32, 14, 72, 5); fs(c, '#8C5A2E');
      rr(c, -32, 4, 78, 14, 4); fs(c, '#B07A3A');
      rr(c, -30, -8, 74, 14, 6); fs(c, '#FFF8EA');
      pf(c, 'M-8 -10 L44 -10 L44 8 L-8 8 Q-12 -1 -8 -10 Z', '#2A7FE0');
      ln(c, 'M3 -9 L3 7 M15 -9 L15 7 M27 -9 L27 7 M38 -9 L38 7', '#F2C230', 2.4);
      rr(c, -29, -19, 22, 12, 6); fs(c, '#FFFFFF');
    },
    'كرسي': c => {
      sh(c, 45, 34);
      rr(c, -26, 12, 7, 33, 2); fs(c, '#8C4A22'); rr(c, 19, 12, 7, 33, 2); fs(c, '#8C4A22');
      rr(c, -22, 30, 44, 5, 2); fs(c, '#8C4A22', 1.8);
      rr(c, -26, -46, 8, 54, 3); fs(c, '#A65E2C'); rr(c, 18, -46, 8, 54, 3); fs(c, '#A65E2C');
      rr(c, -20, -40, 40, 9, 3); fs(c, '#C2733A'); rr(c, -20, -26, 40, 9, 3); fs(c, '#C2733A');
      rr(c, -32, 2, 64, 12, 4); fs(c, '#C2733A');
    },
    'ساعة': c => {
      sh(c, 45, 30);
      ln(c, 'M-20 30 L-28 42 M20 30 L28 42', INK, 4.4);
      circ(c, -22, -32, 11); fs(c, '#E2B33C'); circ(c, 22, -32, 11); fs(c, '#E2B33C');
      ln(c, 'M0 -36 L0 -44', INK, 3); circ(c, 0, -46, 3.4); fs(c, '#E2B33C', 2);
      circ(c, 0, 0, 36); fs(c, '#E0483B'); circ(c, 0, 0, 28); fs(c, '#FFF8EA', 2);
      c.strokeStyle = INK; for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r0 = i % 3 ? 23 : 19; c.lineWidth = i % 3 ? 1.6 : 2.8; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * 26, Math.sin(a) * 26); c.stroke(); }
      ln(c, 'M0 0 L0 -16 M0 0 L12 6', INK, 3.4); circ(c, 0, 0, 2.8); c.fillStyle = INK; c.fill();
    },
    'شباك': c => {
      c.fillStyle = '#F3D9A4'; c.fillRect(-50, -50, 100, 100);
      pf(c, 'M-28 38 L-28 -12 Q-28 -38 0 -38 Q28 -38 28 -12 L28 38 Z', '#9ED8F2');
      cloud(c, -10, -16, 0.9);
      ln(c, 'M0 -38 L0 38 M-28 4 L28 4', '#8C5A2E', 4);
      c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke(P('M-28 38 L-28 -12 Q-28 -38 0 -38 Q28 -38 28 -12 L28 38 Z'));
      pf(c, 'M-28 -12 L-46 -18 L-46 42 L-28 38 Z', '#2E8B57'); pf(c, 'M28 -12 L46 -18 L46 42 L28 38 Z', '#2E8B57');
      ln(c, 'M-44 -6 L-30 -2 M-44 6 L-30 9 M-44 18 L-30 20 M-44 30 L-30 31 M44 -6 L30 -2 M44 6 L30 9 M44 18 L30 20 M44 30 L30 31', '#1F6B40', 2);
      rr(c, -36, 36, 72, 8, 3); fs(c, '#C9A27A');
    },
    'نخلة': c => {
      sky(c, '#CDEBF4', '#FBEBC9'); c.fillStyle = '#E8C78A'; c.fillRect(-50, 38, 100, 12);
      c.strokeStyle = INK; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, 44); c.quadraticCurveTo(4, 0, 0, -24); c.stroke(); c.strokeStyle = '#9C6A3A'; c.lineWidth = 8; c.stroke();
      c.strokeStyle = '#7A4A22'; c.lineWidth = 1.6; for (let y = 36; y > -20; y -= 7) { c.beginPath(); c.moveTo(-5 + (36 - y) * 0.08, y); c.lineTo(3 + (36 - y) * 0.05, y - 3); c.stroke(); }
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.55, L = 34, tx = 0, ty = -24; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a - 0.35) * L * 0.6, ty + Math.sin(a - 0.35) * L * 0.6 - 5, tx + Math.cos(a) * L, ty + Math.sin(a) * L + L * 0.5); c.quadraticCurveTo(tx + Math.cos(a + 0.3) * L * 0.5, ty + Math.sin(a + 0.3) * L * 0.5, tx, ty); fs(c, i % 2 ? '#3E8E2E' : '#4FA338', 1.8); }
      for (const [x, y] of [[-6, -16], [5, -15], [0, -11], [-3, -19], [4, -20]]) { circ(c, x, y, 3.4); fs(c, '#C2571E', 1.2); }
    },
    'زهرة': c => {
      c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 48); c.quadraticCurveTo(4, 20, 0, -6); c.stroke(); c.strokeStyle = '#3E8E2E'; c.lineWidth = 3.4; c.stroke();
      pf(c, 'M2 30 Q20 16 30 24 Q20 36 2 30 Z', '#4FA338', 1.8); pf(c, 'M0 20 Q-20 8 -28 16 Q-18 28 0 20 Z', '#4FA338', 1.8);
      for (let i = 0; i < 6; i++) { c.save(); c.translate(0, -14); c.rotate(i * TAU / 6); ell(c, 0, -15, 9, 14); fs(c, '#FF8FB1', 2); c.restore(); }
      circ(c, 0, -14, 9); fs(c, '#FFD23F', 2); c.fillStyle = '#E2A42A'; for (const [x, y] of [[-3, -16], [3, -15], [0, -11]]) { circ(c, x, y, 1.4); c.fill(); }
    },
    'نجمة': c => {
      c.fillStyle = '#1F3B73'; c.fillRect(-50, -50, 100, 100);
      c.fillStyle = '#FFF3C4'; for (const [x, y, r] of [[-38, -36, 1.8], [36, -30, 2.2], [-34, 34, 1.6], [38, 36, 1.8], [10, 42, 1.2]]) { circ(c, x, y, r); c.fill(); }
      const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 17 : 38; pts.push(Math.cos(a) * r, Math.sin(a) * r + 3); }
      c.lineJoin = 'round'; poly(c, pts, '#FFD23F', 3);
      c.fillStyle = 'rgba(255,255,255,.55)'; ell(c, -8, -8, 5, 3, -0.6); c.fill();
    },
    'غيمة': c => {
      sky(c, '#8ACFEF', '#CDEBF4');
      c.save(); c.translate(0, 6);
      c.strokeStyle = INK; c.lineWidth = 5; for (const [x, y, r] of [[-22, 4, 16], [-6, -10, 20], [16, -4, 17], [28, 8, 12], [4, 10, 16]]) { circ(c, x, y, r); c.stroke(); }
      c.fillStyle = '#FFFFFF'; for (const [x, y, r] of [[-22, 4, 16], [-6, -10, 20], [16, -4, 17], [28, 8, 12], [4, 10, 16]]) { circ(c, x, y, r); c.fill(); }
      c.fillStyle = 'rgba(160,190,215,.35)'; ell(c, 2, 16, 30, 7); c.fill();
      c.restore();
    },
    'ليمون': c => {
      sh(c, 42, 40);
      pf(c, 'M-42 6 Q-40 -22 -8 -24 Q20 -24 30 -6 Q36 6 26 18 Q6 32 -22 24 Q-44 18 -42 6 Z', '#F2DC3C');
      pf(c, 'M-8 -24 Q-6 -40 10 -44 Q8 -30 -8 -24 Z', '#3E9B3A', 2);
      circ(c, 26, 26, 16); fs(c, '#F7EB7A'); circ(c, 26, 26, 12); fs(c, '#FFF6B8', 1.2);
      c.strokeStyle = '#E2C83A'; c.lineWidth = 1.6; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(26, 26); c.lineTo(26 + Math.cos(a) * 11, 26 + Math.sin(a) * 11); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, -20, -8, 7, 4, -0.4); c.fill();
    },
    'بامية': c => {
      const pod = (x, y, a, col) => { c.save(); c.translate(x, y); c.rotate(a); pf(c, 'M0 -36 Q11 -26 9 14 Q6 30 0 40 Q-6 30 -9 14 Q-11 -26 0 -36 Z', col); ln(c, 'M-4 -28 Q-5 10 -2 32 M4 -28 Q5 10 2 32', 'rgba(30,90,30,.55)', 1.4); pf(c, 'M-7 -34 Q0 -46 7 -34 Q0 -30 -7 -34 Z', '#2E7D32', 2); c.restore(); };
      pod(-20, 4, -0.38, '#5FAE3E'); pod(20, 6, 0.38, '#6CBF48'); pod(0, 0, 0, '#58A538');
    },
    'عصيدة': c => {
      sh(c, 43, 46);
      pf(c, 'M-46 6 Q-42 38 0 40 Q42 38 46 6 Z', '#FFFFFF');
      ln(c, 'M-44 17 Q0 29 44 17', '#2A7FE0', 2.6);
      ell(c, 0, 6, 46, 12); fs(c, '#FFFFFF'); ell(c, 0, 6, 40, 9); fs(c, '#A8431B', 0);
      pf(c, 'M-26 10 Q-26 -26 0 -28 Q26 -26 26 10 Q0 16 -26 10 Z', '#E8C27A');
      ell(c, 0, -20, 8, 3); fs(c, '#A8431B', 1.6);
      c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -12, -10, 5, 9, 0.3); c.fill();
    },
    'طماطم': c => {
      sh(c, 42, 44);
      const tom = (x, y, r, col) => { circ(c, x, y, r); fs(c, col); c.fillStyle = 'rgba(255,255,255,.45)'; ell(c, x - r * 0.4, y - r * 0.35, r * 0.25, r * 0.15, -0.6); c.fill(); c.save(); c.translate(x, y - r * 0.82); for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); ell(c, 0, -5, 3, 7); fs(c, '#3E8E2E', 1.4); } c.restore(); };
      tom(18, 12, 22, '#D93A30'); tom(-14, 4, 26, '#E8463C');
    },
    'زرافة': c => {
      sky(c, '#CDEBF4', '#FBEBC9'); c.fillStyle = '#E8C78A'; c.fillRect(-50, 40, 100, 10);
      for (const x of [2, 10, 28, 36]) { rr(c, x - 3, 18, 6, 26, 3); fs(c, '#E8B54A', 2); }
      const neck = 'M4 8 L-14 -34 L-6 -38 L16 4 Z', body = 'M0 10 Q0 -2 14 -2 L32 -2 Q42 -2 42 10 Q42 22 30 22 L10 22 Q0 22 0 10 Z';
      pf(c, neck, '#F2C04F'); pf(c, body, '#F2C04F');
      c.fillStyle = '#B8742A'; for (const [x, y] of [[10, 6], [22, 4], [34, 10], [16, 16], [28, 16], [-2, -12], [-8, -24], [4, -4]]) { rr(c, x - 3, y - 3, 6, 6, 2); c.fill(); }
      ell(c, -14, -38, 9, 6, -0.4); fs(c, '#F2C04F'); ell(c, -21, -35, 4, 3); fs(c, '#E8B54A', 1.4);
      ln(c, 'M-12 -43 L-12 -49 M-8 -42 L-6 -48', INK, 2); circ(c, -12, -49, 1.8); c.fillStyle = '#B8742A'; c.fill(); circ(c, -6, -48, 1.8); c.fill();
      circ(c, -14, -39, 1.4); c.fillStyle = INK; c.fill();
    },
    'تمساح': c => {
      c.fillStyle = 'rgba(62,154,216,.25)'; c.fillRect(-50, 26, 100, 24);
      for (const x of [-18, 18]) { rr(c, x - 4, 12, 8, 14, 3); fs(c, '#4E9A3A', 2); }
      pf(c, 'M-46 6 Q-46 -2 -34 -4 L-14 -6 Q-6 -16 10 -12 L30 -8 Q44 -6 50 -14 Q48 2 34 10 Q10 18 -14 14 L-40 12 Q-46 10 -46 6 Z', '#5FAE3E');
      pf(c, 'M-46 6 L-14 8 L-14 14 L-40 12 Q-46 10 -46 6 Z', '#B8DB8A', 0);
      c.fillStyle = '#FFFFFF'; for (let x = -42; x < -16; x += 5) poly(c, [x, 6, x + 2, 9.5, x + 4, 6], '#FFFFFF', 0);
      ln(c, 'M-46 6 L-14 7', INK, 2);
      for (let x = -2; x < 40; x += 8) poly(c, [x, -10, x + 4, -16, x + 8, -10], '#3E8E2E', 1.4);
      circ(c, -18, -9, 5); fs(c, '#5FAE3E'); circ(c, -18, -10, 2); c.fillStyle = INK; c.fill();
    },
    'نعامة': c => {
      sh(c, 45, 34);
      ln(c, 'M2 14 L-4 44 M12 14 L16 44', INK, 5); ln(c, 'M2 14 L-4 44 M12 14 L16 44', '#F3A6A0', 2.6);
      c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(-4, -2); c.quadraticCurveTo(-16, -16, -14, -38); c.stroke(); c.strokeStyle = '#F3A6A0'; c.lineWidth = 4; c.stroke();
      c.fillStyle = INK; for (const [x, y, r] of [[-8, 2, 12], [4, -4, 14], [18, 2, 12], [8, 10, 11]]) { circ(c, x, y, r); c.fill(); }
      c.fillStyle = '#FFFFFF'; for (const [x, y, r] of [[28, -4, 6], [30, 4, 5], [26, -10, 4]]) { circ(c, x, y, r); c.fill(); }
      ell(c, -14, -40, 6, 5); fs(c, '#F3A6A0', 1.8); poly(c, [-19, -40, -26, -38, -19, -37], '#E2B33C', 1.2); circ(c, -14, -42, 1.4); c.fillStyle = INK; c.fill();
    },
    'عصفور': c => {
      c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(-48, 30); c.lineTo(48, 22); c.stroke(); c.strokeStyle = '#8C5A2E'; c.lineWidth = 4; c.stroke();
      pf(c, 'M-4 0 Q-12 -24 6 -28 Q22 -30 24 -12 Q26 6 14 18 Q2 26 -10 20 Q-24 24 -40 16 Q-24 10 -4 0 Z', '#A8743A');
      pf(c, 'M4 -2 Q20 0 18 14 Q8 22 -4 16 Q2 8 4 -2 Z', '#F3DDB4', 0);
      pf(c, 'M-6 -4 Q8 -10 14 4 Q4 10 -6 -4 Z', '#7A4A22', 1.6);
      poly(c, [22, -18, 32, -15, 22, -12], '#E2B33C', 1.6); circ(c, 14, -18, 2.4); c.fillStyle = INK; c.fill();
      ln(c, 'M4 20 L2 26 M10 19 L10 25', INK, 2);
    },
    'مفتاح': c => {
      c.rotate(-0.6);
      rr(c, -12, -5, 56, 10, 4); fs(c, '#E2B33C');
      pf(c, 'M30 4 L30 16 L36 16 L36 4 Z', '#E2B33C', 2.2); pf(c, 'M40 4 L40 12 L45 12 L45 4 Z', '#E2B33C', 2.2);
      circ(c, -26, 0, 17); fs(c, '#E2B33C'); circ(c, -26, 0, 6.5); fs(c, '#FFF8EA', 2.2);
      rr(c, -12, -7, 6, 14, 2); fs(c, '#C9962E', 2);
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2.4; c.beginPath(); c.arc(-26, 0, 12, 3.6, 4.8); c.stroke();
    },
    'مروحة': c => {
      sh(c, 45, 28);
      pf(c, 'M-5 22 L-9 40 L9 40 L5 22 Z', '#8A929C'); ell(c, 0, 42, 24, 6); fs(c, '#5E6670');
      circ(c, 0, -8, 32); fs(c, 'rgba(190,226,244,.55)', 0);
      for (let i = 0; i < 3; i++) { c.save(); c.translate(0, -8); c.rotate(i * TAU / 3 + 0.4); ell(c, 0, -14, 9, 15); fs(c, '#4F9FDB', 2); c.restore(); }
      c.strokeStyle = 'rgba(43,26,18,.45)'; c.lineWidth = 1.2; circ(c, 0, -8, 21); c.stroke(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(Math.cos(a) * 8, -8 + Math.sin(a) * 8); c.lineTo(Math.cos(a) * 31, -8 + Math.sin(a) * 31); c.stroke(); }
      circ(c, 0, -8, 32); c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke();
      circ(c, 0, -8, 6); fs(c, '#E0483B', 2);
    },
    'فانوس': c => {
      const g = c.createRadialGradient(0, 2, 4, 0, 2, 46); g.addColorStop(0, 'rgba(255,214,90,.6)'); g.addColorStop(1, 'rgba(255,214,90,0)'); c.fillStyle = g; c.fillRect(-50, -50, 100, 100);
      c.strokeStyle = INK; c.lineWidth = 2.6; circ(c, 0, -44, 4.5); c.stroke();
      pf(c, 'M-14 -30 L0 -40 L14 -30 Z', '#B8862E');
      pf(c, 'M-20 -30 L20 -30 L26 8 L14 28 L-14 28 L-26 8 Z', '#FFE08A');
      pf(c, 'M-17 -26 L-6 -26 L-6 25 L-12 25 L-22 8 Z', 'rgba(224,72,59,.65)', 1.6);
      pf(c, 'M17 -26 L6 -26 L6 25 L12 25 L22 8 Z', 'rgba(46,139,87,.65)', 1.6);
      pf(c, 'M-6 -26 L6 -26 L6 25 L-6 25 Z', 'rgba(42,127,224,.5)', 1.6);
      pf(c, 'M-14 28 L14 28 L8 38 L-8 38 Z', '#B8862E');
      ln(c, 'M-26 8 L26 8', INK, 2); circ(c, 0, 10, 5); c.fillStyle = '#FFF6C0'; c.fill();
    },
    'ملعقة': c => {
      c.rotate(-0.7);
      pf(c, 'M-6 -3 L42 -3 Q48 0 42 3 L-6 3 Z', '#C7CED8');
      ell(c, -22, 0, 18, 12); fs(c, '#C7CED8'); ell(c, -22, 0, 13, 8); fs(c, '#AEB6C2', 0);
      c.fillStyle = 'rgba(255,255,255,.75)'; ell(c, -27, -3, 5, 2.4); c.fill(); circ(c, 43, 0, 4.4); fs(c, '#E2B33C', 2);
    },
    'ساقية': c => {
      sky(c, '#CDEBF4', '#FBEBC9'); c.fillStyle = '#E8C78A'; c.fillRect(-50, 24, 100, 26);
      pf(c, 'M-50 32 L50 32 L50 50 L-50 50 Z', '#5FB8E6', 0);
      ln(c, 'M-38 44 L-4 -6 M38 44 L4 -6', '#6B3E1A', 5);
      c.strokeStyle = '#8C5A2E'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(0, -6); c.lineTo(Math.cos(a) * 32, -6 + Math.sin(a) * 32); c.stroke(); }
      c.lineWidth = 7.4; c.strokeStyle = INK; circ(c, 0, -6, 32); c.stroke(); c.lineWidth = 4.6; c.strokeStyle = '#8C5A2E'; c.stroke();
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.39; ell(c, Math.cos(a) * 34, -6 + Math.sin(a) * 34, 6, 5); fs(c, '#C8743E', 2); }
      c.fillStyle = '#5FB8E6'; for (const [x, y] of [[31, 8], [33, 18], [29, 26]]) { ell(c, x, y, 2, 3); c.fill(); }
      circ(c, 0, -6, 6); fs(c, '#6B3E1A', 2);
    },
    'فلوكة': c => {
      sky(c, '#BFE6F5', '#E9F6FA'); water(c, 28);
      ln(c, 'M2 18 L2 -40', '#6B3E1A', 3.4);
      pf(c, 'M-34 -46 L34 14 L-4 14 Z', '#FFFDF5');
      ln(c, 'M-36 -48 L36 16', '#6B3E1A', 3.4);
      ln(c, 'M-18 -30 L-2 14 M0 -10 L8 14', 'rgba(43,26,18,.25)', 1.4);
      pf(c, 'M-40 16 L42 16 Q36 30 22 32 L-24 32 Q-36 28 -40 16 Z', '#8C5A2E');
      ln(c, 'M-38 21 L39 21', '#2A7FE0', 3.4);
    },
    'جزيرة': c => {
      sky(c, '#BFE6F5', '#E9F6FA'); water(c, 6);
      pf(c, 'M-40 14 Q-30 -2 0 -4 Q30 -2 40 14 Q20 20 0 20 Q-20 20 -40 14 Z', '#E8C78A');
      c.fillStyle = '#5DA34A'; for (const [x, y, r] of [[-22, 6, 7], [20, 6, 8], [10, 2, 6]]) { circ(c, x, y, r); fs(c, '#5DA34A', 1.6); }
      palm(c, -4, 4, 34, -4);
    },
    'صنارة': c => {
      sky(c, '#CDEBF4', '#E9F6FA'); water(c, 18);
      c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 6.4; c.beginPath(); c.moveTo(-46, 44); c.quadraticCurveTo(-12, -24, 30, -44); c.stroke(); c.strokeStyle = '#B07A3A'; c.lineWidth = 3.8; c.stroke();
      circ(c, -36, 28, 5); fs(c, '#7D8590', 2);
      ln(c, 'M30 -44 L30 2', INK, 1.3);
      c.save(); c.translate(30, 15); c.rotate(-1.35);
      pf(c, 'M-14 0 Q0 -10 12 0 Q0 10 -14 0 Z', '#F08A24'); pf(c, 'M12 0 L20 -7 L20 7 Z', '#F08A24', 2); circ(c, -8, -2, 1.7); c.fillStyle = INK; c.fill();
      c.restore();
    },
    'واحة': c => {
      sky(c, '#BFE6F5', '#FBEBC9');
      pf(c, 'M-50 8 Q-20 0 10 6 Q30 10 50 4 L50 50 L-50 50 Z', '#EBC98A', 0);
      ell(c, 0, 30, 30, 9); fs(c, '#3E9AD8', 2); c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, -8, 28, 10, 2); c.fill();
      c.fillStyle = '#6FB84A'; for (const [x, y] of [[-30, 26], [30, 28], [-22, 36], [24, 37]]) { ell(c, x, y, 7, 4); fs(c, '#6FB84A', 1.4); }
      palm(c, -22, 24, 44, -6); palm(c, 20, 26, 38, 6);
    },
    'خيمة': c => {
      sky(c, '#BFE6F5', '#FBEBC9');
      pf(c, 'M-50 28 Q0 20 50 28 L50 50 L-50 50 Z', '#EBC98A', 0);
      ln(c, 'M-44 26 L-50 36 M44 26 L50 36', '#6B3E1A', 1.6);
      const tent = 'M-46 36 L-40 2 Q-22 -16 0 -12 Q22 -16 40 2 L46 36 Z';
      c.fillStyle = '#7A4A26'; c.fill(P(tent));
      c.save(); c.clip(P(tent)); for (let y = -12; y < 40; y += 10) { c.fillStyle = (y / 10) % 2 ? '#E8C78A' : '#C8342A'; c.fillRect(-50, y, 100, 3); } c.restore();
      c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke(P(tent));
      pf(c, 'M-12 36 L-10 10 Q0 6 10 10 L12 36 Z', '#3A2010', 2);
      ln(c, 'M-40 2 L-40 36 M40 2 L40 36 M0 -12 L0 6', '#5A3420', 2.4);
    },
    'عقرب': c => {
      sh(c, 40, 40);
      c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = 'round';
      for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-8 + i * 6, 6); c.lineTo(-14 + i * 7, 6 + sd * 18); c.lineTo(-18 + i * 8, 6 + sd * 24); c.stroke(); }
      c.lineWidth = 9; c.beginPath(); c.moveTo(14, 6); c.bezierCurveTo(40, 6, 44, -30, 22, -32); c.stroke(); c.strokeStyle = '#C98A2E'; c.lineWidth = 6; c.stroke();
      poly(c, [22, -32, 12, -36, 18, -27], '#7A3A10', 1.6);
      ell(c, 0, 6, 18, 10); fs(c, '#C98A2E');
      for (const sd of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-14, 6 + sd * 4); c.lineTo(-28, 6 + sd * 14); c.stroke(); c.strokeStyle = '#C98A2E'; c.lineWidth = 3; c.stroke(); ell(c, -34, 6 + sd * 16, 7, 5, sd * 0.4); fs(c, '#C98A2E', 2); }
      ln(c, 'M-6 -2 L-6 14 M2 -3 L2 15 M10 -1 L10 13', 'rgba(90,50,10,.5)', 1.6);
    },
    'رمال': c => {
      sky(c, '#8ACFEF', '#FBEBC9');
      circ(c, 28, -28, 10); fs(c, '#FFD23F', 0);
      pf(c, 'M-50 0 Q-24 -22 2 -4 Q20 8 50 -10 L50 50 L-50 50 Z', '#F0C27D', 2);
      pf(c, 'M-50 20 Q-14 2 14 18 Q32 28 50 16 L50 50 L-50 50 Z', '#E3A85E', 2);
      ln(c, 'M-36 30 Q-24 26 -12 30 M2 36 Q14 32 26 36 M-30 -2 Q-20 -6 -10 -2 M16 0 Q26 -4 36 -2', 'rgba(140,80,30,.45)', 1.8);
    },
    'عمامة': c => {
      sh(c, 36, 42);
      const t = 'M-42 14 Q-44 -26 0 -32 Q44 -26 42 14 Q22 26 0 26 Q-22 26 -42 14 Z';
      pf(c, t, '#FFFFFF', 0);
      c.save(); c.clip(P(t)); c.strokeStyle = '#C9CED6'; c.lineWidth = 3; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(-46, 16 - k * 11); c.quadraticCurveTo(0, 28 - k * 15, 46, 4 - k * 10); c.stroke(); } c.restore();
      c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke(P(t));
      pf(c, 'M28 12 Q42 24 34 44 L24 40 Q30 26 20 17 Z', '#F4F6F9');
    },
    'طاقية': c => {
      sh(c, 28, 40);
      pf(c, 'M-36 16 Q-36 -28 0 -30 Q36 -28 36 16 Z', '#FFFFFF');
      c.strokeStyle = '#E2B33C'; c.lineWidth = 1.8; for (const a of [-0.75, -0.4, 0, 0.4, 0.75]) { c.beginPath(); c.moveTo(0, -29); c.quadraticCurveTo(a * 46, -18, a * 46, 12); c.stroke(); }
      rr(c, -38, 9, 76, 13, 5); fs(c, '#FFFFFF');
      for (let x = -30; x <= 30; x += 10) poly(c, [x, 11, x + 4, 15.5, x, 20, x - 4, 15.5], '#2A7FE0', 0);
    },
    'مركوب': c => {
      sh(c, 38, 46);
      const shoe = 'M-42 24 Q-44 10 -30 8 L-4 6 Q16 4 30 -6 Q40 -14 46 -18 Q46 -4 38 6 Q26 22 -34 28 Q-42 28 -42 24 Z';
      c.save(); c.translate(-6, -16); c.scale(0.9, 0.9); pf(c, shoe, '#B98030'); ell(c, -22, 9, 15, 3.6, -0.04); fs(c, '#5A3420', 0); c.restore();
      pf(c, shoe, '#E0AA48');
      ln(c, 'M-42 26 Q-10 31 30 22 Q40 14 46 -16', '#6B3E1A', 3.4);
      ell(c, -22, 10, 15, 3.8, -0.04); fs(c, '#5A3420', 1.8);
      c.setLineDash([3, 3]); ln(c, 'M-8 10 Q12 8 30 -2', '#8C5A2E', 1.6); c.setLineDash([]);
      pf(c, 'M0 8 L8 7 L6 14 L-2 15 Z', '#C8342A', 1.2); pf(c, 'M8 7 L16 5 L13 12 L6 14 Z', '#2E8B57', 1.2);
    },
    'جلابية': c => {
      pf(c, 'M-12 -42 L12 -42 L24 -34 L46 -18 L40 -4 L26 -12 L30 46 L-30 46 L-26 -12 L-40 -4 L-46 -18 L-24 -34 Z', '#FFFFFF');
      ln(c, 'M-6 -42 Q0 -34 6 -42 M0 -38 L0 -18', INK, 2);
      ln(c, 'M-16 6 L-16 40 M14 2 Q18 20 16 40', 'rgba(140,170,200,.45)', 2.4);
      rr(c, 10, 6, 12, 10, 2); c.lineWidth = 1.6; c.strokeStyle = 'rgba(43,26,18,.5)'; c.stroke();
    },
    'فيل': c => {
      sh(c, 45, 42);
      for (const x of [-12, -2, 18, 28]) { rr(c, x - 5, 12, 10, 30, 4); fs(c, '#9AA2AE', 2); }
      pf(c, 'M-24 4 Q-24 -24 6 -24 Q36 -24 38 0 Q40 18 24 18 L-12 18 Q-24 18 -24 4 Z', '#A3ABB7');
      c.strokeStyle = INK; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-26, -6); c.quadraticCurveTo(-42, 4, -40, 24); c.quadraticCurveTo(-38, 32, -32, 28); c.stroke(); c.strokeStyle = '#A3ABB7'; c.lineWidth = 7.4; c.stroke();
      circ(c, -22, -12, 14); fs(c, '#A3ABB7');
      pf(c, 'M-14 -24 Q2 -30 6 -10 Q4 6 -10 4 Q-18 -6 -14 -24 Z', '#B8BFCA', 2.2);
      pf(c, 'M-30 2 Q-36 10 -30 12 Q-28 8 -26 4 Z', '#FFF8EA', 1.4);
      circ(c, -26, -14, 1.8); c.fillStyle = INK; c.fill(); ln(c, 'M38 0 Q44 6 42 14', INK, 2);
    },
    'قرد': c => {
      sh(c, 44, 34);
      c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 24); c.bezierCurveTo(46, 30, 46, -10, 30, -12); c.quadraticCurveTo(22, -12, 26, -2); c.stroke(); c.strokeStyle = '#8C5A2E'; c.lineWidth = 3.4; c.stroke();
      ell(c, 0, 18, 20, 22); fs(c, '#8C5A2E'); ell(c, 0, 22, 12, 14); fs(c, '#E3B98A', 0);
      ell(c, -10, 40, 9, 5); fs(c, '#8C5A2E', 2); ell(c, 10, 40, 9, 5); fs(c, '#8C5A2E', 2);
      circ(c, -22, -16, 7); fs(c, '#E3B98A'); circ(c, 22, -16, 7); fs(c, '#E3B98A');
      circ(c, 0, -14, 20); fs(c, '#8C5A2E');
      pf(c, 'M-14 -14 Q-14 -24 -5 -22 Q0 -26 5 -22 Q14 -24 14 -14 Q14 2 0 4 Q-14 2 -14 -14 Z', '#E3B98A', 0);
      circ(c, -6, -14, 2.4); c.fillStyle = INK; c.fill(); circ(c, 6, -14, 2.4); c.fill(); ln(c, 'M-5 -4 Q0 0 5 -4', INK, 2);
      pf(c, 'M-26 14 Q-34 4 -22 0 Q-16 6 -20 14 Z', '#F2D23A', 1.8);
    },
    'ثعلب': c => {
      sh(c, 45, 36);
      c.strokeStyle = INK; c.lineWidth = 2.6;
      pf(c, 'M10 30 Q42 34 44 8 Q46 -6 36 -8 Q36 14 14 18 Z', '#E2722A'); pf(c, 'M44 8 Q46 -6 36 -8 Q36 -2 40 4 Z', '#FFFFFF', 0);
      pf(c, 'M-18 42 Q-22 14 -10 2 Q0 -6 10 2 Q20 14 16 42 Z', '#E2722A');
      pf(c, 'M-10 42 Q-12 18 -2 10 Q8 18 6 42 Z', '#FFFFFF', 0);
      rr(c, -12, 36, 8, 8, 3); fs(c, '#3A2E2A', 1.6); rr(c, 4, 36, 8, 8, 3); fs(c, '#3A2E2A', 1.6);
      pf(c, 'M-16 -14 L-20 -40 L-4 -22 Z', '#E2722A'); pf(c, 'M16 -14 L20 -40 L4 -22 Z', '#E2722A');
      pf(c, 'M-20 -14 Q-18 -26 0 -26 Q18 -26 20 -14 Q14 2 0 8 Q-14 2 -20 -14 Z', '#E2722A');
      pf(c, 'M-12 -4 Q0 -10 12 -4 Q6 6 0 8 Q-6 6 -12 -4 Z', '#FFFFFF', 0);
      circ(c, 0, 4, 3); c.fillStyle = INK; c.fill(); circ(c, -7, -14, 2.2); c.fill(); circ(c, 7, -14, 2.2); c.fill();
    },
    'قنفذ': c => {
      sh(c, 40, 42);
      c.lineJoin = 'round'; const sp = []; for (let i = 0; i <= 14; i++) { const a = Math.PI + i * Math.PI / 14, r = i % 2 ? 26 : 38; sp.push(6 + Math.cos(a) * r * 1.1, 20 + Math.sin(a) * r); }
      poly(c, sp, '#7A5230', 2.4);
      pf(c, 'M-16 20 Q-6 -4 18 0 Q34 4 38 20 Z', '#9C6A40', 0);
      pf(c, 'M-36 22 Q-36 6 -22 4 Q-12 6 -10 20 Q-20 30 -36 22 Z', '#E8C89A');
      circ(c, -38, 20, 3); c.fillStyle = INK; c.fill(); circ(c, -24, 12, 2); c.fill();
      ln(c, 'M-26 30 L-26 36 M24 30 L24 36', INK, 3);
    },
    'مطر': c => {
      sky(c, '#AFC4D6', '#DCE7EF');
      c.fillStyle = '#3E9AD8'; for (const [x, y] of [[-26, 14], [-10, 24], [6, 14], [22, 26], [-18, 36], [14, 40], [32, 12]]) { c.beginPath(); c.moveTo(x, y - 7); c.quadraticCurveTo(x + 5, y + 2, x, y + 4); c.quadraticCurveTo(x - 5, y + 2, x, y - 7); c.fill(); }
      c.strokeStyle = INK; c.lineWidth = 5; for (const [x, y, r] of [[-20, -18, 14], [-2, -28, 18], [18, -20, 15], [6, -10, 14], [-12, -8, 12]]) { circ(c, x, y, r); c.stroke(); }
      c.fillStyle = '#C9D2DC'; for (const [x, y, r] of [[-20, -18, 14], [-2, -28, 18], [18, -20, 15], [6, -10, 14], [-12, -8, 12]]) { circ(c, x, y, r); c.fill(); }
    },
    'برق': c => {
      sky(c, '#5A6B82', '#8C9AAE');
      c.strokeStyle = INK; c.lineWidth = 5; for (const [x, y, r] of [[-20, -22, 14], [-2, -30, 18], [18, -22, 15], [4, -12, 14], [-14, -10, 12]]) { circ(c, x, y, r); c.stroke(); }
      c.fillStyle = '#7D8899'; for (const [x, y, r] of [[-20, -22, 14], [-2, -30, 18], [18, -22, 15], [4, -12, 14], [-14, -10, 12]]) { circ(c, x, y, r); c.fill(); }
      c.lineJoin = 'round'; poly(c, [4, -6, -14, 18, -2, 18, -10, 44, 16, 12, 4, 12, 12, -6], '#FFD23F', 2.6);
    },
    'عاصفة': c => {
      sky(c, '#F3C987', '#F8E2B8');
      pf(c, 'M-50 30 Q0 24 50 30 L50 50 L-50 50 Z', '#E3B46A', 0);
      c.fillStyle = '#C98A4E'; for (const [x, y, r] of [[-46, -22, 24], [-34, 0, 26], [-46, 26, 22], [-18, -32, 16], [-16, 20, 18], [-24, -12, 18]]) { circ(c, x, y, r); c.fill(); }
      c.fillStyle = 'rgba(255,232,190,.35)'; for (const [x, y, r] of [[-38, -28, 10], [-26, -4, 11], [-14, 14, 8]]) { circ(c, x, y, r); c.fill(); }
      c.strokeStyle = '#FFF8EA'; c.lineWidth = 3.4; c.lineCap = 'round';
      for (const [y, x1] of [[-20, 30], [-2, 40], [16, 26]]) { c.beginPath(); c.moveTo(-6, y); c.quadraticCurveTo(12, y - 7, x1, y); c.arc(x1, y + 5, 5, -Math.PI / 2, Math.PI * 0.7); c.stroke(); }
      c.save(); c.translate(34, 38); c.rotate(0.38); palm(c, 0, 0, 30, 12); c.restore();
      c.fillStyle = '#5DA34A'; for (const [x, y, a] of [[14, -34, 0.4], [40, -24, 1.2], [6, 30, 2]]) { ell(c, x, y, 5, 2.4, a); c.fill(); }
    },
    'قوس قزح': c => {
      sky(c, '#8ACFEF', '#DDF1F8');
      const cols = ['#E0483B', '#F08A24', '#FFD23F', '#5DB34A', '#3E9AD8', '#7A5BC8'];
      cols.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(0, 34, 40 - i * 6, Math.PI, TAU); c.stroke(); });
      cloud(c, -36, 34, 1.1); cloud(c, 36, 34, 1.1);
    },
    'كسلا': c => {
      sky(c, '#9ED8F2', '#E9F6FA');
      pf(c, 'M-52 40 Q-50 -8 -32 -14 Q-16 -18 -12 6 Q-10 -30 8 -32 Q26 -32 28 0 Q32 -14 44 -10 Q54 -4 52 40 Z', '#9C8E80');
      c.fillStyle = 'rgba(255,255,255,.25)'; ell(c, 2, -18, 6, 12, -0.3); c.fill(); ell(c, -32, -2, 5, 9, -0.3); c.fill();
      ln(c, 'M-24 0 Q-20 10 -22 24 M14 -16 Q18 0 16 20', 'rgba(60,45,35,.35)', 2);
      c.fillStyle = '#4FA338'; for (let x = -46; x <= 46; x += 13) { circ(c, x, 38, 8); fs(c, x % 2 ? '#4FA338' : '#3E8E2E', 1.6); }
    },
    'سواكن': c => {
      sky(c, '#9ED8F2', '#E9F6FA'); water(c, 30, '#2FB5B5');
      rr(c, -40, -12, 34, 44, 2); fs(c, '#F4EEE0'); rr(c, 0, -26, 38, 58, 2); fs(c, '#FFFDF5');
      for (const [x, y] of [[-34, -4], [-20, -4], [-34, 12], [-20, 12], [6, -18], [22, -18], [6, -2], [22, -2], [6, 14], [22, 14]]) pf(c, `M${x} ${y + 10} L${x} ${y + 3} Q${x} ${y} ${x + 4} ${y} Q${x + 8} ${y} ${x + 8} ${y + 3} L${x + 8} ${y + 10} Z`, '#2B6E9E', 1.4);
      rr(c, 2, 4, 34, 6, 1); fs(c, '#8C5A2E', 1.6);
    },
    'أركويت': c => {
      sky(c, '#BFE0EE', '#EAF4F2');
      pf(c, 'M-50 10 Q-30 -26 -4 -8 Q14 -30 34 -16 Q46 -8 50 -2 L50 50 L-50 50 Z', '#5E9F56', 2);
      pf(c, 'M-50 26 Q-20 4 8 20 Q30 8 50 18 L50 50 L-50 50 Z', '#7DBB5E', 2);
      c.fillStyle = 'rgba(255,255,255,.85)'; ell(c, -14, -2, 30, 6); c.fill(); ell(c, 24, 10, 22, 5); c.fill();
      rr(c, 14, 24, 14, 10, 1); fs(c, '#FFF8EA', 1.6); poly(c, [12, 24, 21, 16, 30, 24], '#C8342A', 1.6);
    },
    'القضارف': c => {
      sky(c, '#9ED8F2', '#FBEBC9'); circ(c, -30, -30, 9); fs(c, '#FFD23F', 0);
      c.fillStyle = '#C9A24B'; c.fillRect(-50, 30, 100, 20);
      for (let i = 0; i < 7; i++) { const x = -42 + i * 14; c.strokeStyle = '#5E8F3A'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 46); c.lineTo(x + 2, -6); c.stroke(); ell(c, x - 6, 18, 6, 2.4, 0.6); fs(c, '#6FA84A', 0); ell(c, x + 2, -12, 5, 10); fs(c, i % 2 ? '#B84A2A' : '#C8642A', 1.6); }
    },
    'سنار': c => {
      sky(c, '#9ED8F2', '#E9F6FA');
      c.fillStyle = '#3E9AD8'; c.fillRect(-50, -10, 100, 14);
      rr(c, -50, -6, 100, 26, 0); fs(c, '#D8D2C4');
      for (let x = -42; x < 46; x += 14) { pf(c, `M${x} 20 L${x} 6 Q${x + 5} 0 ${x + 10} 6 L${x + 10} 20 Z`, '#5E6670', 1.4); c.fillStyle = '#E9F6FA'; c.fillRect(x + 2, 20, 6, 22); }
      water(c, 36);
    },
    'عطبرة': c => {
      sky(c, '#9ED8F2', '#FBEBC9');
      c.fillStyle = 'rgba(255,255,255,.9)'; circ(c, -24, -36, 7); c.fill(); circ(c, -14, -42, 9); c.fill(); circ(c, -2, -46, 7); c.fill();
      ln(c, 'M-50 40 L50 40', INK, 3); ln(c, 'M-44 44 L-40 40 M-24 44 L-20 40 M-4 44 L0 40 M16 44 L20 40 M36 44 L40 40', '#8C5A2E', 3);
      rr(c, -36, -6, 50, 30, 4); fs(c, '#2E3440'); rr(c, 14, -20, 26, 44, 3); fs(c, '#C8342A');
      rr(c, 19, -15, 16, 12, 2); fs(c, '#9ED8F2', 2); rr(c, -30, -24, 10, 18, 2); fs(c, '#2E3440');
      for (const x of [-26, -8, 26]) { circ(c, x, 30, 8); fs(c, '#E0483B'); circ(c, x, 30, 3); fs(c, INK, 0); }
      ln(c, 'M-26 30 L26 30', '#C7CED8', 2.4); poly(c, [-44, 22, -36, 8, -36, 24], '#7D8590', 2);
    },
    'دنقلا': c => {
      sky(c, '#9ED8F2', '#FBEBC9'); water(c, 32);
      c.fillStyle = '#E8C78A'; c.fillRect(-50, 20, 100, 14);
      rr(c, -40, -8, 46, 32, 2); fs(c, '#FFF8EA');
      for (let x = -38; x < 4; x += 8) poly(c, [x, -2, x + 4, -7, x + 8, -2], '#2A7FE0', 0);
      pf(c, 'M-24 24 L-24 8 Q-24 2 -17 2 Q-10 2 -10 8 L-10 24 Z', '#2E8B57', 2);
      palm(c, 26, 24, 44, 4);
    },
    'الخرطوم': c => {
      c.fillStyle = '#E8C78A'; c.fillRect(-50, -50, 100, 100);
      pf(c, 'M-50 -40 Q-20 -30 -8 -6 L8 -6 Q-10 -36 -50 -54 Z', '#BFD9E4', 2);
      pf(c, 'M50 -40 Q20 -30 8 -6 L-8 -6 Q10 -36 50 -54 Z', '#2A6FC0', 2);
      pf(c, 'M-10 -8 L10 -8 Q14 20 8 54 L-8 54 Q-14 20 -10 -8 Z', '#4F8CC9', 2);
      ell(c, 0, -22, 8, 10); fs(c, '#6FB84A', 1.6);
      ln(c, 'M-26 18 L26 18', INK, 5); ln(c, 'M-26 18 L26 18', '#C7CED8', 3);
      c.fillStyle = '#6FB84A'; for (const [x, y] of [[-34, 6], [34, 4], [-30, 34], [30, 36]]) { circ(c, x, y, 6); fs(c, '#6FB84A', 1.4); }
    },
    'أم درمان': c => {
      sky(c, '#9ED8F2', '#FBEBC9'); c.fillStyle = '#E8C78A'; c.fillRect(-50, 36, 100, 14);
      rr(c, -36, 0, 72, 38, 2); fs(c, '#F4EEE0');
      pf(c, 'M-24 2 Q-24 -30 0 -32 Q24 -30 24 2 Z', '#C7CED8');
      c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, -8, -16, 4, 9, 0.2); c.fill();
      ln(c, 'M0 -32 L0 -40', INK, 2.4); c.fillStyle = '#E2B33C'; c.beginPath(); c.arc(0, -44, 4.5, 0.6, 5.7); c.arc(1.6, -44, 3.4, 5.4, 0.9, true); c.fill();
      for (const x of [-28, -14, 8, 22]) pf(c, `M${x} 30 L${x} 18 Q${x + 3} 12 ${x + 6} 18 L${x + 6} 30 Z`, '#2B6E9E', 1.4);
    },
    'نيالا': c => {
      sky(c, '#9ED8F2', '#FBEBC9');
      pf(c, 'M-50 18 Q0 10 50 18 L50 50 L-50 50 Z', '#E8C78A', 0);
      pf(c, 'M-50 30 Q-10 22 10 30 Q30 38 50 30 L50 40 Q30 46 10 40 Q-10 32 -50 40 Z', '#5FB8E6', 0);
      for (const [x, y, s] of [[-30, 16, 1.1], [26, 14, 1.3]]) { ln(c, `M${x} ${y} L${x} ${y - 16 * s}`, '#6B3E1A', 4 * s); for (const [dx, dy, r] of [[-8, -20, 10], [6, -22, 11], [0, -30, 10], [-2, -18, 9]]) { circ(c, x + dx * s, y + dy * s, r * s); fs(c, '#4FA338', 1.6); } }
      hut(c, 0, 18, 1);
    },
    'الأبيض': c => {
      sky(c, '#9ED8F2', '#FBEBC9'); c.fillStyle = '#E3B46A'; c.fillRect(-50, 32, 100, 18);
      c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 40); c.lineTo(0, -6); c.moveTo(0, 0); c.lineTo(-18, -14); c.moveTo(0, -2); c.lineTo(16, -16); c.stroke();
      c.strokeStyle = '#7A4A22'; c.lineWidth = 5; c.stroke();
      pf(c, 'M-44 -16 Q-30 -34 0 -32 Q30 -34 44 -16 Q20 -10 0 -12 Q-20 -10 -44 -16 Z', '#6E9F3A');
      c.fillStyle = '#E8901E'; for (const [x, y] of [[2, 10], [-4, 22], [-12, -10], [10, -12], [3, 30]]) { ell(c, x, y, 3.4, 4.4); fs(c, '#E8901E', 1.4); }
    },
    'كادقلي': c => {
      sky(c, '#9ED8F2', '#E9F6FA');
      pf(c, 'M-50 30 Q-40 -20 -18 -18 Q-4 -34 14 -14 Q30 -30 50 -6 L50 50 L-50 50 Z', '#8C8A6E', 2);
      c.fillStyle = 'rgba(80,110,60,.5)'; for (const [x, y, r] of [[-30, 4, 6], [-8, -6, 5], [20, 0, 6], [36, 10, 5]]) { circ(c, x, y, r); c.fill(); }
      pf(c, 'M-50 34 Q0 24 50 34 L50 50 L-50 50 Z', '#7DBB5E', 0);
      hut(c, -24, 34, 0.9); hut(c, 4, 30, 1.05); hut(c, 30, 34, 0.85);
    },
    'الفاشر': c => {
      sky(c, '#9ED8F2', '#FBEBC9'); c.fillStyle = '#E3B46A'; c.fillRect(-50, 34, 100, 16);
      rr(c, -42, -4, 84, 40, 2); fs(c, '#FFF8EA'); rr(c, -14, -24, 28, 24, 2); fs(c, '#FFF8EA');
      for (let x = -42; x < 42; x += 8) { c.fillStyle = '#FFF8EA'; c.fillRect(x, -10, 5, 7); }
      pf(c, 'M-9 36 L-9 16 Q0 6 9 16 L9 36 Z', '#8C5A2E', 2);
      for (const x of [-34, -22, 16, 28]) { rr(c, x, 8, 6, 9, 1); fs(c, '#2B6E9E', 1.4); }
      rr(c, -6, -18, 12, 9, 1); fs(c, '#2B6E9E', 1.4);
    },
    'الجنينة': c => {
      sky(c, '#9ED8F2', '#E9F6FA'); c.fillStyle = '#7DBB5E'; c.fillRect(-50, 30, 100, 20);
      for (const [x, s] of [[-22, 1.05], [24, 0.95]]) { ln(c, `M${x} 36 L${x} ${10 - 6 * s}`, '#6B3E1A', 6 * s); circ(c, x, -10, 24 * s); fs(c, '#3E8E2E'); for (const [dx, dy] of [[-10, -6], [8, -14], [10, 4], [-4, 6], [-12, -20]]) { ell(c, x + dx * s, -10 + dy * s, 4.4, 3.4, 0.6); fs(c, '#F2A33C', 1.4); } }
      for (let x = -48; x < 50; x += 10) { rr(c, x, 34, 4, 14, 1); fs(c, '#C9A27A', 1.2); }
      ln(c, 'M-50 40 L50 40', '#8C5A2E', 2);
    },
    'مروي': c => {
      sky(c, '#9ED8F2', '#FBEBC9'); circ(c, 32, -32, 8); fs(c, '#FFD23F', 0);
      pf(c, 'M-50 30 Q-10 22 50 28 L50 50 L-50 50 Z', '#EBC98A', 0);
      for (const [x, b, h] of [[-26, 14, 44], [4, 18, 56], [32, 13, 40]]) {
        poly(c, [x - b, 34, x, 34 - h, x + b, 34], '#C98A4E', 2.4);
        c.save(); c.beginPath(); c.moveTo(x - b, 34); c.lineTo(x, 34 - h); c.lineTo(x + b, 34); c.closePath(); c.clip();
        c.fillStyle = 'rgba(120,70,30,.25)'; c.fillRect(x, 34 - h, b, h); c.strokeStyle = 'rgba(90,50,20,.35)'; c.lineWidth = 1.4; for (let y = 30; y > 34 - h; y -= 6) { c.beginPath(); c.moveTo(x - b, y); c.lineTo(x + b, y); c.stroke(); } c.restore();
      }
    },
    'طاحونة': c => {
      sky(c, '#BFE6F5', '#E9F6FA'); c.fillStyle = '#9CCB6A'; c.fillRect(-50, 36, 100, 14);
      pf(c, 'M-14 44 L-9 -18 L9 -18 L14 44 Z', '#F3E6C8');
      pf(c, 'M-12 -18 L0 -30 L12 -18 Z', '#C8342A');
      rr(c, -5, 26, 10, 18, 4); fs(c, '#8C5A2E', 2);
      for (let i = 0; i < 4; i++) { c.save(); c.translate(0, -22); c.rotate(0.5 + i * Math.PI / 2); pf(c, 'M4 -5 L40 -5 L40 6 L4 6 Z', '#FFF8EA', 2); ln(c, 'M12 -5 L12 6 M20 -5 L20 6 M28 -5 L28 6 M4 0.5 L40 0.5', '#B07A3A', 1.2); c.restore(); }
      circ(c, 0, -22, 4); fs(c, '#6B3E1A', 2);
    },
    'عنقريب': c => {
      sh(c, 42, 46);
      for (const [x, y0, y1] of [[-40, -4, 22], [26, -4, 22], [-25, 12, 38], [41, 12, 38]]) { rr(c, x - 3, y0, 6, y1 - y0, 2); fs(c, '#6B3E1A', 2); ell(c, x, (y0 + y1) / 2 + 4, 4.6, 3.4); fs(c, '#6B3E1A', 1.6); }
      const top = 'M-44 -6 L30 -6 L46 12 L-28 12 Z';
      c.fillStyle = '#E3B96A'; c.fill(P(top));
      c.save(); c.clip(P(top)); c.strokeStyle = '#B07A3A'; c.lineWidth = 1.6; for (let i = -60; i < 60; i += 6) { c.beginPath(); c.moveTo(i, -6); c.lineTo(i + 18, 12); c.stroke(); c.beginPath(); c.moveTo(i + 18, -6); c.lineTo(i, 12); c.stroke(); } c.restore();
      c.lineWidth = 6; c.strokeStyle = INK; c.stroke(P(top)); c.lineWidth = 3.4; c.strokeStyle = '#8C5A2E'; c.stroke(P(top));
    },
    'الدمازين': c => {
      sky(c, '#9ED8F2', '#E9F6FA');
      pf(c, 'M-50 0 Q-30 -22 -6 -6 Q18 -26 50 -4 L50 50 L-50 50 Z', '#4E8F3A', 2);
      c.fillStyle = '#3E7D2E'; for (const [x, y, r] of [[-38, -4, 8], [-24, -10, 9], [10, -12, 8], [30, -8, 9], [44, 0, 7]]) { circ(c, x, y, r); fs(c, '#3E7D2E', 1.4); }
      pf(c, 'M-12 50 Q-30 28 -4 16 Q20 4 4 -6 L14 -6 Q34 8 8 22 Q-10 32 8 50 Z', '#1E5FB8', 2);
      ln(c, 'M-8 30 Q-2 26 4 28 M8 10 Q12 8 16 10', 'rgba(255,255,255,.65)', 1.8);
    },
    'فرس النهر': c => {
      sky(c, '#BFE6F5', '#E9F6FA');
      pf(c, 'M-40 22 Q-46 -8 -24 -18 Q-6 -28 14 -20 Q34 -14 38 6 Q40 22 30 28 L-34 28 Z', '#9A86A8');
      pf(c, 'M-44 10 Q-46 -8 -26 -10 Q-10 -12 -8 6 Q-10 20 -26 20 Q-42 20 -44 10 Z', '#B3A2BF');
      ell(c, -34, 0, 2.6, 2); c.fillStyle = INK; c.fill(); ell(c, -22, -2, 2.6, 2); c.fill();
      circ(c, -6, -18, 6); fs(c, '#9A86A8'); circ(c, -6, -19, 2.4); c.fillStyle = INK; c.fill();
      ell(c, 10, -24, 5, 4); fs(c, '#9A86A8', 2); ell(c, 10, -24, 2.4, 2); fs(c, '#E8A0B0', 0);
      water(c, 18, 'rgba(62,154,216,.92)');
    }
  };

  /* ------------------------------------------------------------- layout */
  const GY = 668, RIM = 588, CATCH = 76, FX0 = 112, FX1 = 1158, RF = 42, RH = 31, SEP = 165;
  const limbY = x => 248 - 50 * Math.pow((x - 640) / 600, 2);       // the fruit bough sags gently between the trunk and its tip
  const limbTh = x => 8 + 18 * Math.pow(clamp(x, 0, 1210) / 1210, 1.5);
  const mcv = document.createElement('canvas'), mctx = mcv.getContext('2d');
  let LAYOUT = {};
  /** The word sign: picture on the right, the model word, and one fruit socket per letter (right to left). */
  function layoutPanel(W) {
    if (LAYOUT[W.w]) return LAYOUT[W.w];
    const n = W.letters.length, long = n >= 7;
    const F = long ? 44 : 50, R = long ? 19 : 21, step = long ? 48 : 54, gap = 22;
    mctx.font = `bold ${F}px Baloo`;
    const ww = mctx.measureText(W.w).width;
    let sw = 0; for (const ch of W.chars) sw += ch === ' ' ? gap : step; sw -= step - 2 * R;
    const pic = 100, area = Math.max(sw, ww) + 28, w = Math.round(area + pic + 60), h = 158, x0 = Math.round(640 - w / 2), y0 = 80;
    const px0 = w - 22 - pic, py0 = 20, ac = (22 + px0 - 14) / 2, slots = [];
    let x = ac + sw / 2 - R;
    for (const ch of W.chars) { if (ch === ' ') { x -= gap; continue; } slots.push({ x, y: 120, bx: x0 + x, by: y0 + 120 }); x -= step; }
    return (LAYOUT[W.w] = { F, R, w, h, x0, y0, px0, py0, pic, wr: ac + ww / 2, wy: 76, slots });
  }
  /** The caught part of the word, shaped as it sits inside the whole word (a tatweel keeps the joining form). */
  function litText(W, filled) {
    const ch = W.chars; let upto = W.ci[filled - 1] + 1;
    if (ch[upto - 1] === 'ل' && 'اأإآ'.indexOf(ch[upto] || '-') >= 0) upto--; // lam-alef is one shape: it lights up with its alef
    if (upto <= 0) return '';
    const last = ch[upto - 1], next = ch[upto];
    return ch.slice(0, upto).join('') + (next && next !== ' ' && RJ.indexOf(last) < 0 ? 'ـ' : '');
  }

  /* --------------------------------------------------------------- state */
  let S, fontOK = false;
  const snd = n => { if (S.G && !S.G.demo) SND.play(n); };
  function start(li) {
    const L = LEVELS[li];
    const G = {
      L, li, words: L.words.map(w => WORDS[w]), wi: 0, word: null, P: null, pos: 0, filled: 0, slotOn: [], slotPop: [], need: '',
      leaves: 3, wrong: 0, wordWrong: 0, score: 0, clock: 0, phase: 'intro', phaseT: 0,
      fx: 640, tx: 640, fvx: 0, keys: { l: 0, r: 0 }, hopPh: 0, sad: 0, happy: 0, blink: 2.5, squash: 0, jump: 0, face: 1,
      spots: [], falls: [], flights: [], parts: [], texts: [], bubble: null, sw: { k: 0, sx: 0, kb: 0, sxb: 0 },
      dropT: 1.2, sinceNeed: 0, lastSpot: -1, wind: 0, gust: null, gustT: 4.5 + Math.random() * 3, warn: 0, warnDir: 1, windWarned: false,
      birds: [{ kind: 0, x0: 205, x: 205, face: 1, act: 0, t: 0, next: 2 }, { kind: 1, x0: 1062, x: 1062, face: -1, act: 0, t: 0, next: 3.2 }],
      tut: L.tut ? 0 : 2, dragDist: 0, reveal: 0, idle: 0, newWords: [], won: false, swapped: false, banner: 0
    };
    const n = L.hang;
    for (let i = 0; i < n; i++) G.spots.push({ i, x: Math.round(118 + i * (1022 / (n - 1))), len: 12 + ((i * 5) % 3) * 8, ch: '', nch: '', flipD: 0, flipT: 0, sw: false, st: 'empty', t: 0, grow: 0, ph: i * 1.7, regrow: 0.2 + ((i * 3) % n) * 0.09 });
    setWord(G, 0);
    return G;
  }
  function setWord(G, wi) {
    G.wi = wi; G.word = G.words[wi]; G.pos = 0; G.filled = 0; G.wordWrong = 0;
    const n = G.word.letters.length; G.slotOn = []; G.slotPop = []; for (let i = 0; i < n; i++) { G.slotOn.push(false); G.slotPop.push(0); }
    G.need = G.word.letters[0]; G.P = layoutPanel(G.word); G.reveal = 0; G.idle = 0; G.pend = false;
    artReq('lt_w_' + G.word.id);
    retree(G);
  }

  /* -------------------------------------------------------- the sidr tree */
  const live = s => s.st === 'hang' || s.st === 'grow';
  const eff = s => s.nch || s.ch;
  const relevant = G => [G.need].concat(distractors(G.need, G.L));
  function startFlip(s, ch, delay) { s.nch = ch; s.flipD = delay || 0; s.flipT = 0; s.sw = false; }
  /** A letter for a fruit on the tree: the needed one while too few hang, otherwise mostly its look-alikes. */
  function pickLetter(G) {
    const rel = relevant(G), minNeed = G.L.hang >= 7 ? 2 : 1;
    let needOn = 0; for (const s of G.spots) if (live(s) && eff(s) === G.need) needOn++;
    if (needOn < minNeed || Math.random() < 0.2) return G.need;
    return rel[1 + Math.floor(Math.random() * (rel.length - 1))];
  }
  /** The needed letter changed: fruits whose letter no longer matters flip over (a wave across the tree). */
  function retree(G) {
    if (!G.need) return;
    const rel = relevant(G), minNeed = G.L.hang >= 7 ? 2 : 1; let k = 0;
    for (const s of G.spots) if (live(s) && rel.indexOf(eff(s)) < 0) { s.nch = ''; startFlip(s, pickLetter(G), 0.08 * k++); }
    let needOn = 0; for (const s of G.spots) if (live(s) && eff(s) === G.need) needOn++;
    for (const s of G.spots) { if (needOn >= minNeed) break; if (live(s) && eff(s) !== G.need) { startFlip(s, G.need, 0.08 * k++); needOn++; } }
    if (k && G.phase !== 'intro') snd('swim');
  }
  const shakeT = G => G.L.v < 140 ? 0.55 : 0.42;
  /** Pick the next fruit to fall; one needed letter in the air at a time, and falling fruits never bunch up. */
  function tryDrop(G) {
    for (const f of G.falls) if (f.st === 'fall' && f.y - f.y0 < SEP) return false;
    for (const s of G.spots) if (s.st === 'shake') return false;
    const needBusy = G.falls.some(f => (f.st === 'fall' || f.st === 'past') && f.ch === G.need && f.y < RIM);
    if (G.tut < 2 && needBusy) return false;
    const want = !needBusy && (G.pend || G.tut < 2 || G.sinceNeed >= G.L.mg || Math.random() < G.L.p);
    // fairness: the needed letter never starts to fall while a look-alike is about to land, so rushing to it is never a trap;
    // the turn is kept for it until the way is clear
    const band = shakeT(G) * G.L.v + 70;
    if (want && G.falls.some(f => f.st === 'fall' && f.ch !== G.need && f.y > RIM - band)) { G.pend = true; return false; }
    const cands = G.spots.filter(s => s.st === 'hang' && !s.nch && s.i !== G.lastSpot);
    const pool = cands.filter(s => (s.ch === G.need) === want);
    if (!pool.length) { if (want) { const s = cands.find(q => q.ch !== G.need); if (s) startFlip(s, G.need, 0); } return false; }
    const s = pool[Math.floor(Math.random() * pool.length)];
    s.st = 'shake'; s.t = 0; G.lastSpot = s.i;
    if (s.ch === G.need) { G.sinceNeed = 0; G.pend = false; } else G.sinceNeed++;
    return true;
  }
  function anchor(G, x, o) { o.ax = x + G.sw.sx; o.ay = limbY(x) + G.sw.k * (1210 - x) + limbTh(x) * 0.42; return o; }
  const SP = { ax: 0, ay: 0, x: 0, y: 0, th: 0, r: 0 };
  function spotPos(G, s) {
    anchor(G, s.x, SP);
    let th = Math.sin(G.clock * 1.3 + s.ph) * (S.REDUCED ? 0.02 : 0.06) + G.wind * 0.0024;
    if (s.st === 'shake') th += Math.sin(s.t * 38) * 0.17 * Math.min(1, s.t * 4);
    const r = s.st === 'grow' ? RH * Math.max(0.05, easeBack(clamp(s.grow, 0, 1))) : RH, L = s.len + r;
    SP.th = th; SP.r = r; SP.x = SP.ax + Math.sin(th) * L; SP.y = SP.ay + Math.cos(th) * L;
    return SP;
  }
  function updSpots(G, dt) {
    const growing = (G.phase === 'intro' || G.phase === 'play' || G.phase === 'swap') && G.need;
    for (const s of G.spots) {
      if (s.nch) {
        if (s.flipD > 0) s.flipD -= dt;
        else { s.flipT += dt; if (s.flipT >= 0.16 && !s.sw) { s.ch = s.nch; s.sw = true; } if (s.flipT >= 0.32) { s.nch = ''; s.flipT = 0; } }
      }
      if (s.st === 'empty') { if (growing) { s.regrow -= dt; if (s.regrow <= 0) { s.st = 'grow'; s.grow = 0; s.ch = pickLetter(G); } } }
      else if (s.st === 'grow') { s.grow += dt / 0.7; if (s.grow >= 1) { s.grow = 1; s.st = 'hang'; } }
      else if (s.st === 'shake') { s.t += dt; if (s.t >= shakeT(G)) detach(G, s); }
    }
  }
  function detach(G, s) {
    const p = spotPos(G, s);
    G.falls.push({ ch: s.ch, x: p.x, bx: p.x, y: p.y, y0: p.y, vx: Math.sin(p.th) * 60, vy: 0, t: 0, ph: Math.random() * TAU, st: 'fall', a: 1, rot: 0, vr: 0, sq: 0 });
    s.st = 'empty'; s.t = 0; s.ch = ''; s.nch = ''; s.regrow = 0.8 + Math.random() * 0.7;
    snd('bubble');
  }

  /* ------------------------------------------------------ falling fruits */
  function updFalls(G, dt) {
    const WOB = S.REDUCED ? 4 : 10;
    for (let i = G.falls.length - 1; i >= 0; i--) {
      const f = G.falls[i]; f.t += dt; f.sq = Math.max(0, f.sq - dt * 5);
      if (f.st === 'fall' || f.st === 'past') {
        f.vy += (G.L.v - f.vy) * Math.min(1, dt * 5);
        f.vx += (G.wind * 0.9 - f.vx) * Math.min(1, dt * 1.8);
        f.bx = clamp(f.bx + f.vx * dt, 70, 1210);
        const py = f.y; f.y += f.vy * dt;
        f.x = f.bx + Math.sin(f.t * 2.3 + f.ph) * WOB * Math.min(1, f.t * 2);
        f.rot = Math.sin(f.t * 2.3 + f.ph + 0.6) * 0.12;
        if (f.st === 'fall' && py < RIM && f.y >= RIM) catchCheck(G, f);
        if (f.st === 'past' && f.y >= GY - RF * 0.8) land(G, f);
      } else if (f.st === 'out' || f.st === 'rim') {
        f.vy += 1100 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt;
        if (f.vy > 0 && f.y >= GY - RF * 0.8) land(G, f);
      } else if (f.st === 'ground') {
        f.x += f.vx * dt; f.vx *= Math.pow(0.05, dt); f.rot += f.vx * dt / RF;
        if (f.t > 0.35) f.a = Math.max(0, 1 - (f.t - 0.35) / 0.5);
        if (f.a <= 0) G.falls.splice(i, 1);
      } else if (f.st === 'poof') { f.a = Math.max(0, 1 - f.t / 0.35); if (f.a <= 0) G.falls.splice(i, 1); }
      else G.falls.splice(i, 1);
    }
  }
  function catchCheck(G, f) {
    const dx = f.x - G.fx;
    if (Math.abs(dx) <= CATCH && G.phase === 'play') { if (f.ch === G.need) good(G, f); else bad(G, f); return; }
    if (Math.abs(dx) <= CATCH + RF * 0.7) { // grazed the rim: it bounces off the basket's edge
      f.st = 'rim'; f.vx = (dx > 0 ? 1 : -1) * 160; f.vy = -200; f.vr = (dx > 0 ? 1 : -1) * 5; snd('clack');
      if (f.ch === G.need) G.sinceNeed = G.L.mg; return;
    }
    f.st = 'past';
  }
  function land(G, f) {
    const missedNeed = f.st === 'past' && f.ch === G.need;
    f.st = 'ground'; f.t = 0; f.y = GY - RF * 0.8; f.vy = 0; f.sq = 1; f.vx = f.vx * 0.4 + (Math.random() - 0.5) * 40;
    dust(G, f.x, GY - 2, 5);
    if (missedNeed) { snd('thud'); G.sinceNeed = G.L.mg; } // no penalty: it simply comes again soon
  }
  /** The needed letter: it flies in an arc into its socket on the sign. */
  function good(G, f) {
    const li = G.pos, sl = G.P.slots[li];
    G.flights.push({ ch: f.ch, li, x0: f.x, y0: RIM - 16, x1: sl.bx, y1: sl.by, r1: G.P.R, cx: (f.x + sl.bx) / 2 + (f.x < sl.bx ? -90 : 90), cy: Math.min(RIM, sl.by) - 130, t: 0, dur: 0.62 });
    f.st = 'gone'; G.pos++; G.happy = 0.6; G.squash = 1; G.idle = 0;
    if (G.tut === 1) G.tut = 2;
    snd('bead'); sparkle(G, f.x, RIM - 12, '#FFE07A', 8);
    if (G.pos < G.word.letters.length) { G.need = G.word.letters[G.pos]; G.reveal = 0; retree(G); G.dropT = Math.min(G.dropT, 0.8); }
    else G.need = '';
  }
  /** A look-alike: soft oops, the fruit bounces out, the ears droop and a leaf falls. */
  function bad(G, f) {
    f.st = 'out'; f.vy = -420; f.vx = (f.x >= G.fx ? 1 : -1) * (150 + Math.random() * 60); f.vr = f.vx > 0 ? 6 : -6;
    G.squash = 0.6;
    if (G.demo) return;
    G.leaves--; G.wrong++; G.wordWrong++; G.sad = 1.1; G.reveal = 2.6; G.idle = 0;
    snd('hurt'); S.addShake(0.22);
    G.bubble = { bad: f.ch, good: G.need, t: 0 };
    G.parts.push({ k: 'L', x: clamp(G.fx + (Math.random() - 0.5) * 160, 140, 1140), y: 250, vx: 0, vy: 30, g: 0, t: 0, life: 2.6, r: 15, col: '#5DA34A', rot: 0, vr: 2.4, ph: Math.random() * 6 });
    if (G.leaves <= 0) { G.phase = 'lost'; S.lose(S.t('overMsg')); }
  }
  function updFlights(G, dt) {
    for (let i = G.flights.length - 1; i >= 0; i--) {
      const fl = G.flights[i]; fl.t += dt;
      if (Math.random() < dt * 30) { const p = flightPos(fl); G.parts.push({ k: 's', x: p.x, y: p.y, vx: 0, vy: 0, g: 40, t: 0, life: 0.4, r: 3, col: '#FFF3B0', rot: 0, vr: 0 }); }
      if (fl.t < fl.dur) continue;
      G.flights.splice(i, 1);
      G.slotOn[fl.li] = true; G.slotPop[fl.li] = 1;
      let k = 0; while (k < G.slotOn.length && G.slotOn[k]) k++; G.filled = k;
      snd('pop'); G.score += 10; sparkle(G, fl.x1, fl.y1, '#FFE07A', 10);
    }
  }
  const FP = { x: 0, y: 0, r: 0, e: 0 };
  function flightPos(fl) { const e = easeInOut(clamp(fl.t / fl.dur, 0, 1)), u = 1 - e; FP.x = u * u * fl.x0 + 2 * u * e * fl.cx + e * e * fl.x1; FP.y = u * u * fl.y0 + 2 * u * e * fl.cy + e * e * fl.y1; FP.r = lerp(RF, fl.r1, e); FP.e = e; return FP; }

  /** Word complete: it glows on the sign, is spoken if an Arabic voice exists, and goes into the album. */
  function startCele(G) {
    G.phase = 'cele'; G.phaseT = 0;
    const perfect = G.wordWrong === 0; G.score += 50 + (perfect ? 25 : 0);
    snd('token'); if (!G.demo) { S.addShake(0.12); S.hitStop(0.05); }
    for (const f of G.falls) if (f.st === 'fall' || f.st === 'past') { f.st = 'poof'; f.t = 0; sparkle(G, f.x, f.y, '#FFF3B0', 4); }
    for (const s of G.spots) if (s.st === 'shake') { s.st = 'hang'; s.t = 0; }
    const P = G.P;
    for (let k = 0; k < (S.REDUCED ? 14 : 34); k++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, sp = 160 + Math.random() * 260; G.parts.push({ k: Math.random() < 0.35 ? 'l' : 'c', x: P.x0 + P.w / 2 + (Math.random() - 0.5) * P.w * 0.7, y: P.y0 + P.h * 0.6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 420, t: 0, life: 1.4 + Math.random() * 0.5, r: 5 + Math.random() * 3, col: ['#FFD23F', '#E0483B', '#3E9AD8', '#5DB34A', '#F08A24'][k % 5], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12, ph: Math.random() * 6 }); }
    G.texts.push({ x: 640, y: P.y0 + P.h + 52, s: perfect ? S.t('perfect') : S.t('praise')[Math.floor(Math.random() * 4)], t: 0, life: 1.5, big: 1, col: '#FFE07A' });
    G.happy = 1.4; G.jump = 0.7;
    for (const b of G.birds) { b.act = 4; b.t = 0; b.next = 1.3; }
    if (!G.demo) {
      speak(G.word.w);
      const isNew = addAlbum(G.word.w); if (isNew) G.newWords.push(G.word.w);
      S.toast((isNew ? S.t('albumNew') : S.t('album') + ':') + ' ' + albumN(album().length), 1900);
    }
  }
  function restartDemo(G) { Object.assign(G, start(0), { demo: true, li: 0 }); G.tut = 2; }

  /* ------------------------------------------------------ fennec, birds, wind */
  function updFennec(G, dt) {
    if (G.keys.l || G.keys.r) G.tx = G.fx + (G.keys.r - G.keys.l) * 70;
    G.tx = clamp(G.tx, FX0, FX1);
    const px = G.fx; G.fx += (G.tx - G.fx) * (1 - Math.exp(-dt * 20));
    const v = (G.fx - px) / Math.max(dt, 1e-4); G.fvx += (v - G.fvx) * Math.min(1, dt * 12);
    G.hopPh += Math.abs(G.fx - px) * 0.05;
    if (!G.demo) G.dragDist += Math.abs(G.fx - px);
    if (Math.abs(G.fvx) > 40) G.face = G.fvx > 0 ? 1 : -1;
    G.sad = Math.max(0, G.sad - dt); G.happy = Math.max(0, G.happy - dt); G.squash = Math.max(0, G.squash - dt * 4); G.jump = Math.max(0, G.jump - dt);
    G.blink -= dt; if (G.blink < -0.13) G.blink = 2 + Math.random() * 3;
  }
  function updBirds(G, dt) {
    for (const b of G.birds) {
      b.t += dt; b.next -= dt;
      if (b.act === 3) b.x += b.face * 44 * dt;
      if (b.next > 0) continue;
      const r = Math.random(); b.t = 0;
      if (b.act !== 0) { b.act = 0; b.next = 1.2 + Math.random() * 2.5; }
      else if (r < 0.35) { b.act = 1; b.next = 0.6; }                                            // peck
      else if (r < 0.6) { b.face = -b.face; b.next = 0.8 + Math.random(); }                      // look the other way
      else if (r < 0.85) { b.act = 3; if (b.x > b.x0 + 16) b.face = -1; else if (b.x < b.x0 - 16) b.face = 1; b.next = 0.45; } // hop along the bough
      else { b.act = 2; b.next = 0.9; }                                                          // sing
    }
  }
  function windUpd(G, dt) {
    const W = G.L.wind;
    if (!W || G.phase === 'intro') { G.wind *= Math.pow(0.2, dt); return; }
    if (G.gust) {
      const g = G.gust; g.t += dt; const p = g.t / g.dur;
      if (p >= 1) { G.gust = null; G.gustT = 4 + Math.random() * 4; G.wind = 0; }
      else { const e = Math.sin(Math.PI * p); G.wind = g.dir * g.str * e * e; }
    } else {
      G.gustT -= dt;
      if (G.gustT < 1 && !G.warn) { G.warn = 1; G.warnDir = Math.random() < 0.5 ? -1 : 1; }
      if (G.gustT <= 0) {
        G.gust = { dir: G.warnDir, str: W * (0.85 + Math.random() * 0.3), dur: 2.2 + Math.random(), t: 0 }; G.warn = 0; snd('dash');
        if (!G.windWarned && !G.demo) { G.windWarned = true; S.toast(S.t('wind')); }
      }
    }
    // blowing leaves show the wind; a few arrive just before each gust
    const dir = G.gust ? G.gust.dir : G.warnDir, rate = G.gust ? Math.abs(G.wind) / W * 16 : G.warn ? 5 : 0;
    if (Math.random() < rate * dt * (S.REDUCED ? 0.5 : 1)) leaf(G, dir > 0 ? -20 : 1300, 140 + Math.random() * 480, dir * (140 + Math.abs(G.wind) * 3), 0);
  }

  /* ----------------------------------------------------------- particles */
  function sparkle(G, x, y, col, n) { if (S.REDUCED) n = Math.ceil(n / 2); for (let k = 0; k < n; k++) { const a = Math.random() * TAU, s = 60 + Math.random() * 160; G.parts.push({ k: 's', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, g: 160, t: 0, life: 0.55 + Math.random() * 0.25, r: 2.5 + Math.random() * 2.5, col, rot: 0, vr: 0 }); } }
  function dust(G, x, y, n) { for (let k = 0; k < n; k++) G.parts.push({ k: 'd', x: x + (Math.random() - 0.5) * 24, y, vx: (Math.random() - 0.5) * 120, vy: -30 - Math.random() * 50, g: 200, t: 0, life: 0.45, r: 3 + Math.random() * 2, col: '#D6AA6E', rot: 0, vr: 0 }); }
  function leaf(G, x, y, vx, vy) { G.parts.push({ k: 'l', x, y, vx, vy, g: 0, t: 0, life: 3.2, r: 6 + Math.random() * 3, col: Math.random() < 0.72 ? '#5DA34A' : '#C9B24A', rot: Math.random() * TAU, vr: (Math.random() - 0.5) * 6, ph: Math.random() * TAU }); }
  function updParts(G, dt) {
    let j = 0;
    for (let i = 0; i < G.parts.length; i++) {
      const p = G.parts[i]; p.t += dt;
      if (p.t >= p.life || p.x < -60 || p.x > 1340 || p.y > 760) continue;
      if (p.k === 'l' || p.k === 'L') {
        if (p.g) { p.vy += p.g * dt; p.g *= Math.pow(0.02, dt); } // confetti leaves start with a toss
        p.vx += (G.wind * 3 - p.vx) * (p.k === 'L' ? 0.3 : 1.1) * dt;
        p.x += (p.vx + Math.sin(p.t * 3 + p.ph) * 40) * dt; p.y += (p.vy + Math.cos(p.t * 2.4 + p.ph) * 14) * dt;
        p.vy += (42 - p.vy) * Math.min(1, dt * 1.5); p.rot += p.vr * dt;
      } else { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; }
      G.parts[j++] = p;
    }
    G.parts.length = j;
    let k = 0; for (let i = 0; i < G.texts.length; i++) { const x = G.texts[i]; x.t += dt; if (x.t < x.life) G.texts[k++] = x; } G.texts.length = k;
  }

  /* -------------------------------------------------------------- update */
  function update(dt) {
    const G = S.G; if (!G) return;
    G.clock += dt;
    if (G.demo) { if (G.tut < 2) G.tut = 2; G.tx = lerp(G.tx, autoTarget(G), Math.min(1, dt * 7)); }
    updFennec(G, dt); windUpd(G, dt);
    const R = S.REDUCED, t = G.clock, w = G.wind, sw = G.sw;
    sw.k = (R ? 0.0012 : 0.0032) * Math.sin(t * 0.8) + w * 0.000045; sw.sx = (R ? 0.8 : 2.4) * Math.sin(t * 0.6 + 1) + w * 0.05;
    sw.kb = (R ? 0.0008 : 0.0022) * Math.sin(t * 0.7 + 2) + w * 0.00003; sw.sxb = (R ? 0.5 : 1.6) * Math.sin(t * 0.5) + w * 0.03;
    updBirds(G, dt); updSpots(G, dt); updFalls(G, dt); updFlights(G, dt); updParts(G, dt);
    for (let i = 0; i < G.slotPop.length; i++) G.slotPop[i] = Math.max(0, G.slotPop[i] - dt * 3);
    G.reveal = Math.max(0, G.reveal - dt); G.banner += dt;
    if (G.bubble) { G.bubble.t += dt; if (G.bubble.t > 1.7) G.bubble = null; }
    if (Math.random() < dt * 0.3) leaf(G, 100 + Math.random() * 1080, 236, 0, 30); // now and then a leaf lets go
    if (G.tut === 0 && G.dragDist > 220) G.tut = 1;
    if (G.phase === 'intro') { G.phaseT += dt; if (G.phaseT >= 1) { G.phase = 'play'; G.dropT = 0.6; } }
    else if (G.phase === 'play') {
      G.idle += dt; if (!G.L.ghost && G.idle > 12) G.reveal = Math.max(G.reveal, 0.5); // a gentle hint after a long search
      if (G.need) { G.dropT -= dt; if (G.dropT <= 0) G.dropT = tryDrop(G) ? G.L.gap * (0.85 + Math.random() * 0.3) : 0.15; }
      if (G.pos >= G.word.letters.length && !G.flights.length) startCele(G);
    } else if (G.phase === 'cele') {
      G.phaseT += dt;
      if (G.phaseT >= 1.7) {
        if (G.wi + 1 < G.words.length) { G.phase = 'swap'; G.phaseT = 0; G.swapped = false; }
        else if (G.demo) restartDemo(G);
        else { G.phase = 'cards'; G.phaseT = 0; snd('power'); }
      }
    } else if (G.phase === 'swap') {
      G.phaseT += dt;
      if (!G.swapped && G.phaseT >= 0.22) { setWord(G, G.wi + 1); G.swapped = true; }
      if (G.phaseT >= 0.5) { G.phase = 'play'; G.dropT = 0.45; }
    } else if (G.phase === 'cards') {
      G.phaseT += dt;
      if (!G.won && G.phaseT >= 1.1) { G.won = true; const stars = G.wrong === 0 ? 3 : G.wrong === 1 ? 2 : 1; G.score += G.leaves * 50; S.win(G.score, stars); }
    }
  }

  /** Where to stand: under the needed letter, stepping aside from any look-alike that lands first (demo and tests). */
  const timeTo = (G, f) => (RIM - f.y) / Math.max(30, f.vy || G.L.v * 0.5);
  function autoTarget(G) {
    let best = null, bt = 1e9;
    for (const f of G.falls) if (f.st === 'fall' && f.ch === G.need) { const tt = timeTo(G, f); if (tt < bt) { bt = tt; best = f; } }
    let x = best ? best.bx + G.wind * 0.9 * Math.max(0, bt) * 0.5 : G.fx;
    for (const f of G.falls) {
      if (f.st !== 'fall' || f.ch === G.need) continue;
      const tt = timeTo(G, f); if (tt > (best ? bt : 1.6) + 0.05) continue;
      const wx = f.bx + G.wind * 0.9 * Math.max(0, tt) * 0.5;
      if (Math.abs(wx - x) < CATCH + 26) {
        const a = wx - (CATCH + 44), b = wx + (CATCH + 44), aok = a >= FX0, bok = b <= FX1;
        x = aok && (!bok || Math.abs(a - x) <= Math.abs(b - x)) ? a : b;
      }
    }
    // never cross under a look-alike that is about to reach the basket: wait on this side until it has passed
    for (const f of G.falls) {
      if (f.st !== 'fall' || f.ch === G.need || timeTo(G, f) > 0.5) continue;
      const wx = f.x, lo = Math.min(G.fx, x) - CATCH - 24, hi = Math.max(G.fx, x) + CATCH + 24;
      if (wx > lo && wx < hi) x = G.fx < wx ? Math.min(x, wx - CATCH - 34) : Math.max(x, wx + CATCH + 34);
    }
    return clamp(x, FX0, FX1);
  }

  /* ------------------------------------------------------------ input */
  const cv = document.getElementById('board');
  let ptr = null, ox = 0, otx = 0;
  const GAIN = 1.3;
  cv.addEventListener('pointerdown', e => {
    if (S.state === 'album') { albumTap(S.toBoard(e)); return; }
    if (S.state !== 'play' || !S.G) return;
    ptr = e.pointerId; ox = S.toBoard(e).x; otx = S.G.tx; try { cv.setPointerCapture(e.pointerId); } catch (er) {}
  });
  cv.addEventListener('pointermove', e => {
    if (S.state !== 'play' || !S.G) return; const G = S.G, x = S.toBoard(e).x;
    if (ptr === e.pointerId) {
      // relative drag: the finger moves the fennec by its own movement and never pulls it under the finger
      const raw = otx + (x - ox) * GAIN, cl = clamp(raw, FX0, FX1);
      if (cl !== raw) { ox = x; otx = cl; } // at a wall: re-anchor so turning back responds at once
      G.tx = cl;
    } else if (e.pointerType === 'mouse' && ptr == null) G.tx = clamp(x, FX0, FX1);
  });
  const endPtr = e => { if (ptr === e.pointerId) ptr = null; };
  cv.addEventListener('pointerup', endPtr); cv.addEventListener('pointercancel', endPtr);
  addEventListener('keydown', e => {
    if (S.state === 'album' && (e.code === 'Escape' || e.code === 'Backspace')) { closeAlbum(); return; }
    if (S.state !== 'play' || !S.G) return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { S.G.keys.l = 1; e.preventDefault(); }
    if (e.code === 'ArrowRight' || e.code === 'KeyD') { S.G.keys.r = 1; e.preventDefault(); }
  });
  addEventListener('keyup', e => { if (!S.G) return; if (e.code === 'ArrowLeft' || e.code === 'KeyA') S.G.keys.l = 0; if (e.code === 'ArrowRight' || e.code === 'KeyD') S.G.keys.r = 0; });

  /* --------------------------------------------------- album and speech */
  const AKEY = 'nile.letters.album';
  function album() { try { const a = JSON.parse(localStorage.getItem(AKEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function addAlbum(w) { const a = album(); if (a.indexOf(w) >= 0) return false; a.push(w); try { localStorage.setItem(AKEY, JSON.stringify(a)); } catch (e) {} return true; }
  const albumN = n => S.lang() === 'ar' ? S.num(n) + ' من ' + S.num(WL.length) : n + ' of ' + WL.length;
  let voice = null;
  function pickVoice() { try { const vs = window.speechSynthesis.getVoices() || []; voice = vs.find(v => /^ar/i.test(v.lang)) || null; } catch (e) { voice = null; } }
  try { if (window.speechSynthesis) { pickVoice(); window.speechSynthesis.onvoiceschanged = pickVoice; } } catch (e) {}
  function speak(w) {
    try { if (!voice || !SND.enabled) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.voice = voice; u.lang = voice.lang; u.rate = 0.85; window.speechSynthesis.speak(u); } catch (e) {}
  }
  const REQ = {};
  function artReq(n) { if (REQ[n] || !S) return; REQ[n] = 1; S.loadImgs([n], () => { PANEL.key = ''; CARDS = {}; }); }

  /* --------------------------------------------------------- render caches */
  let RS = 1, BG = null, CAN = null, FR = {}, BASK = null, CLU = null, CARDS = {};
  const PANEL = { key: '', cv: null };
  function clearCaches() { BG = null; CAN = null; FR = {}; BASK = null; CLU = null; CARDS = {}; PANEL.key = ''; }
  function mk(w, h) { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * RS)); cv.height = Math.max(1, Math.ceil(h * RS)); const c = cv.getContext('2d'); c.scale(RS, RS); return { cv, c }; }
  /** A letter centred on its own ink (Arabic letters sit very differently on the baseline). */
  function drawLetter(c, ch, x, y, size, maxW, fill, stroke, lw) {
    c.font = `bold ${size}px Baloo`; let m = c.measureText(ch);
    if (m.width > maxW) { size *= maxW / m.width; c.font = `bold ${size}px Baloo`; m = c.measureText(ch); }
    c.textAlign = 'center'; let bx = x, by = y;
    if (m.actualBoundingBoxAscent != null && m.actualBoundingBoxAscent + m.actualBoundingBoxDescent > 0) { c.textBaseline = 'alphabetic'; by = y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2; bx = x + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2; }
    else c.textBaseline = 'middle';
    c.lineJoin = 'round';
    if (lw) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(ch, bx, by); }
    c.fillStyle = fill; c.fillText(ch, bx, by);
  }
  function otext(c, s, x, y, size, fill, stroke, lw, align) { c.font = `bold ${size}px Baloo`; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (lw) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); }

  /* ----------------------------------------------------------- background */
  function makeBg() {
    const { cv, c } = mk(1280, 720);
    if (S.IMG.lt_bg) { c.drawImage(S.IMG.lt_bg, 0, 0, 1280, 720); return cv; }
    let g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#8FD0EE'); g.addColorStop(0.55, '#D4EEF4'); g.addColorStop(1, '#FBEAC6'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    g = c.createRadialGradient(330, 540, 20, 330, 540, 430); g.addColorStop(0, 'rgba(255,236,180,.55)'); g.addColorStop(1, 'rgba(255,236,180,0)'); c.fillStyle = g; c.fillRect(0, 200, 1280, 520);
    for (const [x, y, s] of [[180, 360, 1.3], [520, 330, 1], [880, 380, 1.15]]) { c.globalAlpha = 0.55; cloud(c, x, y, s * 3.2, '#FFFFFF'); c.globalAlpha = 1; }
    // far dunes, palms and a Nubian house on the far bank, pale with distance
    c.fillStyle = '#EFD7A8'; c.beginPath(); c.moveTo(0, 600); for (let x = 0; x <= 1280; x += 40) c.lineTo(x, 532 - Math.sin(x * 0.006) * 24 - Math.sin(x * 0.017 + 1) * 9); c.lineTo(1280, 600); c.fill();
    c.globalAlpha = 0.5; for (const [x, h] of [[90, 70], [140, 54], [760, 64], [812, 80], [1010, 58]]) palmFar(c, x, 566, h); c.globalAlpha = 1;
    c.globalAlpha = 0.7; c.fillStyle = '#F6EEDD'; c.fillRect(560, 528, 70, 38); c.fillStyle = '#E8D8BA'; c.fillRect(556, 524, 78, 6);
    c.fillStyle = '#7FB0D8'; c.fillRect(588, 544, 14, 22); c.fillStyle = '#9CC1DE'; for (let x = 562; x < 628; x += 10) { c.beginPath(); c.moveTo(x, 536); c.lineTo(x + 5, 531); c.lineTo(x + 10, 536); c.fill(); } c.globalAlpha = 1;
    // the Nile with a felucca far away
    c.fillStyle = '#A6D4E8'; c.fillRect(0, 566, 1280, 40); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2;
    for (let i = 0; i < 16; i++) { const x = (i * 173) % 1280, y = 574 + (i % 4) * 7; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 3, x + 28, y); c.stroke(); }
    c.globalAlpha = 0.75; c.fillStyle = '#FFFDF5'; c.beginPath(); c.moveTo(380, 520); c.lineTo(418, 568); c.lineTo(392, 568); c.fill(); c.fillStyle = '#8C6A4A'; c.fillRect(376, 568, 48, 5); c.globalAlpha = 1;
    // near bank and the ground where the fennec walks
    g = c.createLinearGradient(0, 600, 0, 720); g.addColorStop(0, '#EDCD90'); g.addColorStop(1, '#D9A866'); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, 606); for (let x = 0; x <= 1280; x += 32) c.lineTo(x, 604 + Math.sin(x * 0.02) * 3); c.lineTo(1280, 720); c.lineTo(0, 720); c.fill();
    c.strokeStyle = 'rgba(160,100,40,.18)'; c.lineWidth = 2; for (let y = 628; y < 720; y += 18) { c.beginPath(); for (let x = 0; x <= 1280; x += 24) c.lineTo(x, y + Math.sin(x * 0.03 + y) * 3); c.stroke(); }
    const R = rng(11);
    for (let i = 0; i < 26; i++) { const x = R() * 1170, y = 612 + R() * 100; c.strokeStyle = R() < 0.5 ? '#7FA845' : '#6B9A3A'; c.lineWidth = 2.4; c.lineCap = 'round'; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + k * 3, y - 8, x + k * 5, y - 12 - R() * 6); c.stroke(); } }
    for (let i = 0; i < 18; i++) { c.fillStyle = R() < 0.5 ? '#C9A27A' : '#B58A62'; ell(c, R() * 1170, 616 + R() * 96, 3 + R() * 4, 2 + R() * 2); c.fill(); }
    trunk(c);
    return cv;
  }
  function palmFar(c, x, y, h) { c.strokeStyle = '#8A9B7A'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 4, y - h * 0.5, x + 2, y - h); c.stroke(); c.fillStyle = '#8FAE84'; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.6; c.beginPath(); c.ellipse(x + 2 + Math.cos(a) * h * 0.22, y - h + Math.sin(a) * h * 0.12 + h * 0.08, h * 0.24, h * 0.06, a, 0, TAU); c.fill(); } }
  function trunk(c) { // the old sidr's gnarled trunk on the right; the fruit bough leaves it near the top
    const p = 'M1160 722 Q1192 650 1184 560 Q1176 470 1194 380 Q1206 300 1184 214 L1222 186 Q1246 262 1240 344 Q1236 430 1254 520 Q1266 620 1302 722 Z';
    c.fillStyle = '#7A5A40'; c.fill(P(p)); c.lineWidth = 3.4; c.strokeStyle = INK; c.stroke(P(p));
    c.lineCap = 'round';
    ln(c, 'M1204 700 Q1214 600 1206 520 Q1198 440 1214 350 Q1222 290 1206 230 M1232 690 Q1242 600 1236 520 M1220 470 Q1228 420 1224 370', '#5E4330', 3);
    ln(c, 'M1190 640 Q1198 580 1192 520 M1226 300 Q1232 260 1224 226', '#9A7A5C', 2.4);
    pf(c, 'M1150 722 Q1162 700 1180 704 L1176 722 Z M1290 722 Q1282 700 1262 702 L1270 722 Z', '#6E4E34', 2.4);
    ell(c, 1214, 450, 8, 12); fs(c, '#4E3626', 2);
  }
  /* ------------------------------------------------------- canopy layers */
  function blob(c, x, y, r, base, R) {
    circ(c, x, y, r); c.fillStyle = base; c.fill();
    for (let i = 0; i < r * 0.42; i++) { const a = R() * TAU, d = Math.sqrt(R()) * r * 0.9; ell(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 6.2, 3.4, R() * TAU); c.fillStyle = R() < 0.55 ? 'rgba(150,205,95,.55)' : 'rgba(20,60,20,.35)'; c.fill(); }
  }
  function makeCanopy() {
    const back = mk(1320, 330), front = mk(1320, 330);
    if (S.IMG.lt_canopy_back && S.IMG.lt_canopy_front) { back.c.drawImage(S.IMG.lt_canopy_back, 0, 0, 1320, 330); front.c.drawImage(S.IMG.lt_canopy_front, 0, 0, 1320, 330); return { back: back.cv, front: front.cv }; }
    const R = rng(7);
    let c = back.c; c.translate(20, 50);
    c.lineCap = 'round'; c.strokeStyle = '#6E4E34';
    for (const [x1, y1, x2, y2, w] of [[1200, 200, 980, 40, 18], [1050, 110, 760, 30, 12], [1200, 190, 1260, -20, 16], [900, 70, 600, 10, 10], [700, 40, 380, 60, 9], [480, 50, 160, 90, 8], [260, 80, 20, 120, 7]]) { c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 30, x2, y2); c.stroke(); }
    for (let i = 0; i < 70; i++) blob(c, -20 + R() * 1320, -40 + R() * 160, 38 + R() * 46, i % 3 ? '#2F6B2A' : '#357530', R);
    c = front.c; c.translate(20, 50);
    // the fruit bough: a tapered limb from the trunk to its tip, with a few twigs into the leaves
    const top = [], bot = [];
    for (let x = 1222; x >= 26; x -= 14) { const y = limbY(x), th = limbTh(x); top.push(x, y - th / 2); bot.push(x, y + th / 2); }
    c.beginPath(); c.moveTo(top[0], top[1]); for (let i = 2; i < top.length; i += 2) c.lineTo(top[i], top[i + 1]); c.quadraticCurveTo(14, limbY(20), bot[bot.length - 2], bot[bot.length - 1]); for (let i = bot.length - 2; i >= 0; i -= 2) c.lineTo(bot[i], bot[i + 1]); c.closePath();
    c.fillStyle = '#6E4E34'; c.fill(); c.lineWidth = 2.8; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#9A7A5C'; c.lineWidth = 2.2; c.beginPath(); for (let x = 1200; x >= 60; x -= 20) { const y = limbY(x) - limbTh(x) * 0.25; x === 1200 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    c.strokeStyle = '#6E4E34'; c.lineWidth = 5;
    for (let x = 90; x < 1180; x += 96) { const y = limbY(x); c.beginPath(); c.moveTo(x, y - 4); c.quadraticCurveTo(x + 14, y - 40, x + (x % 2 ? 26 : -20), y - 70); c.stroke(); }
    for (let i = 0; i < 46; i++) { const x = -10 + (i / 46) * 1300 + R() * 30, y = limbY(clamp(x, 0, 1280)) - 46 - R() * 70; blob(c, x, y, 26 + R() * 26, i % 2 ? '#3E8432' : '#4A9238', R); }
    for (let i = 0; i < 26; i++) { const x = R() * 1280, y = -30 + R() * 110; blob(c, x, y, 30 + R() * 30, '#3E8432', R); }
    // little sprigs hanging just below the bough
    for (let i = 0; i < 16; i++) { const x = 40 + i * 76 + R() * 20, y = limbY(x) + limbTh(x) * 0.4; c.strokeStyle = '#5A3A1E'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6, y + 14); c.stroke(); for (let k = 0; k < 4; k++) { ell(c, x + 2 + k * 2 + (k % 2 ? 6 : -5), y + 4 + k * 4, 6, 3.2, k % 2 ? 0.6 : -0.6); c.fillStyle = k % 2 ? '#5DA34A' : '#4A9238'; c.fill(); } }
    return { back: back.cv, front: front.cv };
  }
  function makeCluster() { const { cv, c } = mk(80, 50); const R = rng(3); for (const [x, y, r] of [[28, 26, 18], [46, 22, 20], [60, 28, 14], [38, 34, 14]]) blob(c, x, y, r, '#4FA03C', R); return cv; }
  const RUSTLE = [[150, 0.9], [330, 2.1], [470, 0.3], [600, 1.6], [790, 2.8], [930, 1.1], [1060, 0.6], [1140, 2.3], [250, 1.9], [700, 0.8]];

  /* ---------------------------------------------------------- fruit sprite */
  const FSZ = RF * 2 + 40, FCX = FSZ / 2, FCY = FSZ / 2 + 6;
  function fruitImg(ch) {
    if (FR[ch]) return FR[ch];
    const { cv, c } = mk(FSZ, FSZ); c.translate(FCX, FCY);
    if (S.IMG.lt_fruit) c.drawImage(S.IMG.lt_fruit, -RF - 12, -RF - 22, RF * 2 + 24, RF * 2 + 30);
    else {
      const g = c.createRadialGradient(-RF * 0.35, -RF * 0.42, RF * 0.1, 0, 0, RF * 1.05);
      g.addColorStop(0, '#FFEBA6'); g.addColorStop(0.45, '#F7B53E'); g.addColorStop(0.85, '#E3892A'); g.addColorStop(1, '#C8691C');
      ell(c, 0, 0, RF, RF * 0.97); c.fillStyle = g; c.fill(); c.lineWidth = 3; c.strokeStyle = '#7A3A10'; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.5)'; ell(c, -RF * 0.45, -RF * 0.52, RF * 0.2, RF * 0.11, -0.6); c.fill();
      c.lineCap = 'round'; c.strokeStyle = '#6B3E1A'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(0, -RF * 0.92); c.quadraticCurveTo(2, -RF - 6, 6, -RF - 10); c.stroke();
      c.beginPath(); c.moveTo(4, -RF - 7); c.quadraticCurveTo(16, -RF - 18, 25, -RF - 9); c.quadraticCurveTo(14, -RF - 2, 4, -RF - 7); c.fillStyle = '#5DA34A'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = '#2E5A1E'; c.stroke();
    }
    if (ch) drawLetter(c, ch, 0, 3, RF * 1.32, RF * 1.58, '#3A1606', '#FFF2D0', 6);
    return (FR[ch] = cv);
  }
  function drawFruit(c, ch, x, y, r, rot, sx, a) {
    const im = fruitImg(ch), k = r / RF;
    c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (sx !== 1) c.scale(sx, 1); if (a < 1) c.globalAlpha = a;
    c.drawImage(im, -FCX * k, -FCY * k, FSZ * k, FSZ * k); c.restore();
  }

  /* --------------------------------------------------------------- pictures */
  function drawPicture(c, W, x, y, size) {
    const im = S.IMG['lt_w_' + W.id];
    c.save(); c.translate(x, y); rr(c, -size / 2, -size / 2, size, size, size * 0.12); c.clip();
    if (im) c.drawImage(im, -size / 2, -size / 2, size, size);
    else { c.scale(size / 100, size / 100); c.fillStyle = '#FFF8EA'; c.fillRect(-50, -50, 100, 100); c.lineJoin = 'round'; c.lineCap = 'round'; const f = PIC[W.w]; if (f) f(c); }
    c.restore();
  }
  /* -------------------------------------------------------------- the sign */
  function panelBase(G) {
    const P = G.P, W = G.word, key = W.w + '|' + S.lang() + '|' + G.L.ghost + '|' + RS;
    if (PANEL.key === key && PANEL.cv) return PANEL.cv;
    const m = 12, o = mk(P.w + 2 * m, P.h + 2 * m), c = o.c; c.translate(m, m);
    c.fillStyle = 'rgba(60,30,10,.28)'; rr(c, 5, 8, P.w, P.h, 20); c.fill();
    if (S.IMG.lt_panel) c.drawImage(S.IMG.lt_panel, 0, 0, P.w, P.h);
    else {
      const g = c.createLinearGradient(0, 0, 0, P.h); g.addColorStop(0, '#CE9254'); g.addColorStop(1, '#A8693A');
      rr(c, 0, 0, P.w, P.h, 20); c.fillStyle = g; c.fill(); c.lineWidth = 3.4; c.strokeStyle = INK; c.stroke();
      c.strokeStyle = 'rgba(90,45,15,.35)'; c.lineWidth = 1.6; for (const y of [6, P.h - 6]) { c.beginPath(); c.moveTo(18, y); c.quadraticCurveTo(P.w / 2, y + (y < 20 ? 3 : -3), P.w - 18, y); c.stroke(); }
    }
    rr(c, 11, 11, P.w - 22, P.h - 22, 13); c.fillStyle = '#FFF6E2'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#7A4A22'; c.stroke();
    rr(c, P.px0 - 3, P.py0 - 3, P.pic + 6, P.pic + 6, 15); c.fillStyle = '#FFFFFF'; c.fill(); c.lineWidth = 2.6; c.strokeStyle = INK; c.stroke();
    drawPicture(c, W, P.px0 + P.pic / 2, P.py0 + P.pic / 2, P.pic);
    if (S.lang() === 'en') { c.font = 'bold 15px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#7A4A22'; c.fillText(W.en, P.px0 + P.pic / 2, P.py0 + P.pic + 13); }
    c.font = `bold ${P.F}px Baloo`; c.textAlign = 'right'; c.textBaseline = 'alphabetic'; c.fillStyle = 'rgba(43,26,18,.2)'; c.fillText(W.w, P.wr, P.wy);
    for (let k = 0; k < P.slots.length; k++) {
      const s = P.slots[k]; circ(c, s.x, s.y, P.R + 3); c.fillStyle = '#EAD3A6'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#B08850'; c.stroke();
      circ(c, s.x, s.y + 2, P.R - 2); c.fillStyle = 'rgba(176,136,80,.22)'; c.fill();
      if (G.L.ghost) drawLetter(c, W.letters[k], s.x, s.y, P.R * 1.3, P.R * 1.62, 'rgba(43,26,18,.34)');
    }
    for (const s of [-1, 1]) { circ(c, P.w / 2 + s * (P.w / 2 - 34), 6, 4.4); fs(c, '#9A9890', 1.8); }
    PANEL.key = key; PANEL.cv = o.cv; return o.cv;
  }
  function drawPanel(c, G) {
    const P = G.P, W = G.word, t = G.clock;
    const intro = G.phase === 'intro' ? easeBack(clamp(G.phaseT / 0.75, 0, 1)) : 1, dy = (1 - intro) * -280;
    const fl = G.phase === 'swap' ? Math.max(0.03, Math.abs(Math.cos(Math.PI * clamp(G.phaseT / 0.44, 0, 1)))) : 1;
    c.save(); c.translate(P.x0 + P.w / 2, P.y0 + dy); c.rotate(Math.sin(t * 0.9) * (S.REDUCED ? 0.002 : 0.006) + G.wind * 0.00004);
    for (const s of [-1, 1]) { const rx = s * (P.w / 2 - 34); c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 6.4; c.beginPath(); c.moveTo(rx * 0.86, -P.y0 - dy - 12); c.lineTo(rx, 6); c.stroke(); c.strokeStyle = '#C9A26A'; c.lineWidth = 3.8; c.stroke(); }
    c.translate(0, P.h / 2); c.scale(1, fl); c.translate(-P.w / 2, -P.h / 2);
    c.drawImage(panelBase(G), -12, -12, P.w + 24, P.h + 24);
    c.font = `bold ${P.F}px Baloo`; c.textAlign = 'right'; c.textBaseline = 'alphabetic';
    const done = G.phase === 'cele' || G.phase === 'cards' || (G.phase === 'swap' && !G.swapped);
    if (done) { const pulse = 0.5 + 0.5 * Math.sin(t * 7); c.save(); c.shadowColor = '#FFC93A'; c.shadowBlur = 12 + 12 * pulse; c.fillStyle = INK; c.fillText(W.w, P.wr, P.wy); c.restore(); c.fillStyle = INK; c.fillText(W.w, P.wr, P.wy); }
    else if (G.filled > 0) { c.fillStyle = INK; c.fillText(litText(W, G.filled), P.wr, P.wy); }
    for (let k = 0; k < P.slots.length; k++) {
      const s = P.slots[k];
      if (G.slotOn[k]) drawFruit(c, W.letters[k], s.x, s.y, P.R * (1 + 0.38 * Math.sin(G.slotPop[k] * Math.PI)) * (done ? 1 + 0.06 * Math.sin(t * 9 + k) : 1), 0, 1, 1);
      else if (k === G.pos && G.phase === 'play' && G.need) {
        const pu = Math.sin(t * 6); c.strokeStyle = 'rgba(226,150,30,' + (0.55 + 0.45 * pu) + ')'; c.lineWidth = 3.6; circ(c, s.x, s.y, P.R + 6 + pu * 1.6); c.stroke();
        if (!G.L.ghost && G.reveal > 0) drawLetter(c, W.letters[k], s.x, s.y, P.R * 1.3, P.R * 1.62, 'rgba(43,26,18,' + (0.5 * Math.min(1, G.reveal * 2)) + ')');
      }
    }
    c.restore();
  }

  /* ------------------------------------------------------- fennec + basket */
  function makeBasket() {
    const back = mk(184, 60), front = mk(184, 80);
    // back: the dark inside and the far half of the braided rim (local y -110..-50)
    let c = back.c; c.translate(92, 110);
    if (S.IMG.lt_basket_back) c.drawImage(S.IMG.lt_basket_back, -92, -110, 184, 60);
    else {
      ell(c, 0, -80, 80, 17); c.fillStyle = '#6B3E16'; c.fill(); ell(c, 0, -77, 68, 11); c.fillStyle = '#4E2A0E'; c.fill();
      c.beginPath(); c.ellipse(0, -80, 82, 18, 0, Math.PI, TAU); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#C9963F'; c.stroke();
      c.setLineDash([5, 6]); c.lineWidth = 3; c.strokeStyle = '#F0CD80'; c.stroke(); c.setLineDash([]);
    }
    // front: the woven body and the near half of the rim (local y -100..-20)
    c = front.c; c.translate(92, 100);
    if (S.IMG.lt_basket_front) c.drawImage(S.IMG.lt_basket_front, -92, -100, 184, 80);
    else {
      const body = new Path2D(); body.moveTo(-82, -80); body.lineTo(-62, -30); body.quadraticCurveTo(0, -16, 62, -30); body.lineTo(82, -80); body.ellipse(0, -80, 82, 18, 0, 0, Math.PI, false); body.closePath();
      c.fillStyle = '#E3B464'; c.fill(body);
      c.save(); c.clip(body);
      c.strokeStyle = 'rgba(150,100,40,.55)'; c.lineWidth = 2; for (let x = -84; x < 90; x += 9) { c.beginPath(); c.moveTo(x, -66); c.lineTo(x * 0.76, -20); c.stroke(); }
      c.fillStyle = '#C8342A'; c.fillRect(-90, -62, 180, 9); c.fillStyle = '#FFF2D0'; for (let x = -88; x < 90; x += 12) { c.beginPath(); c.moveTo(x, -53); c.lineTo(x + 6, -61); c.lineTo(x + 12, -53); c.fill(); }
      c.fillStyle = '#2E8B57'; c.fillRect(-90, -45, 180, 7); c.fillStyle = '#F2C230'; for (let x = -86; x < 90; x += 14) { circ(c, x, -41.5, 2); c.fill(); }
      c.restore();
      c.lineWidth = 2.8; c.strokeStyle = INK; c.stroke(body);
      c.beginPath(); c.ellipse(0, -80, 82, 18, 0, 0, Math.PI); c.lineWidth = 10; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6.6; c.strokeStyle = '#C9963F'; c.stroke();
      c.setLineDash([5, 6]); c.lineWidth = 3; c.strokeStyle = '#F0CD80'; c.stroke(); c.setLineDash([]);
    }
    return { back: back.cv, front: front.cv };
  }
  function fennecFrame(c, G, run) { // painted frames when the owner's art arrives
    const I = S.IMG; let n = 'lt_fennec_idle';
    if (G.sad > 0) n = 'lt_fennec_sad'; else if (G.happy > 0) n = 'lt_fennec_happy'; else if (run > 0.2) n = Math.floor(G.hopPh / Math.PI) % 2 ? 'lt_fennec_run2' : 'lt_fennec_run1';
    const im = I[n] || I.lt_fennec_idle; c.save(); c.scale(G.face < 0 ? -1 : 1, 1); c.drawImage(im, -100, -200, 200, 200); c.restore();
  }
  function drawFennec(c, G, part) {
    const t = G.clock, run = clamp(Math.abs(G.fvx) / 380, 0, 1);
    let hy = Math.abs(Math.sin(G.hopPh)) * 7 * run;
    if (G.jump > 0) hy += Math.abs(Math.sin((0.7 - G.jump) / 0.35 * Math.PI)) * 20;
    const sq = G.squash;
    c.save(); c.translate(G.fx, GY - hy); c.rotate(clamp(G.fvx / 2600, -0.1, 0.1)); c.scale(1 + sq * 0.05, 1 - sq * 0.06);
    if (!BASK) BASK = makeBasket();
    if (part === 1) {
      c.drawImage(BASK.front, -92, -100, 184, 80);
      for (const s of [-1, 1]) { ell(c, s * 79, -84, 11, 9); fs(c, '#F0C27D', 2.4); ln(c, `M${s * 75} -90 L${s * 75} -84 M${s * 81} -91 L${s * 81} -85`, 'rgba(43,26,18,.6)', 1.4); }
      c.restore(); return;
    }
    if (S.IMG.lt_fennec_idle) { fennecFrame(c, G, run); c.drawImage(BASK.back, -92, -110, 184, 60); c.restore(); return; }
    const side = -(G.face || 1), lift = Math.sin(G.hopPh) * 6 * run;
    // tail on the side away from the run
    c.save(); c.translate(side * 26, -44); c.scale(side, 1); c.rotate(Math.sin(t * 1.8) * 0.12 - G.wind * 0.0012 * side);
    pf(c, 'M0 0 Q28 -4 42 -36 Q48 -54 36 -62 Q26 -46 16 -36 Q6 -24 -6 -14 Z', '#E8B46A', 2.4); pf(c, 'M42 -36 Q48 -54 36 -62 Q33 -52 30 -46 Q37 -42 42 -36 Z', '#FFF4E0', 0);
    c.restore();
    // legs and feet
    for (const [x, l] of [[-18, Math.max(0, lift)], [18, Math.max(0, -lift)]]) { rr(c, x - 8, -36 - l, 16, 34, 7); fs(c, '#E8B46A', 2.4); ell(c, x, -3 - l, 12, 6); fs(c, '#F6D49A', 2.2); }
    // body
    ell(c, 0, -62, 38, 34); fs(c, '#F0C27D', 2.6); ell(c, 0, -56, 22, 22); fs(c, '#FFF4E0', 0);
    for (const s of [-1, 1]) { c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 15; c.beginPath(); c.moveTo(s * 28, -74); c.lineTo(s * 70, -86); c.stroke(); c.strokeStyle = '#E8B46A'; c.lineWidth = 10; c.stroke(); }
    // head: ears droop when a wrong letter lands, lean back on the run, flick now and then
    const hx = clamp(G.fvx * 0.012, -8, 8);
    c.save(); c.translate(hx, -128);
    const droop = G.sad > 0 ? Math.min(1, (1.1 - G.sad) / 0.15) * Math.min(1, G.sad / 0.3) * 0.95 : 0;
    const lag = clamp(-G.fvx * 0.00035, -0.3, 0.3) - G.wind * 0.0012, flick = (t % 4.3) < 0.18 ? Math.sin((t % 4.3) / 0.18 * Math.PI) * 0.25 : 0, wig = G.happy > 0 ? Math.sin(t * 22) * 0.07 : 0;
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 19, -20); c.rotate(s * droop + lag + (s < 0 ? -flick : 0) + wig * s);
      pf(c, s < 0 ? 'M-13 8 L-25 -46 L13 -8 Z' : 'M13 8 L25 -46 L-13 -8 Z', '#F0C27D', 2.6);
      pf(c, s < 0 ? 'M-9 3 L-19 -34 L6 -6 Z' : 'M9 3 L19 -34 L-6 -6 Z', '#F7A8A0', 0);
      c.restore();
    }
    pf(c, 'M-24 26 Q0 36 24 26 L25 33 Q0 44 -25 33 Z', '#2A7FE0', 2); circ(c, 0, 38, 4.4); fs(c, '#E2B33C', 1.6);
    ell(c, 0, 0, 36, 31); fs(c, '#F0C27D', 2.6);
    pf(c, 'M-36 4 L-46 10 L-34 14 Z M36 4 L46 10 L34 14 Z', '#F0C27D', 2);
    ell(c, 0, 13, 17, 12); fs(c, '#FFF4E0', 0);
    ell(c, 0, 6, 5.2, 3.8); c.fillStyle = INK; c.fill();
    c.fillStyle = 'rgba(247,120,110,.35)'; ell(c, -22, 9, 5.4, 3.2); c.fill(); ell(c, 22, 9, 5.4, 3.2); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = 'round';
    if (G.happy > 0) { ln(c, 'M-18 -4 Q-13 -11 -8 -4 M8 -4 Q13 -11 18 -4', INK, 2.8); ln(c, 'M-7 13 Q0 21 7 13', INK, 2.4); }
    else if (G.sad > 0) { for (const s of [-1, 1]) { ell(c, s * 13, -4, 3.8, 4.6); c.fillStyle = INK; c.fill(); } ln(c, 'M-19 -14 L-8 -11 M19 -14 L8 -11', INK, 2.4); ln(c, 'M-6 18 Q0 13 6 18', INK, 2.4); }
    else {
      if (G.blink < 0) ln(c, 'M-17 -5 L-9 -5 M9 -5 L17 -5', INK, 2.6);
      else for (const s of [-1, 1]) { ell(c, s * 13, -5, 4.4, 5.6); c.fillStyle = INK; c.fill(); circ(c, s * 13 + 1.5, -7.5, 1.6); c.fillStyle = '#fff'; c.fill(); }
      ln(c, 'M-6 13 Q-3 16 0 13 Q3 16 6 13', INK, 2.2);
    }
    c.restore();
    c.drawImage(BASK.back, -92, -110, 184, 60);
    c.restore();
  }
  /* ----------------------------------------------------------------- birds */
  function drawBird(c, G, b) {
    const x = b.x + G.sw.sx, y = limbY(b.x) + G.sw.k * (1210 - b.x) - limbTh(b.x) * 0.5;
    let hop = 0; if (b.act === 3) hop = Math.sin(Math.min(1, b.t / 0.45) * Math.PI) * 10; if (b.act === 4) hop = Math.abs(Math.sin(b.t * 8)) * 12;
    c.save(); c.translate(x, y - hop + Math.sin(G.clock * 3 + b.x) * 0.8); c.scale(b.face, 1);
    const im = S.IMG[b.kind ? 'lt_weaver' : 'lt_hoopoe'];
    if (im) { c.drawImage(im, -24, -44, 48, 48); c.restore(); return; }
    const peck = b.act === 1 ? Math.sin(Math.min(1, b.t / 0.6) * Math.PI) * 0.6 : 0, sing = b.act === 2 && Math.sin(b.t * 18) > 0, flap = b.act === 4 ? Math.sin(b.t * 30) * 0.5 : 0;
    ln(c, 'M-3 -6 L-4 0 M3 -6 L4 0', INK, 1.8);
    if (b.kind === 0) { // hoopoe (هدهد): sandy orange, striped wings, a fan crest
      pf(c, 'M-10 -12 L-26 -6 L-22 -14 Z', '#2B2420', 1.4);
      ell(c, 0, -13, 13, 8.5); fs(c, '#E8A46A', 2);
      c.save(); c.translate(-2, -14); c.rotate(-0.2 - flap); pf(c, 'M-12 -2 Q0 -8 10 0 Q0 6 -12 4 Z', '#2B2420', 1.6); ln(c, 'M-8 -3 L-6 4 M-3 -4 L-1 4 M2 -4 L3 3', '#FFF4E0', 1.6); c.restore();
      c.save(); c.translate(9, -21); c.rotate(peck);
      for (let i = 0; i < 5; i++) { c.save(); c.rotate(-1.2 + i * 0.32 - (sing ? 0.15 : 0)); pf(c, 'M0 0 L-2 -13 Q0 -16 2 -13 Z', '#E8904A', 1.2); circ(c, 0, -13.5, 1.6); c.fillStyle = '#2B2420'; c.fill(); c.restore(); }
      circ(c, 0, 0, 6.5); fs(c, '#E8A46A', 2);
      c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(5, 1); c.quadraticCurveTo(12, 2, 17, sing ? 1 : 6); c.stroke();
      circ(c, 2, -1, 1.4); c.fillStyle = INK; c.fill(); c.restore();
    } else {            // weaver bird (طائر النسّاج): yellow with a black face
      pf(c, 'M-10 -11 L-22 -6 L-20 -13 Z', '#B8962A', 1.4);
      ell(c, 0, -12, 11, 8); fs(c, '#F2C230', 2);
      c.save(); c.translate(-2, -13); c.rotate(-0.2 - flap); pf(c, 'M-10 -2 Q0 -7 8 0 Q0 5 -10 3 Z', '#8A7A2A', 1.4); c.restore();
      c.save(); c.translate(8, -19); c.rotate(peck);
      circ(c, 0, 0, 6); fs(c, '#F2C230', 2); pf(c, 'M0 -3 Q6 -4 6 2 Q2 5 -2 3 Z', '#2B2420', 0);
      poly(c, [5, -2, 11, sing ? -3 : 0, 5, 2], '#3A3A3A', 1.2); circ(c, 2, -1, 1.2); c.fillStyle = '#E0483B'; c.fill(); c.restore();
    }
    c.restore();
  }

  /* -------------------------------------------------------------- drawing */
  function hand(c, x, y, a) {
    c.save(); c.globalAlpha = a; c.translate(x, y);
    pf(c, 'M-6 -30 Q-6 -36 0 -36 Q6 -36 6 -30 L6 -8 Q16 -12 18 -4 Q24 -6 26 2 Q32 2 32 10 L30 26 Q26 38 10 38 L-6 38 Q-16 36 -20 26 L-26 6 Q-28 -2 -20 -2 Q-14 -2 -6 8 Z', '#FFF8EA', 3);
    ln(c, 'M6 -8 L6 4 M18 -4 L18 6', 'rgba(43,26,18,.5)', 2);
    c.restore();
  }
  function arrows(c, x, y, a) { c.save(); c.globalAlpha = a; c.strokeStyle = '#FFF8EA'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 70, y); c.lineTo(x + 70, y); c.moveTo(x - 70, y); c.lineTo(x - 56, y - 10); c.moveTo(x - 70, y); c.lineTo(x - 56, y + 10); c.moveTo(x + 70, y); c.lineTo(x + 56, y - 10); c.moveTo(x + 70, y); c.lineTo(x + 56, y + 10); c.stroke(); c.restore(); }
  function badge(c, x, y, ok) { circ(c, x, y, 11); fs(c, ok ? '#3FAE4A' : '#E0483B', 2.4); c.strokeStyle = '#FFFFFF'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); if (ok) { c.moveTo(x - 5, y); c.lineTo(x - 1, y + 4); c.lineTo(x + 6, y - 4); } else { c.moveTo(x - 4.5, y - 4.5); c.lineTo(x + 4.5, y + 4.5); c.moveTo(x + 4.5, y - 4.5); c.lineTo(x - 4.5, y + 4.5); } c.stroke(); }
  function drawCard(c, W, x, y, w, h, isNew, locked, bounce) {
    c.save(); c.translate(x, y); if (bounce) c.scale(1 + bounce * 0.08, 1 + bounce * 0.08);
    c.fillStyle = 'rgba(60,30,10,.25)'; rr(c, -w / 2 + 3, -h / 2 + 5, w, h, 16); c.fill();
    rr(c, -w / 2, -h / 2, w, h, 16); c.fillStyle = locked ? '#EADFC8' : '#FFF6E2'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    const en = S.lang() === 'en', ps = Math.min(w - 22, h - (en ? 74 : 60)), py = -h / 2 + 10 + ps / 2;
    if (locked) {
      circ(c, 0, py, ps * 0.36); c.fillStyle = 'rgba(176,136,80,.25)'; c.fill(); c.setLineDash([6, 5]); c.lineWidth = 2.4; c.strokeStyle = 'rgba(122,74,34,.6)'; c.stroke(); c.setLineDash([]);
      otext(c, '؟', 0, py + 2, ps * 0.42, 'rgba(122,74,34,.7)');
    } else {
      rr(c, -ps / 2 - 2, py - ps / 2 - 2, ps + 4, ps + 4, ps * 0.14); c.fillStyle = '#FFFFFF'; c.fill(); c.lineWidth = 2; c.strokeStyle = 'rgba(43,26,18,.6)'; c.stroke();
      drawPicture(c, W, 0, py, ps);
      let fsz = Math.min(36, h * 0.2); c.font = `bold ${fsz}px Baloo`; const tw = c.measureText(W.w).width; if (tw > w - 16) fsz *= (w - 16) / tw;
      otext(c, W.w, 0, h / 2 - (en ? 40 : 26), fsz, INK);
      if (en) otext(c, W.en, 0, h / 2 - 16, Math.min(15, h * 0.09), '#7A4A22');
    }
    if (isNew) { c.save(); c.translate(w / 2 - 26, -h / 2 + 12); c.rotate(0.35); rr(c, -30, -11, 60, 22, 8); fs(c, '#E0483B', 2); otext(c, S.t('newTag'), 0, 1, 15, '#FFFFFF'); c.restore(); }
    c.restore();
  }
  function draw(c) {
    const G = S.G, t = G ? G.clock : 0;
    if (!BG) BG = makeBg();
    c.drawImage(BG, 0, 0, 1280, 720);
    if (S.state === 'album') { drawAlbum(c); return; }
    if (!fontOK || !G) return;
    if (!CAN) CAN = makeCanopy();
    if (!CLU) CLU = makeCluster();
    const sw = G.sw;
    c.save(); c.transform(1, -sw.kb, 0, 1, sw.sxb, sw.kb * 1210); c.drawImage(CAN.back, -20, -50, 1320, 330); c.restore();
    c.save(); c.transform(1, -sw.k, 0, 1, sw.sx, sw.k * 1210); c.drawImage(CAN.front, -20, -50, 1320, 330);
    for (const [x, ph] of RUSTLE) { const y = limbY(x) - 70 - (x % 3) * 14; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2.6 + ph) * (S.REDUCED ? 0.03 : 0.09) + G.wind * 0.001); c.drawImage(CLU, -40, -25, 80, 50); c.restore(); }
    c.restore();
    // hanging fruits
    for (const s of G.spots) {
      if (s.st === 'empty') continue;
      const p = spotPos(G, s);
      c.strokeStyle = '#5A3A1E'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.ax, p.ay); c.lineTo(p.ax + Math.sin(p.th) * s.len, p.ay + Math.cos(p.th) * s.len); c.stroke();
      const sx = s.nch && s.flipD <= 0 ? Math.max(0.06, Math.abs(Math.cos(Math.PI * clamp(s.flipT / 0.32, 0, 1)))) : 1;
      if (s.st === 'shake') { c.strokeStyle = 'rgba(255,255,255,' + (0.45 + 0.35 * Math.sin(s.t * 30)) + ')'; c.lineWidth = 4; circ(c, p.x, p.y, p.r + 7); c.stroke(); }
      drawFruit(c, s.ch, p.x, p.y, p.r, p.th * 0.7, sx, s.st === 'grow' ? clamp(s.grow * 2.5, 0, 1) : 1);
    }
    for (const b of G.birds) drawBird(c, G, b);
    drawPanel(c, G);
    // shadows on the ground: fruits (they sharpen as they come down) and the fennec
    c.fillStyle = '#46280F';
    for (const f of G.falls) { if (f.st === 'gone' || f.st === 'poof') continue; const k = clamp((f.y - 260) / (GY - 260), 0, 1); c.globalAlpha = (0.06 + 0.2 * k) * f.a; ell(c, f.x, GY + 8, RF * (0.5 + 0.45 * k), RF * (0.13 + 0.11 * k)); c.fill(); }
    const run = clamp(Math.abs(G.fvx) / 380, 0, 1); c.globalAlpha = 0.24; ell(c, G.fx, GY + 6, 66 - Math.abs(Math.sin(G.hopPh)) * 8 * run, 10); c.fill(); c.globalAlpha = 1;
    for (const f of G.falls) if (f.st === 'ground') drawFruit(c, f.ch, f.x, f.y + f.sq * 6, RF * (1 + f.sq * 0.1), f.rot, 1 + f.sq * 0.12, f.a);
    drawFennec(c, G, 0);
    for (const f of G.falls) {
      if (f.st === 'fall' || f.st === 'past' || f.st === 'rim' || f.st === 'out') drawFruit(c, f.ch, f.x, f.y, RF * (f.st === 'fall' || f.st === 'past' ? lerp(RH / RF, 1, easeOut(Math.min(1, f.t / 0.35))) : 1), f.rot, 1, f.st === 'out' ? 0.85 : 1);
      else if (f.st === 'poof') drawFruit(c, f.ch, f.x, f.y, RF * (1 + (1 - f.a) * 0.5), f.rot, 1, f.a);
    }
    drawFennec(c, G, 1);
    for (const fl of G.flights) { const p = flightPos(fl); drawFruit(c, fl.ch, p.x, p.y, p.r, Math.sin(p.e * Math.PI) * 0.3, 1, 1); }
    // particles
    for (const p of G.parts) {
      const a = 1 - p.t / p.life; c.globalAlpha = p.k === 'l' || p.k === 'L' ? Math.min(1, a * 3) : a;
      if (p.k === 'l' || p.k === 'L') { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); ell(c, 0, 0, p.r, p.r * 0.48); c.fillStyle = p.col; c.fill(); c.strokeStyle = 'rgba(30,60,20,.6)'; c.lineWidth = p.k === 'L' ? 2 : 1.2; c.beginPath(); c.moveTo(-p.r, 0); c.lineTo(p.r, 0); c.stroke(); if (p.k === 'L') { c.lineWidth = 2; c.strokeStyle = INK; ell(c, 0, 0, p.r, p.r * 0.48); c.stroke(); } c.restore(); }
      else if (p.k === 'c') { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.col; c.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9); c.restore(); }
      else { c.fillStyle = p.col; circ(c, p.x, p.y, p.k === 's' ? p.r * (0.5 + a * 0.5) : p.r); c.fill(); }
    }
    c.globalAlpha = 1;
    for (const x of G.texts) { const k = x.t / x.life, s = x.big ? 38 : 26; c.globalAlpha = Math.min(1, (1 - k) * 2.5); otext(c, x.s, x.x, x.y - k * 40, s * (x.big ? 0.8 + 0.2 * easeBack(Math.min(1, x.t * 4)) : 1), x.col || '#FFFFFF', INK, x.big ? 6 : 5); }
    c.globalAlpha = 1;
    if (G.bubble) { // what went wrong: the letter that was needed, next to the look-alike that was caught
      const b = G.bubble, a = Math.min(1, b.t * 6) * Math.min(1, (1.7 - b.t) * 4), x = clamp(G.fx, 130, 1150), y = RIM - 204, s = easeBack(Math.min(1, b.t * 5));
      c.save(); c.globalAlpha = Math.max(0, a); c.translate(x, y); c.scale(s, s);
      rr(c, -96, -60, 192, 108, 22); fs(c, '#FFF8EA', 3); poly(c, [-14, 46, 0, 68, 14, 46], '#FFF8EA', 0); ln(c, 'M-14 47 L0 68 L14 47', INK, 3);
      otext(c, S.t('oops'), 0, -38, 24, '#C8342A');
      drawFruit(c, b.good, 42, 10, 28, 0, 1, 1); badge(c, 63, 32, true);
      drawFruit(c, b.bad, -46, 14, 21, 0, 1, 0.7); badge(c, -29, 32, false);
      c.restore();
    }
    if (!G.demo && S.state === 'play') {
      if (G.banner < 2.3) { // the level's theme at the start
        const k = G.banner, a = clamp(k * 4, 0, 1) * clamp((2.3 - k) * 3, 0, 1), y = 420 - (1 - easeOut(clamp(k * 2.5, 0, 1))) * 40;
        c.globalAlpha = a; rr(c, 400, y - 46, 480, 92, 26); fs(c, '#13294B', 0); c.lineWidth = 4; c.strokeStyle = '#E2B33C'; c.stroke();
        otext(c, S.t('names')[G.li], 640, y - 8, 40, '#FFE07A'); otext(c, S.t('level') + ' ' + S.num(G.li + 1), 640, y + 28, 20, '#FFF6E4'); c.globalAlpha = 1;
      }
      if (G.tut === 0 && G.banner > 1.4) { const a = 0.75 + 0.25 * Math.sin(t * 4), hx = G.fx + Math.sin(t * 2.2) * 120; otext(c, S.t('dragHint'), 640, 470, 30, '#FFE07A', INK, 6); arrows(c, hx, 612, a); hand(c, hx, 662, a); }
      else if (G.tut === 1 && G.need) {
        otext(c, S.t('catchHint').replace('{c}', G.need), 640, 470, 30, '#FFE07A', INK, 6);
        const pu = Math.sin(t * 6), f = G.falls.find(q => q.st === 'fall' && q.ch === G.need);
        c.strokeStyle = 'rgba(255,224,122,' + (0.6 + 0.4 * pu) + ')'; c.lineWidth = 5;
        if (f) { circ(c, f.x, f.y, RF + 10 + pu * 3); c.stroke(); }
        else for (const s of G.spots) if (s.st === 'hang' && s.ch === G.need) { const p = spotPos(G, s); circ(c, p.x, p.y, p.r + 9 + pu * 3); c.stroke(); }
      }
    }
    if (G.phase === 'cards') { // the level's words as album cards
      const k = G.phaseT, n = G.words.length, cw = 168, ch = 200, gap = 18, x0 = 640 + (n * cw + (n - 1) * gap) / 2 - cw / 2;
      c.fillStyle = '#13294B'; c.globalAlpha = 0.45 * clamp(k * 3, 0, 1); c.fillRect(0, 0, 1280, 720); c.globalAlpha = clamp(k * 3, 0, 1);
      otext(c, S.t('levelWords'), 640, 262, 34, '#FFE07A', INK, 6); c.globalAlpha = 1;
      for (let i = 0; i < n; i++) { const e = easeBack(clamp((k - i * 0.1) / 0.45, 0, 1)); if (e <= 0) continue; c.save(); c.translate(x0 - i * (cw + gap), 410); c.scale(e, e); drawCard(c, G.words[i], 0, 0, cw, ch, G.newWords.indexOf(G.words[i].w) >= 0, false, 0); c.restore(); }
    }
  }

  /* ------------------------------------------------------------- album UI */
  const CATS = ['food', 'animal', 'nature', 'home', 'place'];
  let albumCat = 'food', albumTop = null, albumHit = [], albumBounce = { w: '', t: 0 };
  const $ = id => document.getElementById(id);
  function buildTabs() {
    $('albumTitle').textContent = S.t('album') + ': ' + albumN(album().length);
    $('albumTabs').innerHTML = CATS.map(k => `<button class="btn small${k === albumCat ? ' on' : ''}" data-k="${k}">${S.t('cats')[k]}</button>`).join('');
    $('albumTabs').querySelectorAll('button').forEach(b => { b.onclick = () => { albumCat = b.dataset.k; buildTabs(); }; });
  }
  function openAlbum() { SND.unlock(); S.state = 'album'; $('scrMenu').classList.add('hidden'); $('scrAlbum').classList.remove('hidden'); albumTop = null; buildTabs(); }
  function closeAlbum() { $('scrAlbum').classList.add('hidden'); $('scrMenu').classList.remove('hidden'); S.state = 'menu'; }
  function drawAlbum(c) {
    c.fillStyle = 'rgba(255,246,228,.55)'; c.fillRect(0, 0, 1280, 720);
    if (!fontOK) return;
    if (albumTop == null) { const r = $('albumTabs').getBoundingClientRect(); albumTop = r.height ? clamp(S.toBoard({ clientX: r.left, clientY: r.bottom }).y + 10, 80, 300) : 160; }
    const list = WL.filter(a => a[3] === albumCat).map(a => WORDS[a[0]]), have = album(), cols = 6, rows = Math.ceil(list.length / cols);
    const gap = 10, cw = (1280 - 60 - (cols - 1) * gap) / cols, chh = Math.min(190, (712 - albumTop - (rows - 1) * gap) / rows);
    albumHit = [];
    list.forEach((W, i) => {
      const col = i % cols, row = Math.floor(i / cols), x = 1280 - 30 - cw / 2 - col * (cw + gap), y = albumTop + chh / 2 + row * (chh + gap);
      const bo = albumBounce.w === W.w ? Math.max(0, 1 - (S.time - albumBounce.t) * 3) * Math.sin((S.time - albumBounce.t) * 20) : 0;
      drawCard(c, W, x, y, cw - 4, chh - 4, false, have.indexOf(W.w) < 0, bo);
      albumHit.push({ W, x, y, w: cw, h: chh });
    });
  }
  function albumTap(p) { const have = album(); for (const h of albumHit) if (Math.abs(p.x - h.x) < h.w / 2 && Math.abs(p.y - h.y) < h.h / 2 && have.indexOf(h.W.w) >= 0) { albumBounce = { w: h.W.w, t: S.time }; speak(h.W.w); SND.play('pop'); } }

  /* ----------------------------------------------------------------- boot */
  S = MINI({
    id: 'letters', TXT, levels: LEVELS, keys: [0, 4, 7, 2, 5], edge: '#2F5A2A',
    start, update, draw,
    hud: G => ({ score: G.score, lives: G.leaves, prog: (G.wi + G.filled / G.word.letters.length) / G.words.length }),
    resize: scale => { const rs = clamp(Math.round(scale * 20) / 20, 0.6, 2); if (rs !== RS) { RS = rs; clearCaches(); } albumTop = null; }
  });
  $('btnAlbum').onclick = openAlbum; $('btnAlbumBack').onclick = closeAlbum;
  const back0 = window.__androidBack;
  window.__androidBack = () => { if (S.state === 'album') { closeAlbum(); return 'ok'; } return back0(); };
  $('btnLang').addEventListener('click', () => { PANEL.key = ''; });
  S.loadImgs(['lt_bg', 'lt_canopy_back', 'lt_canopy_front', 'lt_fruit', 'lt_panel', 'lt_basket_back', 'lt_basket_front', 'lt_hoopoe', 'lt_weaver',
    'lt_fennec_idle', 'lt_fennec_run1', 'lt_fennec_run2', 'lt_fennec_happy', 'lt_fennec_sad'], () => clearCaches());
  const fontsReady = () => { if (fontOK) return; fontOK = true; LAYOUT = {}; clearCaches(); if (S.G && S.G.word) S.G.P = layoutPanel(S.G.word); };
  try { Promise.all([document.fonts.load('bold 48px Baloo', 'بلح'), document.fonts.load('bold 48px Baloo', 'Abc')]).then(fontsReady, fontsReady); } catch (e) { fontsReady(); }
  setTimeout(fontsReady, 2500);
  S.boot();
  window.__letters = { S, get G() { return S.G; }, LEVELS, WORDS, WL, step: dt => S.step(dt), auto: () => autoTarget(S.G), moveTo: x => { S.G.tx = x; }, album, distractors, litText, fontOK: () => fontOK, pic: (c, w, x, y, s) => drawPicture(c, WORDS[w], x, y, s) };
})();
