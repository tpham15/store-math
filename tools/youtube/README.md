# Store Math video pipeline
1 research (1-research.json), 2 script (2-script.json), 3 voice (Kokoro), 4 pictures (Video.jsx), 5 edit (Remotion, FFmpeg), 6 checks (Whisper, checks.json), 7 publish (7-publish.json).
`bash setup.sh`, then `python3 agents/3_voice.py projects/X`, `bash agents/4_frames.sh projects/X`, `bash agents/5_edit.sh projects/X`, `python3 agents/6_qc.py projects/X`.
