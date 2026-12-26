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

- `content/`: النصوص والمعلومات. `src/core/`: القواعد. `src/gfx/`: الشخصيات والعوالم. `src/ui/`: الصوت والبلوتوث. `dev/`: اختبارات المتصفح وصور المتجر.
- لإضافة شخصية: أضفها في `src/gfx/characters.js` وضع `thumb.webp` في `public/characters/<id>/`.
