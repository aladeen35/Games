#!/usr/bin/env bash
# Builds Nile Adventure with Gradle:
#   nile/dist/NileAdventure-<version>.aab  (Google Play, signed with the upload key)
#   nile/dist/NileAdventure-<version>.apk  (direct install for testing, signed with nile.keystore like every earlier test APK)
# Usage: bash nile/android/build-apk.sh
# Needs: JDK 17+, Gradle 8.13+, an Android SDK with platform 36 (ANDROID_HOME, default ~/android-sdk),
#        and the git-ignored nile/android/nile-upload.jks + upload-key.properties (never in the repo).
# Bump VERSION_CODE / VERSION_NAME with every release. Play Games Services v2 is a Gradle dependency,
# which is why this is no longer the hand-made aapt2/dx build.
set -euo pipefail

AND="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$AND/.." && pwd)"
VERSION_CODE=30
VERSION_NAME=2.4.1
export ANDROID_HOME="${ANDROID_HOME:-$HOME/android-sdk}"
DIST="$ROOT/dist"
[ -f "$AND/upload-key.properties" ] && [ -f "$AND/nile-upload.jks" ] || { echo "upload key missing: stop (never build with another key)"; exit 1; }

echo "① copy game files"
OUT="$AND/build-assets"; rm -rf "$OUT"; mkdir -p "$OUT/assets" "$DIST"
source "$AND/copy-assets.sh"

echo "② gradle bundleRelease assembleRelease"
( cd "$AND" && gradle -q --no-daemon -PvCode=$VERSION_CODE -PvName=$VERSION_NAME bundleRelease assembleRelease )

cp "$AND/gradle-build/outputs/bundle/release/app-release.aab" "$DIST/NileAdventure-$VERSION_NAME.aab" 2>/dev/null \
  || cp "$AND/gradle-build/outputs/bundle/release/"*.aab "$DIST/NileAdventure-$VERSION_NAME.aab"
# The test APK keeps the old sideload key (nile.keystore), so it installs over earlier test builds;
# only the AAB carries the Play upload key.
BT="$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)"
"$BT/apksigner" sign --ks "$AND/nile.keystore" --ks-pass pass:nileadventure2026 --key-pass pass:nileadventure2026 --ks-key-alias nile \
  --out "$DIST/NileAdventure-$VERSION_NAME.apk" "$(ls "$AND/gradle-build/outputs/apk/release/"*.apk | head -1)"
echo "✅ $DIST/NileAdventure-$VERSION_NAME.aab + .apk (versionCode $VERSION_CODE)"
