#!/bin/bash
# Editing agent: Remotion draws every frame, FFmpeg levels the sound and packs the file.
set -e; P=$1; bash agents/4_index.sh $P
npx remotion render build video $P/5-raw.mp4 --image-format=jpeg --jpeg-quality=92 --crf=18 --x264-preset=veryfast --concurrency=2 --browser-executable=$(command -v google-chrome || command -v chromium) --chrome-mode=chrome-for-testing --log=error
ffmpeg -y -loglevel error -i $P/5-raw.mp4 -c:v libx264 -crf 24 -preset medium -tune animation -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5 -ar 48000 -c:a aac -b:a 160k -movflags +faststart $P/video.mp4 && rm $P/5-raw.mp4
