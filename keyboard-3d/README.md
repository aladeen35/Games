# تحدي الكيبورد مع أبو جنان (3D)

سباق كتابة عربي: three.js للرسم، وجافاسكربت بلا إطار عمل، وغلاف أندرويد (targetSdk 36) يعمل بلا إنترنت.

```bash
npm install
npm test                 # محرك السباق ومطر الكلمات
npm run check            # فحص المحتوى
npm run build            # ينتج dist/
npm start                # http://localhost:8080
```

بناء أندرويد (يحتاج Android SDK وJDK 17 أو أحدث وGradle 8.13 أو أحدث):

```bash
npm run build && cd android
UPLOAD_STORE=/path/upload-key.jks UPLOAD_PASS=... gradle bundleRelease assembleRelease
```

ارفع `versionCode` في `android/app/build.gradle` مع كل إصدار. مفتاح الرفع لا يُحفظ في المستودع.

## النقاط وإنجازات Google Play

المعرّفات والعتبات كلها في `src/ui/pgs.js`، والجسر في `PgsBridge.java` (`window.AndroidPGS`). في المتصفح لا يفعل الملف شيئًا.

نقاط الجولة (`roundPoints` في `src/core/game.js`) = الحروف × 10 × (0.5 + السرعة ÷ 60) × مربع الدقة × المستوى (هادي 1، معتدل 1.15، صاروخ 1.3)، ثم 100 أو 50 أو 25 للمراكز الثلاثة الأولى. النص الملصوق والسرعة فوق 220 كلمة/د بلا نقاط.

| الإنجاز | العتبة |
|---|---|
| بداية سريعة | إكمال أول جولة |
| أصابع سريعة | 30 كلمة في الدقيقة |
| نجم الكلمات | 2,500 نقطة في جولة واحدة |
| بطل الكيبورد | 10 انتصارات |
| أسطورة أبو جنان | 10,000 نقطة في جولة واحدة |

صفحتا `public/about.html` و`public/privacy.html` منسوختان من مستودع `test`: `node scripts/sync-kit.js <مسار test>/albushra-app/kit/keyboard`. اختبار الواجهة: `node dev/pgs-e2e.cjs <مجلد الصور> web|mock`.

- `content/`: النصوص والمعلومات. `src/core/`: القواعد. `src/gfx/`: الشخصيات والعوالم. `src/ui/`: الصوت والبلوتوث. `dev/`: اختبارات المتصفح وصور المتجر.
- لإضافة شخصية: أضفها في `src/gfx/characters.js` وضع `thumb.webp` في `public/characters/<id>/`.
