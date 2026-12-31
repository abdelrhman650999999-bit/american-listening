import asyncio, json, os, re, sys
import edge_tts

VOICE_MAP = {
    "A1": [("en-US-AvaNeural", "-8%"), ("en-US-AndrewNeural", "-8%")],
    "A2": [("en-US-AndrewNeural", "-4%"), ("en-US-EmmaNeural", "-4%")],
    "B1": [("en-US-EmmaNeural", "+0%"), ("en-US-BrianNeural", "+0%")],
    "B2": [("en-US-BrianNeural", "+3%"), ("en-US-AvaNeural", "+3%")],
    "A2-B1": [("en-US-AndrewNeural", "-4%"), ("en-US-AvaNeural", "-4%")],
    "B1-B2": [("en-US-AndrewNeural", "-2%"), ("en-US-BrianNeural", "-2%")],
}

def clean_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip()

async def synth_file(rel_audio: str, full_text: str, voice: str, rate: str):
    if os.path.exists(rel_audio) and os.path.getsize(rel_audio) > 15000:
        return False
    os.makedirs(os.path.dirname(rel_audio), exist_ok=True)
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
    created = 0
    if os.path.exists("stories-data.js"):
        raw = open("stories-data.js", encoding="utf-8").read()
        m = re.search(r"window\.ALP_STORIES_DATA\s*=\s*(\[.*\]);", raw, re.S)
        if m:
            stories = json.loads(m.group(1))
            for idx, st in enumerate(stories):
                lvl = st.get("level", "B1")
                voice, rate = VOICE_MAP.get(lvl, VOICE_MAP["B1"])[idx % 2]
                text = " ".join(clean_html(p["en"]) for p in st.get("paras", []))
                if await synth_file(st["audio"], text, voice, rate):
                    created += 1

    if os.path.exists("novellas-data.js"):
        raw = open("novellas-data.js", encoding="utf-8").read()
        m = re.search(r"window\.ALP_NOVELLAS_DATA\s*=\s*(\[.*\]);", raw, re.S)
        if m:
            novellas = json.loads(m.group(1))
            for n_idx, nov in enumerate(novellas):
                lvl = nov.get("level", "B1-B2")
                voice, rate = VOICE_MAP.get(lvl, VOICE_MAP["B1-B2"])[n_idx % 2]
                for ch in nov.get("chapters", []):
                    text = ch["titleEn"] + ". " + " ".join(clean_html(p["en"]) for p in ch.get("paras", []))
                    if await synth_file(ch["audio"], text, voice, rate):
                        created += 1

    print(f"Cloud Audio Factory finished: {created} new MP3(s) generated!")

if __name__ == "__main__":
    asyncio.run(main())
