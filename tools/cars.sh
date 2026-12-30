#!/usr/bin/env bash
# 모든 팀 차체 만들기: bash tools/cars.sh <원본들이 든 폴더>. 폴더 안은 <모델 이름>/source/*.glb 꼴(이름은 tools/cars.json)
cd "$(dirname "$0")/.."; run() { W=3 node tools/car.mjs "$1" "$(ls "$D/$2/source/"*.glb | head -1)" 2>&1 | cut -c1-700 > "$L/$1.txt"; }; export D="$1" L="${2:-/tmp}"; export -f run
node -e 'for (const [k, v] of Object.entries(require("./tools/cars.json"))) console.log(k, v)' | xargs -P 3 -L 1 bash -c 'run "$0" "$1"'
