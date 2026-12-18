#!/bin/sh
# Run before every commit that goes live, so browsers fetch the new files instead of saved copies.
cd "$(dirname "$0")" || exit 1
v=$(date +%y%m%d%H%M)
sed -i '' -E "s/(\.(js|css))\?v=[0-9]+/\1?v=$v/g" index.html
if [ -n "$(git status --porcelain -- images cards adecks)" ]; then sed -i '' -E "s/^const IMGV='[0-9]+'/const IMGV='$v'/" data.js; echo "pictures: $v"; fi
echo "files: $v"
