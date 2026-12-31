import asyncio, json, os, re, sys
import edge_tts

VOICE_MAP = {
    "A1": [("en-US-AvaNeural", "-8%"), ("en-US-AndrewNeural", "-8%")],
    "A2": [("en-US-AndrewNeural", "-4%"), ("en-US-EmmaNeural", "-4%")],
    "A2-B1": [("en-US-AndrewNeural", "-4%"), ("en-US-AvaNeural", "-4%")],
    "B1": [("en-US-EmmaNeural", "+0%"), ("en-US-BrianNeural", "+0%")],
    "B1-B2": [("en-US-AndrewNeural", "-2%"), ("en-US-BrianNeural", "-2%")],
    "B2": [("en-US-BrianNeural", "+3%"), ("en-US-AvaNeural", "+3%")],
}

SEM = asyncio.Semaphore(3)

def clean_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip()

async def synth_file(rel_audio: str, full_text: str, voice: str, rate: str):
    if os.path.exists(rel_audio) and os.path.getsize(rel_audio) > 15000:
        return False
    os.makedirs(os.path.dirname(rel_audio), exist_ok=True)
    async with SEM:
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(full_text, voice=voice, rate=rate)
                await comm.save(rel_audio)
                if os.path.getsize(rel_audio) > 10000:
                    print(f"[OK] {rel_audio} ({voice}, {rate}, {os.path.getsize(rel_audio)//1024} KB)", flush=True)
                    return True
            except Exception as e:
                print(f"[RETRY {attempt+1}] {rel_audio}: {e}", file=sys.stderr, flush=True)
                await asyncio.sleep(2 * (attempt + 1))
        raise RuntimeError(f"Failed to synthesize {rel_audio}")

async def main():
    jobs = []
    if os.path.exists("stories-data.js"):
        raw = open("stories-data.js", encoding="utf-8").read()
        m = re.search(r"window\.ALP_STORIES_DATA\s*=\s*(\[.*\]);", raw, re.S)
        if m:
            stories = json.loads(m.group(1))
            for idx, st in enumerate(stories):
                lvl = st.get("level", "B1")
                voice, rate = VOICE_MAP.get(lvl, VOICE_MAP["B1"])[idx % 2]
                text = " ".join(clean_html(p["en"]) for p in st.get("paras", []))
                jobs.append((st["audio"], text, voice, rate))

    if os.path.exists("novellas-data.js"):
        raw_n = open("novellas-data.js", encoding="utf-8").read()
        mn = re.search(r"window\.ALP_NOVELLAS_DATA\s*=\s*(\[.*\]);", raw_n, re.S)
        if mn:
            novs = json.loads(mn.group(1))
            for n_idx, nov in enumerate(novs):
                lvl = nov.get("level", "B1-B2")
                voice, rate = VOICE_MAP.get(lvl, VOICE_MAP["B1-B2"])[n_idx % 2]
                for ch in nov.get("chapters", []):
                    text = f"{ch.get('titleEn', '')}. " + " ".join(clean_html(p["en"]) for p in ch.get("paras", []))
                    jobs.append((ch["audio"], text, voice, rate))

    results = await asyncio.gather(*(synth_file(*j) for j in jobs))
    created = sum(1 for r in results if r)
    print(f"Done! Total catalog: {len(jobs)} audio tracks | Newly synthesized: {created}")

if __name__ == "__main__":
    asyncio.run(main())
