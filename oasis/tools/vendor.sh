#!/usr/bin/env bash
# Rebuilds vendor/three.js and vendor/addons.js (minified ES modules) from three@0.186.1.
# NM must point to a node_modules folder that has three@0.186.1 and esbuild installed.
set -e
cd "$(dirname "$0")/.."
NM=${NM:-/tmp/claude-0/s/410919766647/scratchpad/vend/node_modules}
export NODE_PATH=$NM
$NM/.bin/esbuild ./tools/vendor-entry-three.js --bundle --format=esm --minify --legal-comments=eof --outfile=vendor/three.js --log-level=warning
$NM/.bin/esbuild ./tools/vendor-entry-addons.js --bundle --format=esm --minify --legal-comments=eof --outfile=vendor/addons.js --log-level=warning --external:three --alias:@jsm=$NM/three/examples/jsm
cp $NM/three/LICENSE vendor/THREE-LICENSE.txt
