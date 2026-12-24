#!/usr/bin/env bash
# يجمع ملفات اللعبة في مجلد www ليحزمها Capacitor داخل التطبيق
set -e
cd "$(dirname "$0")/.."
rm -rf www && mkdir -p www
cp index.html manifest.webmanifest www/
cp -r assets www/
# صور كبيرة تستعملها لقطات المتجر فقط، لا التطبيق (نحو 7 ميجابايت)
(cd www/assets && rm -f logo.png logo-main.png backdrop.jpg font-kufi.ttf sufraget-logo.png seega-logo.png wbjn-logo.png kz-logo.png mino-logo.png ludo-logo.png snake-logo.png ui/main.webp)
# داخل التطبيق الأصلي لا حاجة لـ service worker (الملفات محزومة أصلاً)
sed -i "s|<script src=\"sw-register.js\"></script>||" www/index.html 2>/dev/null || true
echo "www ready: $(du -sh www | cut -f1)"
