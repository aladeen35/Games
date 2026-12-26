#!/usr/bin/env bash
# Copies the game files into $OUT/assets (shared by build-apk.sh and build-aab.sh).
# Needs ROOT and OUT set by the caller.
set -euo pipefail
mkdir -p "$OUT/assets/img"
cp -r "$ROOT"/*.html "$ROOT/css" "$ROOT/js" "$ROOT/fonts" "$OUT/assets/"   # every game page
cp -r "$ROOT/img/sprites" "$ROOT/img/tiles" "$ROOT/img/ui" "$ROOT/img/bg" "$ROOT/img/beads" "$ROOT/img/map" "$OUT/assets/img/"
[ -d "$ROOT/img/train" ] && cp -r "$ROOT/img/train" "$OUT/assets/img/"
cp -r "$ROOT/img/cards" "$ROOT/img/mini" "$OUT/assets/img/"
[ -d "$ROOT/models" ] && cp -r "$ROOT/models" "$OUT/assets/"
mkdir -p "$OUT/assets/img/brand"; cp "$ROOT/img/brand/logo.webp" "$ROOT/img/brand/albushra-mark.webp" "$ROOT/img/brand/team.webp" "$OUT/assets/img/brand/"
cp -r "$ROOT/audio" "$OUT/assets/"

