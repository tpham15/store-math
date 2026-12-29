# 4. Asset agent
Input: 1-research.json, 2-script.json, 3-timing.json. Output: Video.jsx exporting Video({timing}) at 1920x1080 and Thumb at 1280x720 (a first idea; agent 7 finishes it).
React and SVG only, all drawn by you, font Inter, motion only from useCurrentFrame (no CSS animation, no random). See projects/tiktok-shop-fees/Video.jsx for the technical format only; its look must not be reused.
Find one visual idea that belongs to this topic and carries the whole video: real objects, places and documents drawn flat and clean, with depth and movement, not cards of text. A viewer with the sound off should follow the story. Something changes on screen at least every 3 seconds, timed with timing.c[id] = [start,end].
On screen text: short, 44px or more (source notes 32px), 90px from the edges, never repeats whole sentences of the voice. No emoji, no gradients of purple, no neon. Two or three strong colours that fit Vietnam and the topic.
No real logos, real faces, or copies of real ID documents: draw clearly generic ones.
Check with bash agents/4_frames.sh projects/<slug>, open sheet.jpg and look at every frame at full size where in doubt (files in f/). Fix overlaps, cut text, empty scenes. At least two rounds.
