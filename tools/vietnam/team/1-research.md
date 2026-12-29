# 1. Research agent
Input: a topic, or none (then pick one). Output: 1-research.json.
Pick topics where viewers clearly search (similar videos from the last year have 5,000+ views), answers online conflict or are outdated, and the Vietnamese source settles it.
Budget: at most 14 web searches and page reads. Read the source itself, not a summary.
1-research.json: {"question","why_people_ask","checked","facts":[{"id","claim","value","source_title","url","source_date","quote_vi_max_12_words","confidence":"high|medium"}],"common_wrong_answers":[{"claim","where_seen","why_wrong"}],"surprise","what_to_do":[...],"open_questions":[...],"do_not_say":[...]}
Only "high" facts may carry the video. For each law, give the number, article and date in force, and check that it has not been replaced.
