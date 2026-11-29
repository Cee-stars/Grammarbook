#!/usr/bin/env bash
# 資産URLの ?v= と service worker の VERSION とアプリの BUILD を一度に上げる。
# 3か所がずれると端末に古いファイルが残るので、更新時は必ずこれを使う。
# 使い方: ./bump.sh 10
set -euo pipefail
V="${1:?上げる番号を指定してください 例: ./bump.sh 10}"
cd "$(dirname "$0")"
sed -i -E "s/\?v=[0-9]+/?v=$V/g" index.html sw.js
sed -i -E "s/var VERSION = \"v[0-9]+\"/var VERSION = \"v$V\"/" sw.js
sed -i -E "s/var BUILD = \"v[0-9]+\"/var BUILD = \"v$V\"/" assets/app.js
echo "v$V に更新しました"
grep -o '?v=[0-9]*' index.html | sort -u
grep -o 'VERSION = "v[0-9]*"' sw.js
grep -o 'BUILD = "v[0-9]*"' assets/app.js
