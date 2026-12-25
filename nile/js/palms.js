/* Palm Guardian (حارس النخيل) — a gentle tower defence in the world of Nile Adventure.
   Weaver birds, pied crows, locusts, sand beetles, lizards and mist creatures sneak through a Nubian farm to steal
   the dates of the palm grove. Guards on wooden platforms scare them away (nobody is hurt): when a pest's courage
   runs out it turns, flees with a puff and drops a bead. Ground pests follow the sandy track; flyers ignore it and
   curve straight towards the grove. Board space 1280x720. The simulation runs at a fixed 120 Hz, so the test bot
   and the real game play out the same way. */
(function () {
  'use strict';
  const TXT = {
    ar: {
      title: 'حارس النخيل', subtitle: 'جنينة البلح', win: 'نجت الجنينة!', over: 'سُرق البلح كله!',
      story: 'العصافير والغربان والجراد وخنافس الرمل تتسلّل عبر المزرعة لتسرق بلح الجنينة! ضع الحرّاس على المنصّات الخشبية ليُخيفوا الآفات فتهرب، فلا أحد يتأذّى ويبقى البلح لأهل القرية.',
      how1: 'اضغط على منصة خشبية واختر حارسًا، ثم اضغط عليه مرة ثانية لتبنيه. ثمن الحرّاس بالخرز.',
      how2: 'الآفات الأرضية تمشي على الدرب الرملي، أما الطيور والجراد فتطير مباشرة نحو النخيل: اتبع الأسهم المنقّطة وضع حرّاسًا قرب طريقها.',
      how3: 'اضغط على حارس لترقيته حتى الدرجة الثالثة أو لبيعه. كل آفة تهرب تُسقط خرزة، وإبعاد الموجة كلها يعطيك مكافأة.',
      how4: 'معك ٢٠ عرجون بلح. زر الموجة يستدعي الموجة التالية مبكرًا بمكافأة، وزر ×٢ يسرّع اللعب. احفظ ١٨ عرجونًا لتنال ثلاث نجوم.',
      names: ['القرير', 'البرقيق', 'الكرو', 'أرقو', 'كرمة النزل', 'نوري', 'تنقاسي', 'الغابة', 'كورتي', 'القولد', 'الخندق', 'الحفير', 'دلقو', 'عبري', 'جزيرة صاي'],
      g_scare: 'الفزّاعة', g_sling: 'ولد النبلة', g_drum: 'النقّارة', g_net: 'رامية الشبكة', g_dog: 'كلب الحراسة', g_lantern: 'الفانوس',
      d_scare: 'تُبطئ الآفات حولها في الأرض والجو، وفي الدرجة الثالثة تُخيفها أيضًا.',
      d_sling: 'يرمي الحصى على آفة واحدة، طائرة أو ماشية.',
      d_drum: 'ضربة كل ثانيتين تُخيف آفات الأرض حولها وتدفعها للوراء.',
      d_net: 'ترمي شبكة على الطيور والجراد فتُبطئها وتُخيفها.',
      d_dog: 'يُمسك آفة أرضية لحظة وينبح عليها، واحدة في كل مرة.',
      d_lantern: 'نوره يُخيف آفات الأرض، وهو وحده يغلب مخلوق الضباب.',
      p_bird: 'العصفور', p_crow: 'الغراب', p_locust: 'الجراد', p_beetle: 'خنفساء الرمل', p_lizard: 'الضبّ', p_mist: 'مخلوق الضباب', p_king: 'ملك السرب',
      pd_bird: 'سريع وخفيف، ويطير مباشرة نحو النخيل.', pd_crow: 'يطير نحو النخيل ويسرق عرجونين.',
      pd_locust: 'سرب كبير يطير منخفضًا، فيصله الطبل والشبكة.', pd_beetle: 'بطيئة، ودرعها يصدّ نصف الحصى.',
      pd_lizard: 'يندفع على الدرب ثم يتوقف فجأة.', pd_mist: 'شجاع جدًا، ولا يخاف إلا من نور الفانوس.',
      pd_king: 'غراب كبير يقود سربه ويستدعي المزيد، ويسرق ٦ عراجين!',
      newGuard: 'حارس جديد', newPest: 'آفة جديدة', upgrade: 'ترقية', sell: 'بيع', max: 'الأعلى', need: 'تحتاج خرزًا أكثر',
      tapAgain: 'اضغط مرة أخرى للتأكيد', st_range: 'المدى', st_power: 'القوة', st_slow: 'الإبطاء', st_hold: 'الإمساك', st_mist: 'ضد الضباب',
      tg_ground: 'أرض', tg_air: 'جو', sec: 'ث', kingComes: 'ملك السرب قادم!', kingGone: 'هرب ملك السرب!', waveClear: 'أبعدتَ الموجة! +{n}',
      early: 'مكافأة التبكير +{n}', refund: 'بيع بـ {n}',
      tut1: 'اضغط على منصة خشبية', tut2: 'اختر ولد النبلة', tut3: 'اضغط مرة أخرى لتبنيه', tut4: 'ضع فزّاعة قرب الدرب لتُبطئ الآفات',
      tut5: 'اضغط زر الموجة لتبدأ', tut6: 'الطيور لا تتبع الدرب: انظر إلى الأسهم المنقّطة', tutUp: 'اضغط على حارس لترقيته',
      tip_air: 'الطيور تطير مباشرة نحو النخيل: ضع النبلة والشبكة قرب طريقها المنقّط.', tip_ground: 'ضع الطبل والفزّاعة عند منعطفات الدرب، ورقِّ حرّاسك.',
      tip_mist: 'مخلوق الضباب لا يخاف إلا من الفانوس!', tip_king: 'ملك السرب قوي: رقِّ النبلة والشبكة على طريق الطيور.'
    },
    en: {
      title: 'Palm Guardian', subtitle: 'The Date Grove', win: 'The grove is safe!', over: 'All the dates are gone!',
      story: 'Weaver birds, crows, locusts and sand beetles are sneaking across the farm to steal the dates of the grove! Put guards on the wooden platforms to scare the pests away. Nobody gets hurt, and the dates stay with the village.',
      how1: 'Tap a wooden platform and pick a guard, then tap it again to build it. Guards cost beads.',
      how2: 'Ground pests walk the sandy track, but birds and locusts fly straight to the palms: follow the dotted arrows and guard their route too.',
      how3: 'Tap a guard to upgrade it (up to tier 3) or sell it. Every pest that flees drops a bead, and clearing a whole wave gives a bonus.',
      how4: 'You have 20 date bunches. The wave button calls the next wave early for a bonus, and ×2 speeds the game up. Keep 18 bunches for three stars.',
      names: ['Al-Gureir', 'Al-Burgeig', 'El-Kurru', 'Argo', 'Kerma', 'Nuri', 'Tangasi', 'Al-Ghaba', 'Korti', 'Al-Golid', 'Al-Khandaq', 'Al-Hafir', 'Delgo', 'Abri', 'Sai Island'],
      g_scare: 'Scarecrow', g_sling: 'Slingshot Boy', g_drum: 'Nagara Drum', g_net: 'Net Thrower', g_dog: 'Guard Dog', g_lantern: 'Lantern',
      d_scare: 'Slows every pest around it, on the ground and in the air. At tier 3 it scares them too.',
      d_sling: 'Throws pebbles at one pest, flying or walking.',
      d_drum: 'A beat every two seconds scares the ground pests around it and pushes them back.',
      d_net: 'Throws a net over birds and locusts to slow and scare them.',
      d_dog: 'Holds one ground pest for a moment and barks at it.',
      d_lantern: 'Its light scares ground pests, and only it can beat the mist creature.',
      p_bird: 'Weaver bird', p_crow: 'Crow', p_locust: 'Locusts', p_beetle: 'Sand beetle', p_lizard: 'Lizard', p_mist: 'Mist creature', p_king: 'King of the Flock',
      pd_bird: 'Quick and light, flies straight to the palms.', pd_crow: 'Flies to the palms and steals two bunches.',
      pd_locust: 'A big low-flying swarm: drums and nets reach it.', pd_beetle: 'Slow, and its shell blocks half of every pebble.',
      pd_lizard: 'Dashes along the track, then freezes.', pd_mist: 'Very brave; only lantern light scares it.',
      pd_king: 'A big crow leading its flock and calling more. Steals 6 bunches!',
      newGuard: 'New guard', newPest: 'New pest', upgrade: 'Upgrade', sell: 'Sell', max: 'Max', need: 'Not enough beads',
      tapAgain: 'Tap again to confirm', st_range: 'Range', st_power: 'Power', st_slow: 'Slow', st_hold: 'Hold', st_mist: 'vs mist',
      tg_ground: 'ground', tg_air: 'air', sec: 's', kingComes: 'The King of the Flock is coming!', kingGone: 'The King of the Flock fled!', waveClear: 'Wave cleared! +{n}',
      early: 'Early bonus +{n}', refund: 'Sell for {n}',
      tut1: 'Tap a wooden platform', tut2: 'Pick the slingshot boy', tut3: 'Tap again to build', tut4: 'Add a scarecrow by the track to slow the pests',
      tut5: 'Tap the wave button to start', tut6: 'Birds ignore the track: watch the dotted arrows', tutUp: 'Tap a guard to upgrade it',
      tip_air: 'Birds fly straight to the palms: put slingshots and nets along their dotted route.', tip_ground: 'Put drums and scarecrows at the bends of the track, and upgrade your guards.',
      tip_mist: 'The mist creature fears only the lantern!', tip_king: 'The King of the Flock is strong: upgrade slingshots and nets on the bird route.'
    }
  };

  /* ------------------------------------------------------------- rules */
  const BW = 1280, BH = 720, FIX = 1 / 120, TW = 56, INK = '#2B1A12', TAU = Math.PI * 2;
  const GROUND = 1, AIR = 2, LOW = 4;                       // pest layers; a guard's mask says which it reaches
  const K_PEBBLE = 0, K_SHOCK = 1, K_NET = 2, K_BARK = 3, K_LIGHT = 4, K_SCARE = 5;
  const WALK = 1, FLEE = 2, THIEF = 3;
  // courage (hp), speed (units/s), layer, dates stolen, beads dropped, spawn interval, flying height
  const PT = {
    bird:   { hp: 14,  spd: 92, layer: AIR,    steal: 1, reward: 3,  iv: 0.65, alt: 24 },
    crow:   { hp: 40,  spd: 64, layer: AIR,    steal: 2, reward: 6,  iv: 1.1,  alt: 28 },
    locust: { hp: 6,   spd: 70, layer: LOW,    steal: 1, reward: 1,  iv: 0.09, alt: 11 },
    beetle: { hp: 90,  spd: 30, layer: GROUND, steal: 2, reward: 8,  iv: 2.0,  alt: 0, armor: 0.5 },
    lizard: { hp: 24,  spd: 88, layer: GROUND, steal: 1, reward: 4,  iv: 0.9,  alt: 0, dart: 1 },
    mist:   { hp: 160, spd: 25, layer: GROUND, steal: 3, reward: 14, iv: 2.8,  alt: 0, resist: 0.15 },
    king:   { hp: 700, spd: 32, layer: AIR,    steal: 6, reward: 60, iv: 1,    alt: 40, boss: 1 }
  };
  const PESTS = ['bird', 'crow', 'locust', 'beetle', 'lizard', 'mist', 'king'];
  // three tiers per guard: cost of each tier (base, then each upgrade)
  const GT = {
    scare:   { unlock: 0, mask: 7, cost: [50, 50, 80],  range: [110, 125, 140], slow: [0.28, 0.35, 0.42], dps: [0, 0, 4] },
    sling:   { unlock: 0, mask: 7, cost: [60, 55, 80],  range: [150, 165, 180], dmg: [8, 12, 18], rate: [0.8, 0.7, 0.6] },
    drum:    { unlock: 2, mask: 5, cost: [90, 70, 100], range: [105, 115, 130], dmg: [14, 22, 34], rate: [2, 1.9, 1.8], push: [12, 16, 20] },
    net:     { unlock: 4, mask: 6, cost: [80, 65, 90],  range: [165, 180, 195], dmg: [14, 22, 32], rate: [2.2, 2, 1.8], slow: [0.5, 0.55, 0.6], slowT: [1.8, 2, 2.2], splash: [34, 42, 50] },
    dog:     { unlock: 6, mask: 1, cost: [100, 70, 100], range: [125, 135, 145], hold: [1.2, 1.5, 1.8], dps: [12, 18, 26], grab: [8, 12, 18], rate: [2.2, 2, 1.7] },
    lantern: { unlock: 8, mask: 1, cost: [90, 70, 100], range: [105, 115, 130], dps: [5, 8, 12], mist: 4 }
  };
  const ORDER = ['scare', 'sling', 'drum', 'net', 'dog', 'lantern'];
  const SELL = 0.7, LIVES = 20;

  /* --------------------------------------------------------------- maps */
  // ground paths: Catmull-Rom control points from the entry (off the board) to the grove gate; air routes: quadratic
  // curves [start, control, end]; slots: wooden platforms; rivers: centre line + width (a bridge appears where a path crosses)
  const MAPDEFS = [
    { // 0 the S-curve
      paths: [[-60, 330, 110, 330, 250, 285, 380, 205, 520, 200, 610, 290, 640, 420, 720, 540, 860, 575, 990, 530, 1060, 450, 1127, 420]],
      air: [[-50, 620, 560, 735, 1205, 420]], grove: [1205, 420],
      slots: [[136, 249], [497, 271], [588, 484], [646, 573], [736, 630], [749, 466], [853, 501], [953, 466]],
      decor: [['tukul', 120, 520], ['zeer', 80, 200], ['hay', 420, 610]], seed: 11, theme: 0 },
    { // 1 the hairpin
      paths: [[180, -60, 180, 110, 185, 300, 210, 470, 280, 585, 400, 600, 470, 510, 482, 340, 525, 215, 625, 162, 735, 192, 792, 300, 800, 450, 862, 560, 990, 588, 1127, 560]],
      air: [[-50, 210, 620, 90, 1205, 560]], grove: [1205, 560],
      slots: [[106, 157], [255, 203], [355, 524], [556, 344], [645, 235], [721, 323], [870, 361], [885, 469], [986, 514]],
      decor: [['tukul', 70, 600], ['zeer', 330, 140], ['hay', 1000, 240]], seed: 23, theme: 0 },
    { // 2 the serpentine
      paths: [[-60, 175, 250, 175, 600, 170, 905, 178, 1020, 218, 1062, 292, 1012, 372, 872, 397, 520, 392, 262, 397, 162, 452, 152, 540, 232, 610, 520, 616, 860, 612, 1127, 598]],
      air: [[-50, 95, 520, 520, 1205, 598]], grove: [1205, 598],
      slots: [[228, 502], [301, 248], [420, 317], [592, 534], [699, 541], [778, 471], [877, 537], [966, 280], [995, 532]],
      decor: [['zeer', 60, 640], ['tukul', 1160, 120], ['hay', 1120, 250]], seed: 37, theme: 0 },
    { // 3 the river crossing (an island village)
      paths: [[-60, 612, 180, 612, 340, 562, 440, 445, 482, 305, 545, 212, 645, 182, 820, 190, 922, 232, 992, 332, 1002, 460, 1052, 552, 1127, 578]],
      rivers: [{ pts: [705, -40, 700, 180, 745, 420, 770, 760], w: 112 }],
      air: [[-50, 180, 520, 520, 1205, 578]], grove: [1205, 578],
      slots: [[242, 525], [370, 419], [402, 311], [519, 450], [549, 336], [815, 264], [909, 330], [943, 516], [1016, 618]],
      decor: [['saqia', 640, 420], ['tukul', 110, 480], ['zeer', 260, 330]], seed: 41, theme: 1 },
    { // 4 the U around a field
      paths: [[-60, 172, 120, 172, 222, 252, 252, 400, 272, 540, 382, 620, 600, 640, 822, 630, 962, 572, 1012, 462, 1002, 382, 1127, 372]],
      air: [[-50, 120, 600, 230, 1205, 372]], grove: [1205, 372],
      slots: [[125, 254], [171, 351], [230, 148], [301, 248], [344, 515], [513, 563], [837, 551], [926, 494], [941, 328], [1043, 299]],
      decor: [['tukul', 560, 420], ['zeer', 760, 420], ['hay', 340, 420]], seed: 53, theme: 1 },
    { // 5 two entries that merge
      paths: [[-60, 150, 150, 160, 302, 212, 422, 302, 522, 372, 662, 382, 762, 322, 882, 272, 992, 312, 1052, 392, 1127, 402],
              [-60, 622, 160, 602, 312, 542, 432, 452, 522, 372, 662, 382, 762, 322, 882, 272, 992, 312, 1052, 392, 1127, 402]],
      air: [[-50, 380, 520, 250, 1205, 402]], grove: [1205, 402],
      slots: [[325, 444], [342, 333], [537, 298], [537, 449], [643, 310], [735, 253], [794, 389], [911, 352], [996, 442], [1066, 282]],
      decor: [['zeer', 80, 260], ['tukul', 760, 560], ['hay', 520, 620]], seed: 67, theme: 1 },
    { // 6 the vertical zigzag
      paths: [[122, 790, 122, 600, 126, 300, 162, 176, 262, 146, 332, 212, 346, 420, 360, 560, 432, 630, 542, 626, 600, 540, 606, 320, 642, 190, 742, 150, 822, 212, 836, 420, 852, 560, 922, 616, 1022, 602, 1072, 522, 1127, 476]],
      air: [[-50, 360, 600, 430, 1205, 476]], grove: [1205, 476],
      slots: [[204, 272], [204, 384], [417, 350], [422, 469], [494, 555], [530, 439], [678, 413], [707, 240], [912, 454], [966, 544]],
      decor: [['tukul', 40, 640], ['zeer', 480, 140], ['hay', 1000, 140]], seed: 71, theme: 2 },
    { // 7 the canals
      paths: [[-60, 142, 222, 142, 352, 172, 412, 252, 422, 352, 502, 392, 662, 382, 762, 402, 822, 472, 832, 562, 902, 622, 1022, 626, 1127, 610]],
      rivers: [{ pts: [-40, 262, 400, 252, 800, 272, 1080, 258], w: 44 }, { pts: [-40, 492, 500, 482, 900, 500, 1000, 496], w: 44 }],
      air: [[-50, 420, 640, 300, 1205, 610]], grove: [1205, 610],
      slots: [[341, 322], [438, 150], [514, 319], [757, 573], [832, 669], [839, 368], [1030, 551]],
      decor: [['saqia', 80, 300], ['tukul', 120, 620], ['zeer', 700, 180]], seed: 83, theme: 2 },
    { // 8 two tracks, from the top and from the bottom
      paths: [[420, -60, 420, 120, 382, 222, 422, 322, 562, 352, 722, 332, 862, 302, 962, 332, 1042, 392, 1127, 402],
              [380, 790, 380, 622, 452, 542, 602, 562, 762, 562, 882, 502, 962, 452, 1042, 412, 1127, 402]],
      air: [[-50, 390, 420, 390, 1205, 402]], grove: [1205, 402],
      slots: [[340, 340], [456, 414], [466, 262], [546, 477], [569, 278], [637, 421], [743, 490], [812, 386], [921, 394], [1057, 485], [1067, 324]],
      decor: [['tukul', 120, 180], ['zeer', 140, 600], ['hay', 860, 660]], seed: 97, theme: 2 },
    { // 9 the double bridge
      paths: [[-60, 172, 202, 172, 382, 192, 452, 282, 462, 452, 522, 562, 662, 612, 782, 582, 842, 472, 852, 332, 902, 228, 1000, 205, 1062, 262, 1086, 330, 1127, 338]],
      rivers: [{ pts: [-40, 330, 300, 345, 700, 400, 1000, 452, 1250, 740], w: 100 }],
      air: [[-50, 600, 620, 640, 1205, 338]], grove: [1205, 338],
      slots: [[295, 250], [413, 538], [479, 622], [524, 264], [574, 508], [592, 674], [734, 525], [875, 157], [903, 524], [954, 292]],
      decor: [['saqia', 200, 420], ['tukul', 80, 620], ['zeer', 640, 140]], seed: 101, theme: 3 },
    { // 10 the grand island: two entries, a river and two bridges
      paths: [[-60, 142, 182, 152, 332, 202, 452, 292, 582, 322, 742, 322, 862, 292, 962, 322, 1042, 392, 1127, 412],
              [-60, 602, 202, 612, 362, 562, 482, 482, 602, 452, 742, 462, 862, 452, 962, 432, 1042, 412, 1127, 412]],
      rivers: [{ pts: [660, -40, 650, 200, 690, 420, 680, 760], w: 96 }],
      air: [[-50, 90, 560, 250, 1205, 412], [-50, 690, 560, 560, 1205, 412]], grove: [1205, 412],
      slots: [[159, 224], [216, 536], [265, 252], [447, 596], [485, 226], [534, 391], [539, 539], [752, 245], [834, 530], [861, 374], [1048, 486], [1070, 320]],
      decor: [['saqia', 560, 70], ['tukul', 90, 380], ['zeer', 990, 640]], seed: 113, theme: 3 }
  ];
  // five palms in the grove (offsets from its centre), four bunches each: 20 bunches = 20 lives
  const PALMS = [[-36, -104], [32, -60], [-30, -8], [36, 44], [-24, 98]];
  const BUNCH = [[-19, 8], [17, 10], [-5, 17], [31, 0]];
  const THEMES = [ // morning, noon, afternoon, golden hour
    { ground: '#B9C76A', blot: ['rgba(255,250,210,.06)', 'rgba(90,110,30,.07)'], ridge: '#8F7A45', fields: ['#86B24C', '#A9C45C', '#D9C26A', '#76A746', '#C7A86A'], tint: null },
    { ground: '#C2C46A', blot: ['rgba(255,245,200,.07)', 'rgba(110,100,30,.07)'], ridge: '#957A45', fields: ['#8AB04C', '#B3C55E', '#DDC56B', '#7AA246', '#CBA96A'], tint: null },
    { ground: '#CABF68', blot: ['rgba(255,240,190,.07)', 'rgba(120,95,30,.08)'], ridge: '#9A7A44', fields: ['#90AE4A', '#BBC660', '#E0C46A', '#80A148', '#D0A866'], tint: 'rgba(255,200,120,.06)' },
    { ground: '#C9B866', blot: ['rgba(255,235,180,.07)', 'rgba(130,90,30,.08)'], ridge: '#9C7442', fields: ['#93AA48', '#C0C25E', '#E2BE66', '#86A048', '#D3A262'], tint: 'rgba(255,170,90,.10)' }
  ];

  /* ------------------------------------------------------------- levels */
  // waves: 'type*count[/interval][@delay][:entry]', groups start together unless delayed
  const LEVELS = [
    { name: 0, map: 0, beads: 150, hp: 1.0, gap: 14, tut: [2, 5], waves: [
      'bird*4/0.9', 'lizard*5/1.1', 'bird*5 lizard*4@3', 'lizard*6 bird*5@4', 'bird*9/0.6 lizard*3@5', 'lizard*8 bird*8@3'] },
    { name: 1, map: 1, beads: 170, hp: 1.1, gap: 13, waves: [
      'bird*6 lizard*3@3', 'crow*2/1.6 bird*4@2', 'lizard*9/0.8', 'crow*3 lizard*6@2', 'bird*12/0.5 crow*2@5', 'lizard*10/0.8 bird*6@3 crow*2@7', 'crow*5 bird*10@3 lizard*10@4'] },
    { name: 2, map: 2, beads: 230, hp: 1.3, gap: 13, waves: [
      'lizard*6 bird*4@3', 'beetle*2/3', 'bird*8 lizard*6@2', 'beetle*3 lizard*6@3', 'crow*4 bird*8@3', 'lizard*12/0.7 beetle*3@4', 'bird*12 crow*4@4 beetle*2@2', 'beetle*5 lizard*12@3 crow*4@6'] },
    { name: 3, map: 3, beads: 250, hp: 1.05, gap: 13, waves: [
      'bird*6 lizard*6@2', 'locust*12', 'beetle*4 lizard*6@3', 'locust*18 bird*6@4', 'beetle*5 crow*4@2', 'locust*24 beetle*4@3', 'bird*12 crow*5@3 beetle*5@2', 'locust*26 beetle*7@2 crow*5@6'] },
    { name: 4, map: 4, beads: 300, hp: 0.72, gap: 13, bossK: 1, waves: [
      'bird*8 lizard*6@2', 'crow*4 locust*12@3', 'beetle*4 lizard*10@2', 'locust*20 bird*8@3', 'crow*6 beetle*3@2', 'lizard*14/0.7 locust*16@4', 'bird*16 crow*6@3', 'beetle*6 lizard*12@3 locust*16@6', 'king*1 bird*8@8 crow*4@12'] },
    { name: 5, map: 5, beads: 300, hp: 0.75, gap: 12, waves: [
      'lizard*6:0 lizard*6:1', 'bird*10 crow*3@3', 'beetle*4:0 beetle*4:1@2', 'locust*24 lizard*8@2:1', 'crow*6 beetle*5@2:0', 'beetle*6:1 lizard*12@2:0', 'locust*30 crow*5@4', 'beetle*7:0 lizard*14@2:1 bird*12@4', 'crow*8 locust*30@3 beetle*8@4'] },
    { name: 6, map: 6, beads: 340, hp: 1.3, gap: 12, waves: [
      'lizard*10 bird*6@3', 'beetle*4 lizard*8@3', 'crow*5 bird*10@2', 'lizard*16/0.6', 'beetle*6 locust*20@3', 'bird*16 crow*6@3', 'beetle*8 lizard*14@3', 'locust*28 crow*6@4', 'lizard*20/0.6 beetle*6@4', 'beetle*10 crow*8@4 lizard*14@6'] },
    { name: 7, map: 7, beads: 360, hp: 0.95, gap: 12, waves: [
      'bird*10 lizard*8@2', 'locust*24', 'beetle*5 lizard*10@3', 'crow*8 bird*12@3', 'lizard*16 locust*20@3', 'beetle*8 crow*6@4', 'bird*20/0.45 lizard*12@3', 'locust*30 beetle*6@4', 'crow*10 lizard*16@3', 'beetle*10 locust*30@4 bird*14@6'] },
    { name: 8, map: 8, beads: 400, hp: 0.44, gap: 12, waves: [
      'lizard*8:0 bird*6@2', 'mist*1:1', 'beetle*3:0 lizard*8:1@2', 'mist*2:0 bird*8@3', 'locust*16 crow*4@3', 'mist*2:1 beetle*3:0@2', 'lizard*14 bird*10@3', 'mist*2:0 mist*2:1@4', 'crow*6 locust*18@4', 'beetle*6:1 mist*3:0@3', 'mist*3 lizard*12@3 crow*6@6'] },
    { name: 9, map: 9, beads: 420, hp: 0.86, gap: 12, bossK: 1.7, waves: [
      'bird*12 lizard*10@2', 'mist*2 beetle*4@3', 'locust*28 crow*6@4', 'lizard*20/0.6 mist*2@4', 'crow*10 bird*14@3', 'beetle*8 mist*3@4', 'locust*32 lizard*14@3', 'mist*5 beetle*6@4', 'crow*12 bird*16@3', 'lizard*20 mist*4@3 locust*24@6', 'beetle*10 crow*10@4 mist*4@6', 'king*1 crow*6@6 bird*12@10 mist*3@4'] },
    { name: 10, map: 2, mirror: 1, beads: 450, hp: 1.3, gap: 12, waves: [
      'lizard*14 bird*10@2', 'beetle*6 crow*6@3', 'mist*4 locust*24@3', 'bird*20/0.45 lizard*12@3', 'beetle*8 mist*3@4', 'crow*12 locust*28@3', 'lizard*24/0.55 beetle*6@4', 'mist*5 bird*16@3', 'locust*36 crow*8@4', 'beetle*10 lizard*18@3 mist*3@6', 'crow*14 bird*20@3', 'mist*6 beetle*10@4 locust*30@6'] },
    { name: 11, map: 5, mirror: 1, beads: 470, hp: 1.12, gap: 12, waves: [
      'lizard*10:0 lizard*10:1', 'bird*14 crow*6@3', 'beetle*5:0 mist*3:1@3', 'locust*30 lizard*12@3:1', 'crow*10 bird*16@3', 'mist*4:0 beetle*6:1@3', 'lizard*20:1 locust*30@4', 'beetle*8:0 crow*10@4', 'mist*5:1 lizard*20:0@3', 'bird*24/0.45 crow*12@3', 'beetle*10:1 mist*5:0@4 locust*30@6', 'crow*14 lizard*24@3 mist*5@6', 'beetle*12:0 mist*6:1@4 bird*20@6'] },
    { name: 12, map: 6, mirror: 1, beads: 500, hp: 1.4, gap: 11, waves: [
      'lizard*16 bird*12@2', 'beetle*6 mist*3@3', 'locust*32 crow*8@3', 'lizard*24/0.55 beetle*6@4', 'mist*5 bird*18@3', 'crow*12 locust*32@3', 'beetle*10 lizard*20@3', 'mist*6 crow*10@4', 'locust*40 bird*20@3', 'beetle*12 mist*5@4', 'lizard*28/0.5 crow*12@3', 'mist*7 beetle*10@4 locust*32@6', 'crow*16 bird*24@3 lizard*20@5'] },
    { name: 13, map: 8, mirror: 1, beads: 520, hp: 0.48, gap: 11, waves: [
      'lizard*12:0 bird*10@2', 'beetle*6:1 mist*3:0@3', 'locust*22 crow*6@3', 'lizard*20:1 mist*4:0@3', 'crow*8 bird*14@3', 'beetle*10:0 locust*20@3', 'mist*6:1 lizard*20:0@3', 'bird*18/0.5 crow*8@3', 'beetle*12:1 mist*5:0@4', 'locust*26 lizard*24@3', 'crow*10 mist*6@4', 'beetle*14:0 lizard*24:1@3 bird*14@6', 'mist*8 locust*24@4 crow*8@6', 'beetle*14 mist*7@4 crow*10@6 lizard*24@8'] },
    { name: 14, map: 10, beads: 560, hp: 0.5, gap: 11, bossK: 2.6, waves: [
      'lizard*12:0 lizard*12:1', 'bird*16:0 crow*8:1@2', 'beetle*6:0 mist*4:1@3', 'locust*36:1 bird*16:0@3', 'crow*12 lizard*20@3', 'mist*5:0 beetle*8:1@3', 'locust*40:0 crow*10:1@4', 'lizard*28:1 mist*5:0@4', 'bird*30/0.42 crow*14@3', 'beetle*12:0 mist*6:1@4', 'locust*44 lizard*24@3', 'crow*16:1 bird*24:0@3', 'mist*8 beetle*12@4', 'beetle*14:1 locust*40:0@4 mist*6@6', 'king*1:0 crow*10:1@6 mist*5@4 bird*20@12'] }
  ];
  function parseWave(s, k) {
    return s.trim().split(/\s+/).map((tok, gi) => {
      const m = tok.match(/^(\w+)\*(\d+)((?:[/@:][\d.]+)*)$/);
      if (!m || !PT[m[1]]) throw new Error('bad wave token ' + tok);
      const g = { type: m[1], n: Math.max(1, Math.round(+m[2] * (k || 1))), iv: PT[m[1]].iv, delay: 0, entry: -1, gi };
      m[3].replace(/([/@:])([\d.]+)/g, (_, k, v) => { if (k === '/') g.iv = +v; else if (k === '@') g.delay = +v; else g.entry = +v; });
      return g;
    });
  }

  /* ------------------------------------------------------------ helpers */
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const ease = t => 1 - (1 - t) * (1 - t) * (1 - t);
  function take(arr, make) { for (let i = 0; i < arr.length; i++) if (!arr[i].on) return arr[i]; const o = make(); arr.push(o); return o; }
  function catmull(pts, seg) {
    const n = pts.length / 2, out = [];
    for (let i = 0; i < n - 1; i++) {
      const i0 = Math.max(0, i - 1), i3 = Math.min(n - 1, i + 2);
      for (let s = 0; s < seg; s++) {
        const t = s / seg, t2 = t * t, t3 = t2 * t;
        for (let k = 0; k < 2; k++) {
          const a = pts[i0 * 2 + k], b = pts[i * 2 + k], c = pts[(i + 1) * 2 + k], d = pts[i3 * 2 + k];
          out.push(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3));
        }
      }
    }
    out.push(pts[n * 2 - 2], pts[n * 2 - 1]);
    return out;
  }
  function quad(q, seg) { const out = []; for (let s = 0; s <= seg; s++) { const t = s / seg, u = 1 - t; out.push(u * u * q[0] + 2 * u * t * q[2] + t * t * q[4], u * u * q[1] + 2 * u * t * q[3] + t * t * q[5]); } return out; }
  const STEP = 4;
  /** a polyline resampled every STEP units, with normals, so a distance along it maps to a point in O(1) */
  function route(dense) {
    const xs = [dense[0]], ys = [dense[1]];
    let px = dense[0], py = dense[1], need = STEP;
    for (let i = 2; i < dense.length; i += 2) {
      const x = dense[i], y = dense[i + 1]; let seg = Math.hypot(x - px, y - py);
      while (seg >= need) { const f = need / seg; px += (x - px) * f; py += (y - py) * f; xs.push(px); ys.push(py); seg -= need; need = STEP; }
      need -= seg; px = x; py = y;
    }
    const n = xs.length, nx = new Float32Array(n), ny = new Float32Array(n);
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 2), b = Math.min(n - 1, i + 2), tx = xs[b] - xs[a], ty = ys[b] - ys[a], l = Math.hypot(tx, ty) || 1; nx[i] = -ty / l; ny[i] = tx / l; }
    const r = { xs: Float32Array.from(xs), ys: Float32Array.from(ys), nx, ny, n, len: (n - 1) * STEP, in0: 0 };
    for (let i = 0; i < n; i++) if (r.xs[i] > 6 && r.xs[i] < BW - 6 && r.ys[i] > 6 && r.ys[i] < BH - 6) { r.in0 = i * STEP; break; }
    return r;
  }
  function posAt(r, d, off, o) {
    let f = d / STEP; const m = r.n - 1; if (f < 0) f = 0; if (f > m) f = m;
    const i = Math.min(m - 1, f | 0), k = f - i;
    o.x = r.xs[i] + (r.xs[i + 1] - r.xs[i]) * k + r.nx[i] * off;
    o.y = r.ys[i] + (r.ys[i + 1] - r.ys[i]) * k + r.ny[i] * off;
    o.dx = r.xs[i + 1] - r.xs[i]; o.dy = r.ys[i + 1] - r.ys[i];
  }
  function distRoute(r, x, y) { let b = 1e9; for (let i = 0; i < r.n; i += 2) { const dx = r.xs[i] - x, dy = r.ys[i] - y, d = dx * dx + dy * dy; if (d < b) b = d; } return Math.sqrt(b); }
  const mapCache = {};
  function getMap(i, mirror) {
    const key = i + (mirror ? 'm' : ''); if (mapCache[key]) return mapCache[key];
    const def = MAPDEFS[i], fx = mirror ? x => BW - x : x => x, mp = a => a.map((v, j) => j % 2 ? v : fx(v));
    const M = { key, def, mirror: !!mirror, fx, side: mirror ? -1 : 1, seed: def.seed + (mirror ? 500 : 0), theme: def.theme,
      ground: def.paths.map(p => route(catmull(mp(p), 12))), air: def.air.map(q => route(quad(mp(q), 90))),
      rivers: (def.rivers || []).map(rv => ({ r: route(catmull(mp(rv.pts), 12)), w: rv.w })),
      slots: def.slots.map(s => ({ x: fx(s[0]), y: s[1] })), grove: { x: fx(def.grove[0]), y: def.grove[1] } };
    M.palms = PALMS.map(([dx, dy], i) => ({ x: M.grove.x + dx * M.side, y: M.grove.y + dy, v: i % 2, ph: i * 1.7 }));
    M.gate = { x: M.grove.x - 82 * M.side, y: M.grove.y };
    return mapCache[key] = M;
  }
  const inGrove = (M, x, y, pad) => (M.side > 0 ? x > M.gate.x - pad : x < M.gate.x + pad) && y > M.grove.y - 165 - pad && y < M.grove.y + 158 + pad;

  /* ------------------------------------------------------------- state */
  let S, speed = 1;
  const pestFactory = () => ({ on: false, uid: 0, type: 'bird', T: PT.bird, st: 0, hp: 1, max: 1, spd: 0, v: 0, lmask: 1, r: null, d: 0, off: 0, off0: 0, x: 0, y: 0, dx: 1, dy: 0, ang: 0, face: 1, alt: 0,
    aura: 0, netT: 0, netSlow: 0, netV: 0, hold: 0, held: false, wave: 0, flash: 0, anim: 0, dartT: 0, dash: false, t: 0, ft: 0, carry: 0, lead: null, leadUid: 0, fo: 0, ph: 0, lit: 0,
    vx: 0, vy: 0, calls: 0, callT: 0, resist: 0, armor: 0, res: 1 });
  const partFactory = () => ({ on: false, k: 0, x: 0, y: 0, vx: 0, vy: 0, g: 0, t: 0, life: 1, r: 2, col: '#fff', rot: 0, vr: 0 });
  function start(li) {
    const L = LEVELS[li], M = getMap(L.map, L.mirror);
    const G = {
      li, L, M, rnd: rng(1000 + li * 7919), lives: LIVES, beads: L.beads, score: 0, clock: 0, acc: 0, speed, t: 0,
      waves: L.waves.map(w => parseWave(w, L.cnt)), N: L.waves.length, wave: -1, nextIn: Infinity, q: [], waveLeft: [], waveAlive: [], waveDone: [],
      alive: 0, uid: 0, hpMul: L.hp || 1 + li * 0.05, pests: [], towers: M.slots.map(() => null), proj: [], parts: [], texts: [], coins: [], rings: [], gsort: [],
      menu: null, boss: null, scared: 0, built: 0, stolen: [0, 0, 0, 0], bunch: new Uint8Array(LIVES).fill(1), banners: [], bannerT: 0,
      hint: 0, airShow: 1, upHint: false, entryPulse: 0, flashGrove: 0, won: false, done: false, partI: 0
    };
    for (let i = 0; i < 120; i++) G.pests.push(pestFactory());
    for (let i = 0; i < 360; i++) G.parts.push(partFactory());
    const ng = ORDER.filter(k => GT[k].unlock === li)[0];
    if (ng && li > 0) G.banners.push({ kind: 'guard', key: ng, title: 'newGuard' });
    return G;
  }

  /* ----------------------------------------------------------- waves */
  function startWave(G, early) {
    if (G.wave >= G.N - 1) return false;
    if (early && G.wave >= 0 && G.nextIn < Infinity) {
      const b = Math.ceil(G.nextIn * 1.5);
      if (b > 0 && !G.demo) { G.beads += b; G.score += b * 10; text(G, BW / 2, 150, S.t('early', b), '#FFE07A', true); }
    }
    G.wave++; G.nextIn = Infinity;
    const k = G.wave, groups = G.waves[k], ng = G.M.ground.length;
    let total = 0;
    for (const g of groups) {
      const T = PT[g.type], entry = g.entry >= 0 ? g.entry : (g.gi + k) % Math.max(ng, T.layer === GROUND ? ng : G.M.air.length);
      for (let i = 0; i < g.n; i++) G.q.push({ t: G.clock + g.delay + i * g.iv, type: g.type, entry, wave: k });
      total += g.n;
    }
    G.waveLeft[k] = total; G.waveAlive[k] = G.waveAlive[k] || 0; G.waveDone[k] = false;
    if (!G.demo) {
      SND.play('horn'); G.airShow = Math.max(G.airShow, 0.6);
      const seen = seenPests();
      for (const g of groups) if (seen.indexOf(g.type) < 0) { seen.push(g.type); G.banners.push({ kind: 'pest', key: g.type, title: 'newPest' }); }
      saveSeen(seen);
    }
    return true;
  }
  let seenCache = null;
  function seenPests() { if (!seenCache) { try { seenCache = JSON.parse(localStorage.getItem('nile.palms.seen') || '[]'); } catch (e) { seenCache = []; } } return seenCache; }
  function saveSeen(a) { try { localStorage.setItem('nile.palms.seen', JSON.stringify(a)); } catch (e) { /* private mode */ } }
  function waves(G, dt) {
    const q = G.q;
    for (let i = q.length - 1; i >= 0; i--) {
      const e = q[i]; if (e.t > G.clock) continue;
      q[i] = q[q.length - 1]; q.pop();
      spawn(G, e.type, e.entry, e.wave, null); G.waveLeft[e.wave]--;
    }
    if (G.wave >= 0 && G.wave < G.N - 1 && G.waveLeft[G.wave] === 0) {
      if (G.nextIn === Infinity) G.nextIn = G.L.gap;
      G.nextIn -= dt; if (G.nextIn <= 0) startWave(G, false);
    }
    if (G.demo && G.wave === G.N - 1 && G.waveLeft[G.wave] === 0 && G.alive < 4) { G.wave = -1; G.waveAlive.length = 0; startWave(G, false); }
    if (!G.won && !G.demo && G.wave === G.N - 1 && G.waveLeft[G.wave] === 0 && G.alive === 0 && G.lives > 0) win(G);
  }
  function spawn(G, type, entry, wave, o) {
    const T = PT[type], p = take(G.pests, pestFactory);
    p.on = true; p.uid = ++G.uid; p.type = type; p.T = T; p.st = WALK;
    p.max = p.hp = Math.round(T.hp * G.hpMul * (T.boss ? G.L.bossK || 1 : 1));
    p.spd = T.spd; p.v = T.spd; p.lmask = T.layer; p.alt = T.alt;
    const routes = T.layer === GROUND ? G.M.ground : G.M.air;
    p.r = routes[entry % routes.length]; p.d = o && o.d != null ? o.d : 0;
    p.off0 = p.off = o && o.off != null ? o.off : (G.rnd() - 0.5) * (T.layer === GROUND ? 24 : T.layer === LOW ? 64 : 46);
    p.aura = 0; p.netT = 0; p.netV = 0; p.hold = 0; p.held = false; p.wave = wave; p.flash = 0; p.anim = G.rnd() * 10; p.ph = G.rnd() * TAU;
    p.dartT = G.rnd() * 0.5; p.dash = G.rnd() < 0.5; p.t = 0; p.ft = 0; p.carry = 0; p.lit = 0; p.calls = 0; p.callT = 5;
    p.lead = o && o.lead || null; p.leadUid = p.lead ? p.lead.uid : 0; p.fo = o && o.fo || 0;
    p.resist = T.resist || 0; p.armor = T.armor || 0; p.res = T.resist || T.boss ? 0.5 : 1;
    posAt(p.r, Math.max(0, p.d), p.off, p); p.ang = Math.atan2(p.dy, p.dx); p.face = p.dx >= 0 ? 1 : -1;
    G.waveAlive[wave] = (G.waveAlive[wave] || 0) + 1; G.alive++;
    if (T.boss) {
      G.boss = p;
      for (let k = 0; k < 6; k++) spawn(G, k < 4 ? 'bird' : 'crow', entry, wave, { d: p.d - 40 - (k % 3) * 26, off: (k % 2 ? 1 : -1) * (30 + (k >> 1) * 12), lead: p, fo: -40 - (k % 3) * 26 });
      if (!G.demo) { S.addShake(0.35); SND.play('horn'); S.toast(S.t('kingComes'), 2200); }
    }
    return p;
  }

  /* ------------------------------------------------------- simulation */
  function update(dt) {
    const G = S.G;
    if (G.demo && !G.demoInit) initDemo(G);
    G.t += dt;
    if (!G.done) {
      G.acc += dt * G.speed; let n = 0;
      while (G.acc >= FIX - 1e-9 && n < 24) { sim(G, FIX); G.acc -= FIX; n++; }
      if (n === 24) G.acc = 0;
    }
    fx(G, dt * (G.done ? 1 : G.speed));
  }
  function sim(G, dt) {
    G.clock += dt;
    waves(G, dt);
    const P = G.pests;
    for (let i = 0; i < P.length; i++) P[i].aura = 0;
    // aura guards first so their slow applies to this step's movement
    for (let i = 0; i < G.towers.length; i++) {
      const tw = G.towers[i]; if (!tw) continue;
      tw.anim = Math.max(0, tw.anim - dt); tw.busy = Math.max(0, tw.busy - dt); tw.pop = Math.max(0, tw.pop - dt * 2.5);
      if (tw.type === 'scare') {
        const D = GT.scare, k = tw.tier, r2 = D.range[k] * D.range[k], sl = D.slow[k], dps = D.dps[k];
        for (let j = 0; j < P.length; j++) {
          const p = P[j]; if (!p.on || p.st !== WALK) continue;
          const dx = p.x - tw.x, dy = p.y - tw.y; if (dx * dx + dy * dy > r2) continue;
          if (sl > p.aura) p.aura = sl; tw.busy = 0.25;
          if (dps) hurt(G, p, dps * dt, K_SCARE, true);
        }
      } else if (tw.type === 'lantern') {
        const D = GT.lantern, k = tw.tier, r2 = D.range[k] * D.range[k];
        for (let j = 0; j < P.length; j++) {
          const p = P[j]; if (!p.on || p.st !== WALK || !(p.lmask & GROUND)) continue;
          const dx = p.x - tw.x, dy = p.y - tw.y; if (dx * dx + dy * dy > r2) continue;
          hurt(G, p, D.dps[k] * dt * (p.type === 'mist' ? D.mist : 1), K_LIGHT, true); p.lit = 0.15; tw.busy = 0.25;
        }
      }
    }
    for (let i = 0; i < P.length; i++) if (P[i].on) movePest(G, P[i], dt);
    for (let i = 0; i < G.towers.length; i++) { const tw = G.towers[i]; if (tw) guardStep(G, tw, dt); }
    for (let i = 0; i < G.proj.length; i++) { const pr = G.proj[i]; if (pr.on) projStep(G, pr, dt); }
  }
  function movePest(G, p, dt) {
    p.t += dt; if (p.flash > 0) p.flash -= dt; if (p.lit > 0) p.lit -= dt; if (p.netV > 0) p.netV -= dt;
    if (p.st === WALK) {
      if (p.hold > 0) { p.hold -= dt; p.anim += dt * 0.25; return; }
      let spd = p.spd;
      if (p.T.dart) { p.dartT -= dt; if (p.dartT <= 0) { p.dash = !p.dash; p.dartT = p.dash ? 0.55 : 0.42; } spd *= p.dash ? 1.5 : 0.28; }
      if (p.netT > 0) p.netT -= dt;
      const mul = Math.max(0.2, (1 - p.aura * p.res) * (1 - (p.netT > 0 ? p.netSlow : 0) * p.res));
      let v = spd * mul;
      if (p.lead) { // an escort keeps its place in the king's flock
        const L = p.lead;
        if (!L.on || L.uid !== p.leadUid || L.st !== WALK) p.lead = null;
        else { const want = L.d + p.fo; v = clamp((want - p.d) * 2 + L.v, 0, spd * mul * 1.6); p.off = p.off0 + Math.sin(p.t * 1.7 + p.ph) * 7; }
      }
      if (p.type === 'locust') p.off = p.off0 + Math.sin(p.t * 3.1 + p.ph) * 11;
      p.v = v; p.d += v * dt; p.anim += dt * (0.35 + 0.65 * mul);
      if (p.d >= p.r.len) { steal(G, p); return; }
      posAt(p.r, Math.max(0, p.d), p.off, p);
      const a = Math.atan2(p.dy, p.dx); let da = a - p.ang; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; p.ang += da * Math.min(1, dt * 9);
      if (Math.abs(p.dx) > 0.6) p.face = p.dx > 0 ? 1 : -1;
      if (p.T.boss) { p.callT -= dt; if (p.callT <= 0 && p.calls < 6) { p.callT = 6; p.calls++; for (let k = 0; k < 2; k++) spawn(G, 'bird', G.M.air.indexOf(p.r), p.wave, { d: p.d - 30, off: (k ? 1 : -1) * 34, lead: p, fo: -30 - k * 20 }); if (!G.demo) SND.play('whistle'); } }
    } else {
      p.ft += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.anim += dt * 1.6;
      if (p.st === FLEE) { if (p.alt) p.alt += dt * 26; p.ang = Math.atan2(p.vy, p.vx); if (p.ft > 1.25) p.on = false; }
      else if (p.x < -90 || p.x > BW + 90 || p.y < -90 || p.y > BH + 90 || p.ft > 5) p.on = false;
    }
  }
  function hurt(G, p, amt, kind, soft) {
    if (p.st !== WALK) return;
    if (p.resist && kind !== K_LIGHT) amt *= p.resist;
    if (p.armor && kind === K_PEBBLE) amt *= p.armor;
    p.hp -= amt; if (!soft) p.flash = 0.14;
    if (p.hp <= 0) scare(G, p);
  }
  function scare(G, p) {
    p.st = FLEE; p.ft = 0; p.hold = 0; p.netT = 0; G.alive--; G.waveAlive[p.wave]--; G.scared++;
    const rw = p.T.reward; G.beads += rw; if (!G.demo) G.score += rw * 10;
    const tx = -p.dx, ty = -p.dy, l = Math.hypot(tx, ty) || 1, sp = p.lmask === GROUND ? Math.max(80, p.spd * 2.2) : p.spd * 1.7;
    p.vx = tx / l * sp; p.vy = ty / l * sp - (p.lmask === GROUND ? 0 : 40); p.face = p.vx >= 0 ? 1 : -1;
    puff(G, p); coin(G, p.x, p.y - p.alt);
    text(G, p.x, p.y - p.alt - 26, '+' + S.num(rw), '#FFE07A', false);
    SND.play(p.T.boss ? 'combo' : 'pop');
    if (p.T.boss) { S.addShake(0.45); S.hitStop(0.08); if (!G.demo) S.toast(S.t('kingGone'), 2200); part(G, 7, p.x, p.y - p.alt - 20, p.vx * 0.2, -220, 1.6, 12, '#FFD54A'); G.boss = null; }
    checkWaveClear(G, p.wave);
  }
  function steal(G, p) {
    const n = Math.min(p.T.steal, G.lives);
    p.st = THIEF; p.ft = 0; p.carry = Math.max(1, n); G.alive--; G.waveAlive[p.wave]--;
    const ix = G.M.grove.x - 300 * G.M.side, iy = G.M.grove.y, dx = p.x - ix, dy = p.y - iy, l = Math.hypot(dx, dy) || 1, sp = p.lmask === GROUND ? Math.max(70, p.spd * 1.6) : p.spd * 1.3;
    p.vx = dx / l * sp; p.vy = dy / l * sp - (p.lmask === GROUND ? 0 : 20); p.ang = Math.atan2(p.vy, p.vx); p.face = p.vx >= 0 ? 1 : -1;
    G.lives -= n; takeBunches(G, p, n);
    G.stolen[p.type === 'mist' ? 2 : p.T.boss ? 3 : p.lmask === GROUND ? 1 : 0] += n;
    G.flashGrove = 1; G.datesHit = 1;
    text(G, p.x, p.y - p.alt - 24, '−' + S.num(n), '#FF8A7A', true);
    SND.play('hurt'); S.addShake(0.1 + n * 0.04);
    if (p === G.boss) G.boss = null;
    checkWaveClear(G, p.wave);
    if (G.lives <= 0) {
      if (G.demo) { G.lives = LIVES; G.bunch.fill(1); }
      else { G.lives = 0; S.lose(tip(G)); }
    }
  }
  function takeBunches(G, p, n) {
    for (let k = 0; k < n; k++) {
      let best = -1, bd = 1e9;
      for (let i = 0; i < LIVES; i++) if (G.bunch[i]) { const pm = G.M.palms[i >> 2], d = Math.hypot(pm.x - p.x, pm.y - p.y); if (d < bd) { bd = d; best = i; } }
      if (best < 0) return;
      G.bunch[best] = 0;
      const pm = G.M.palms[best >> 2], b = BUNCH[best & 3];
      for (let j = 0; j < 4; j++) part(G, 6, pm.x + b[0] * G.M.side, pm.y - 50 + b[1], (G.rnd() - 0.5) * 90, -60 - G.rnd() * 60, 0.9, 3.4, j % 2 ? '#B5481E' : '#D9822B');
    }
  }
  function tip(G) {
    const s = G.stolen, m = Math.max(s[0], s[1], s[2], s[3]);
    return S.t(m === s[3] && m ? 'tip_king' : m === s[2] && m ? 'tip_mist' : m === s[0] ? 'tip_air' : 'tip_ground');
  }
  function checkWaveClear(G, k) {
    if (G.waveDone[k] || G.waveLeft[k] > 0 || G.waveAlive[k] > 0) return;
    G.waveDone[k] = true; if (G.demo) return;
    const b = 10 + 3 * k; G.beads += b; G.score += b * 10;
    text(G, BW / 2, 112, S.t('waveClear', b), '#FFE07A', true); SND.play('combo');
  }
  function win(G) {
    G.won = true;
    const stars = G.lives >= 18 ? 3 : G.lives >= 10 ? 2 : 1;
    G.score += G.lives * 100;
    S.win(G.score, stars);
    for (let i = 0; i < (S.REDUCED ? 16 : 40); i++) part(G, 4, G.M.grove.x - 60 * G.M.side + (G.rnd() - 0.5) * 200, G.M.grove.y + (G.rnd() - 0.5) * 260, (G.rnd() - 0.5) * 160, -120 - G.rnd() * 160, 1.6, 4, G.rnd() < 0.5 ? '#FFD54A' : '#7DC24A');
  }

  /* ------------------------------------------------------------ guards */
  function pick(G, x, y, r, mask, dog) {
    let best = null, rem = 1e9; const r2 = r * r, P = G.pests;
    for (let i = 0; i < P.length; i++) {
      const p = P[i]; if (!p.on || p.st !== WALK || !(p.lmask & mask)) continue;
      if (dog && (p.held || p.hold > 0 || p.resist || p.T.boss)) continue;
      const dx = p.x - x, dy = p.y - y; if (dx * dx + dy * dy > r2) continue;
      const left = p.r.len - p.d; if (left < rem) { rem = left; best = p; }
    }
    return best;
  }
  function guardStep(G, tw, dt) {
    const D = GT[tw.type], k = tw.tier;
    if (tw.type === 'sling' || tw.type === 'net') {
      tw.cd -= dt; if (tw.cd > 0) return;
      const p = pick(G, tw.x, tw.y, D.range[k], D.mask); if (!p) { tw.cd = 0.1; return; } // nothing in reach: look again shortly
      tw.cd = D.rate[k]; tw.anim = 0.3; tw.face = p.x >= tw.x ? 1 : -1;
      fire(G, tw, p);
    } else if (tw.type === 'drum') {
      tw.cd -= dt; if (tw.cd > 0) return;
      const p = pick(G, tw.x, tw.y, D.range[k], D.mask); if (!p) { tw.cd = 0.1; return; }
      tw.cd = D.rate[k]; tw.anim = 0.4;
      const r2 = D.range[k] * D.range[k], P = G.pests;
      for (let i = 0; i < P.length; i++) {
        const q = P[i]; if (!q.on || q.st !== WALK || !(q.lmask & D.mask)) continue;
        const dx = q.x - tw.x, dy = q.y - tw.y; if (dx * dx + dy * dy > r2) continue;
        hurt(G, q, D.dmg[k], K_SHOCK);
        if (q.st === WALK && q.lmask === GROUND) { q.d = Math.max(0, q.d - D.push[k] * (q.resist ? 0.25 : 1)); posAt(q.r, q.d, q.off, q); }
      }
      ring(G, tw.x, tw.y - 6, D.range[k], '#FFF1C2', 0.55); ring(G, tw.x, tw.y - 6, D.range[k] * 0.7, '#FFE08A', 0.4);
      if (!G.demo || S.state !== 'play') SND.play('drum');
    } else if (tw.type === 'dog') dogStep(G, tw, D, k, dt);
  }
  function dogStep(G, tw, D, k, dt) {
    const g = tw.dog, hx = tw.x + 12, hy = tw.y + 14;
    g.bark = Math.max(0, g.bark - dt); g.anim += dt;
    const ok = p => p && p.on && p.uid === g.uid && p.st === WALK;
    if (g.st === 0) {
      g.x = hx; g.y = hy;
      if (g.cd > 0) { g.cd -= dt; return; }
      const p = pick(G, tw.x, tw.y, D.range[k], GROUND, true);
      if (!p) g.cd = 0.1;
      if (p) { g.st = 1; g.p = p; g.uid = p.uid; p.held = true; g.bark = 0.5; if (!G.demo) SND.play('jump'); }
    } else if (g.st === 1) {
      const p = g.p; if (!ok(p)) { g.st = 3; return; }
      const dx = p.x - g.x, dy = p.y - g.y, dd = Math.hypot(dx, dy) || 1; g.face = dx >= 0 ? 1 : -1;
      if (dd < 16) { g.st = 2; g.t = D.hold[k]; p.hold = D.hold[k] + 0.05; hurt(G, p, D.grab[k], K_BARK); g.bark = 0.8; return; }
      const s = Math.min(dd, 330 * dt); g.x += dx / dd * s; g.y += dy / dd * s;
      if (Math.hypot(g.x - tw.x, g.y - tw.y) > D.range[k] * 1.5) { g.st = 3; p.held = false; }
    } else if (g.st === 2) {
      const p = g.p; if (!ok(p)) { g.st = 3; return; }
      g.t -= dt; p.hold = Math.max(p.hold, 0.02); g.x = p.x - g.face * 15; g.y = p.y + 3;
      hurt(G, p, D.dps[k] * dt, K_BARK, true);
      if (g.bark <= 0) { g.bark = 0.55; if (!G.demo) SND.play('jump'); }
      if (g.t <= 0 || p.st !== WALK) { p.hold = 0; p.held = false; g.st = 3; }
    } else {
      if (g.p && g.p.uid === g.uid) { g.p.held = false; }
      const dx = hx - g.x, dy = hy - g.y, dd = Math.hypot(dx, dy); g.face = dx >= 0 ? 1 : -1;
      if (dd < 3) { g.st = 0; g.cd = D.rate[k]; g.p = null; return; }
      const s = Math.min(dd, 260 * dt); g.x += dx / dd * s; g.y += dy / dd * s;
    }
  }
  const projFactory = () => ({ on: false, kind: 0, p: null, uid: 0, x0: 0, y0: 0, tx: 0, ty: 0, gx: 0, gy: 0, t: 0, T: 1, h: 0, tier: 0, x: 0, y: 0, sx: 0, sy: 0 });
  function fire(G, tw, p) {
    const pr = take(G.proj, projFactory), net = tw.type === 'net';
    pr.on = true; pr.kind = net ? 1 : 0; pr.p = p; pr.uid = p.uid; pr.tier = tw.tier;
    pr.x0 = tw.x + tw.face * (net ? 10 : 16); pr.y0 = tw.y - (tw.tier === 2 ? 50 : 40);
    pr.tx = p.x; pr.ty = p.y - p.alt; pr.gx = p.x; pr.gy = p.y;
    const dist = Math.hypot(pr.tx - pr.x0, pr.ty - pr.y0);
    pr.t = 0; pr.T = net ? 0.42 + dist / 900 : 0.26 + dist / 1100; pr.h = dist * (net ? 0.28 : 0.2) + 10;
    pr.x = pr.x0; pr.y = pr.y0;
    if (!G.demo || S.state !== 'play') SND.play(net ? 'dash' : 'shoot');
  }
  function projStep(G, pr, dt) {
    pr.t += dt; const p = pr.p;
    if (p.on && p.uid === pr.uid && p.st === WALK) { pr.tx = p.x; pr.ty = p.y - p.alt; pr.gx = p.x; pr.gy = p.y; }
    const u = Math.min(1, pr.t / pr.T);
    pr.sx = pr.x0 + (pr.tx - pr.x0) * u; pr.sy = pr.y0 + 40 + (pr.gy - pr.y0 - 40) * u; // shadow on the ground
    pr.x = pr.sx; pr.y = pr.y0 + (pr.ty - pr.y0) * u - Math.sin(Math.PI * u) * pr.h;
    if (pr.t < pr.T) return;
    pr.on = false;
    const ok = p.on && p.uid === pr.uid && p.st === WALK;
    if (pr.kind === 0) {
      if (ok) { const armour = p.armor > 0; hurt(G, p, GT.sling.dmg[pr.tier], K_PEBBLE); for (let i = 0; i < 4; i++) part(G, armour ? 3 : 0, pr.tx, pr.ty, (G.rnd() - 0.5) * 140, -40 - G.rnd() * 90, 0.35, armour ? 3 : 2.2, armour ? '#FFF6C8' : '#9A8F86'); }
      else part(G, 2, pr.gx, pr.gy, 0, -10, 0.4, 5, 'rgba(220,190,140,.7)');
    } else {
      const D = GT.net, k = pr.tier;
      if (ok) netHit(G, p, D, k, 1);
      const r2 = D.splash[k] * D.splash[k], P = G.pests;
      for (let i = 0; i < P.length; i++) { const q = P[i]; if (q === p || !q.on || q.st !== WALK || !(q.lmask & D.mask)) continue; const dx = q.x - pr.gx, dy = q.y - pr.gy; if (dx * dx + dy * dy < r2) netHit(G, q, D, k, 0.5); }
      ring(G, pr.tx, pr.ty, D.splash[k], '#F4E6C4', 0.35);
    }
  }
  function netHit(G, p, D, k, f) { p.netT = D.slowT[k]; p.netSlow = D.slow[k]; p.netV = D.slowT[k]; hurt(G, p, D.dmg[k] * f, K_NET); }

  /* ------------------------------------------------- player actions */
  function unlocked(G) { return ORDER.filter(k => GT[k].unlock <= G.li || G.demo); }
  function build(G, si, type, force) {
    const D = GT[type], s = G.M.slots[si];
    if (!D || !s || G.towers[si] || (!force && (D.unlock > G.li || G.beads < D.cost[0]))) return false;
    if (!force) G.beads -= D.cost[0];
    G.towers[si] = { type, tier: 0, x: s.x, y: s.y, cd: 0.25, anim: 0, busy: 0, pop: 1, face: s.x < G.M.grove.x ? 1 : -1, spent: D.cost[0],
      dog: type === 'dog' ? { st: 0, x: s.x + 12, y: s.y + 14, cd: 0, p: null, uid: 0, t: 0, bark: 0, anim: 0, face: 1 } : null };
    G.built++; G.menu = null;
    if (!G.demo) { SND.play('check'); dust(G, s.x, s.y + 16, 10); }
    return true;
  }
  function upgrade(G, si, force) {
    const tw = G.towers[si]; if (!tw || tw.tier >= 2) return false;
    const c = GT[tw.type].cost[tw.tier + 1]; if (!force && G.beads < c) return false;
    if (!force) G.beads -= c;
    tw.tier++; tw.spent += c; tw.pop = 1; G.menu = null;
    if (!G.demo) { SND.play('power'); for (let i = 0; i < 14; i++) part(G, 3, tw.x + (G.rnd() - 0.5) * 50, tw.y - 20 - G.rnd() * 40, (G.rnd() - 0.5) * 80, -60 - G.rnd() * 80, 0.8, 3.2, '#FFE07A'); }
    return true;
  }
  function sell(G, si) {
    const tw = G.towers[si]; if (!tw) return false;
    const r = Math.floor(tw.spent * SELL); G.beads += r;
    if (tw.dog && tw.dog.p) { tw.dog.p.hold = 0; tw.dog.p.held = false; }
    G.towers[si] = null; G.menu = null;
    SND.play('bead'); dust(G, tw.x, tw.y + 10, 12); coin(G, tw.x, tw.y - 20); text(G, tw.x, tw.y - 50, '+' + S.num(r), '#FFE07A', false);
    return true;
  }
  function callWave(G) {
    if (G.done || G.wave >= G.N - 1) return false;
    if (G.wave >= 0 && G.nextIn === Infinity) return false; // the current wave is still arriving
    G.menu = null;
    return startWave(G, true);
  }

  /* ------------------------------------------------------------- effects */
  function part(G, k, x, y, vx, vy, life, r, col) {
    const P = G.parts; let p = null;
    for (let n = 0; n < P.length; n++) { const i = (G.partI + n) % P.length; if (!P[i].on) { p = P[i]; G.partI = i + 1; break; } }
    if (!p) { if (P.length > 700) return; p = partFactory(); P.push(p); }
    p.on = true; p.k = k; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.t = 0; p.life = life; p.r = r; p.col = col; p.rot = Math.random() * TAU; p.vr = (Math.random() - 0.5) * 8;
    p.g = k === 1 ? 30 : k === 2 || k === 5 ? -10 : k === 3 ? 60 : k === 7 ? 500 : 420;
  }
  const FEATHER = { bird: ['#F2C230', '#C98F2A', '#FFF0A0'], crow: ['#2F2E36', '#F1EFE8', '#55545E'], king: ['#2F2E36', '#F1EFE8', '#FFD54A'], locust: ['#B9A443', '#E9E2A8', '#8A7A30'] };
  function puff(G, p) {
    const n = S.REDUCED ? 0.5 : 1, y = p.y - p.alt, F = FEATHER[p.type];
    if (F) for (let i = 0; i < (p.type === 'king' ? 26 : p.type === 'locust' ? 3 : 10) * n; i++) part(G, 1, p.x + (Math.random() - 0.5) * 12, y + (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 150, -40 - Math.random() * 90, 0.9 + Math.random() * 0.5, p.type === 'locust' ? 2 : 3.4, F[i % 3]);
    if (p.type === 'mist') for (let i = 0; i < 9 * n; i++) part(G, 5, p.x + (Math.random() - 0.5) * 30, y - 16 + (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 60, -20 - Math.random() * 30, 0.9, 9, '#E4E8F0');
    else if (!F || p.type === 'locust') for (let i = 0; i < 7 * n; i++) part(G, 2, p.x + (Math.random() - 0.5) * 18, y + 4, (Math.random() - 0.5) * 70, -15 - Math.random() * 25, 0.6, 6, 'rgba(232,206,150,.85)');
    part(G, 2, p.x, y, 0, 0, 0.35, 12, 'rgba(255,255,255,.75)');
  }
  function dust(G, x, y, n) { for (let i = 0; i < n * (S.REDUCED ? 0.5 : 1); i++) part(G, 2, x + (Math.random() - 0.5) * 40, y + (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 80, -10 - Math.random() * 30, 0.6, 7, 'rgba(232,206,150,.8)'); }
  const coinFactory = () => ({ on: false, x: 0, y: 0, x0: 0, y0: 0, t: 0, tx: 0, ty: 0 });
  function coin(G, x, y) { const c = take(G.coins, coinFactory); c.on = true; c.x0 = c.x = x; c.y0 = c.y = y; c.t = 0; c.dx = (Math.random() - 0.5) * 30; }
  const textFactory = () => ({ on: false, x: 0, y: 0, s: '', col: '#fff', big: false, t: 0 });
  function text(G, x, y, s, col, big) { const o = take(G.texts, textFactory); o.on = true; o.x = clamp(x, 120, BW - 120); o.y = Math.max(96, y); o.s = s; o.col = col; o.big = big; o.t = 0; }
  const ringFactory = () => ({ on: false, x: 0, y: 0, r: 0, t: 0, life: 0.5, col: '#fff' });
  function ring(G, x, y, r, col, life) { const o = take(G.rings, ringFactory); o.on = true; o.x = x; o.y = y; o.r = r; o.col = col; o.t = 0; o.life = life; }
  let beadPt = null;
  function beadTarget() {
    if (beadPt) return beadPt;
    const el = $('pBeads'); if (!el || !el.getBoundingClientRect) return { x: 80, y: 24 };
    const r = el.getBoundingClientRect(); if (!r.width) return { x: 80, y: 24 };
    return beadPt = S.toBoard({ clientX: r.left + 20, clientY: r.top + r.height / 2 });
  }
  function fx(G, dt) {
    const P = G.parts;
    for (let i = 0; i < P.length; i++) {
      const p = P[i]; if (!p.on) continue;
      p.t += dt; if (p.t >= p.life) { p.on = false; continue; }
      if (p.k === 1) { p.vx *= 1 - dt * 2.2; p.vy = Math.min(p.vy + p.g * dt, 34); p.x += (p.vx + Math.sin(p.t * 7 + p.rot) * 26) * dt; p.y += p.vy * dt; p.rot += p.vr * dt; }
      else { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; if (p.k === 2 || p.k === 5) { p.vx *= 1 - dt * 3; p.vy *= 1 - dt * 3; } }
    }
    for (let i = 0; i < G.coins.length; i++) {
      const c = G.coins[i]; if (!c.on) continue;
      c.t += dt;
      if (c.t < 0.38) { const u = c.t / 0.38; c.x = c.x0 + c.dx * u; c.y = c.y0 - Math.sin(u * Math.PI * 0.5) * 34; }
      else if (G.demo || S.state !== 'play') { if (c.t > 0.8) c.on = false; }
      else {
        if (c.t - dt < 0.38) { const b = beadTarget(); c.sx = c.x; c.sy = c.y; c.tx = b.x; c.ty = b.y; }
        const u = Math.min(1, (c.t - 0.38) / 0.55), e = u * u * (3 - 2 * u);
        c.x = c.sx + (c.tx - c.sx) * e; c.y = c.sy + (c.ty - c.sy) * e - Math.sin(u * Math.PI) * 60;
        if (u >= 1) { c.on = false; G.beadBump = 1; if (!G.demo) SND.play('bead'); }
      }
    }
    for (let i = 0; i < G.texts.length; i++) { const o = G.texts[i]; if (o.on && (o.t += dt) > (o.big ? 1.8 : 1)) o.on = false; }
    for (let i = 0; i < G.rings.length; i++) { const o = G.rings[i]; if (o.on && (o.t += dt) > o.life) o.on = false; }
    G.flashGrove = Math.max(0, G.flashGrove - dt * 2);
    G.airShow = Math.max(G.wave < 0 ? 1 : 0, G.airShow - dt * 0.12);
    if (G.banners.length) { G.bannerT += dt; if (G.bannerT > 4.2) { G.banners.shift(); G.bannerT = 0; } }
    if (G.menu) G.menu.t += dt;
    if (G.needT > 0) G.needT -= dt;
  }

  /* ---------------------------------------------------------------- demo */
  // behind the title menu: a pre-placed defence on the two-entry farm plays out mixed waves forever
  const DEMO = { li: 5, build: [[2, 'drum', 2], [3, 'sling', 1], [4, 'net', 1], [5, 'scare', 2], [0, 'sling', 0], [1, 'lantern', 1], [7, 'dog', 1], [6, 'net', 0], [8, 'scare', 0]],
    waves: ['bird*8 lizard*6:0@1', 'crow*3 beetle*2:1@2', 'locust*18 lizard*6:1@2', 'mist*2:0 bird*8@3', 'beetle*3:1 crow*4@2', 'lizard*10:0 locust*14@3'] };
  function initDemo(G) {
    const D = start(DEMO.li);
    Object.assign(G, D, { demo: true, demoInit: true, li: 0, waves: DEMO.waves.map(parseWave), N: DEMO.waves.length, banners: [], speed: 1 });
    for (const [si, type, tier] of DEMO.build) { build(G, si, type, true); for (let k = 0; k < tier; k++) upgrade(G, si, true); }
    startWave(G, false);
  }

  /* --------------------------------------------------------------- input */
  const $ = id => document.getElementById(id);
  const cv = $('board');
  let down = null;
  cv.addEventListener('pointerdown', e => { if (S.state !== 'play' || !S.G || S.G.demo) return; down = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointerup', e => {
    if (!down || down.id !== e.pointerId) return;
    const d = down; down = null;
    if (S.state !== 'play' || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 26) return;
    tap(S.G, S.toBoard(e));
  });
  cv.addEventListener('pointercancel', () => { down = null; });
  function tap(G, p) {
    if (G.done) return;
    const m = G.menu;
    if (m) { const oi = hitOption(m, p.x, p.y); if (oi >= 0) { optionTap(G, m, oi); return; } }
    const si = hitSlot(G, p.x, p.y);
    if (si >= 0 && !(m && m.slot === si)) { openMenu(G, si); return; }
    G.menu = null;
  }
  function hitSlot(G, x, y) {
    let best = -1, bd = 48 * 48;
    G.M.slots.forEach((s, i) => { const dx = s.x - x, dy = s.y - (y + 4), d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function hitOption(m, x, y) { for (let i = 0; i < m.opts.length; i++) { const o = m.opts[i], dx = o.x - x, dy = o.y - y; if (dx * dx + dy * dy < 48 * 48) return i; } return -1; }
  function openMenu(G, si) {
    const s = G.M.slots[si], tw = G.towers[si];
    const keys = tw ? ['up', 'sell'] : unlocked(G), n = keys.length;
    const R = tw ? 86 : n >= 5 ? 104 : 96;
    const ang = tw ? [-Math.PI / 2, Math.PI / 2] : keys.map((k, i) => -Math.PI / 2 + (i - (n - 1) / 2) * (n <= 2 ? 1.1 : n === 3 ? 1.0 : Math.PI / 3));
    let top = 0, bot = 0, lef = 0, rig = 0;
    ang.forEach(a => { top = Math.min(top, Math.sin(a) * R); bot = Math.max(bot, Math.sin(a) * R); lef = Math.min(lef, Math.cos(a) * R); rig = Math.max(rig, Math.cos(a) * R); });
    const cx = clamp(s.x, 50 - lef, BW - 50 - rig), cy = clamp(s.y, 50 - top, BH - 50 - bot);
    G.menu = { slot: si, kind: tw ? 'guard' : 'build', cx, cy, sel: -1, t: 0, opts: keys.map((k, i) => ({ k, x: cx + Math.cos(ang[i]) * R, y: cy + Math.sin(ang[i]) * R })) };
    SND.play('clack');
  }
  function optCost(G, m, o) {
    if (m.kind === 'build') return GT[o.k].cost[0];
    const tw = G.towers[m.slot]; if (o.k === 'up') return tw.tier < 2 ? GT[tw.type].cost[tw.tier + 1] : 0;
    return 0;
  }
  function optionTap(G, m, oi) {
    const o = m.opts[oi];
    if (m.sel !== oi) { m.sel = oi; SND.play('clack'); return; }
    if (m.kind === 'build') { if (!build(G, m.slot, o.k)) needBeads(G, o); }
    else if (o.k === 'up') { const tw = G.towers[m.slot]; if (tw.tier >= 2) { G.menu = null; return; } if (!upgrade(G, m.slot)) needBeads(G, o); }
    else sell(G, m.slot);
  }
  function needBeads(G, o) { G.needT = 0.5; G.needO = o; SND.play('thud'); S.toast(S.t('need'), 1100); }
  function setSpeed(n) { speed = n; if (S.G) S.G.speed = n; }
  $('btnSpeed').addEventListener('click', () => { if (S.state !== 'play') return; setSpeed(speed === 1 ? 2 : 1); SND.play('clack'); });
  $('btnWave').addEventListener('click', () => { if (S.state !== 'play' || !S.G || S.G.demo) return; if (callWave(S.G)) SND.play('clack'); });
  addEventListener('keydown', e => {
    if (S.state !== 'play' || !S.G) return; const G = S.G;
    if (e.code === 'Space') { e.preventDefault(); callWave(G); }
    else if (e.code === 'KeyF') setSpeed(speed === 1 ? 2 : 1);
    else if (G.menu && /^Digit[1-6]$/.test(e.code)) { const i = +e.code.slice(5) - 1; if (i < G.menu.opts.length) optionTap(G, G.menu, i); }
  });

  /* ----------------------------------------------------------------- HUD */
  const H = { dates: $('hDates'), pDates: $('pDates'), pBeads: $('pBeads'), spd: $('hSpeed'), bSpd: $('btnSpeed'), bWave: $('btnWave'), bonus: $('hBonus'), prev: $('wavePrev') };
  let hk = {};
  function hudSync(G) {
    if (G.demo || S.state !== 'play' && S.state !== 'pause') return;
    if (hk.G !== G) { hk = { G }; beadPt = null; }
    if (hk.l !== G.lives) { H.dates.textContent = S.num(G.lives); H.pDates.classList.toggle('low', G.lives <= 5); hk.l = G.lives; }
    if (G.datesHit) { G.datesHit = 0; H.pDates.classList.remove('hit'); void H.pDates.offsetWidth; H.pDates.classList.add('hit'); }
    if (G.beadBump) { G.beadBump = 0; H.pBeads.classList.remove('bump'); void H.pBeads.offsetWidth; H.pBeads.classList.add('bump'); }
    const sp = '×' + S.num(speed) + S.lang(); if (hk.s !== sp) { H.spd.textContent = '×' + S.num(speed); H.bSpd.classList.toggle('on', speed === 2); hk.s = sp; }
    const st = G.wave < 0 ? 'start' : G.wave >= G.N - 1 ? 'none' : G.nextIn < Infinity ? 'timer' : 'busy';
    if (hk.w !== st) { H.bWave.classList.toggle('start', st === 'start'); H.bWave.classList.toggle('timer', st === 'timer'); H.bWave.classList.toggle('off', st === 'busy' || st === 'none'); hk.w = st; }
    const hint = G.li === 0 && st === 'start' && G.built > 0; if (hk.h !== hint) { H.bWave.classList.toggle('hint', hint); hk.h = hint; }
    if (st === 'timer') {
      const p = Math.round((1 - G.nextIn / G.L.gap) * 50) / 50; if (hk.p !== p) { H.bWave.style.setProperty('--p', p); hk.p = p; }
      const b = '+' + S.num(Math.ceil(G.nextIn * 1.5)); if (hk.b !== b) { H.bonus.textContent = b; H.bonus.classList.remove('hidden'); hk.b = b; }
    } else if (hk.b) { H.bonus.classList.add('hidden'); hk.b = ''; }
    const nw = G.wave + 1 < G.N ? G.wave + 1 : -1, pk = nw + S.lang();
    if (hk.n !== pk) { hk.n = pk; drawPreview(G, nw); }
  }
  function drawPreview(G, w) {
    const cvp = H.prev; if (!cvp || !cvp.getContext) return;
    if (w < 0) { cvp.classList.add('hidden'); return; }
    const cnt = {};
    for (const g of G.waves[w]) cnt[g.type] = (cnt[g.type] || 0) + g.n;
    const types = PESTS.filter(t => cnt[t]), cw = 12 + types.length * 64, ch = 34, dpr = Math.min(2, devicePixelRatio || 1);
    cvp.width = cw * dpr; cvp.height = ch * dpr; cvp.style.width = cw + 'px'; cvp.style.height = ch + 'px'; cvp.classList.remove('hidden');
    const c = cvp.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, cw, ch);
    types.forEach((t, i) => {
      const x0 = cw - 6 - (i + 1) * 64; // cells run right to left, starting next to the button
      drawPestIcon(c, t, x0 + 18, 18, t === 'king' ? 0.42 : t === 'locust' ? 1.6 : 0.9);
      c.font = 'bold 15px ' + FONT; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.fillText('×' + S.num(cnt[t]), x0 + 34, 19);
    });
  }

  /* --------------------------------------------------------------- draw */
  const FONT = '"Baloo", system-ui, sans-serif';
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); }
  function fs(c, fill, lw) { c.fillStyle = fill; c.fill(); c.lineWidth = lw || 2; c.strokeStyle = INK; c.stroke(); }
  function line(c, x0, y0, x1, y1, w, col) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  function limb(c, x0, y0, x1, y1, w, col) { c.lineCap = 'round'; line(c, x0, y0, x1, y1, w + 3.2, INK); line(c, x0, y0, x1, y1, w, col); }
  function shadow(c, x, y, rx, ry, a) { c.fillStyle = `rgba(50,35,10,${a || 0.25})`; ell(c, x, y, rx, ry); c.fill(); }
  function outlinedText(c, s, x, y, size, col, lw) { c.font = `bold ${size}px ${FONT}`; c.lineJoin = 'round'; c.lineWidth = lw || 5; c.strokeStyle = INK; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); }
  /** painted art from img/mini/<name>.webp when the owner's package arrives; the shapes below are the fallback */
  function art(c, name, x, y, w, h, flip) { const im = S.IMG[name]; if (!im) return false; c.save(); c.translate(x, y); if (flip) c.scale(-1, 1); c.drawImage(im, -w / 2, -h, w, h); c.restore(); return true; }
  const sprites = {};
  function sprite(key, w, h, fn) {
    if (sprites[key]) return sprites[key];
    const k = 2, cv2 = document.createElement('canvas'); cv2.width = w * k; cv2.height = h * k;
    const c = cv2.getContext('2d'); c.scale(k, k); fn(c, w / 2, h / 2);
    return sprites[key] = cv2;
  }

  /* --------------------------- background (pre-rendered once per map) */
  let bg = null, bgKey = '', bgK = 1;
  function makeBg(M) {
    const k = bgK, cv2 = document.createElement('canvas'); cv2.width = Math.round(BW * k); cv2.height = Math.round(BH * k);
    const c = cv2.getContext('2d'); c.scale(k, k);
    const R = rng(M.seed), th = THEMES[M.theme];
    if (S.IMG['palms_ground_' + M.theme]) c.drawImage(S.IMG['palms_ground_' + M.theme], 0, 0, BW, BH);
    else {
      c.fillStyle = th.ground; c.fillRect(0, 0, BW, BH);
      for (let i = 0; i < 420; i++) { c.fillStyle = th.blot[i % 2]; ell(c, R() * BW, R() * BH, 14 + R() * 46, 8 + R() * 22, R() * 3); c.fill(); }
      fields(c, M, R, th);
    }
    for (const rv of M.rivers) river(c, rv, R);
    groveGround(c, M, R);
    c.lineJoin = 'round'; c.lineCap = 'round';
    for (const r of M.ground) { strokeRoute(c, r, 0, r.n - 1, TW + 18, 'rgba(110,75,25,.22)'); strokeRoute(c, r, 0, r.n - 1, TW + 6, '#C49A5A'); }
    for (const r of M.ground) { strokeRoute(c, r, 0, r.n - 1, TW, '#E7C98C'); strokeRoute(c, r, 0, r.n - 1, TW - 26, 'rgba(250,230,185,.55)'); }
    for (const r of M.ground) trackDetail(c, r, R);
    for (const r of M.ground) for (const rv of M.rivers) bridges(c, M, r, rv);
    decor(c, M, R);
    for (const s of M.slots) platform(c, s.x, s.y, R);
    groveWall(c, M);
    if (th.tint) { c.fillStyle = th.tint; c.fillRect(0, 0, BW, BH); }
    const v = c.createRadialGradient(BW / 2, BH / 2, 300, BW / 2, BH / 2, 820); v.addColorStop(0, 'rgba(60,30,10,0)'); v.addColorStop(1, 'rgba(60,30,10,.28)');
    c.fillStyle = v; c.fillRect(0, 0, BW, BH);
    return cv2;
  }
  function strokeRoute(c, r, i0, i1, w, col) { c.beginPath(); c.moveTo(r.xs[i0], r.ys[i0]); for (let i = i0 + 2; i < i1; i += 2) c.lineTo(r.xs[i], r.ys[i]); c.lineTo(r.xs[i1], r.ys[i1]); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  function nearTrack(M, x, y, d) { for (const r of M.ground) if (distRoute(r, x, y) < d) return true; return false; }
  function inRiver(M, x, y, pad) { for (const rv of M.rivers) if (distRoute(rv.r, x, y) < rv.w / 2 + pad) return true; return false; }
  function fields(c, M, R, th) {
    const cw = 158, ch = 118;
    for (let gy = 62; gy < BH; gy += ch) for (let gx = -30 + (gy / ch % 2) * 40; gx < BW; gx += cw) {
      const w = cw - 16 - R() * 18, h = ch - 14 - R() * 14, x = gx + R() * 12, y = gy + R() * 8, cx = x + w / 2, cy = y + h / 2;
      if (inGrove(M, cx, cy, 40) || R() < 0.1) continue;
      const kind = (R() * 5) | 0, col = th.fields[kind];
      c.save(); c.translate(cx, cy); c.rotate((R() - 0.5) * 0.05);
      rr(c, -w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 8); c.fillStyle = 'rgba(120,90,40,.35)'; c.fill();
      rr(c, -w / 2, -h / 2, w, h, 6); c.fillStyle = col; c.fill();
      c.save(); rr(c, -w / 2, -h / 2, w, h, 6); c.clip();
      const dk = 'rgba(40,60,10,.22)', lt = 'rgba(255,250,200,.18)';
      if (kind === 0 || kind === 3) { // rows of seedlings (beans, onions)
        for (let ry = -h / 2 + 7; ry < h / 2; ry += 10) for (let rx = -w / 2 + 5 + (ry % 20 ? 3 : 0); rx < w / 2; rx += 8) { c.fillStyle = dk; ell(c, rx, ry, 2.6, 2); c.fill(); c.fillStyle = lt; ell(c, rx - 0.8, ry - 0.8, 1.1, 0.8); c.fill(); }
      } else if (kind === 2) { // ripe wheat
        c.strokeStyle = 'rgba(150,110,30,.35)'; c.lineWidth = 1.3;
        for (let ry = -h / 2 + 6; ry < h / 2; ry += 8) for (let rx = -w / 2 + 4; rx < w / 2; rx += 6) { c.beginPath(); c.moveTo(rx, ry + 3); c.lineTo(rx + 1.5, ry - 3); c.stroke(); }
      } else if (kind === 1) { // basins (hod): a grid of little ridges
        c.strokeStyle = 'rgba(110,90,40,.45)'; c.lineWidth = 2.4;
        for (let i = 1; i < 3; i++) { line(c, -w / 2 + i * w / 3, -h / 2, -w / 2 + i * w / 3, h / 2, 2.4, 'rgba(110,90,40,.4)'); }
        line(c, -w / 2, 0, w / 2, 0, 2.4, 'rgba(110,90,40,.4)');
        for (let i = 0; i < 26; i++) { c.fillStyle = dk; ell(c, (R() - 0.5) * w, (R() - 0.5) * h, 3, 2); c.fill(); }
      } else { // ploughed earth
        c.strokeStyle = 'rgba(100,70,30,.28)'; c.lineWidth = 2;
        for (let rx = -w / 2 + 4; rx < w / 2; rx += 7) { c.beginPath(); c.moveTo(rx, -h / 2); c.lineTo(rx + 4, h / 2); c.stroke(); }
      }
      c.restore();
      if (R() < 0.35) { line(c, -w / 2 - 2, h / 2 + 2, w / 2 + 2, h / 2 + 2, 3, 'rgba(78,162,212,.75)'); } // a little irrigation ditch
      c.restore();
    }
  }
  function river(c, rv, R) {
    const r = rv.r; c.lineJoin = 'round'; c.lineCap = 'round';
    strokeRoute(c, r, 0, r.n - 1, rv.w + 30, '#E2C88E');
    strokeRoute(c, r, 0, r.n - 1, rv.w + 10, '#86B9C2');
    strokeRoute(c, r, 0, r.n - 1, rv.w, '#4C9FD2');
    strokeRoute(c, r, 0, r.n - 1, rv.w * 0.5, 'rgba(118,196,236,.55)');
    for (let i = 0; i < r.n; i += 7) { // ripples
      const o = (R() - 0.5) * rv.w * 0.7, x = r.xs[i] + r.nx[i] * o, y = r.ys[i] + r.ny[i] * o;
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, 5 + R() * 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    }
    for (let i = 3; i < r.n; i += 6) for (const sd of [-1, 1]) { // reeds on both banks
      if (R() < 0.45) continue;
      const o = sd * (rv.w / 2 + 8 + R() * 6), x = r.xs[i] + r.nx[i] * o, y = r.ys[i] + r.ny[i] * o;
      if (x < -10 || x > BW + 10) continue;
      c.strokeStyle = R() < 0.5 ? '#5E8F2E' : '#7AA83A'; c.lineWidth = 2;
      for (let j = -1; j <= 1; j++) { c.beginPath(); c.moveTo(x + j * 2, y + 4); c.quadraticCurveTo(x + j * 3, y - 4, x + j * 6, y - 10 - R() * 4); c.stroke(); }
    }
  }
  function trackDetail(c, r, R) {
    for (let i = 4; i < r.n; i += 3) {
      const o = (R() - 0.5) * (TW - 14), x = r.xs[i] + r.nx[i] * o, y = r.ys[i] + r.ny[i] * o, q = R();
      if (q < 0.35) { c.fillStyle = 'rgba(170,125,70,.4)'; ell(c, x, y, 1.6 + R() * 1.6, 1.2 + R()); c.fill(); }
      else if (q < 0.42) { c.fillStyle = '#CDB08A'; ell(c, x, y, 3, 2.2); c.fill(); c.strokeStyle = 'rgba(80,50,20,.5)'; c.lineWidth = 1; c.stroke(); }
    }
    for (let i = 10; i < r.n; i += 9) { // hoof prints of the village donkey
      const o = (i % 18 ? 7 : -7), x = r.xs[i] + r.nx[i] * o, y = r.ys[i] + r.ny[i] * o;
      c.strokeStyle = 'rgba(150,105,55,.35)'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, 2.6, 0.3, Math.PI * 1.7); c.stroke();
    }
  }
  function bridges(c, M, r, rv) {
    let run = -1;
    for (let i = 0; i <= r.n; i++) {
      const inside = i < r.n && distRoute(rv.r, r.xs[i], r.ys[i]) < rv.w / 2 + 14;
      if (inside && run < 0) run = i;
      if (!inside && run >= 0) { bridge(c, r, Math.max(0, run - 3), Math.min(r.n - 1, i + 2)); run = -1; }
    }
  }
  function bridge(c, r, i0, i1) {
    c.save(); c.lineCap = 'butt'; c.lineJoin = 'round';
    strokeRoute(c, r, i0, i1, TW + 22, 'rgba(30,40,50,.25)');
    strokeRoute(c, r, i0, i1, TW + 14, '#6E4523');
    strokeRoute(c, r, i0, i1, TW + 6, '#B37C45');
    for (let i = i0; i <= i1; i += 2) { const x = r.xs[i], y = r.ys[i], nx = r.nx[i], ny = r.ny[i], h = TW / 2 + 2; line(c, x + nx * h, y + ny * h, x - nx * h, y - ny * h, 1.4, 'rgba(90,55,25,.7)'); }
    for (const sd of [-1, 1]) {
      c.beginPath(); for (let i = i0; i <= i1; i++) { const x = r.xs[i] + r.nx[i] * sd * (TW / 2 + 5), y = r.ys[i] + r.ny[i] * sd * (TW / 2 + 5); i === i0 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#8A5A2E'; c.stroke();
      for (let i = i0; i <= i1; i += 6) { const x = r.xs[i] + r.nx[i] * sd * (TW / 2 + 5), y = r.ys[i] + r.ny[i] * sd * (TW / 2 + 5); circ(c, x, y, 3.4); fs(c, '#6E4523', 1.5); }
    }
    c.restore();
  }
  function groveGround(c, M, R) {
    const s = M.side, gx = M.gate.x, gy = M.grove.y, x0 = s > 0 ? gx : -20, x1 = s > 0 ? BW + 20 : gx;
    rr(c, x0, gy - 165, x1 - x0, 323, 30); c.fillStyle = '#7FAE48'; c.fill();
    for (let i = 0; i < 60; i++) { c.fillStyle = i % 2 ? 'rgba(40,80,20,.12)' : 'rgba(220,240,150,.12)'; ell(c, x0 + R() * (x1 - x0), gy - 160 + R() * 315, 10 + R() * 24, 6 + R() * 12, R() * 3); c.fill(); }
    // water channel feeding a basin around each palm
    c.strokeStyle = 'rgba(78,162,212,.85)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath();
    M.palms.forEach((p, i) => { const x = p.x - 4 * s, y = p.y + 6; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
    for (const p of M.palms) { ell(c, p.x, p.y + 4, 30, 15); c.fillStyle = '#6A9A3A'; c.fill(); c.lineWidth = 3; c.strokeStyle = 'rgba(110,80,40,.55)'; c.stroke(); ell(c, p.x, p.y + 4, 21, 9.5); c.fillStyle = 'rgba(78,150,200,.55)'; c.fill(); }
  }
  function groveWall(c, M) {
    const s = M.side, gx = M.gate.x, gy = M.grove.y, edge = s > 0 ? BW + 20 : -20;
    const seg = [[edge, gy - 165, gx, gy - 165, gx, gy - 36], [gx, gy + 36, gx, gy + 158, edge, gy + 158]];
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const p of seg) {
      c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]);
      c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = '#C98A55'; c.stroke();
      c.lineWidth = 3; c.strokeStyle = 'rgba(255,225,180,.45)'; c.stroke();
    }
    for (const yy of [gy - 165, gy + 158]) for (let x = Math.min(gx, edge) + 12; x < Math.max(gx, edge) - 6; x += 18) line(c, x, yy - 5, x, yy + 5, 1.4, 'rgba(110,60,25,.6)');
    for (let y = gy - 160; y < gy + 154; y += 16) if (Math.abs(y - gy) > 40) line(c, gx - 5, y, gx + 5, y, 1.4, 'rgba(110,60,25,.6)');
    for (const sy of [-1, 1]) { // Nubian gate posts
      const px = gx, py = gy + sy * 40;
      rr(c, px - 11, py - 30, 22, 36, 4); fs(c, '#D79A60', 2.5);
      rr(c, px - 13, py - 36, 26, 9, 3); fs(c, '#F4ECDD', 2);
      c.fillStyle = '#2A7FE0'; c.beginPath(); c.moveTo(px - 7, py - 6); c.lineTo(px, py - 16); c.lineTo(px + 7, py - 6); c.closePath(); c.fill();
      c.fillStyle = '#D8483B'; c.beginPath(); c.moveTo(px - 4, py - 19); c.lineTo(px, py - 25); c.lineTo(px + 4, py - 19); c.closePath(); c.fill();
    }
  }
  function platform(c, x, y, R) {
    if (S.IMG.palms_slot) { c.drawImage(S.IMG.palms_slot, x - 36, y - 36, 72, 72); return; }
    c.fillStyle = 'rgba(50,30,10,.3)'; rr(c, x - 29, y - 25, 64, 62, 10); c.fill();
    c.save(); rr(c, x - 32, y - 32, 64, 64, 9); c.clip();
    for (let i = 0; i < 4; i++) {
      const py = y - 32 + i * 16; c.fillStyle = i % 2 ? '#B27A44' : '#C48D54'; c.fillRect(x - 32, py, 64, 16);
      line(c, x - 32, py, x + 32, py, 1.6, '#7E5229');
      c.strokeStyle = 'rgba(110,70,30,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 24 + R() * 20, py + 6 + R() * 4); c.lineTo(x - 4 + R() * 22, py + 7 + R() * 3); c.stroke();
    }
    c.restore();
    for (const [a, b] of [[-24, -24], [24, -24], [-24, 24], [24, 24]]) { c.fillStyle = '#5A3A1A'; circ(c, x + a, y + b, 2); c.fill(); }
    rr(c, x - 32, y - 32, 64, 64, 9); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    rr(c, x - 29, y - 29, 58, 58, 7); c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,225,170,.35)'; c.stroke();
  }
  function decor(c, M, R) {
    const items = (M.def.decor || []).map(d => ({ k: d[0], x: M.fx(d[1]), y: d[2], s: 1 }));
    const ok = (x, y, big) => {
      if (y < 84 || y > BH - 14 || inGrove(M, x, y, 40) || inRiver(M, x, y, 26)) return false;
      if (nearTrack(M, x, y, TW / 2 + (big ? 74 : 30))) return false;
      for (const s of M.slots) if (Math.hypot(s.x - x, s.y - y) < (big ? 96 : 60)) return false;
      for (const it of items) if (Math.hypot(it.x - x, it.y - y) < (big ? 70 : 46)) return false;
      return true;
    };
    for (let tries = 0; tries < 900 && items.length < 30; tries++) {
      const x = 16 + R() * (BW - 32), y = 84 + R() * (BH - 96), q = R(), k = q < 0.3 ? 'palm' : q < 0.5 ? 'acacia' : q < 0.68 ? 'bush' : q < 0.84 ? 'rock' : 'hay';
      if (ok(x, y, k === 'palm' || k === 'acacia')) items.push({ k, x, y, s: 0.8 + R() * 0.35 });
    }
    items.sort((a, b) => a.y - b.y);
    for (const it of items) drawDecor(c, it, R);
  }
  function drawDecor(c, it, R) {
    const { x, y, s } = it;
    if (art(c, 'palms_' + it.k, x, y + 8, 90 * s, 90 * s, false)) return;
    c.save(); c.translate(x, y); c.scale(s, s);
    if (it.k === 'palm') { shadow(c, 16, 2, 34, 11, 0.2); drawTrunk(c, 0, 0, 46, 2); c.drawImage(crownSprite(R() < 0.5 ? 0 : 1), -60 + 2, -46 - 45, 120, 90); }
    else if (it.k === 'acacia') {
      shadow(c, 18, 4, 42, 14, 0.2); limb(c, 0, 0, 2, -20, 4, '#7A5230');
      const blobs = [[-20, -26, 18], [0, -34, 22], [22, -26, 17], [-8, -18, 16], [12, -18, 16]];
      for (const [bx, by, br] of blobs) { circ(c, bx, by, br + 2); c.fillStyle = INK; c.fill(); }
      for (const [bx, by, br] of blobs) { circ(c, bx, by, br); c.fillStyle = '#7C9C38'; c.fill(); }
      for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? 'rgba(170,200,90,.6)' : 'rgba(60,90,20,.35)'; circ(c, -26 + R() * 52, -44 + R() * 30, 3 + R() * 3); c.fill(); }
      c.fillStyle = '#F2E27A'; for (let i = 0; i < 5; i++) { circ(c, -22 + R() * 44, -44 + R() * 28, 1.6); c.fill(); }
    } else if (it.k === 'bush') {
      shadow(c, 6, 4, 20, 7, 0.2);
      for (const [bx, by, br] of [[-9, -6, 9], [3, -10, 11], [12, -4, 8]]) { circ(c, bx, by, br); fs(c, '#6E9A38', 2); }
      c.fillStyle = 'rgba(190,220,120,.5)'; circ(c, 0, -14, 3.5); c.fill();
    } else if (it.k === 'rock') {
      shadow(c, 4, 4, 15, 5, 0.2); ell(c, 0, -3, 13, 8); fs(c, '#A89A88', 2); c.fillStyle = 'rgba(255,255,255,.35)'; ell(c, -4, -6, 5, 2.4); c.fill();
      ell(c, 12, 1, 6, 4); fs(c, '#968A7A', 1.6);
    } else if (it.k === 'hay') {
      shadow(c, 6, 4, 24, 8, 0.22); c.beginPath(); c.moveTo(-22, 2); c.quadraticCurveTo(-20, -28, 0, -30); c.quadraticCurveTo(20, -28, 22, 2); c.closePath(); fs(c, '#E2BC5C', 2.2);
      c.strokeStyle = 'rgba(150,110,40,.6)'; c.lineWidth = 1.4; for (let i = -16; i <= 16; i += 6) { c.beginPath(); c.moveTo(i, 0); c.quadraticCurveTo(i * 0.7, -14, i * 0.3, -26); c.stroke(); }
    } else if (it.k === 'tukul') { // round mud hut with a conical straw roof
      shadow(c, 14, 6, 44, 14, 0.25);
      rr(c, -30, -26, 60, 30, 8); fs(c, '#C9905C', 2.5);
      c.beginPath(); c.moveTo(-8, 4); c.lineTo(-8, -12); c.arc(0, -12, 8, Math.PI, 0); c.lineTo(8, 4); c.closePath(); fs(c, '#4A2E1A', 2);
      c.beginPath(); c.moveTo(-40, -22); c.quadraticCurveTo(0, -12, 40, -22); c.lineTo(2, -66); c.closePath(); fs(c, '#D9B062', 2.5);
      c.strokeStyle = 'rgba(140,100,40,.6)'; c.lineWidth = 1.4; for (let i = -32; i <= 32; i += 8) { c.beginPath(); c.moveTo(i, -20); c.lineTo(2 + i * 0.1, -62); c.stroke(); }
      circ(c, 2, -66, 4); fs(c, '#B8913A', 1.6);
    } else if (it.k === 'zeer') { // the water-jar stand under a straw shade
      shadow(c, 8, 6, 34, 10, 0.22);
      for (const px of [-24, 24]) limb(c, px, 4, px, -34, 3, '#8A5A2E');
      for (const [jx, jc] of [[-11, '#B8643A'], [11, '#A85A34']]) { ell(c, jx, -6, 10, 12); fs(c, jc, 2); ell(c, jx, -17, 5.5, 2.4); fs(c, '#7A3E20', 1.5); c.fillStyle = 'rgba(255,220,180,.35)'; ell(c, jx - 4, -8, 2.5, 5); c.fill(); }
      rr(c, -32, -44, 64, 12, 4); fs(c, '#D9B26A', 2.2); c.strokeStyle = 'rgba(140,100,40,.6)'; c.lineWidth = 1.2; for (let i = -28; i < 30; i += 6) line(c, i, -43, i + 3, -33, 1.2, 'rgba(140,100,40,.6)');
    } else if (it.k === 'saqia') { // the waterwheel with its clay pots
      shadow(c, 10, 8, 46, 14, 0.22);
      limb(c, -34, 6, -34, -40, 4, '#7A5230'); limb(c, 34, 6, 34, -40, 4, '#7A5230'); limb(c, -38, -40, 38, -40, 4, '#7A5230');
      circ(c, 0, -22, 30); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#9A6A3A'; c.stroke();
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(c, 0, -22, Math.cos(a) * 30, -22 + Math.sin(a) * 30, 2, '#8A5A2E'); ell(c, Math.cos(a) * 31, -22 + Math.sin(a) * 31, 5, 4, a); fs(c, '#B8643A', 1.4); }
      circ(c, 0, -22, 5); fs(c, '#6E4523', 1.6);
    }
    c.restore();
  }
  function drawTrunk(c, x, y, h, lean) {
    c.beginPath(); c.moveTo(x - 6.5, y); c.quadraticCurveTo(x - 4.5, y - h * 0.5, x - 3.6 + lean, y - h); c.lineTo(x + 3.6 + lean, y - h); c.quadraticCurveTo(x + 4.5, y - h * 0.5, x + 6.5, y); c.closePath();
    fs(c, '#8B5E34', 2);
    c.strokeStyle = 'rgba(70,40,15,.7)'; c.lineWidth = 1.3;
    for (let j = 6; j < h - 2; j += 6) { const k = j / h, w = 6 - 2.6 * k, cx = x + lean * k; c.beginPath(); c.moveTo(cx - w + 0.5, y - j + 2); c.lineTo(cx, y - j - 1); c.lineTo(cx + w - 0.5, y - j + 2); c.stroke(); }
  }
  function crownSprite(v) {
    return sprite('crown' + v, 120, 90, (c, x, y) => {
      if (S.IMG.palms_crown) { c.drawImage(S.IMG.palms_crown, 0, 0, 120, 90); return; }
      const n = 11;
      for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + v * 0.28, back = Math.sin(a) < 0.1;
        if ((pass === 0) !== back) continue;
        const L = back ? 38 : 46, ux = Math.cos(a), uy = Math.sin(a) * 0.58;
        const tx = x + ux * L, ty = y + uy * L + Math.abs(ux) * (back ? 4 : 12), mx = x + ux * L * 0.5, my = y + uy * L * 0.5 - 6;
        const pl = Math.hypot(uy, ux) || 1, px = -uy / pl, py = ux / pl;
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx + px * 9, my + py * 9, tx, ty); c.quadraticCurveTo(mx - px * 9, my - py * 9, x, y);
        c.fillStyle = back ? '#3F7A28' : i % 2 ? '#4E8A2E' : '#63A23A'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke();
        c.strokeStyle = 'rgba(25,55,15,.55)'; c.lineWidth = 1.1;
        for (let f = 0.3; f < 0.95; f += 0.16) { const qx = x + (tx - x) * f, qy = y + (ty - y) * f - Math.sin(f * Math.PI) * 4; c.beginPath(); c.moveTo(qx + px * 6 * (1 - f * 0.6), qy + py * 6 * (1 - f * 0.6)); c.lineTo(qx, qy); c.lineTo(qx - px * 6 * (1 - f * 0.6), qy - py * 6 * (1 - f * 0.6)); c.stroke(); }
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx, my, tx, ty); c.strokeStyle = 'rgba(200,230,120,.45)'; c.lineWidth = 1; c.stroke();
      }
      circ(c, x, y, 6); fs(c, '#7DB848', 1.6);
    });
  }
  function bunchSprite(v) {
    return sprite('bunch' + v, 26, 30, (c, x, y) => {
      if (S.IMG.palms_bunch) { c.drawImage(S.IMG.palms_bunch, 0, 0, 26, 30); return; }
      c.strokeStyle = '#E0A030'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, 2); c.quadraticCurveTo(x + 2, 8, x, 11); c.stroke();
      const pos = [[0, 10], [-5, 12], [5, 12], [-3, 17], [3, 17], [-6, 18], [6, 18], [0, 22], [-3, 24], [3, 24]];
      pos.forEach(([dx, dy], i) => { ell(c, x + dx, dy + 1, 2.8, 3.6, dx * 0.05); c.fillStyle = v ? (i % 2 ? '#D9822B' : '#E59A3A') : (i % 2 ? '#B5481E' : '#C9602A'); c.fill(); c.lineWidth = 1; c.strokeStyle = INK; c.stroke(); });
      c.fillStyle = 'rgba(255,230,190,.7)'; for (const [dx, dy] of pos.slice(0, 5)) { ell(c, x + dx - 1, dy - 0.5, 0.8, 1.4); c.fill(); }
    });
  }

  /* ----------------------------------------------------------- the grove */
  function drawGrove(c, G, t) {
    const M = G.M;
    for (let i = 0; i < M.palms.length; i++) {
      const p = M.palms[i], sway = S.REDUCED ? 0 : Math.sin(t * 1.3 + p.ph) * 0.035, cx = p.x + 2, cy = p.y - 50;
      shadow(c, p.x + 18, p.y + 6, 38, 12, 0.18);
      if (S.IMG.palms_tree) { art(c, 'palms_tree', p.x, p.y + 6, 120, 120, M.side < 0); }
      else {
        drawTrunk(c, p.x, p.y + 2, 50, 2);
        c.save(); c.translate(cx, cy); c.rotate(sway); c.drawImage(crownSprite(p.v), -60, -45, 120, 90); c.restore();
      }
      for (let b = 0; b < 4; b++) if (G.bunch[i * 4 + b]) { const o = BUNCH[b]; c.drawImage(bunchSprite((i + b) % 2), cx + o[0] * M.side - 13 + sway * 30, cy + o[1] - 6, 26, 30); }
    }
    if (G.flashGrove > 0) { c.fillStyle = `rgba(255,90,60,${G.flashGrove * 0.18})`; rr(c, M.side > 0 ? M.gate.x : 0, M.grove.y - 165, M.side > 0 ? BW - M.gate.x : M.gate.x, 323, 30); c.fill(); }
  }

  /* --------------------------------------------------------------- pests */
  const MIST_BODY = '#BFC6D2';
  function drawPest(c, p, t) {
    const fr = (p.anim * (p.type === 'locust' ? 16 : p.type === 'bird' ? 10 : p.type === 'king' ? 4 : 7) | 0) & 1;
    const y = p.y - p.alt, a = p.st === FLEE ? Math.max(0, 1 - Math.max(0, p.ft - 0.55) / 0.7) : 1;
    if (a <= 0) return;
    c.globalAlpha = a;
    const name = 'palms_' + p.type + '_' + fr;
    if (S.IMG[name]) { const im = S.IMG[name], w = { king: 120, crow: 44, bird: 34, locust: 18, beetle: 34, lizard: 44, mist: 50 }[p.type]; c.save(); c.translate(p.x, y); if (p.type !== 'mist') c.rotate(p.ang); else if (p.face < 0) c.scale(-1, 1); c.drawImage(im, -w / 2, -w / 2, w, w); c.restore(); }
    else if (p.type === 'mist') { c.save(); c.translate(p.x, y); c.scale(1.08, 1.08); drawMist(c, 0, 0, t + p.ph, p.face, p.lit > 0, p.st === WALK && p.hold > 0); c.restore(); }
    else { // pre-rendered frames, rotated to the heading
      const d = SPR[p.type], sp = pestSprite(p.type, fr, p.type === 'lizard' && !p.dash && p.st === WALK);
      c.save(); c.translate(p.x, y); c.rotate(p.ang); c.scale(1.12, 1.12); c.drawImage(sp, -d[0] / 2, -d[1] / 2, d[0], d[1]); // a touch larger: readable on a phone
      if (p.carry) { c.drawImage(bunchSprite(0), (p.type === 'king' ? 30 : 12) - 6, -9, 13, 15); }
      c.restore();
    }
    if (p.mistCarry !== undefined) { /* reserved */ }
    if (p.type === 'mist' && p.carry) c.drawImage(bunchSprite(0), p.x + p.face * 12 - 7, y - 20, 14, 16);
    if (p.flash > 0 && p.st === WALK) { c.globalAlpha = a * Math.min(1, p.flash * 6) * 0.6; c.fillStyle = '#fff'; circ(c, p.x, y, p.type === 'king' ? 30 : 13); c.fill(); }
    if (p.netV > 0 && p.st === WALK) drawNetOver(c, p.x, y, p.type === 'king' ? 30 : p.type === 'locust' ? 8 : 15, p.netV);
    c.globalAlpha = 1;
  }
  const SPR = { bird: [44, 44], crow: [56, 56], king: [112, 112], locust: [24, 24], beetle: [46, 36], lizard: [66, 32] };
  function pestSprite(type, fr, pause) {
    const d = SPR[type];
    return sprite('p_' + type + fr + (pause ? 'p' : ''), d[0], d[1], (c, x, y) => {
      c.translate(x, y);
      if (type === 'bird') drawBird(c, fr, 1, false); else if (type === 'crow') drawBird(c, fr, 1.25, true); else if (type === 'king') drawBird(c, fr, 2.3, true, true);
      else if (type === 'locust') drawLocust(c, fr); else if (type === 'beetle') drawBeetle(c, fr); else drawLizard(c, fr, pause);
    });
  }
  function drawBird(c, fr, s, crow, king) {
    const span = fr ? 0.42 : 1, body = crow ? '#2F2E36' : '#F2C230', wing = crow ? '#25242B' : '#C98F2A', edge = crow ? '#4A4954' : '#E8B23A';
    c.save(); c.scale(s, s); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-7, -2.4); c.lineTo(-15, -5.5); c.lineTo(-16.5, 0); c.lineTo(-15, 5.5); c.lineTo(-7, 2.4); c.closePath(); fs(c, crow ? '#26252C' : '#B8862A', 1.4);
    for (const sd of [-1, 1]) {
      c.beginPath(); c.moveTo(3, sd * 2); c.quadraticCurveTo(4, sd * 13 * span, -5, sd * 16 * span); c.quadraticCurveTo(-8, sd * 8 * span, -6, sd * 2); c.closePath(); fs(c, wing, 1.4);
      c.strokeStyle = edge; c.lineWidth = 1; c.beginPath(); c.moveTo(1, sd * 4 * span); c.lineTo(-4, sd * 12 * span); c.stroke();
    }
    ell(c, 0, 0, 8.5, 4.8); fs(c, body, 1.4);
    if (crow) { c.save(); ell(c, 0, 0, 8.5, 4.8); c.clip(); c.fillStyle = '#F1EFE8'; c.fillRect(1.2, -6, 3.6, 12); c.restore(); }
    circ(c, 7.8, 0, crow ? 4.3 : 4); fs(c, crow ? '#2F2E36' : body, 1.4);
    if (!crow) { c.save(); circ(c, 7.8, 0, 4); c.clip(); c.fillStyle = '#2B1A12'; c.fillRect(8.4, -5, 6, 10); c.restore(); }
    c.beginPath(); c.moveTo(11, -1.6); c.lineTo(crow ? 17.5 : 15, 0); c.lineTo(11, 1.6); c.closePath(); fs(c, crow ? '#3A3940' : '#8C7A66', 1);
    c.fillStyle = '#fff'; circ(c, 9.2, -2.4, 0.9); c.fill(); circ(c, 9.2, 2.4, 0.9); c.fill();
    if (king) { // a little golden crown, seen from above
      c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10, r = i % 2 ? 2.6 : 5; c.lineTo(5.5 + Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); fs(c, '#FFD54A', 0.9);
      c.fillStyle = '#D8483B'; circ(c, 5.5, 0, 1.4); c.fill();
    }
    c.restore();
  }
  function drawLocust(c, fr) {
    c.lineJoin = 'round';
    line(c, -2, 1.5, -8, 4.5, 1.2, '#6E6020'); line(c, -2, -1.5, -8, -4.5, 1.2, '#6E6020');
    c.globalAlpha *= 0.85; const sp = fr ? 0.55 : 0.2;
    for (const sd of [-1, 1]) { ell(c, -2.5, sd * 3.4, 6.5, 1.9, sd * sp); c.fillStyle = '#EDE4AA'; c.fill(); c.lineWidth = 0.8; c.strokeStyle = 'rgba(43,26,18,.7)'; c.stroke(); }
    c.globalAlpha /= 0.85;
    ell(c, 0, 0, 6, 2.1); fs(c, '#B3A13E', 1); circ(c, 6, 0, 2.1); fs(c, '#9A8A30', 1);
  }
  function drawBeetle(c, fr) {
    const s = fr ? 1 : -1;
    for (let i = -1; i <= 1; i++) for (const sd of [-1, 1]) { const lx = i * 6, sw = s * sd * (i % 2 ? -1 : 1) * 2.5; line(c, lx, sd * 7, lx + 3 + sw, sd * 13, 2, INK); }
    line(c, 13, -2, 19, -6, 1.4, INK); line(c, 13, 2, 19, 6, 1.4, INK);
    c.beginPath(); c.ellipse(12, 0, 5, 4.8, 0, -Math.PI / 2, Math.PI / 2); c.closePath(); fs(c, '#2A1C14', 1.4);
    ell(c, 0, 0, 12, 9.2); fs(c, '#3D2A1F', 1.8);
    c.strokeStyle = '#B8854A'; c.lineWidth = 1.4; ell(c, 0, 0, 9.6, 7); c.stroke();
    line(c, -11, 0, 10, 0, 1.6, '#1E140E');
    c.strokeStyle = 'rgba(210,160,90,.55)'; c.lineWidth = 1.1; for (const xx of [-5, 1]) { c.beginPath(); c.arc(xx, 0, 6, -1.2, -0.3); c.stroke(); c.beginPath(); c.arc(xx, 0, 6, 0.3, 1.2); c.stroke(); }
    c.fillStyle = 'rgba(255,235,200,.4)'; ell(c, -2, -4.5, 5.5, 1.8); c.fill();
  }
  function drawLizard(c, fr, pause) {
    const s = fr ? 1 : -1, tl = Math.sin(fr * 2) * 2;
    c.beginPath(); c.moveTo(-8, -3.6); c.quadraticCurveTo(-20, -2.6 + tl, -30, tl); c.quadraticCurveTo(-20, 2.6 + tl, -8, 3.6); c.closePath(); fs(c, '#C9A24E', 1.5);
    c.strokeStyle = 'rgba(90,60,20,.55)'; c.lineWidth = 1; for (let i = -11; i > -27; i -= 3.5) { const w = 3.4 * (1 - (-i - 8) / 24); line(c, i, -w, i, w, 1, 'rgba(90,60,20,.55)'); }
    for (const [lx, sd, ph] of [[5, -1, 1], [5, 1, -1], [-5, -1, -1], [-5, 1, 1]]) { const sw = pause ? 0 : s * ph * 3; limb(c, lx, sd * 4, lx + 4 + sw, sd * 10, 1.6, '#C9A24E'); }
    ell(c, 0, 0, 11, 6.5); fs(c, '#D8B15A', 1.6);
    c.fillStyle = 'rgba(160,110,40,.55)'; for (const [dx, dy] of [[-4, -2], [1, 2], [5, -1.5], [-6, 2.5], [2, -3]]) { circ(c, dx, dy, 1.3); c.fill(); }
    const hb = pause ? 1.08 : 1;
    ell(c, 12.5, 0, 5.6 * hb, 4.6 * hb); fs(c, '#CFA64E', 1.5);
    c.fillStyle = INK; circ(c, 13.5, -3, 1.1); c.fill(); circ(c, 13.5, 3, 1.1); c.fill();
  }
  function drawMist(c, x, y, t, dir, lit, held) {
    const by = held ? 0 : -Math.abs(Math.sin(t * 3)) * 3;
    shadow(c, x, y + 1, 17, 5, 0.22);
    if (lit) { c.fillStyle = 'rgba(255,230,140,.35)'; circ(c, x, y - 17 + by, 25); c.fill(); }
    c.drawImage(mistSprite(dir, lit), x - 35, y + by - 56, 70, 64);
    c.save(); c.globalAlpha *= 0.55; c.fillStyle = '#DDE2EA'; for (let i = 0; i < 3; i++) { circ(c, x - dir * (23 + i * 7), y + by - 10 + Math.sin(t * 5 + i) * 3, 4.3 - i * 1.1); c.fill(); } c.restore();
  }
  function mistSprite(dir, lit) {
    return sprite('mist' + dir + (lit ? 'L' : ''), 70, 64, c => {
      c.translate(35, 56); c.scale(dir * 0.95, 0.95);
      c.beginPath(); c.moveTo(-12, -30); c.quadraticCurveTo(-20, -44, -10, -46); c.quadraticCurveTo(-12, -38, -5, -33); c.closePath(); fs(c, '#E2BC78', 2);
      c.beginPath(); c.moveTo(12, -30); c.quadraticCurveTo(20, -44, 10, -46); c.quadraticCurveTo(12, -38, 5, -33); c.closePath(); fs(c, '#E2BC78', 2);
      c.beginPath(); c.moveTo(-20, -4); c.arc(-14, -14, 10, Math.PI * 0.75, Math.PI * 1.5); c.arc(-2, -25, 12, Math.PI * 1.1, Math.PI * 1.85); c.arc(12, -17, 11, Math.PI * 1.35, Math.PI * 0.2);
      c.quadraticCurveTo(20, -1, 10, -1); c.quadraticCurveTo(0, 2, -10, -1); c.quadraticCurveTo(-20, 1, -20, -4); c.closePath(); fs(c, MIST_BODY, 2.2);
      c.save(); c.clip(); c.fillStyle = '#9AA3B3'; c.fillRect(-25, -9, 50, 12); c.restore();
      line(c, -15, -11, -11, -9, 2.2, '#2B3F6B'); line(c, 15, -11, 11, -9, 2.2, '#2B3F6B');
      ell(c, -6, -19, 5, 6.5); fs(c, '#fff', 1.8); ell(c, 6, -19, 5, 6.5); fs(c, '#fff', 1.8);
      c.fillStyle = '#13294B'; circ(c, -3.5, -18, 2.6); c.fill(); circ(c, 8.5, -18, 2.6); c.fill();
      c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); if (lit) c.arc(0, -6, 3, 0, TAU); else { c.moveTo(-4, -8); c.quadraticCurveTo(0, -6, 4, -8); } c.stroke();
    });
  }
  function drawNetOver(c, x, y, r, v) {
    c.save(); c.globalAlpha *= Math.min(1, v * 2) * 0.85; c.translate(x, y); circ(c, 0, 0, r); c.clip();
    c.strokeStyle = '#E9D8AE'; c.lineWidth = 1.3;
    for (let i = -r; i <= r; i += 5) { line(c, i, -r, i + r * 0.4, r, 1.2, 'rgba(240,225,180,.9)'); line(c, -r, i, r, i - r * 0.3, 1.2, 'rgba(240,225,180,.9)'); }
    c.restore(); c.save(); c.globalAlpha *= Math.min(1, v * 2) * 0.8; circ(c, x, y, r); c.lineWidth = 2; c.strokeStyle = '#8A6A3A'; c.stroke(); c.restore();
  }
  function drawPestIcon(c, type, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (type === 'mist') { drawMist(c, 0, 18, 0, 1, false, true); }
    else { c.rotate(-0.5); if (type === 'bird') drawBird(c, 0, 1, false); else if (type === 'crow') drawBird(c, 0, 1.15, true); else if (type === 'king') drawBird(c, 0, 1.6, true, true); else if (type === 'locust') drawLocust(c, 0); else if (type === 'beetle') drawBeetle(c, 0); else drawLizard(c, 0, true); }
    c.restore();
  }
  function courageBar(c, p) {
    if (p.st !== WALK || p.hp >= p.max || p.T.boss) return;
    const w = p.type === 'locust' ? 14 : p.type === 'beetle' || p.type === 'mist' ? 30 : 24, x = p.x - w / 2, y = p.y - p.alt - (p.type === 'mist' ? 56 : p.type === 'locust' ? 12 : 22), k = Math.max(0, p.hp / p.max);
    c.fillStyle = INK; c.fillRect(x - 1.5, y - 1.5, w + 3, 6);
    c.fillStyle = k > 0.6 ? '#7ED957' : k > 0.3 ? '#F2C230' : '#F08A24'; c.fillRect(x, y, w * k, 3);
  }

  /* ------------------------------------------------------------- guards */
  const ROBE = '#FAF7EF', SKIN = '#8D5A36';
  function drawGuard(c, tw, t, s) {
    const k = tw.tier, pop = tw.pop > 0 ? 1 + Math.sin(tw.pop * Math.PI) * 0.12 : 1;
    c.save(); c.translate(tw.x, tw.y + 14); c.scale(pop * (s || 1), pop * (s || 1));
    if (!art(c, 'palms_' + tw.type + '_' + k, 0, 6, 80, 96, tw.face < 0)) {
      if (tw.type === 'scare') drawScare(c, k, t + tw.x * 0.01, tw.busy > 0);
      else if (tw.type === 'sling') drawSling(c, k, tw.face, tw.anim);
      else if (tw.type === 'drum') drawDrum(c, k, tw.anim);
      else if (tw.type === 'net') drawNetGirl(c, k, tw.face, tw.anim);
      else if (tw.type === 'dog') drawKennel(c, k);
      else if (tw.type === 'lantern') drawLantern(c, k, t + tw.x, tw.busy > 0);
    }
    c.restore();
  }
  function drawScare(c, k, t, busy) {
    const sw = (S.REDUCED ? 0 : Math.sin(t * 2.2) * 0.05) + (busy && !S.REDUCED ? Math.sin(t * 19) * 0.05 : 0);
    shadow(c, 0, 2, 18, 5);
    c.rotate(sw);
    limb(c, 0, 2, 0, -50, 3.4, '#8A5A2E');
    limb(c, -25, -36, 25, -36, 3, '#8A5A2E');
    c.beginPath(); c.moveTo(-13, -38); c.lineTo(13, -38); c.lineTo(11, -10); c.quadraticCurveTo(0, -6, -11, -10); c.closePath(); fs(c, k === 1 ? '#F1DDB4' : k === 2 ? '#FFF6E2' : '#EBE0C8', 2);
    rr(c, -25, -41, 13, 9, 3); fs(c, k === 1 ? '#F1DDB4' : '#EBE0C8', 1.8); rr(c, 12, -41, 13, 9, 3); fs(c, k === 1 ? '#F1DDB4' : '#EBE0C8', 1.8);
    c.fillStyle = '#D8483B'; c.fillRect(-7, -28, 6, 6); c.fillStyle = '#2A7FE0'; c.fillRect(3, -20, 6, 5);
    c.strokeStyle = '#E8C66A'; c.lineWidth = 2; for (const sd of [-1, 1]) for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(sd * 25, -37 + i * 2.5); c.lineTo(sd * 31, -38 + i * 4); c.stroke(); }
    if (k >= 1) for (const [sd, col] of [[-1, '#D8483B'], [1, '#2A7FE0'], [-0.5, '#F2C230']]) { // rag streamers flutter in the wind
      c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); const bx = sd * 22, by = -33; c.moveTo(bx, by);
      for (let i = 1; i <= 4; i++) c.lineTo(bx + sd * 3 * i + Math.sin(t * 6 + i + sd) * 2.5, by + i * 4.5); c.stroke();
    }
    if (k === 2) for (const sd of [-1, 1]) { line(c, sd * 21, -36, sd * 21, -28, 1.2, '#5A4A3A'); circ(c, sd * 21, -23, 5.5); fs(c, '#D5DEE6', 1.6); c.fillStyle = '#fff'; circ(c, sd * 21 - 1.6, -24.6, 1.6); c.fill(); if (busy) { c.fillStyle = '#FFF6C8'; star(c, sd * 21 + 5, -29, 3.5); } }
    circ(c, 0, -46, 9); fs(c, '#D9B98A', 2);
    c.strokeStyle = INK; c.lineWidth = 1.5;
    for (const ex of [-3.5, 3.5]) { line(c, ex - 1.6, -48.5, ex + 1.6, -45.5, 1.5, INK); line(c, ex + 1.6, -48.5, ex - 1.6, -45.5, 1.5, INK); }
    c.setLineDash([2, 2]); c.beginPath(); c.arc(0, -44, 4.5, 0.3, Math.PI - 0.3); c.stroke(); c.setLineDash([]);
    if (k < 2) { ell(c, 0, -53, 15, 4.5); fs(c, '#E5C25E', 2); rr(c, -7, -63, 14, 10, 4); fs(c, '#E5C25E', 2); if (k === 1) { c.fillStyle = '#D8483B'; c.fillRect(-7, -57, 14, 3); } }
    else { ell(c, 0, -54, 11, 7); fs(c, '#FFFFFF', 2); line(c, -9, -55, 9, -51, 1.3, 'rgba(43,26,18,.5)'); line(c, -9, -58, 8, -54, 1.3, 'rgba(43,26,18,.5)'); c.beginPath(); c.moveTo(8, -52); c.quadraticCurveTo(15, -48, 13, -40); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); }
  }
  function star(c, x, y, r) { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr2 = i % 2 ? r * 0.35 : r; c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } c.closePath(); c.fill(); }
  function drawSling(c, k, face, anim) {
    if (k === 2) { shadow(c, 0, 4, 20, 6); rr(c, -17, -10, 34, 14, 3); fs(c, '#B9814A', 2); line(c, -17, -3, 17, -3, 1.2, '#7E5229'); c.translate(0, -10); }
    else shadow(c, 0, 2, 15, 5);
    c.scale(face, 1);
    const pull = anim > 0.12 ? 1 : 0, rec = anim > 0 && anim <= 0.12 ? anim / 0.12 : 0;
    ell(c, -5, 0, 4.5, 2.6); fs(c, '#6B4226', 1.5); ell(c, 5, 0, 4.5, 2.6); fs(c, '#6B4226', 1.5);
    c.beginPath(); c.moveTo(-7, -27); c.quadraticCurveTo(-10, -12, -11, -1); c.lineTo(11, -1); c.quadraticCurveTo(10, -12, 7, -27); c.closePath(); fs(c, ROBE, 2);
    line(c, 0, -24, 0, -12, 1.2, 'rgba(43,26,18,.35)');
    if (k >= 1) { c.beginPath(); c.moveTo(-7, -27); c.lineTo(-8.5, -14); c.lineTo(-2, -13); c.lineTo(0, -24); c.lineTo(2, -13); c.lineTo(8.5, -14); c.lineTo(7, -27); c.closePath(); fs(c, k === 2 ? '#2A6FBF' : '#7A4B2A', 1.6); ell(c, -8, -9, 4, 4.5); fs(c, '#A0703A', 1.4); }
    const hx = 15 + rec * 3, hy = -27;
    limb(c, 5, -23, pull ? 2 : -2, -20, 3.4, ROBE);
    limb(c, 5, -24, hx, hy, 3.4, ROBE);
    circ(c, hx, hy, 2.6); fs(c, SKIN, 1.3);
    const col = k === 2 ? '#E2B33C' : '#8A5A2E';
    limb(c, hx, hy, hx, hy - 6, 1.8, col); limb(c, hx, hy - 6, hx - 3, hy - 12, 1.6, col); limb(c, hx, hy - 6, hx + 3, hy - 12, 1.6, col);
    c.strokeStyle = '#6B3A1A'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(hx - 3, hy - 12); c.lineTo(pull ? 2 : hx - 1, pull ? -21 : hy - 9 + rec * 2); c.lineTo(hx + 3, hy - 12); c.stroke();
    if (pull) { circ(c, 2, -21, 2.4); fs(c, SKIN, 1.2); c.fillStyle = '#8C8C8C'; circ(c, 3.5, -21, 1.8); c.fill(); }
    circ(c, 0, -35, 8.5); fs(c, SKIN, 2);
    if (k === 2) { c.beginPath(); c.moveTo(-9, -33); c.lineTo(9, -33); c.lineTo(9, -30); c.lineTo(-9, -30); c.closePath(); fs(c, '#D8483B', 1.4); line(c, -8, -31, -15, -27, 2.6, '#D8483B'); }
    c.beginPath(); c.ellipse(0, -39, 8.6, 6, 0, Math.PI, 0); c.closePath(); fs(c, '#FFFFFF', 1.8);
    c.fillStyle = 'rgba(42,127,224,.6)'; for (const dx of [-5, -1.5, 2, 5.5]) { circ(c, dx, -41, 0.9); c.fill(); }
    c.fillStyle = INK; circ(c, 3.5, -35, 1.2); c.fill(); circ(c, 7, -35, 1.1); c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.3; c.beginPath(); c.arc(5, -32, 2.4, 0.2, Math.PI - 0.6); c.stroke();
  }
  function drawDrum(c, k, anim) {
    const hit = anim > 0.28 ? (anim - 0.28) / 0.12 : 0, up = anim > 0 && anim <= 0.28 ? 1 - anim / 0.28 : 1;
    shadow(c, 0, 2, 24, 7);
    c.save(); c.translate(0, -10);
    c.beginPath(); c.moveTo(-12, -14); c.quadraticCurveTo(-14, -2, -14, 4); c.lineTo(14, 4); c.quadraticCurveTo(14, -2, 12, -14); c.closePath(); fs(c, k === 2 ? '#2E9E8F' : ROBE, 2);
    circ(c, 0, -21, 8); fs(c, '#7A4A2C', 2);
    ell(c, 0, -15.5, 5.5, 4); fs(c, '#F1EFE8', 1.4);
    ell(c, 0, -27, 10.5, 6.5); fs(c, '#FFFFFF', 2); line(c, -9, -27, 9, -24, 1.2, 'rgba(43,26,18,.45)'); line(c, -8, -30, 9, -27, 1.2, 'rgba(43,26,18,.45)');
    c.fillStyle = INK; circ(c, -3, -22, 1.1); c.fill(); circ(c, 3, -22, 1.1); c.fill();
    const lift = up * 9 - hit * 3;
    for (const sd of [-1, 1]) {
      const ex = sd * 15, ey = -6 - lift;
      limb(c, sd * 10, -11, ex, ey, 3.2, k === 2 ? '#2E9E8F' : ROBE);
      limb(c, ex, ey, sd * 6, 2 - lift * 0.4 + (hit ? 4 : 0), 1.8, '#6B3A1A');
    }
    c.restore();
    const big = k >= 1 ? 1.12 : 1;
    if (k === 2) { c.save(); c.translate(22, 6); c.scale(0.62, 0.62); drumBody(c, 1, hit); c.restore(); }
    c.save(); c.translate(0, 8); c.scale(big, big); drumBody(c, k, hit); c.restore();
  }
  function drumBody(c, k, hit) {
    c.beginPath(); c.moveTo(-17, -8); c.quadraticCurveTo(-18, 12, 0, 14); c.quadraticCurveTo(18, 12, 17, -8); c.closePath(); fs(c, '#B8733A', 2.2);
    c.fillStyle = 'rgba(255,220,170,.3)'; ell(c, -8, 2, 3.5, 7); c.fill();
    if (k >= 1) { c.save(); c.beginPath(); c.moveTo(-17, -8); c.quadraticCurveTo(-18, 12, 0, 14); c.quadraticCurveTo(18, 12, 17, -8); c.clip(); c.fillStyle = '#D8483B'; c.fillRect(-20, -2, 40, 5); c.fillStyle = '#FFD54A'; for (let x = -14; x <= 14; x += 7) { circ(c, x, 0.5, 1.4); c.fill(); } c.restore(); }
    c.strokeStyle = 'rgba(80,40,10,.55)'; c.lineWidth = 1.1; for (let x = -12; x <= 12; x += 6) { c.beginPath(); c.moveTo(x - 2, -7); c.lineTo(x * 0.8, 9); c.stroke(); }
    ell(c, 0, -8, 17, 5.6); fs(c, hit > 0 ? '#FFF8E6' : '#EFD9A8', 2);
    if (k === 2) { c.strokeStyle = '#D8483B'; c.lineWidth = 2; c.beginPath(); c.moveTo(-17, -6); c.lineTo(-20, 4); c.moveTo(17, -6); c.lineTo(20, 4); c.stroke(); }
  }
  function drawNetGirl(c, k, face, anim) {
    if (k === 2) { shadow(c, 0, 4, 22, 6); limb(c, -12, 4, -12, -12, 3, '#8A5A2E'); limb(c, 12, 4, 12, -12, 3, '#8A5A2E'); rr(c, -18, -16, 36, 7, 2); fs(c, '#B9814A', 1.8); c.translate(0, -14); }
    else shadow(c, 0, 2, 15, 5);
    c.scale(face, 1);
    const col = ['#1FA39A', '#E8862E', '#8A4FB0'][k], dk = ['#147A73', '#B8621A', '#653A85'][k], thr = anim > 0 ? Math.min(1, anim / 0.3) : 0;
    c.beginPath(); c.moveTo(-6, -36); c.quadraticCurveTo(-13, -18, -12, 0); c.lineTo(12, 0); c.quadraticCurveTo(12, -16, 7, -34); c.closePath(); fs(c, col, 2);
    if (k === 2) { c.strokeStyle = '#E2B33C'; c.lineWidth = 2; c.beginPath(); c.moveTo(-11, -3); c.lineTo(11, -3); c.stroke(); }
    c.strokeStyle = dk; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8, -30); c.quadraticCurveTo(0, -20, 9, -24); c.stroke();
    if (k >= 1) { ell(c, -13, -4, 7, 4.5); fs(c, '#C9A25A', 1.6); c.strokeStyle = 'rgba(80,50,20,.6)'; c.lineWidth = 1; line(c, -19, -5, -7, -5, 1, 'rgba(80,50,20,.6)'); }
    if (thr) limb(c, 4, -26, 15, -34 + thr * 4, 3.2, col);
    else { limb(c, -4, -26, -9, -18, 3.2, col); circ(c, -10, -30, 7.5); fs(c, '#B08A50', 1.6); c.strokeStyle = 'rgba(70,45,15,.7)'; c.lineWidth = 1; for (let i = -5; i <= 5; i += 3.3) { line(c, -10 + i, -37, -10 + i, -23, 1, 'rgba(70,45,15,.7)'); line(c, -17, -30 + i, -3, -30 + i, 1, 'rgba(70,45,15,.7)'); } }
    ell(c, 2.5, -39, 5.4, 6.4); fs(c, SKIN, 1.8);
    c.beginPath(); c.arc(1, -40, 9, Math.PI * 0.75, Math.PI * 2.08); c.quadraticCurveTo(7, -30, 4, -31); c.lineTo(8, -34); c.quadraticCurveTo(9, -42, 3, -45); c.quadraticCurveTo(-4, -44, -6, -36); c.closePath(); fs(c, col, 1.8);
    c.fillStyle = INK; circ(c, 4.2, -39.5, 1.1); c.fill(); circ(c, 6.8, -39.5, 1); c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.arc(5.2, -36.5, 1.8, 0.2, Math.PI - 0.5); c.stroke();
  }
  function drawKennel(c, k) {
    shadow(c, 0, 2, 26, 7);
    c.save(); c.translate(-8, -6);
    if (k === 0) {
      c.beginPath(); c.moveTo(-22, 6); c.quadraticCurveTo(-22, -30, 0, -32); c.quadraticCurveTo(22, -30, 22, 6); c.closePath(); fs(c, '#D9B061', 2.2);
      c.strokeStyle = 'rgba(140,100,40,.6)'; c.lineWidth = 1.2; for (let i = -16; i <= 16; i += 5) { c.beginPath(); c.moveTo(i, 4); c.quadraticCurveTo(i * 0.8, -16, i * 0.3, -28); c.stroke(); }
    } else {
      rr(c, -24, -22, 48, 28, 4); fs(c, '#C98A5A', 2.2);
      c.strokeStyle = 'rgba(110,60,25,.5)'; c.lineWidth = 1.1; for (let y = -15; y < 6; y += 7) line(c, -23, y, 23, y, 1.1, 'rgba(110,60,25,.5)');
      rr(c, -28, -28, 56, 8, 3); fs(c, '#A86B3E', 2);
      if (k === 2) { c.fillStyle = '#2A7FE0'; for (let x = -18; x <= 14; x += 8) { c.beginPath(); c.moveTo(x, -20); c.lineTo(x + 4, -15); c.lineTo(x + 8, -20); c.closePath(); c.fill(); } limb(c, 20, -28, 20, -46, 1.6, '#6E4523'); c.beginPath(); c.moveTo(21, -46); c.lineTo(32, -42); c.lineTo(21, -38); c.closePath(); fs(c, '#D8483B', 1.4); }
    }
    c.beginPath(); c.moveTo(-9, 6); c.lineTo(-9, -6); c.arc(0, -6, 9, Math.PI, 0); c.lineTo(9, 6); c.closePath(); fs(c, '#3A2414', 2);
    if (k >= 1) { c.fillStyle = '#D8483B'; c.beginPath(); c.moveTo(-9, -6); c.arc(0, -6, 9, Math.PI, 0); c.lineTo(9, -2); c.lineTo(-9, -2); c.closePath(); c.fill(); }
    c.restore();
    if (k === 2) { ell(c, 18, 8, 7, 3); fs(c, '#9AA3B3', 1.4); }
  }
  function drawDog(c, tw, t) {
    const g = tw.dog, k = tw.tier, run = g.st === 1 || g.st === 3, fr = (g.anim * 10 | 0) & 1;
    if (S.IMG['palms_dog_' + (run ? 'run' : 'sit')]) { art(c, 'palms_dog_' + (run ? 'run' : 'sit'), g.x, g.y + 4, 44, 40, g.face < 0); return; }
    c.save(); c.translate(g.x, g.y); c.scale(g.face, 1);
    shadow(c, 0, 4, 15, 4.5);
    const fur = '#D9A35C', dk = '#9A6A34';
    if (run || g.st === 2) {
      const sw = run ? (fr ? 4 : -4) : 0;
      for (const [lx, ph] of [[-8, 1], [-4, -1], [6, -1], [10, 1]]) limb(c, lx, -6, lx + sw * ph, 3, 2.4, fur);
      c.beginPath(); c.moveTo(-12, -9); c.quadraticCurveTo(-20, -16 - (fr ? 2 : 0), -18, -20); c.lineWidth = 4.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = fur; c.stroke();
      ell(c, 0, -10, 13, 6.5); fs(c, fur, 2);
      c.fillStyle = '#FFF3E0'; ell(c, 8, -7, 4, 3); c.fill();
      circ(c, 13, -16, 6); fs(c, fur, 2);
      ell(c, 18.5, -14.5, 4, 3); fs(c, '#F0D2A6', 1.6); c.fillStyle = INK; circ(c, 22, -15.5, 1.5); c.fill();
      c.beginPath(); c.moveTo(9, -20); c.lineTo(8, -27); c.lineTo(13, -21); c.closePath(); fs(c, dk, 1.4);
      c.fillStyle = INK; circ(c, 15, -17.5, 1.1); c.fill();
      if (g.st === 2) { c.beginPath(); c.moveTo(19, -12); c.lineTo(23, -10); c.lineTo(19, -9.5); c.closePath(); fs(c, '#D8483B', 1); }
    } else { // sitting by the kennel, tail wagging
      const wag = S.REDUCED ? 0 : Math.sin(t * 9) * 0.5;
      c.save(); c.translate(-8, -3); c.rotate(-0.6 + wag); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-8, -4, -10, -10); c.lineWidth = 4.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = fur; c.stroke(); c.restore();
      c.beginPath(); c.moveTo(-9, 3); c.quadraticCurveTo(-10, -14, 0, -16); c.quadraticCurveTo(9, -14, 8, 3); c.closePath(); fs(c, fur, 2);
      c.fillStyle = '#FFF3E0'; ell(c, 1, -6, 4, 6); c.fill();
      limb(c, -2, -2, -2, 3, 2.4, fur); limb(c, 4, -2, 4, 3, 2.4, fur);
      circ(c, 2, -21, 7); fs(c, fur, 2);
      ell(c, 6, -18.5, 4, 3); fs(c, '#F0D2A6', 1.6); c.fillStyle = INK; circ(c, 9.5, -19.5, 1.5); c.fill();
      c.beginPath(); c.moveTo(-3, -26); c.lineTo(-6, -33); c.lineTo(1, -27); c.closePath(); fs(c, dk, 1.4);
      c.beginPath(); c.moveTo(4, -27); c.lineTo(6, -34); c.lineTo(8, -26); c.closePath(); fs(c, dk, 1.4);
      c.fillStyle = INK; circ(c, 3, -22.5, 1.1); c.fill(); circ(c, 7, -22.5, 1); c.fill();
    }
    if (k >= 1) { const cx = run || g.st === 2 ? 9 : 2, cy = run || g.st === 2 ? -12 : -15; c.strokeStyle = k === 2 ? '#2E9E4F' : '#D8483B'; c.lineWidth = 2.4; c.beginPath(); c.arc(cx, cy - 3, 5, 0.2, Math.PI - 0.2); c.stroke(); c.fillStyle = '#FFD54A'; circ(c, cx, cy + 2, 1.8); c.fill(); }
    c.restore();
    if (g.st === 2 && g.bark > 0.25) barkBubble(c, g.x + g.face * 22, g.y - 36, g.bark);
  }
  function barkBubble(c, x, y, b) {
    const s = 0.8 + Math.min(1, (b - 0.25) * 5) * 0.25;
    c.save(); c.translate(x, y); c.scale(s, s);
    rr(c, -16, -12, 32, 22, 10); fs(c, '#FFFFFF', 2.2);
    c.beginPath(); c.moveTo(-6, 9); c.lineTo(-11, 17); c.lineTo(0, 10); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#D8483B'; c.lineWidth = 2.4; c.lineJoin = 'round';
    for (const ox of [-8, 0, 8]) { c.beginPath(); c.moveTo(ox - 2, -6); c.lineTo(ox + 2, -2); c.lineTo(ox - 2, 2); c.lineTo(ox + 2, 5); c.stroke(); }
    c.restore();
  }
  function drawLantern(c, k, t, busy) {
    shadow(c, -6, 2, 14, 4);
    limb(c, -10, 2, -10, -62, 3.4, '#7A5230'); limb(c, -12, -60, 10, -60, 2.6, '#7A5230');
    const fl = S.REDUCED ? 0.9 : 0.85 + Math.sin(t * 13) * 0.08 + Math.sin(t * 7.3) * 0.05, metal = k === 0 ? '#8E98A2' : '#D9A441';
    const one = (x, y, sc) => {
      c.save(); c.translate(x, y); c.scale(sc, sc);
      line(c, 0, -20, 0, -15, 1.4, INK); c.beginPath(); c.arc(0, -21, 2.6, 0, TAU); c.lineWidth = 1.4; c.strokeStyle = INK; c.stroke();
      if (k === 2) { c.beginPath(); c.moveTo(-9, -8); c.quadraticCurveTo(-8, -18, 0, -19); c.quadraticCurveTo(8, -18, 9, -8); c.closePath(); fs(c, metal, 1.6); c.fillStyle = '#FFE08A'; c.beginPath(); c.arc(0, -23, 2.4, 0, TAU); c.fill(); }
      else { c.beginPath(); c.moveTo(-8, -9); c.lineTo(-5, -15); c.lineTo(5, -15); c.lineTo(8, -9); c.closePath(); fs(c, metal, 1.6); }
      rr(c, -7, -9, 14, 17, 3); c.fillStyle = `rgba(255,${200 + fl * 40},${110 + fl * 40},1)`; c.fill(); c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke();
      if (k >= 1) { c.fillStyle = 'rgba(216,72,59,.45)'; c.fillRect(-6, -8, 3.5, 15); c.fillStyle = 'rgba(42,127,224,.4)'; c.fillRect(2.5, -8, 3.5, 15); }
      c.fillStyle = '#FFFBEA'; ell(c, 0, 0, 2.4 * fl, 4 * fl); c.fill();
      line(c, -2.5, -9, -2.5, 8, 1.2, metal); line(c, 2.5, -9, 2.5, 8, 1.2, metal);
      rr(c, -8, 7, 16, 4, 1.5); fs(c, metal, 1.4);
      c.restore();
    };
    one(10, -36, 1);
    if (k === 2) { limb(c, -10, -46, -26, -46, 2.2, '#7A5230'); one(-26, -26, 0.8); }
  }
  function drawGlow(c, G, t) {
    const sp = glowSprite();
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const tw of G.towers) {
      if (!tw || tw.type !== 'lantern') continue;
      const r = GT.lantern.range[tw.tier], fl = S.REDUCED ? 1 : 0.9 + Math.sin(t * 9 + tw.x) * 0.05 + Math.sin(t * 5.3) * 0.05;
      c.globalAlpha = (tw.busy > 0 ? 0.34 : 0.26) * fl; c.drawImage(sp, tw.x - r, tw.y - 10 - r, r * 2, r * 2);
    }
    c.restore();
  }
  function shadowSprite() { return sprite('shadow', 40, 14, (c, x, y) => { c.fillStyle = 'rgba(50,35,10,.24)'; ell(c, x, y, 19, 6.5); c.fill(); }); }
  function glowSprite() { return sprite('glow', 128, 128, (c, x, y) => { const g = c.createRadialGradient(x, y, 4, x, y, 64); g.addColorStop(0, 'rgba(255,214,120,1)'); g.addColorStop(0.45, 'rgba(255,190,90,.45)'); g.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }); }
  function coinSprite() {
    return sprite('coin', 24, 24, (c, x, y) => {
      if (S.IMG.palms_bead) { c.drawImage(S.IMG.palms_bead, 0, 0, 24, 24); return; }
      const g = c.createRadialGradient(x - 3, y - 3, 1, x, y, 10); g.addColorStop(0, '#CFF4FF'); g.addColorStop(0.45, '#2A8FE0'); g.addColorStop(1, '#0E4E8A');
      circ(c, x, y, 9); c.fillStyle = g; c.fill(); c.lineWidth = 2.6; c.strokeStyle = '#E2B33C'; c.stroke(); c.lineWidth = 1; c.strokeStyle = INK; circ(c, x, y, 10.4); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.8)'; ell(c, x - 3, y - 3.5, 2.4, 1.6, -0.6); c.fill();
    });
  }

  /* ---------------------------------------------------------- main draw */
  const TMP = { x: 0, y: 0, dx: 0, dy: 0 };
  function draw(c) {
    const G = S.G, t = S.time, M = G.M;
    const key = M.key + '|' + bgK + '|' + Object.keys(S.IMG).length;
    if (bgKey !== key || !bg) { bg = makeBg(M); bgKey = key; }
    c.drawImage(bg, 0, 0, BW, BH);
    drawGlow(c, G, t);
    const m = G.menu;
    if (G.airShow > 0.02 || m) drawAir(c, G, t, Math.max(m ? 0.75 : 0, Math.min(1, G.airShow)));
    drawEntries(c, G, t);
    if (m) drawRanges(c, G, m, t);
    for (let i = 0; i < G.rings.length; i++) { const o = G.rings[i]; if (!o.on) continue; const u = o.t / o.life; c.globalAlpha = (1 - u) * 0.85; c.lineWidth = 6 * (1 - u) + 1; c.strokeStyle = o.col; circ(c, o.x, o.y, o.r * (0.25 + 0.75 * ease(u))); c.stroke(); }
    c.globalAlpha = 1;
    const sh = shadowSprite();
    for (let i = 0; i < G.pests.length; i++) { const p = G.pests[i]; if (p.on && p.alt && p.st !== THIEF) { const w = p.type === 'king' ? 56 : p.type === 'locust' ? 9 : 20; c.globalAlpha = p.st === FLEE ? 0.5 : 1; c.drawImage(sh, p.x - w / 2, p.y + 2 - w * 0.16, w, w * 0.32); } }
    c.globalAlpha = 1;
    for (let i = 0; i < G.towers.length; i++) { const tw = G.towers[i]; if (tw) drawGuard(c, tw, t); }
    const gs = G.gsort; gs.length = 0;
    for (let i = 0; i < G.pests.length; i++) { const p = G.pests[i]; if (p.on && !p.alt) gs.push(p); }
    for (let i = 0; i < G.towers.length; i++) { const tw = G.towers[i]; if (tw && tw.dog) gs.push(tw.dog); }
    for (let i = 1; i < gs.length; i++) { const o = gs[i]; let j = i - 1; while (j >= 0 && gs[j].y > o.y) { gs[j + 1] = gs[j]; j--; } gs[j + 1] = o; }
    for (let i = 0; i < gs.length; i++) { const o = gs[i]; if (o.st !== undefined && o.T) { drawPest(c, o, t); courageBar(c, o); } else { const tw = G.towers.find(w => w && w.dog === o); if (tw) drawDog(c, tw, t); } }
    drawGrove(c, G, t);
    for (let i = 0; i < G.proj.length; i++) { const pr = G.proj[i]; if (pr.on) drawProj(c, pr); }
    for (let i = 0; i < G.pests.length; i++) { const p = G.pests[i]; if (p.on && p.alt) { drawPest(c, p, t); courageBar(c, p); } }
    drawParts(c, G);
    const cs = coinSprite();
    for (let i = 0; i < G.coins.length; i++) { const o = G.coins[i]; if (o.on) c.drawImage(cs, o.x - 11, o.y - 11, 22, 22); }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < G.texts.length; i++) { const o = G.texts[i]; if (!o.on) continue; const life = o.big ? 1.8 : 1, u = o.t / life; c.globalAlpha = Math.min(1, (1 - u) * 3); const s = o.big ? 30 : 22, pop = Math.min(1, o.t * 8); c.save(); c.translate(o.x, o.y - u * (o.big ? 30 : 36)); c.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop); outlinedText(c, o.s, 0, 0, s, o.col, o.big ? 6 : 5); c.restore(); }
    c.globalAlpha = 1;
    if (G.boss && G.boss.on && G.boss.st === WALK && !G.demo) drawBossBar(c, G.boss);
    if (m) drawMenu(c, G, m, t);
    if (!G.demo && S.state === 'play') { drawBanner(c, G, t); drawTutorial(c, G, t); }
    if (DEBUG) drawDebug(c, G);
    hudSync(G);
  }
  function drawAir(c, G, t, a) {
    c.save(); c.globalAlpha = a * 0.85; c.lineJoin = 'round'; c.lineCap = 'round';
    for (const r of G.M.air) {
      const gap = 34, ph = S.REDUCED ? 0 : (t * 40) % gap;
      for (let d = r.in0 + ph; d < r.len - 70; d += gap) {
        posAt(r, d, 0, TMP); const l = Math.hypot(TMP.dx, TMP.dy) || 1, ux = TMP.dx / l, uy = TMP.dy / l;
        c.beginPath(); c.moveTo(TMP.x - ux * 6 - uy * 6, TMP.y - uy * 6 + ux * 6); c.lineTo(TMP.x + ux * 2, TMP.y + uy * 2); c.lineTo(TMP.x - ux * 6 + uy * 6, TMP.y - uy * 6 - ux * 6);
        c.lineWidth = 6; c.strokeStyle = 'rgba(43,26,18,.45)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#FFFFFF'; c.stroke();
      }
      posAt(r, r.in0 + 26, 0, TMP); // a little bird marks where the flyers come in
      c.globalAlpha = a; c.save(); c.translate(clamp(TMP.x, 26, BW - 26), clamp(TMP.y, 96, BH - 26)); c.scale(1.3, 1.3); c.rotate(Math.atan2(TMP.dy, TMP.dx)); drawBird(c, (t * 6 | 0) & 1, 1, false); c.restore(); c.globalAlpha = a * 0.85;
    }
    c.restore();
  }
  function drawEntries(c, G, t) {
    const nw = G.wave + 1 < G.N ? G.waves[G.wave + 1] : null;
    if (!nw || G.demo) return;
    G.M.ground.forEach((r, ei) => {
      const used = nw.some(g => PT[g.type].layer === GROUND && (g.entry < 0 ? (g.gi + G.wave + 1) % G.M.ground.length === ei : g.entry === ei));
      if (!used) return;
      posAt(r, r.in0 + 30, 0, TMP); const l = Math.hypot(TMP.dx, TMP.dy) || 1, ux = TMP.dx / l, uy = TMP.dy / l, b = S.REDUCED ? 0 : Math.sin(t * 5) * 5;
      const x = clamp(TMP.x, 30, BW - 30) + ux * b, y = clamp(TMP.y, 100, BH - 30) + uy * b;
      c.save(); c.translate(x, y); c.rotate(Math.atan2(uy, ux)); c.globalAlpha = 0.9;
      c.beginPath(); c.moveTo(-16, -9); c.lineTo(2, -9); c.lineTo(2, -17); c.lineTo(20, 0); c.lineTo(2, 17); c.lineTo(2, 9); c.lineTo(-16, 9); c.closePath(); fs(c, '#FFE07A', 2.5);
      c.restore();
    });
  }
  function drawRanges(c, G, m, t) {
    const s = G.M.slots[m.slot], tw = G.towers[m.slot];
    let r = 0, r2 = 0;
    if (m.kind === 'build') { if (m.sel >= 0) r = GT[m.opts[m.sel].k].range[0]; }
    else { r = GT[tw.type].range[tw.tier]; if (m.sel === 0 && tw.tier < 2) r2 = GT[tw.type].range[tw.tier + 1]; }
    if (r) { c.fillStyle = 'rgba(255,255,255,.14)'; circ(c, s.x, s.y, r); c.fill(); c.setLineDash([10, 8]); c.lineDashOffset = S.REDUCED ? 0 : -t * 20; c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke(); c.setLineDash([]); }
    if (r2) { c.setLineDash([6, 8]); c.lineWidth = 3; c.strokeStyle = 'rgba(255,224,122,.95)'; circ(c, s.x, s.y, r2); c.stroke(); c.setLineDash([]); }
    c.lineWidth = 4; c.strokeStyle = `rgba(255,224,122,${0.6 + 0.4 * Math.sin(t * 6)})`; rr(c, s.x - 36, s.y - 36, 72, 72, 11); c.stroke();
  }
  function drawProj(c, pr) {
    shadow(c, pr.sx, pr.sy, pr.kind ? 9 : 3.5, pr.kind ? 3 : 1.4, 0.2);
    if (pr.kind === 0) { circ(c, pr.x, pr.y, 3.6); fs(c, '#9A9088', 1.4); c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, pr.x - 1, pr.y - 1, 1.1); c.fill(); return; }
    const u = Math.min(1, pr.t / pr.T), r = 6 + u * 10;
    c.save(); c.translate(pr.x, pr.y); c.rotate(u * 5);
    circ(c, 0, 0, r); c.fillStyle = 'rgba(176,138,80,.35)'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#8A6A3A'; c.stroke();
    c.save(); circ(c, 0, 0, r); c.clip(); for (let i = -r; i <= r; i += 4.5) { line(c, i, -r, i, r, 1, 'rgba(110,80,40,.8)'); line(c, -r, i, r, i, 1, 'rgba(110,80,40,.8)'); } c.restore();
    for (let i = 0; i < 4; i++) { const a = i * TAU / 4; c.fillStyle = '#6E4523'; circ(c, Math.cos(a) * r, Math.sin(a) * r, 1.8); c.fill(); }
    c.restore();
  }
  function drawParts(c, G) {
    const P = G.parts;
    for (let i = 0; i < P.length; i++) {
      const p = P[i]; if (!p.on) continue;
      const u = p.t / p.life; c.globalAlpha = Math.max(0, 1 - u * u); c.fillStyle = p.col;
      if (p.k === 1) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); ell(c, 0, 0, p.r * 1.6, p.r * 0.55); c.fill(); c.restore(); }
      else if (p.k === 2 || p.k === 5) { circ(c, p.x, p.y, p.r * (0.6 + u * 1.2)); c.fill(); }
      else if (p.k === 3) star(c, p.x, p.y, p.r * (1 - u * 0.5));
      else if (p.k === 4) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9); c.restore(); }
      else if (p.k === 6) { ell(c, p.x, p.y, p.r * 0.8, p.r, p.rot * 0.2); c.fill(); }
      else if (p.k === 7) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot * 0.4); c.fillStyle = '#FFD54A'; c.beginPath(); for (let j = 0; j < 10; j++) { const a = j * TAU / 10, r = j % 2 ? p.r * 0.5 : p.r; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke(); c.restore(); }
      else { circ(c, p.x, p.y, p.r); c.fill(); }
    }
    c.globalAlpha = 1;
  }
  function drawBossBar(c, b) {
    const w = 340, x = BW / 2 - w / 2, y = BH - 40, k = Math.max(0, b.hp / b.max);
    rr(c, x - 50, y - 18, w + 66, 36, 18); c.fillStyle = 'rgba(255,246,228,.92)'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    drawPestIcon(c, 'king', x - 26, y, 0.62);
    rr(c, x, y - 8, w, 16, 8); c.fillStyle = 'rgba(43,26,18,.25)'; c.fill();
    if (k > 0) { rr(c, x, y - 8, Math.max(16, w * k), 16, 8); c.fillStyle = '#E2A42A'; c.fill(); }
    rr(c, x, y - 8, w, 16, 8); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  }
  function infoCard(c, G, m) {
    const tw = G.towers[m.slot], o = m.sel >= 0 ? m.opts[m.sel] : null;
    const type = tw ? tw.type : o ? o.k : null; if (!type) return;
    const D = GT[type], tier = tw ? tw.tier : 0, next = tw && o && o.k === 'up' && tier < 2 ? tier + 1 : -1, rtl = S.lang() === 'ar';
    const W = 330, Hh = 150, side = m.cx > BW / 2 ? -1 : 1;
    let x = m.cx + side * (m.kind === 'guard' ? 150 : 170) - (side < 0 ? W : 0); x = clamp(x, 10, BW - W - 10);
    const y = clamp(m.cy - Hh / 2, 92, BH - Hh - 10);
    rr(c, x, y, W, Hh, 18); c.fillStyle = 'rgba(255,246,228,.96)'; c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    const sx = rtl ? x + W - 16 : x + 16; c.textAlign = rtl ? 'right' : 'left'; c.textBaseline = 'middle'; c.direction = rtl ? 'rtl' : 'ltr';
    c.font = `bold 24px ${FONT}`; c.fillStyle = '#13294B'; c.fillText(S.t('g_' + type), sx, y + 22);
    const tierW = c.measureText(S.t('g_' + type)).width;
    for (let i = 0; i < 3; i++) { c.fillStyle = i <= tier ? '#E2A42A' : 'rgba(43,26,18,.2)'; if (next === i) c.fillStyle = '#7ED957'; star(c, sx + (rtl ? -1 : 1) * (tierW + 18 + i * 18), y + 22, 8); }
    if (o && o.k === 'sell') { c.font = `bold 22px ${FONT}`; c.fillStyle = INK; c.fillText(S.t('refund', Math.floor(tw.spent * SELL)), sx, y + 62); c.font = `18px ${FONT}`; c.fillStyle = '#A8832F'; c.fillText(S.t('tapAgain'), sx, y + 98); c.direction = 'ltr'; return; }
    c.font = `17px ${FONT}`; c.fillStyle = INK;
    const lines = wrap(c, S.t('d_' + type), W - 32); lines.slice(0, 2).forEach((l, i) => c.fillText(l, sx, y + 52 + i * 21));
    const stats = [];
    const val = (arr, i, f) => f ? f(arr[i]) : S.num(arr[i]);
    const add = (lab, arr, f) => stats.push(S.t(lab) + ' ' + val(arr, tier, f) + (next >= 0 && arr[next] !== arr[tier] ? (rtl ? ' ← ' : ' → ') + val(arr, next, f) : ''));
    const pct = v => S.num(Math.round(v * 100)) + (rtl ? '٪' : '%');
    if (type === 'scare') { add('st_slow', D.slow, pct); if (tier === 2 || next === 2) add('st_power', D.dps); }
    else if (type === 'dog') { add('st_hold', D.hold, v => S.num(v) + S.t('sec')); add('st_power', D.dps); }
    else if (type === 'lantern') { add('st_power', D.dps); add('st_mist', D.dps, v => '×' + S.num(D.mist)); }
    else if (type === 'net') { add('st_power', D.dmg); add('st_slow', D.slow, pct); }
    else add('st_power', D.dmg);
    add('st_range', D.range);
    c.font = `bold 17px ${FONT}`; c.fillStyle = '#2E6B2E';
    const row = stats.join('   ·   '); c.fillText(row.length > 40 ? stats.slice(0, 2).join('  ·  ') : row, sx, y + 104);
    c.font = `bold 15px ${FONT}`; c.fillStyle = '#7A5A1A';
    const tg = [(D.mask & GROUND) ? S.t('tg_ground') : '', (D.mask & AIR) ? S.t('tg_air') : ''].filter(Boolean).join(' + ');
    c.fillText(tg + (m.sel >= 0 ? '   ' + S.t('tapAgain') : ''), sx, y + 130);
    c.direction = 'ltr';
  }
  const wrapCache = {};
  function wrap(c, s, w) {
    const key = s + '|' + w + '|' + c.font; if (wrapCache[key]) return wrapCache[key];
    const words = s.split(' '), out = []; let cur = '';
    for (const wd of words) { const tst = cur ? cur + ' ' + wd : wd; if (c.measureText(tst).width > w && cur) { out.push(cur); cur = wd; } else cur = tst; }
    if (cur) out.push(cur); return wrapCache[key] = out;
  }
  function drawMenu(c, G, m, t) {
    const s = G.M.slots[m.slot], tw = G.towers[m.slot], open = S.REDUCED ? 1 : ease(Math.min(1, m.t * 6));
    if (Math.hypot(m.cx - s.x, m.cy - s.y) > 4) line(c, s.x, s.y, m.cx, m.cy, 3, 'rgba(255,246,228,.8)');
    m.opts.forEach((o, i) => {
      const x = m.cx + (o.x - m.cx) * open, y = m.cy + (o.y - m.cy) * open, cost = optCost(G, m, o);
      const maxed = o.k === 'up' && tw.tier >= 2, poor = !maxed && o.k !== 'sell' && G.beads < cost, sel = m.sel === i;
      const jig = G.needT > 0 && G.needO === o ? Math.sin(G.needT * 50) * 5 : 0;
      c.save(); c.translate(x + jig, y);
      circ(c, 0, 3, 46); c.fillStyle = 'rgba(43,26,18,.35)'; c.fill();
      circ(c, 0, 0, 44); c.fillStyle = sel ? '#FFE08A' : poor ? '#E3D8C4' : '#FFF6E4'; c.fill(); c.lineWidth = sel ? 4.5 : 3; c.strokeStyle = INK; c.stroke();
      c.save(); if (poor) c.globalAlpha = 0.45;
      if (m.kind === 'build') { c.save(); c.beginPath(); c.arc(0, 0, 42, 0, TAU); c.clip(); drawGuard(c, { type: o.k, tier: 0, x: 0, y: o.k === 'dog' ? 2 : 6, face: 1, anim: 0, busy: 0, pop: 0 }, t, 0.66); if (o.k === 'dog') { c.save(); c.translate(6, 18); c.scale(0.66, 0.66); drawDog(c, { tier: 0, dog: { st: 0, x: 0, y: 0, anim: 0, face: 1, bark: 0 } }, t); c.restore(); } c.restore(); }
      else if (o.k === 'up') {
        if (maxed) { c.fillStyle = '#E2A42A'; star(c, 0, -8, 20); c.lineWidth = 2; c.strokeStyle = INK; c.stroke(); }
        else { c.beginPath(); c.moveTo(0, -30); c.lineTo(18, -10); c.lineTo(8, -10); c.lineTo(8, 6); c.lineTo(-8, 6); c.lineTo(-8, -10); c.lineTo(-18, -10); c.closePath(); fs(c, '#7ED957', 3); }
      } else { c.drawImage(coinSprite(), -17, -27, 34, 34); }
      c.restore();
      const label = maxed ? S.t('max') : o.k === 'sell' ? '+' + S.num(Math.floor(tw.spent * SELL)) : S.num(cost);
      c.font = `bold 21px ${FONT}`; const lw = Math.max(46, c.measureText(label).width + (maxed ? 16 : 30));
      rr(c, -lw / 2, 17, lw, 25, 12.5); c.fillStyle = o.k === 'sell' ? '#2E7D32' : maxed ? '#A8832F' : poor ? '#8A7F70' : '#13294B'; c.fill();
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#FFF6E4';
      if (maxed) c.fillText(label, 0, 30); else { c.drawImage(coinSprite(), -lw / 2 + 4, 20, 18, 18); c.fillText(label, 9, 30); }
      if (sel) { circ(c, 30, -30, 13); fs(c, poor ? '#B0A595' : '#2E9E4F', 2.5); c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(24, -30); c.lineTo(28.5, -25.5); c.lineTo(36, -35); c.stroke(); }
      c.restore();
    });
    if (m.sel >= 0 || m.kind === 'guard') infoCard(c, G, m);
  }
  function drawBanner(c, G, t) {
    const b = G.banners[0]; if (!b) return;
    const u = G.bannerT, a = Math.min(1, u * 4, (4.2 - u) * 3); if (a <= 0) return;
    const rtl = S.lang() === 'ar', W = 520, Hh = 84, x = BW / 2 - W / 2, y = 88 - (1 - Math.min(1, u * 4)) * 30;
    c.save(); c.globalAlpha = a;
    rr(c, x, y, W, Hh, 20); c.fillStyle = 'rgba(255,246,228,.96)'; c.fill(); c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke();
    const ix = rtl ? x + W - 50 : x + 50, iy = y + Hh / 2;
    circ(c, ix, iy, 32); c.fillStyle = b.kind === 'pest' ? '#FFE3D6' : '#E4F3D4'; c.fill(); c.lineWidth = 2.5; c.stroke();
    if (b.kind === 'pest') drawPestIcon(c, b.key, ix, iy - (b.key === 'mist' ? 4 : 0), b.key === 'king' ? 0.75 : b.key === 'locust' ? 2.2 : b.key === 'mist' ? 0.9 : 1.6);
    else { c.save(); c.beginPath(); c.arc(ix, iy, 30, 0, TAU); c.clip(); drawGuard(c, { type: b.key, tier: 0, x: ix, y: iy - 2, face: 1, anim: 0, busy: 0, pop: 0 }, t, 0.6); if (b.key === 'dog') { c.save(); c.translate(ix + 6, iy + 14); c.scale(0.6, 0.6); drawDog(c, { tier: 0, dog: { st: 0, x: 0, y: 0, anim: 0, face: 1, bark: 0 } }, t); c.restore(); } c.restore(); }
    const tx = rtl ? x + W - 96 : x + 96; c.textAlign = rtl ? 'right' : 'left'; c.textBaseline = 'middle'; c.direction = rtl ? 'rtl' : 'ltr';
    c.font = `bold 15px ${FONT}`; c.fillStyle = '#C0392B'; c.fillText(S.t(b.title), tx, y + 18);
    c.font = `bold 24px ${FONT}`; c.fillStyle = '#13294B'; c.fillText(S.t((b.kind === 'pest' ? 'p_' : 'g_') + b.key), tx, y + 42);
    c.font = `16px ${FONT}`; c.fillStyle = INK; c.fillText(S.t((b.kind === 'pest' ? 'pd_' : 'd_') + b.key), tx, y + 66);
    c.direction = 'ltr'; c.restore();
  }
  function drawHand(c, x, y, t) {
    const b = S.REDUCED ? 0 : Math.abs(Math.sin(t * 4)) * 10;
    c.save(); c.translate(x + 8 + b * 0.6, y + 10 + b); c.rotate(-0.45);
    c.lineJoin = 'round';
    rr(c, -5.5, 0, 11, 30, 5.5); fs(c, '#F2C9A0', 2.5);
    rr(c, -12, 20, 26, 26, 9); fs(c, '#F2C9A0', 2.5);
    rr(c, -16, 24, 10, 14, 5); fs(c, '#F2C9A0', 2.2);
    rr(c, -13, 44, 28, 12, 4); fs(c, '#2A7FE0', 2.5);
    c.restore();
    c.strokeStyle = `rgba(255,224,122,${0.5 + 0.5 * Math.sin(t * 6)})`; c.lineWidth = 4; circ(c, x, y, 20 + (S.REDUCED ? 0 : Math.sin(t * 6) * 4)); c.stroke();
  }
  function tutText(c, s, x, y) { c.textAlign = 'center'; c.textBaseline = 'middle'; outlinedText(c, s, clamp(x, 220, BW - 220), clamp(y, 100, BH - 30), 26, '#FFE07A', 6); }
  function drawTutorial(c, G, t) {
    if (G.li !== 0 || G.done) return;
    const L = G.L, m = G.menu;
    if (G.wave < 0) {
      if (G.built === 0) {
        if (!m) { const s = G.M.slots[L.tut[0]]; drawHand(c, s.x, s.y, t); tutText(c, S.t('tut1'), s.x, s.y + 74); }
        else if (m.kind === 'build') {
          const i = m.sel >= 0 ? m.sel : m.opts.findIndex(o => o.k === 'sling'), o = m.opts[i];
          if (o) { drawHand(c, o.x, o.y, t); tutText(c, S.t(m.sel >= 0 ? 'tut3' : 'tut2'), o.x, o.y + 80); }
        }
      } else if (G.built === 1 && G.beads >= GT.scare.cost[0] && !m) { const s = G.M.slots[L.tut[1]]; drawHand(c, s.x, s.y, t); tutText(c, S.t('tut4'), s.x, s.y + 74); }
      else if (!m) tutText(c, S.t('tut5'), BW / 2, 120);
    } else if (G.wave === 0 && G.clock < (G.tutT || (G.tutT = G.clock + 5))) tutText(c, S.t('tut6'), BW / 2, 120);
    else if (G.wave >= 1 && !G.upDone && !m && G.towers.some(w => w && w.tier < 2 && G.beads >= GT[w.type].cost[w.tier + 1])) {
      const i = G.towers.findIndex(w => w && w.tier < 2 && G.beads >= GT[w.type].cost[w.tier + 1]), s = G.M.slots[i];
      drawHand(c, s.x, s.y - 20, t); tutText(c, S.t('tutUp'), s.x, s.y + 64);
    }
    if (G.towers.some(w => w && w.tier > 0)) G.upDone = true;
  }
  const DEBUG = /[?&]debug/.test(location.search);
  function drawDebug(c, G) {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    G.M.slots.forEach((s, i) => { outlinedText(c, String(i), s.x, s.y, 26, '#fff', 5); });
    G.M.ground.forEach((r, i) => { outlinedText(c, 'g' + i + ':' + Math.round(r.len), r.xs[r.n - 1] - 60, r.ys[r.n - 1] - 30 - i * 26, 16, '#fff', 4); });
    G.M.air.forEach((r, i) => { outlinedText(c, 'a' + i + ':' + Math.round(r.len), r.xs[r.n - 1] - 60, r.ys[r.n - 1] + 30 + i * 22, 16, '#BDE6F7', 4); });
  }

  /* ---------------------------------------------------------------- boot */
  S = MINI({
    id: 'palms', TXT, levels: LEVELS, keys: [0, 2, 5, 7, 3], edge: '#3E5A1C',
    start, update, draw,
    hud: G => ({ score: G.beads, lives: 0, prog: Math.max(0, G.wave + 1) / G.N, extra: S.num(Math.max(1, G.wave + 1)) + '/' + S.num(G.N) }),
    resize: sc => { bgK = clamp(Math.round(sc * 4) / 4, 1, 1.5); beadPt = null; }
  });
  if (S.REDUCED) document.body.classList.add('calm');
  const ART = ['palms_slot', 'palms_tree', 'palms_crown', 'palms_bunch', 'palms_bead', 'palms_dog_sit', 'palms_dog_run', 'palms_ground_0', 'palms_ground_1', 'palms_ground_2', 'palms_ground_3',
    'palms_palm', 'palms_acacia', 'palms_bush', 'palms_rock', 'palms_hay', 'palms_tukul', 'palms_zeer', 'palms_saqia'];
  for (const g of ORDER) for (let k = 0; k < 3; k++) ART.push('palms_' + g + '_' + k);
  for (const p of PESTS) for (let k = 0; k < 2; k++) ART.push('palms_' + p + '_' + k);
  S.loadImgs(ART, () => { bgKey = ''; for (const k in sprites) delete sprites[k]; });
  S.boot();
  window.__palms = {
    S, get G() { return S.G; }, LEVELS, MAPDEFS, PT, GT, ORDER, getMap, parseWave,
    step: dt => S.step(dt), build: (si, type) => build(S.G, si, type), upgrade: si => upgrade(S.G, si), sell: si => sell(S.G, si),
    callWave: () => callWave(S.G), setSpeed, tap: (x, y) => tap(S.G, { x, y }),
    drawCost(n, part) { const c = cv.getContext('2d'), t0 = performance.now(); for (let i = 0; i < n; i++) { c.setTransform(1, 0, 0, 1, 0, 0); (part || draw)(c, S); } return (performance.now() - t0) / n; },
    gallery(c) { // test aid: every guard tier and pest, drawn large on a plain board
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#B9C76A'; c.fillRect(0, 0, cv.width, cv.height); const t = S.time;
      ORDER.forEach((g, i) => { for (let k = 0; k < 3; k++) { const x = 90 + k * 120 + (i % 2) * 400, y = 110 + (i >> 1) * 170; c.save(); c.translate(x, y); c.scale(1.4, 1.4); platform(c, 0, 0, rng(i)); const tw = { type: g, tier: k, x: 0, y: 0, face: 1, anim: 0, busy: 0, pop: 0, dog: g === 'dog' ? { st: 0, x: 12, y: 14, anim: 0, face: 1, bark: 0 } : null }; drawGuard(c, tw, t); if (tw.dog) drawDog(c, tw, t); c.restore(); } });
      const dog = { tier: 2, dog: { st: 2, x: 0, y: 0, anim: 0.3, face: 1, bark: 0.6 } }; c.save(); c.translate(860, 640); c.scale(1.6, 1.6); drawDog(c, dog, t); c.restore();
      ['bird', 'crow', 'locust', 'beetle', 'lizard', 'mist', 'king'].forEach((p, i) => { const x = 900 + (i % 2) * 160, y = 90 + (i >> 1) * 120; const o = { type: p, T: PT[p], st: WALK, x, y: y + 30, alt: PT[p].alt, anim: 0, ang: 0, face: 1, ph: 0, hp: 1, max: 2, flash: 0, netV: 0, lit: 0, hold: 0, carry: p === 'crow' ? 2 : 0, dash: true }; c.save(); c.translate(x, y); c.scale(1.6, 1.6); c.translate(-x, -y); drawPest(c, o, t); courageBar(c, o); c.restore(); });
    },
    parts: { bg: c => c.drawImage(bg, 0, 0, BW, BH), pests: c => { for (const p of S.G.pests) if (p.on) drawPest(c, p, S.time); }, guards: c => { for (const tw of S.G.towers) if (tw) drawGuard(c, tw, S.time); }, grove: c => drawGrove(c, S.G, S.time), parts: c => drawParts(c, S.G), glow: c => drawGlow(c, S.G, S.time) },
    toClient(x, y) { const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, sc = Math.min(cv.width / BW, cv.height / BH), ox = (cv.width - BW * sc) / 2, oy = (cv.height - BH * sc) / 2; return { x: r.left + (ox + x * sc) / dpr, y: r.top + (oy + y * sc) / dpr }; }
  };
})();
