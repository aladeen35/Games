#!/bin/bash
# يبني غرفة العرض ويلتقط صورًا: dev/chars.sh <query> <out>
cd "$(dirname "$0")/.." && npx esbuild dev/turntable.js --bundle --outfile=dev/out.js --log-level=warning
