/* Strings for Arabic (default) and English. */
(function () {
  const S = {
    ar: {
      title: 'مغامرة النيل', subtitle: 'درب السودان', start: 'ابدأ المغامرة', beadsGame: 'لعبة خرزات النيل',
      rotate: 'أدِر الهاتف للوضع الأفقي', skip: 'تخطٍّ', next: 'التالي', back: 'رجوع',
      map: 'خريطة السودان السحرية', mapNote: 'المدن الأخرى تُفتح في التحديثات القادمة',
      paused: 'استراحة', resume: 'متابعة', restart: 'إعادة المرحلة', toMap: 'الخريطة',
      done: 'أُضيئت المنارة!', shardGot: 'استعدت شظية الانطلاقة من بلورة النيل',
      again: 'العب مجددًا', over: 'انتهت المحاولات', overMsg: 'لا بأس، النور لا يستسلم!',
      run: 'جري', jump: 'قفز', langBtn: 'English', soundOn: 'الصوت: يعمل', soundOff: 'الصوت: مغلق',
      locked: 'قريبًا', play: 'العب',
      story: [
        'في ليلة احتفال على ضفاف النيل، خرجت من السماء عاصفة رمادية اسمها «الضباب العاطل».',
        'سرق الضباب ألوان المدن وحركتها، وبعثر «بلورة النيل» إلى عشر شظايا.',
        'ظهر الطائر النوراني وقال للنور: البلورة لا تعود بالقوة وحدها… ساعد المدن، واجمع رموزها، وأعد الشظايا.',
        'تبدأ الرحلة من الخرطوم، عند ملتقى النيلين الأزرق والأبيض.'
      ],
      cities: ['الخرطوم', 'أم درمان', 'بورتسودان', 'كسلا', 'دنقلا', 'ود مدني', 'الأبيض', 'نيالا', 'عطبرة', 'سواكن'],
      lvlName: 'الخرطوم — ملتقى النهرين',
      hints: {
        move: 'استخدم الأسهم للحركة، وزر «قفز» للقفز',
        buddy: 'فنك صغير حبسه الضباب… المسه لتحرّره',
        high: 'اضغط «قفز» مطوّلًا لقفزة أعلى',
        box: 'اضرب صندوق النيل من الأسفل!',
        stomp: 'اقفز فوق كائن الضباب لتبدّده',
        water: 'الماء عميق هنا! اقفز أو اركب القارب',
        run: 'اضغط «جري» مع السهم لتقفز أبعد',
        secret: 'بعض الجدران تخفي أسرارًا… جرّب المرور',
        guard: 'حارس الجسر لا يُهزم بالضرب! افتح صمامات الماء الثلاثة',
        light: 'أوصل الشظية إلى المنارة',
        scarf: 'وشاح الريح أمامك… التقطه!',
        dash: 'اجرِ واقفز، ثم اضغط زر الاندفاع في الهواء لتعبر الزقاق',
        roof: 'الأسطح طريق آخر… وفيها رموز مخفية',
        fabric: 'الأقمشة المعلّقة تتأرجح… اقفز عليها في اللحظة المناسبة',
        drums: 'أعد الإيقاع: اقفز على كل طبلة لحظة إضاءتها',
        mask: 'قناع المرجان أمامك… به تغوص في البحر الأحمر',
        swim: 'في الماء: اضغط «قفز» مطوّلًا لتصعد، واتركه لتغوص. راقب فقاعات الهواء!',
        current: 'التيار عند السطح يدفعك للخلف… غُص إلى القاع حيث الماء هادئ',
        beacons: 'درع سلطعون المرجان صلب! أشعل المنارات الأربع ليُفتح، ثم اقفز عليه',
        gloves: 'قفازات الصخر أمامك… بها تتسلّق جبال التاكا',
        wall: 'اقفز نحو الجدار وأنت تضغط السهم باتجاهه لتنزلق عليه، ثم اضغط «قفز» لترتدّ إلى الأعلى',
        jet: 'نافورة الماء ترفعك إلى الأعلى… قف فوقها',
        climb: 'المدخنة الكبيرة: ارتدّ بين الجدارين حتى القمة',
        shade: 'ظل الجبل لا يُهزم بالضرب! أشعل نقاطه الحجرية الأربع وأنت تتسلّق',
        mirage: 'احذر السراب! بعض الألواح تختفي ثم تعود… انتظر حتى تثبت ثم اقفز',
        tablets: 'أضئ ألواح المعبد الأربعة لينفتح باب دنقلا القديم',
        spring: 'بالات القطن ترفعك عاليًا… اضغط «قفز» مطوّلًا لحظة الهبوط عليها',
        sluice: 'افتح بوابات الري الثلاث ليجري الماء في الترع',
        wind: 'رياح كردفان! حين تهبّ ضدك انتظر هدوءها أو اجرِ بقوة',
        tailwind: 'الريح خلفك هنا… قد تحملك فوق الفجوة',
        fires: 'أشعل نيران أبراج المراقبة الأربعة لينفتح الطريق',
        vine: 'الأغصان المتدلية تتأرجح… اقفز عليها في اللحظة المناسبة',
        falls: 'شلالات جبل مرة: نافورة الماء ترفعك إلى الأعلى',
        cart: 'عربات السكة الحديد تتحرك… قف عليها لتعبر',
        steam: 'البخار يندفع ثم يهدأ… مُرّ حين يهدأ، أو اركبه ليرفعك',
        valvesAt: 'افتح صمامات البخار الثلاثة لتتحرك القاطرة'
      },
      toast: {
        checkpoint: 'نقطة حفظ', token: 'رمز الخرطوم: قطرة ماء', star: 'نجمة الماء! +٥٠ خرزة',
        life: 'حياة إضافية!', heart: 'قلب إضافي', valve: 'فتحت صمامًا', valvesAll: 'عاد الماء إلى مجراه… هدأ الحارس!',
        secret: 'وجدت ممرًا سريًا!', fall: 'أوه! الماء عميق', buddy: 'حرّرت الفنك! سيجمع معك خرزات إضافية',
        pit: 'أوه! سقطت', tokenOm: 'رمز أم درمان: طبلة',
        scarf: 'وشاح الريح! اندفاعة في الهواء', vest: 'صديرية الحماية: تصدّ عنك ضربة', vestLost: 'صدّت الصديرية الضربة',
        rhythm: 'قوة الإيقاع! لا شيء يوقفك', compass: 'بوصلة النيل: تكشف الرموز المخفية',
        drum: 'عاد الإيقاع إلى الطبلة', drumMiss: 'انتظر حتى تضيء الطبلة', drumsAll: 'عاد الإيقاع… هدأ عازف الضباب!',
        tokenPs: 'رمز بورتسودان: صدفة', mask: 'قناع المرجان! تستطيع الغوص الآن', air: 'نفد الهواء! اصعد أو التقط فقاعة',
        bubble: 'هواء!', beacon: 'أشعلت منارة {n} من ٤', beaconsAll: 'أُضيئت المنارات… انفتح درع السلطعون!',
        shell: 'الدرع مغلق! أشعل المنارات أولًا', crabHit: 'أصبت السلطعون! {n} من ٣', crabCalm: 'هدأ سلطعون المرجان… وعاد إلى البحر',
        tokenKs: 'رمز كسلا: جبال التاكا', gloves: 'قفازات الصخر! انزلق على الجدران واقفز منها',
        rune: 'أضأت نقطة حجرية {n} من ٤', runesAll: 'تبدّد ظل الجبل… انفتح الطريق إلى القمة!',
        tokenDg: 'رمز دنقلا: تمرة', tablet: 'أضأت لوحًا قديمًا {n} من ٤', tabletsAll: 'انقشع السراب… انفتح باب المعبد!',
        tokenMd: 'رمز ود مدني: ورقة القطن', sluicesAll: 'جرى الماء في الترع… انفتحت البوابة!',
        tokenEo: 'رمز الأبيض: صمغ عربي', fire: 'أشعلت برجًا {n} من ٤', firesAll: 'أضاءت الأبراج الصحراء… انفتح الطريق!',
        tokenNy: 'رمز نيالا: ثمرة الدوم',
        tokenAt: 'رمز عطبرة: ترس القاطرة', steamAll: 'انطلق البخار… تحركت القاطرة وانفتح الطريق!'
      },
      lvl: { khartoum: 'الخرطوم — ملتقى النهرين', omdurman: 'أم درمان — سوق الحكايات', portsudan: 'بورتسودان — طريق البحر الأحمر', kassala: 'كسلا — صعود جبال التاكا',
        dongola: 'دنقلا — واحة النيل القديم', madani: 'ود مدني — حقول الجزيرة', elobeid: 'الأبيض — رياح كردفان', nyala: 'نيالا — غابات جبل مرة', atbara: 'عطبرة — مدينة الحديد والبخار' },
      shard: { khartoum: 'استعدت شظية الانطلاقة من بلورة النيل', omdurman: 'استعدت شظية الصوت والذاكرة', portsudan: 'استعدت شظية المد والجزر', kassala: 'استعدت شظية الصمود',
        dongola: 'استعدت شظية الحكمة القديمة', madani: 'استعدت شظية العطاء', elobeid: 'استعدت شظية الصبر', nyala: 'استعدت شظية الحياة', atbara: 'استعدت شظية العزيمة' },
      dash: 'اندفاع'
    },
    en: {
      title: 'Nile Adventure', subtitle: 'The Sudan Trail', start: 'Start the adventure', beadsGame: 'Play Nile Beads',
      rotate: 'Rotate your phone to landscape', skip: 'Skip', next: 'Next', back: 'Back',
      map: 'The magic map of Sudan', mapNote: 'More cities unlock in upcoming updates',
      paused: 'Paused', resume: 'Resume', restart: 'Restart level', toMap: 'Map',
      done: 'The lighthouse shines!', shardGot: 'You recovered the Shard of Departure',
      again: 'Play again', over: 'Out of tries', overMsg: 'No worries, Al-Nour never gives up!',
      run: 'Run', jump: 'Jump', langBtn: 'العربية', soundOn: 'Sound: on', soundOff: 'Sound: off',
      locked: 'Soon', play: 'Play',
      story: [
        'On a festival night by the Nile, a grey storm called the Idle Mist burst out of the sky.',
        'The mist stole the colours and life of the cities, and shattered the Nile Crystal into ten shards.',
        'The ancient Light Bird told Al-Nour: the crystal cannot be restored by force alone. Help the cities, gather their symbols, recover the shards.',
        'The journey begins in Khartoum, where the Blue and White Niles meet.'
      ],
      cities: ['Khartoum', 'Omdurman', 'Port Sudan', 'Kassala', 'Dongola', 'Wad Madani', 'El Obeid', 'Nyala', 'Atbara', 'Suakin'],
      lvlName: 'Khartoum — Where Two Rivers Meet',
      hints: {
        move: 'Use the arrows to move and Jump to jump',
        buddy: 'A little fennec is trapped in the mist… touch it to free it',
        high: 'Hold Jump longer for a higher jump',
        box: 'Hit the Nile box from below!',
        stomp: 'Jump on a mist creature to clear it',
        water: 'Deep water! Jump across or ride the boat',
        run: 'Hold Run with an arrow to jump farther',
        secret: 'Some walls hide secrets… try walking in',
        guard: 'The Bridge Guardian cannot be beaten by force! Open the three water valves',
        light: 'Bring the shard to the lighthouse',
        scarf: 'The Wind Scarf is ahead… grab it!',
        dash: 'Run and jump, then press Dash in the air to cross the alley',
        roof: 'The rooftops are another way… with hidden symbols',
        fabric: 'The hanging fabrics swing… jump at the right moment',
        drums: 'Restore the rhythm: land on each drum while it glows',
        mask: 'The Coral Mask is ahead… with it you can dive into the Red Sea',
        swim: 'In water: hold Jump to rise, let go to dive. Watch your air bubbles!',
        current: 'The current near the surface pushes you back… dive to the calm seabed',
        beacons: 'The Coral Crab\'s shell is hard! Light the four beacons to open it, then jump on it',
        gloves: 'The Rock Gloves are ahead… with them you can climb the Taka mountains',
        wall: 'Jump at a wall while pressing toward it to slide, then press Jump to kick off upwards',
        jet: 'The water jet lifts you up… stand in it',
        climb: 'The great chimney: kick between the two walls up to the ridge',
        shade: 'The Mountain Shade cannot be hit! Light its four stone runes as you climb',
        mirage: 'Beware the mirage! Some slabs fade away and come back… wait until they are solid, then jump',
        tablets: 'Light the four temple tablets to open the old gate of Dongola',
        spring: 'Cotton bales bounce you high… hold Jump as you land on them',
        sluice: 'Open the three irrigation sluices so the water runs in the canals',
        wind: 'Kordofan winds! When a gust blows against you, wait for the lull or run hard',
        tailwind: 'The wind is behind you here… it may carry you over the gap',
        fires: 'Light the fires on the four watchtowers to open the way',
        vine: 'Hanging vines swing… jump on at the right moment',
        falls: 'The falls of Jebel Marra: the water spout lifts you up',
        cart: 'Railway carts are moving… ride them across',
        steam: 'Steam bursts and settles… pass when it is calm, or ride it up',
        valvesAt: 'Open the three steam valves to get the engine moving'
      },
      toast: {
        checkpoint: 'Checkpoint', token: 'Khartoum symbol: water drop', star: 'Water star! +50 beads',
        life: 'Extra life!', heart: 'Extra heart', valve: 'Valve opened', valvesAll: 'The river flows again… the guardian is calm!',
        secret: 'You found a secret passage!', fall: 'Oops! The water is deep', buddy: 'You freed the fennec! It collects bonus beads with you',
        pit: 'Oops! You fell', tokenOm: 'Omdurman symbol: drum',
        scarf: 'Wind Scarf! Dash in the air', vest: 'Guard Vest: blocks one hit', vestLost: 'The vest blocked the hit',
        rhythm: 'Rhythm power! Nothing can stop you', compass: 'Nile Compass: reveals hidden symbols',
        drum: 'The drum has its rhythm back', drumMiss: 'Wait until the drum glows', drumsAll: 'The rhythm is back… the Mist Drummer is calm!',
        tokenPs: 'Port Sudan symbol: seashell', mask: 'Coral Mask! You can dive now', air: 'Out of air! Swim up or grab a bubble',
        bubble: 'Air!', beacon: 'Beacon {n} of 4 lit', beaconsAll: 'The beacons shine… the crab\'s shell is open!',
        shell: 'The shell is closed! Light the beacons first', crabHit: 'You hit the crab! {n} of 3', crabCalm: 'The Coral Crab is calm… and back to the sea',
        tokenKs: 'Kassala symbol: the Taka mountains', gloves: 'Rock Gloves! Slide on walls and jump off them',
        rune: 'Stone rune {n} of 4 lit', runesAll: 'The Mountain Shade fades… the way to the summit is open!',
        tokenDg: 'Dongola symbol: a date', tablet: 'Ancient tablet {n} of 4 lit', tabletsAll: 'The mirage lifts… the temple gate opens!',
        tokenMd: 'Wad Madani symbol: a cotton leaf', sluicesAll: 'Water runs in the canals… the gate opens!',
        tokenEo: 'El Obeid symbol: gum arabic', fire: 'Watchtower {n} of 4 lit', firesAll: 'The towers light the desert… the way is open!',
        tokenNy: 'Nyala symbol: a doum fruit',
        tokenAt: 'Atbara symbol: an engine gear', steamAll: 'Full steam… the engine moves and the way is open!'
      },
      lvl: { khartoum: 'Khartoum — Where Two Rivers Meet', omdurman: 'Omdurman — The Market of Tales', portsudan: 'Port Sudan — The Red Sea Road', kassala: 'Kassala — Climbing the Taka Mountains',
        dongola: 'Dongola — Oasis of the Ancient Nile', madani: 'Wad Madani — Fields of Gezira', elobeid: 'El Obeid — Winds of Kordofan', nyala: 'Nyala — Forests of Jebel Marra', atbara: 'Atbara — City of Iron and Steam' },
      shard: { khartoum: 'You recovered the Shard of Departure', omdurman: 'You recovered the Shard of Sound and Memory', portsudan: 'You recovered the Shard of the Tides', kassala: 'You recovered the Shard of Steadfastness',
        dongola: 'You recovered the Shard of Ancient Wisdom', madani: 'You recovered the Shard of Giving', elobeid: 'You recovered the Shard of Patience', nyala: 'You recovered the Shard of Life', atbara: 'You recovered the Shard of Resolve' },
      dash: 'Dash'
    }
  };

  const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  const I18N = {
    lang: localStorage.getItem('nile.lang') || 'ar',
    t(key) {
      const parts = key.split('.');
      let v = S[this.lang];
      for (const p of parts) v = v && v[p];
      return v == null ? key : v;
    },
    num(n) {
      const s = String(n);
      return this.lang === 'ar' ? s.replace(/[0-9]/g, d => AR_DIGITS[d]) : s;
    },
    set(lang) {
      this.lang = lang;
      localStorage.setItem('nile.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = this.t(el.dataset.i18n); });
    },
    toggle() { this.set(this.lang === 'ar' ? 'en' : 'ar'); }
  };
  window.I18N = I18N;
})();
