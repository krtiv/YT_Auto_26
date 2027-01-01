"""Voice + word timings for the wide video. Run: python3 -I tts.py (needs edge-tts)."""
import asyncio, json, os, certifi
if os.path.exists("/root/.ccr/ca-bundle.crt"): certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
async def main():
    text = "\n".join(l for l in open("script_full.txt", encoding="utf-8").read().splitlines() if l and l[0] not in "[(")
    words = []
    with open("public/voice_full.mp3", "wb") as out:
        async for x in edge_tts.Communicate(text, "bn-IN-BashkarNeural", boundary="WordBoundary").stream():
            if x["type"] == "audio": out.write(x["data"])
            elif x["type"] == "WordBoundary": words.append([round(x["offset"]/1e7, 2), round((x["offset"]+x["duration"])/1e7, 2), x["text"]])
    json.dump(words, open("src/wide/words.json", "w"), ensure_ascii=False)
asyncio.run(main())
