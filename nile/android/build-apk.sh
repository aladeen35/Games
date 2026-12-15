#!/usr/bin/env bash
# Builds the Nile Adventure APK → nile/dist/NileAdventure-<version>.apk
# Usage: bash nile/android/build-apk.sh
# Needs: aapt2 · javac (JDK 8+) · dalvik-dx (android/tools) · zipalign · apksigner · android.jar
# On Ubuntu: apt-get install aapt apksigner zipalign android-sdk-platform-23 android-sdk-build-tools
set -euo pipefail

AND="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$AND/.." && pwd)"
REPO="$(cd "$ROOT/.." && pwd)"
ANDROID_JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
DX_JAR="${DX_JAR:-$REPO/android/tools/dalvik-dx.jar}"
VERSION_CODE=23
VERSION_NAME=2.0.1
PKG=com.albushra.nile
KS="${KEYSTORE:-$AND/nile.keystore}"
KS_PASS="${KEYSTORE_PASS:-nileadventure2026}"
ALIAS=nile
OUT="$AND/build"
DIST="$ROOT/dist"

rm -rf "$OUT"; mkdir -p "$OUT/compiled" "$OUT/gen" "$OUT/classes" "$OUT/assets" "$DIST"

echo "① copy game files"
mkdir -p "$OUT/assets/img"
cp -r "$ROOT/index.html" "$ROOT/beads.html" "$ROOT/train.html" "$ROOT/bricks.html" "$ROOT/caravan.html" "$ROOT/css" "$ROOT/js" "$ROOT/fonts" "$OUT/assets/"
cp -r "$ROOT/img/sprites" "$ROOT/img/tiles" "$ROOT/img/ui" "$ROOT/img/bg" "$ROOT/img/beads" "$ROOT/img/map" "$OUT/assets/img/"
[ -d "$ROOT/img/train" ] && cp -r "$ROOT/img/train" "$OUT/assets/img/"
cp -r "$ROOT/img/cards" "$ROOT/img/mini" "$OUT/assets/img/"
[ -d "$ROOT/models" ] && cp -r "$ROOT/models" "$OUT/assets/"
mkdir -p "$OUT/assets/img/brand"; cp "$ROOT/img/brand/logo.webp" "$ROOT/img/brand/albushra-mark.webp" "$OUT/assets/img/brand/"
cp -r "$ROOT/audio" "$OUT/assets/"

echo "② compile resources"
aapt2 compile --dir "$AND/res" -o "$OUT/compiled/res.zip"

echo "③ link"
aapt2 link -o "$OUT/base.apk" -I "$ANDROID_JAR" \
  --manifest "$AND/AndroidManifest.xml" -R "$OUT/compiled/res.zip" --auto-add-overlay \
  -A "$OUT/assets" --java "$OUT/gen" \
  --min-sdk-version 21 --target-sdk-version 34 \
  --version-code $VERSION_CODE --version-name $VERSION_NAME --replace-version

echo "④ javac + dex"
javac -nowarn -source 8 -target 8 -encoding UTF-8 \
  -bootclasspath "$ANDROID_JAR" -classpath "$ANDROID_JAR" -d "$OUT/classes" \
  $(find "$AND/java" "$OUT/gen" -name '*.java')
java -cp "$DX_JAR" com.android.dx.command.Main --dex --min-sdk-version=21 --output="$OUT/classes.dex" "$OUT/classes"
( cd "$OUT" && zip -q -X base.apk classes.dex )

echo "⑤ align + sign"
[ -f "$KS" ] || keytool -genkeypair -v -keystore "$KS" -storepass "$KS_PASS" -keypass "$KS_PASS" \
  -alias "$ALIAS" -keyalg RSA -keysize 2048 -validity 10950 \
  -dname "CN=Nile Adventure, OU=Games, O=Al-Bushra Technology, L=Khartoum, C=SD" >/dev/null 2>&1
zipalign -f -p 4 "$OUT/base.apk" "$OUT/aligned.apk"
apksigner sign --ks "$KS" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --v4-signing-enabled false \
  --out "$DIST/NileAdventure-$VERSION_NAME.apk" "$OUT/aligned.apk"
apksigner verify --print-certs "$DIST/NileAdventure-$VERSION_NAME.apk" | grep -m1 'SHA-256'
echo "✅ $DIST/NileAdventure-$VERSION_NAME.apk ($(du -h "$DIST/NileAdventure-$VERSION_NAME.apk" | cut -f1))"
