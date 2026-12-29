#!/bin/bash
# Test frames: near the middle and end of every scene -> sheet.jpg
set -e; P=$1; bash agents/4_index.sh $P; rm -rf f; mkdir f; B="--image-format=jpeg --browser-executable=$(command -v google-chrome || command -v chromium) --chrome-mode=chrome-for-testing --log=error"; i=10
for n in $(python3 -c "import json;c=json.load(open('$P/3-timing.json'))['c'];print(*[int((a+(b-a)*q)*30) for a,b in c.values() for q in (.55,.97)])"); do npx remotion still build video f/$i.jpg --frame=$n $B; i=$((i+1)); done
npx remotion still build thumb $P/7-thumbnail.jpg $B
ffmpeg -y -loglevel error -pattern_type glob -i 'f/*.jpg' -vf scale=800:-1,tile=3x10:padding=6 -frames:v 1 sheet.jpg; echo sheet.jpg
