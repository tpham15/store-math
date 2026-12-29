# 5. Editing agent
Input: everything so far. Output: video.mp4.
First watch the pacing: extract frames every 2 seconds from a fast draft or from remotion stills around scene changes, and look for dead time, late or early pictures against the words, jumps, flicker. Fix timing and motion in Video.jsx (not its design). Then run bash agents/5_edit.sh projects/<slug> in the background and wait for it; it can take 10 minutes. Confirm 1920x1080, 30 fps, sound present.
