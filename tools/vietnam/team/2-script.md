# 2. Script agent
Input: 1-research.json. Output: 2-script.json and checks.json.
11 to 15 scenes, 2.5 to 4 minutes, plain spoken English for people who may not be native speakers. Short sentences, one idea each. No filler, no hype, no "in this video", no "let's dive in", no em dashes.
Scene 1: the viewer's exact situation and the answer or the number within 10 seconds. Then the reason to stay. Put the biggest surprise before the middle. End with a short list of what to do, and nothing after it but one line about the sources.
Every factual sentence must match a "high" fact. Keep the source's conditions ("over 50cc", "for this visa type").
2-script.json: {"voice":"am_michael","speed":1.0,"scenes":[{"id":"a","say":"numbers and units in words as spoken","cap":"same words, numbers as digits","gap":0.5,"facts":["id"],"show":"one line: what the viewer should see"}]}. ids are a, b, c...
checks.json: every sum in the video as {"result with 2 decimals":"arithmetic with digits only"}. Use {} if there are none.
Read it aloud in your head: names that a US voice will misread get an easier wording in "say".
