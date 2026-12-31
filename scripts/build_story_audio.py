import asyncio, json, os, re, sys
import edge_tts

VOICE_MAP = {
    "A1": [("en-US-AvaNeural", "-8%"), ("en-US-AndrewNeural", "-8%")],
    "A2": [("en-US-AndrewNeural", "-4%"), ("en-US-EmmaNeural", "-4%")],
    "B1": [("en-US-EmmaNeural", "+0%"), ("en-US-BrianNeural", "+0%")],
    "B2": [("en-US-BrianNeural", "+3%"), ("en-US-AvaNeural", "+3%")],
}

def clean_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip()

async def synth_one(story: dict, idx: int):
    rel_audio = story["audio"]
    if os.path.exists(rel_audio) and os.path.getsize(rel_audio) > 15000:
        return False
    os.makedirs(os.path.dirname(rel_audio), exist_ok=True)
    lvl = story.get("level", "B1")
    voices = VOICE_MAP.get(lvl, VOICE_MAP["B1"])
    voice, rate = voices[idx % len(voices)]
    full_text = " ".join(clean_html(p["en"]) for p in story.get("paras", []))
    for attempt in range(3):
        try:
            comm = edge_tts.Communicate(full_text, voice=voice, rate=rate)
            await comm.save(rel_audio)
            if os.path.getsize(rel_audio) > 10000:
                print(f"[OK] {rel_audio} ({voice}, {rate}, {os.path.getsize(rel_audio)//1024} KB)")
                return True
        except Exception as e:
            print(f"[RETRY {attempt+1}] {rel_audio}: {e}", file=sys.stderr)
            await asyncio.sleep(2)
    raise RuntimeError(f"Failed to synthesize {rel_audio}")

async def main():
    raw = open("stories-data.js", encoding="utf-8").read()
    m = re.search(r"window\.ALP_STORIES_DATA\s*=\s*(\[.*\]);", raw, re.S)
    if not m:
        raise SystemExit("stories-data.js not found or invalid")
    stories = json.loads(m.group(1))
    created = 0
    for idx, st in enumerate(stories):
        if await synth_one(st, idx):
            created += 1
    print(f"Cloud Audio Factory finished: {created} new MP3(s) generated out of {len(stories)} stories.")

if __name__ == "__main__":
    asyncio.run(main())
