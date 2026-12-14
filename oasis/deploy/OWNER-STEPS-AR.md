# نشر «رحلة الواحة» على journey.albushra.app

## ١. أنشئ المستودع (مرة واحدة، من متصفح الجوال)
1. افتح https://github.com/new
2. في «Repository name» اكتب: `oasis-journey`
3. اختر **Public** (صفحات GitHub المجانية تحتاج مستودعًا عامًا).
4. لا تضع علامة على أي خيار آخر (لا README ولا .gitignore)، ثم اضغط **Create repository**.
5. أخبر Claude: «أنشأت المستودع» ليرفع اللعبة إليه.

## ٢. شغّل صفحات GitHub (بعد أن يرفع Claude اللعبة)
1. افتح https://github.com/aladeen35/oasis-journey/settings/pages
2. في «Source» اختر **GitHub Actions**.
3. انتظر دقيقتين، ثم افتح تبويب **Actions** وتأكد أن «Deploy to GitHub Pages» علامته خضراء ✓.

## ٣. اربط النطاق في Cloudflare
1. افتح https://dash.cloudflare.com واختر النطاق `albushra.app`.
2. من القائمة: **DNS** ← **Records** ← **Add record**.
3. Type: `CNAME` · Name: `journey` · Target: `aladeen35.github.io`
4. اجعل **Proxy status** رماديًا (**DNS only**)، ثم **Save**.

## ٤. ثبّت النطاق في GitHub
1. ارجع إلى https://github.com/aladeen35/oasis-journey/settings/pages
2. في «Custom domain» يجب أن يظهر `journey.albushra.app` (وإلا اكتبه واضغط Save).
3. انتظر حتى يكتمل فحص النطاق (قد يأخذ من دقائق إلى ساعة)، ثم فعّل **Enforce HTTPS**.

بعدها تعمل اللعبة على: https://journey.albushra.app
