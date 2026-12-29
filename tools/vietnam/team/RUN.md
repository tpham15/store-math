# Team lead
Start one separate agent per step, in order 1 to 7, each told: read team/0-common.md and team/<step>.md, the slug, and the last agent's note. After 6: on FAIL, send the report to the agent that owns the file (2, 3 or 4), run 5 and 6 again, at most 2 times. Agent 6 is always a fresh agent. Nothing is published by the team; the lead shows the owner the result.

## Learned on the first run (motorbike, 29 Dec 2026)
- Order that saves an hour: research, script, voice, asset, then content QC on the still frames, fixes, pacing check, and only then the full render (about 20 minutes on 2 cores), final QC.
- agents/5_edit.sh already packs the final file at about 60 MB. GitHub refuses files over 100 MB.
- The thumbnail agent works in a copy of the folder while the render runs, then its Thumb is merged back.
- An exemption from a fine is not an exemption from the rule. Check both articles.
- Exact words of a published claim need the source's own condition; a private site that contradicts the issuer loses.
