#!/usr/bin/env bash
# Builds the Google Play bundle → nile/dist/NileAdventure-<version>.aab, signed with the UPLOAD key.
# Usage: bash nile/android/build-aab.sh
# Needs: aapt2 · javac · dalvik-dx (android/tools) · java · android.jar, and bundletool
#        (BUNDLETOOL=/path/bundletool.jar, or it is downloaded once into ~/.cache).
# Upload key: nile/android/nile-upload.jks + nile/android/upload-key.properties (both git-ignored:
# the repository is public). Without them a new upload key is generated; back it up.
# Version numbers come from build-apk.sh so the APK and the bundle always match.
set -euo pipefail

AND="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$AND/.." && pwd)"
REPO="$(cd "$ROOT/.." && pwd)"
ANDROID_JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
DX_JAR="${DX_JAR:-$REPO/android/tools/dalvik-dx.jar}"
VERSION_CODE=$(sed -n 's/^VERSION_CODE=//p' "$AND/build-apk.sh")
VERSION_NAME=$(sed -n 's/^VERSION_NAME=//p' "$AND/build-apk.sh")
BT_VER=1.18.2
BT="${BUNDLETOOL:-$HOME/.cache/bundletool-all-$BT_VER.jar}"
UKS="$AND/nile-upload.jks"
UPROPS="$AND/upload-key.properties"
OUT="$AND/build-aab"
DIST="$ROOT/dist"

rm -rf "$OUT"; mkdir -p "$OUT/compiled" "$OUT/gen" "$OUT/classes" "$OUT/assets" "$OUT/base" "$DIST"

echo "① copy game files"
source "$AND/copy-assets.sh"

echo "② compile + link resources (proto format for bundles)"
aapt2 compile --dir "$AND/res" -o "$OUT/compiled/res.zip"
aapt2 link --proto-format -o "$OUT/proto.apk" -I "$ANDROID_JAR" \
  --manifest "$AND/AndroidManifest.xml" -R "$OUT/compiled/res.zip" --auto-add-overlay \
  -A "$OUT/assets" --java "$OUT/gen" \
  --min-sdk-version 24 --target-sdk-version 36 \
  --version-code "$VERSION_CODE" --version-name "$VERSION_NAME" --replace-version

echo "③ javac + dex"
javac -nowarn -source 8 -target 8 -encoding UTF-8 \
  -bootclasspath "$ANDROID_JAR" -classpath "$ANDROID_JAR" -d "$OUT/classes" \
  $(find "$AND/java" "$OUT/gen" -name '*.java')
java -cp "$DX_JAR" com.android.dx.command.Main --dex --min-sdk-version=24 --output="$OUT/classes.dex" "$OUT/classes"

echo "④ base module"
( cd "$OUT/base" && unzip -q "$OUT/proto.apk" \
  && mkdir -p manifest dex && mv AndroidManifest.xml manifest/ && cp "$OUT/classes.dex" dex/ \
  && zip -q -r -X "$OUT/base.zip" . )

echo "⑤ bundletool"
if [ ! -f "$BT" ]; then
  mkdir -p "$(dirname "$BT")"
  curl -fsSL -o "$BT" "https://github.com/google/bundletool/releases/download/$BT_VER/bundletool-all-$BT_VER.jar"
fi
AAB="$DIST/NileAdventure-$VERSION_NAME.aab"
rm -f "$AAB"
java -jar "$BT" build-bundle --modules="$OUT/base.zip" --output="$AAB"

echo "⑥ sign with the upload key"
if [ ! -f "$UKS" ]; then
  PASS="$(head -c 18 /dev/urandom | base64 | tr -d '/+=' | cut -c1-20)"
  keytool -genkeypair -keystore "$UKS" -storepass "$PASS" -keypass "$PASS" -alias upload \
    -keyalg RSA -keysize 4096 -validity 10950 \
    -dname "CN=Nile Adventure Upload, OU=Games, O=Al-Bushra Technology, L=Khartoum, C=SD" >/dev/null 2>&1
  printf 'storeFile=nile-upload.jks\nkeyAlias=upload\nstorePassword=%s\nkeyPassword=%s\n' "$PASS" "$PASS" > "$UPROPS"
  echo "   new upload key: $UKS (password in $UPROPS) - BACK THEM UP, never commit them"
fi
UPASS=$(sed -n 's/^storePassword=//p' "$UPROPS")
jarsigner -sigalg SHA256withRSA -digestalg SHA-256 -keystore "$UKS" -storepass "$UPASS" "$AAB" upload >/dev/null
jarsigner -verify "$AAB" | tail -1
keytool -list -v -keystore "$UKS" -storepass "$UPASS" -alias upload | grep -m1 'SHA256:' | sed 's/^\s*/   upload key /'
echo "✅ $AAB ($(du -h "$AAB" | cut -f1)) · versionCode $VERSION_CODE · versionName $VERSION_NAME"
