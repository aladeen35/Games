# إمبراطورية السجاد — بناء تطبيق أندرويد (APK)

غلاف WebView أصلي للعبة الموجودة في `rug-empire/www`، يُبنى بلا Gradle:
`aapt2 → javac → d8 (أو dalvik-dx) → zipalign → apksigner`.

- الحزمة: `com.rugempire.game` · الحد الأدنى Android 7.0 (API 24) · الهدف API 34.
- الناتج: `rug-empire/dist/RugEmpire-<الإصدار>.apk` موقّع (v1 + v2 + v3).

## البناء من الهاتف (GitHub Actions)

1. ادفع أي تعديل داخل `rug-empire/` أو افتح تبويب **Actions ← Rug Empire APK ← Run workflow**.
2. بعد انتهاء التشغيل افتح صفحته وانزل إلى **Artifacts** ونزّل `RugEmpire-apk` (ملف zip بداخله الـ APK).
3. فك الضغط وثبّت الـ APK (اسمح بـ«التثبيت من مصادر غير معروفة» عند الطلب).

## البناء محليًا

```bash
bash rug-empire/android/build-apk.sh
```

المتطلبات: JDK 17 أو أحدث (`javac`, `keytool`) و`zip` وأجزاء من Android SDK:

| المطلوب | المكان الافتراضي |
|---|---|
| build-tools (aapt2, zipalign, apksigner, d8) | `/opt/android-sdk/build-tools/34.0.0` |
| `android.jar` للمنصة 34 | `/opt/android-sdk/platforms/android-34/android.jar` |

إن كان الـ SDK في مكان آخر فاضبط المتغيرات:

```bash
ANDROID_SDK=/path/to/sdk bash rug-empire/android/build-apk.sh          # يختار أحدث build-tools ومنصة 34
BUILD_TOOLS=/path/to/build-tools/34.0.0 ANDROID_JAR=/path/to/android.jar bash rug-empire/android/build-apk.sh
```

(يُقرأ أيضًا `ANDROID_HOME` و`ANDROID_SDK_ROOT`.) تثبيت الـ SDK بلا Android Studio:

```bash
mkdir -p /opt/android-sdk/build-tools /opt/android-sdk/platforms && cd /tmp
curl -fO https://dl.google.com/android/repository/build-tools_r34-linux.zip
curl -fO https://dl.google.com/android/repository/platform-34-ext7_r03.zip
unzip -q build-tools_r34-linux.zip -d /opt/android-sdk/build-tools && mv /opt/android-sdk/build-tools/android-14 /opt/android-sdk/build-tools/34.0.0
unzip -q platform-34-ext7_r03.zip -d /opt/android-sdk/platforms
```

## إصدار جديد

ارفع `VERSION_CODE` (رقم صحيح يزيد كل مرة) و`VERSION_NAME` في أعلى `build-apk.sh` ثم ابنِ.

## مفتاح التوقيع (مفتاح الرفع)

المفتاح **ليس في المستودع**. يُحفظ في أسرار GitHub، ويقرؤه سير العمل وقت البناء فقط، ثم يُحذف الملف المؤقت.

| السر في GitHub | المحتوى |
|---|---|
| `RUGEMPIRE_KEYSTORE_B64` | ملف المفتاح `rugempire-upload.keystore` بترميز base64 في سطر واحد |
| `RUGEMPIRE_KEYSTORE_PASS` | كلمة سر المفتاح |

الاسم المستعار `upload` مكتوب في سير العمل لأنه ليس سراً.

**إضافة الأسرار من الجوال:** افتح https://github.com/aladeen35/Games/settings/secrets/actions في Chrome، ثم اضغط **New repository secret** مرتين، مرة لكل سر. انسخ القيمة كاملة بلا مسافات أو أسطر زائدة.

**البناء على جهاز آخر:** ضع الملف في `android/upload.keystore` (مستثنى من git) واضبط `KEYSTORE_PASS`، أو مرّر `KEYSTORE_B64` و`KEYSTORE_PASS` كمتغيرات بيئة. السكربت يرفض العمل بلا مفتاح، ولا ينشئ مفتاحاً جديداً إلا مع `ALLOW_NEW_KEY=1`.

**احتفظ بنسخة من الملف وكلمة سره في مكان خاص** (مثل OneDrive أو Google Drive)، لأن أسرار GitHub لا يمكن قراءتها بعد حفظها. إذا ضاع مفتاح الرفع يمكن طلب إعادة تعيينه من Play Console ← سلامة التطبيق ← توقيع التطبيق، لكن ملفات الـAPK الموقّعة يدوياً لن تحدّث النسخ القديمة.

**مفتاح الرفع المسجَّل حالياً في Google Play هو المفتاح القديم** (SHA-1 ‏`80:ED:2E…`)، لأن أول ملف رُفع كان موقّعاً به. إلى أن تُقبل «إعادة تعيين مفتاح الرفع» إلى المفتاح الجديد (`upload_certificate.pem`)، تُوقَّع ملفات ‎.aab‎ المرفوعة بالقديم يدوياً، أما ما يبنيه GitHub بالأسرار فموقّع بالجديد ولن يقبله المتجر قبل إعادة التعيين.

المفتاح القديم `rugempire.keystore` (كلمة سره كانت مكتوبة هنا) **أُوقف** لأنه نُشر علناً، ولا يزال موجوداً في سجل git. لا تستخدمه.

## ما يوفّره الغلاف للعبة

- اللعبة تُحمَّل من `https://appassets.rugempire.game/index.html` (نطاق وهمي يقرأ من `assets/www`، بلا إنترنت). ملفات `*.map` لا تدخل الـ APK.
- `window.AndroidBridge`:
  - `saveFile(base64, filename, mime)` ← يحفظ في «التنزيلات/RugEmpire» (أندرويد 10+) أو مجلد التطبيق الخارجي (أقدم).
  - للملفات الكبيرة: `beginFile(filename, mime)` ← `appendFile(id, base64)` … ← `finishFile(id)` (و`cancelFile(id)`)، أو مباشرة `window.AndroidSaveBlob(blob, filename)`.
  - `vibrate(ms)` · `share(text)` · `isAndroidApp()`.
- روابط `<a download>` على `blob:` أو `data:` تُحوَّل تلقائيًا إلى الحفظ عبر الجسر.
- زر الرجوع: يستدعي `window.onAndroidBack()`؛ إن أعادت `true` فاللعبة عالجته، وإلا «اضغط مرة أخرى للخروج».

## الأيقونات

`python3 make-icons.py <الشعار.png> rug-empire/android` يعيد توليد `res/mipmap-*` و`web-icons/` (أيقونات الويب تُنسخ يدويًا إلى `www`).
