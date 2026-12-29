#!/bin/bash
# One-time setup in a fresh workspace. Run from tools/youtube.
set -e
[ -f package.json ] || echo '{"name":"store-math-video","private":true}' > package.json
npm i -s remotion@4.0.552 @remotion/cli@4.0.552 react@19 react-dom@19
pip install --break-system-packages -q kokoro-onnx soundfile sherpa-onnx numpy 2>&1 | grep -v WARN || true
mkdir -p models public; K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f models/kokoro.onnx ] || curl -fsSL -o models/kokoro.onnx $K/kokoro-v1.0.int8.onnx
[ -f models/voices.bin ] || curl -fsSL -o models/voices.bin $K/voices-v1.0.bin
[ -d models/sherpa-onnx-whisper-small.en ] || curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.en.tar.bz2 | tar xj -C models
echo ready
