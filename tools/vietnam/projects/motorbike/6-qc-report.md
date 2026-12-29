# QC report: motorbike

## Round 1 (2026-12-29, before the final render): FAIL
One claim is not carried by the law (scene k). Two more points should be fixed in the same pass (m, g). All other numbers, ages and conditions matched the sources.
Not done: 6_qc.py, video.mp4 (does not exist yet), sound. Pictures judged from 28 stills plus the text and timings in Video.jsx.

### Must fix
1. **Scene k, helmet exemption (voice, caption, picture).** "Some passengers are exempt, like children under six", with the card "Passenger under 6: exempt" over a bare-headed child.
   - Law, Art. 33(2): rider and passenger must both wear a fastened helmet. No exception is listed.
   - Decree 168, Art. 7(2)(i): the under-6 exception only means the RIDER is not fined for carrying that child without a helmet.
   - Decree 168, Art. 12(5)(b), the passenger's own fine: no exception.
   - So the video turns an exception to one fine into an exemption from the duty, and it can lead a parent to leave a child without a helmet.
   - Fix: in 2-script.json delete the sentence "Some passengers are exempt, like children under six." from "say" and "Some passengers are exempt, like children under 6." from "cap". In Video.jsx Cafe, delete the child on the moped, the "Passenger under 6: exempt" card, its arrow and the pan2 move, and hold "Both helmets fastened" to the end of the scene. Re-voice k, then rebuild timing and captions. Correct F18 in 1-research.json (research agent).

### Should fix
2. **Scene m, checklist leaves out the bike's papers.** Law Art. 56(1) also makes the rider carry the registration and the compulsory liability insurance certificate. Decree 168 Art. 18(2) fines riding without valid insurance, and GOV.UK says driving without third-party insurance is illegal. A viewer who follows all four steps can still be fined.
   - Fix: step two becomes "Two. Carry it with your home licence, and the bike's registration and insurance papers." Add a small card "Registration + insurance" beside the home licence. Add the fact to 1-research.json first.
3. **Scene g, phone page.** From 9.3 s into the scene the strip "not recognised in Vietnam" fades out, and the largest text left is "Australian, NZ permits: accepted", underlined in red. With the sound off this says the opposite of the scene.
   - Fix: replace the two red underlines with a strike-through, and keep the strip on screen until the scene ends (remove the fade at g 9.3; move the strip or phone so they do not overlap).

### Small
4. **Scene h, strip.** The page says US licences and international permits "do not work in Vietnam". "Neither one is valid to ride" has the same meaning but is our wording under their name. The strip also appears at 2.0 s, before the permit boat (4.6 s), so "neither one" points at one thing.
   - Fix: "US State Department: neither one works in Vietnam", shown from about 5 s.
5. **Scene b, magnifier.** Part of a letter from "Traffic" sticks out to the right of the lens. Fix: hide the cover line under the lens while it is there.
6. **Scene m, permits.** The scooter cards touch the last "t" of "permit" on both booklets. Fix: move both cards about 25 px right.

### Checked and correct
| Scene | Result |
|---|---|
| a, b | Law Art. 57(6)(b): permit from a 1968 Convention country, matching vehicle class. 57(6)(c),(d): treaty or agreement. 57(8)(b): carry permit and national licence together. |
| c, d | Decree 168 Art. 18(5)(a),(b): 2-4 million up to 125 cc or 11 kW, both mistakes. 18(7)(b),(c): 6-8 million above that. Art. 48(1): police are permitted to hold the vehicle, so "may" is right. |
| e | Art. 32(10): individual 8-10 million, organisation 16-20 million. |
| f | GOV.UK: 1968 permit plus UK licence. |
| g | AA New Zealand and AANT: 1949 permits, not recognised in Vietnam. |
| i, j | Art. 34(1)(g): 50 cc, or 4 kW if electric, and 50 km/h design speed. Art. 56(4), 59(1): moped 16+, no licence; motorcycle 18+. State Department wording on renting a moped is right. |
| k (alcohol) | Law Art. 9(2): zero. Decree Art. 7: 2-3, 6-8 and 8-10 million, so "2 to 10" is right. |
| l | State Department: insurance "may not pay". |
| Decree 238/2026 | Does not touch Art. 18(5), 18(7), 32(10) or Art. 12. |

### Limits
- 12 source reads, all sources opened. The reading tool gives summaries, not the raw page, so clause wording was not compared letter by letter.
- Decree 238 was read on a private law site, partly behind a sign-in. Its answer was unclear about which points of Art. 7 changed; none named were the helmet or alcohol points used here. F20 "leaves Art. 7 alone" is therefore not confirmed.
- The UN treaty list was not opened (blocked for the research agent, not retried).

### Viewer check
The question and the answer both come in the first scene. Nothing insulting to Vietnam or travellers. The only unsafe message is the child without a helmet (point 1).

## Round 2 (2026-12-29, final file video.mp4, 216.9 s): PASS
No remaining problem that needs a fix before publishing.

### Automatic check (6_qc.py)
No errors: size, length, black frames and long silences are clean, loudness -15.6 LUFS. Two scenes were flagged and read:
- c: heard text matches the script; the score only reflects "125 cc", "168" and "licence/license" spelling.
- n: heard "December 29, 2026", which is right. The flag is only how the script writes the year.

### Round 1 points
| Point | Result in video.mp4 |
|---|---|
| k helmet exemption | Fixed. Sentence, card and child are gone from voice, captions and picture; "Both helmets fastened" holds to the end. |
| m bike papers | Fixed. Spoken in step two, and card "Registration + insurance" is on screen. |
| g phone page | Fixed. The claim is struck through and the "not recognised in Vietnam" strip stays beside the phone. |
| h US strip | Fixed. "neither one works in Vietnam", appears with the permit boat. |
| b magnifier | Fixed. No letter outside the lens once it has settled. |
| m scooter cards | Fixed. "permit" is fully readable on both booklets. |

### Pictures
One frame every 4 s (55 frames) plus full-size frames at the points above. No cut or overlapping text, no misspelling. "116+" on the contact sheet was two neighbouring tiles; the frame reads "16+".

### 7-publish.json and 7-thumbnail.jpg
Title 60 characters and accurate. Description claims match 1-research.json. All 8 chapter times match 3-timing.json. Thumbnail text is readable and makes no false claim.

### Limits
- Sources were not reopened in round 2. The new line in scene m rests on the round 1 reading of Art. 56(1).
- Sound was checked by transcription and measurement, not by ear.
- Caption times inside a scene are spread evenly, so they can drift a little from the voice, most likely in scene m.
- F20 in 1-research.json still says Decree 238 "leaves Art. 7 alone", which is not confirmed. The video and the description do not use it.
