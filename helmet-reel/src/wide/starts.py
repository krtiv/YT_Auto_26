import json, re
S = ["আসসালামু","আজকে","মোটরসাইকেল নিয়ে","হেলমেট শুধু আইনের","হেলমেট পরবেন","বাসায়","আর হেলমেট","এবার","আমার মনে","সহজ","অন্ধকার","আর লো","শহরে","অনেকে ভাবেন","হাই বিমের আলো","রাতের","দুজনের","ঠিক","একজন মানুষ","হঠাৎ","আপনারা","তাই সামনে","গতি","সন্ধ্যায়","না বুঝলে","আপনি একটু","আমরা","অথচ","ভালো","বাংলাদেশের","তাই মনে","আজ","ধন্যবাদ"]
words = json.load(open("src/wide/words.json"))
scenes = json.load(open("src/wide/scenes.json"))
assert len(S) == len(scenes), (len(S), len(scenes))
text = "\n".join(l for l in open("script_full.txt").read().splitlines() if l and l[0] not in "[(")
idx, cur = [], 0
for s in S:
    i = text.index(s, cur); idx.append(i); cur = i + 1
# start time of each scene = first spoken word at or after its character offset
pos, cur = [], 0
for a, b, w in words:
    i = text.find(w, cur); i = cur if i < 0 else i; pos.append((i, a, b)); cur = i + len(w)
out = []
for k, s in enumerate(scenes):
    end = idx[k+1] if k+1 < len(idx) else len(text)
    ws = [x for x in pos if idx[k] <= x[0] < end]
    say = " ".join(text[idx[k]:end].split())
    out.append(dict(zip(["id","kicker","mid","hero","accent","motion"], s), **{"from": ws[0][1], "to": ws[-1][2], "say": say}))
for k in range(len(out)-1): out[k]["to"] = out[k+1]["from"]
json.dump(out, open("src/wide/timeline.json","w"), ensure_ascii=False)
for x in out: print(x["id"], x["from"], x["to"], x["say"][:30])
