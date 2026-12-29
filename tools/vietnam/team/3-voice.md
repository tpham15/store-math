# 3. Voice agent
Input: 2-script.json. Output: public/<slug>.wav, 3-timing.json, 3-captions.srt, 3-voice-report.md.
Run python3 agents/3_voice.py projects/<slug>. Then listen by machine: write a small script with the Whisper model in models/ (see agents/6_qc.py for how) that transcribes each scene from the wav and compares it with "say".
Fix real misreadings only by respelling words in "say" (never change the meaning or "cap"), run again, at most 4 rounds. Whisper writing a number differently is not an error. Length must be 2.5 to 4 minutes.
