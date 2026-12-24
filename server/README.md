# خادم غرف ألعاب أبو جنان

يمرّر رسائل اللعب بين أجهزة الغرفة الواحدة عبر Cloudflare Workers + Durable Objects.
لا يتوقف من قلة الاستخدام، ولا يخزّن شيئاً، ويعمل على الخطة المجانية.

## النشر من جهازك (مرة واحدة)

```bash
cd server
npx wrangler login     # يفتح المتصفح لتسجيل الدخول في Cloudflare
npx wrangler deploy
```

العنوان المتوقع: `https://abujanan-rooms.aladeen35.workers.dev` — افتحه، والمفروض يظهر `{"ok":true}`.
التطبيق مضبوط عليه مسبقاً في `assets/ui/net.js` (`ROOMS_URL`). إن ظهر عنوان مختلف فعدّله هناك.

لا توجد أسرار ولا متغيرات بيئة.
