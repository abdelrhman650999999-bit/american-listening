(function () {
  const DEFAULT_CFG = window.PLATFORM_CONFIG || {};

  function getConfig() {
    try {
      const ov = JSON.parse(localStorage.getItem("alp_brand_override") || "null");
      if (ov && typeof ov === "object") return Object.assign({}, DEFAULT_CFG, ov);
    } catch (e) {}
    return DEFAULT_CFG;
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || "#38bdf8").replace("#", "");
    const n = parseInt(clean, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return "rgba(" + r + ", " + g + ", " + b + ", " + alpha + ")";
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pickMimeType() {
    const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/aac"];
    return (window.MediaRecorder && MediaRecorder.isTypeSupported)
      ? (types.find(t => MediaRecorder.isTypeSupported(t)) || "")
      : "";
  }

  function injectProStyles() {
    if (document.getElementById("alp-pro-styles")) return;
    const st = document.createElement("style");
    st.id = "alp-pro-styles";
    st.textContent = [
      ".gamify-pills{display:flex;align-items:center;flex-wrap:nowrap;gap:6px;overflow-x:auto;scrollbar-width:none}",
      ".gamify-pills::-webkit-scrollbar{display:none}",
      ".g-pill{white-space:nowrap;flex-shrink:0}",
      ".tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;overflow-x:visible}",
      ".tab{white-space:nowrap;font-size:11.5px;padding:8px 6px;text-align:center;min-width:0;overflow:hidden;text-overflow:ellipsis}",
      ".icon-mini-btn{background:rgba(15,23,42,0.9);color:#cbd5e1;border:1px solid rgba(148,163,184,0.22);border-radius:9px;padding:5px 9px;font-size:12px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:4px;transition:0.18s}",
      ".icon-mini-btn:hover{border-color:var(--accent);color:#fff}",
      ".icon-mini-btn.saved{background:rgba(245,158,11,0.18);border-color:#fbbf24;color:#fbbf24}",
      ".icon-mini-btn.listening{background:rgba(239,68,68,0.22);border-color:#ef4444;color:#fca5a5;animation:pulseRec 1.1s infinite}",
      ".trap-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;flex-wrap:wrap}",
      ".trap-actions{display:flex;gap:5px}",
      ".shadow-card{background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:13px 14px;margin-bottom:10px}",
      ".shadow-top{display:flex;align-items:center;justify-content:space-between;gap:10px}",
      ".shadow-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}",
      ".score-box{margin-top:10px;background:rgba(5,8,17,0.72);border:1px solid rgba(148,163,184,0.18);border-radius:11px;padding:10px 12px;display:none}",
      ".score-box.show{display:block;animation:fadeIn 0.2s ease}",
      ".score-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px;font-weight:800}",
      ".score-badge{padding:2px 9px;border-radius:99px;font-size:12px;font-weight:900}",
      ".score-hi{background:rgba(34,197,94,0.18);color:#4ade80}",
      ".score-mid{background:rgba(245,158,11,0.18);color:#fbbf24}",
      ".score-lo{background:rgba(239,68,68,0.18);color:#f87171}",
      ".score-words{direction:ltr;text-align:left;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;font-weight:700;line-height:1.7}",
      ".w-ok{color:#4ade80;margin-right:5px;display:inline-block}",
      ".w-miss{color:#f87171;text-decoration:underline wavy #ef4444;margin-right:5px;display:inline-block}",
      ".heard-txt{direction:ltr;text-align:left;font-size:11px;color:#94a3b8;margin-top:5px;font-family:'Plus Jakarta Sans',sans-serif}",
      ".sfx-btn{cursor:pointer}",
      ".xp-toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#22c55e,#10b981);color:#052e16;padding:9px 18px;border-radius:99px;font-size:13px;font-weight:900;box-shadow:0 12px 30px rgba(0,0,0,0.45);z-index:160;display:none;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis}",
      ".quick-tools-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}",
      ".q-tool-btn{background:rgba(15,23,42,0.85);border:1px solid rgba(148,163,184,0.22);color:#e2e8f0;border-radius:12px;padding:10px 10px;font-size:12px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;transition:0.2s}",
      ".q-tool-btn:hover{border-color:var(--accent);color:#fff}",
      ".daily-box{margin-top:12px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.14)}",
      ".daily-row{display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px;color:#cbd5e1}",
      ".daily-bar-bg{height:7px;background:rgba(15,23,42,0.85);border-radius:99px;overflow:hidden}",
      ".daily-bar-fill{height:100%;background:linear-gradient(90deg,#f59e0b,#22c55e);width:0%;transition:0.4s}",
      ".pro-pill{background:rgba(245,158,11,0.18);color:#fbbf24;border:1px solid rgba(245,158,11,0.35);font-size:10px;padding:1px 6px;border-radius:99px;margin-right:3px;font-weight:900}",
      ".hide-en .line-en{filter:blur(7px);user-select:none;cursor:pointer;transition:0.2s}",
      ".hide-en .line-en.revealed{filter:none}",
      ".tap-w{cursor:pointer;border-radius:4px;padding:0 2px;transition:0.15s;display:inline-block}",
      ".tap-w:hover{background:rgba(56,189,248,0.22);color:#fff}",
      ".word-bar{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);background:#0f172a;border:1px solid var(--accent);border-radius:14px;padding:9px 14px;display:none;align-items:center;gap:10px;z-index:150;box-shadow:0 12px 35px rgba(0,0,0,0.6);max-width:94vw}",
      ".word-bar.show{display:flex}",
      ".word-bar-txt{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:15px;color:#fff;direction:ltr}",
      ".notes-box{margin-top:14px;background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:12px}",
      ".notes-box textarea{width:100%;min-height:82px;background:rgba(5,8,17,0.7);color:#f8fafc;border:1px solid rgba(148,163,184,0.2);border-radius:10px;padding:10px;font-family:inherit;font-size:13px;resize:vertical;margin-top:6px;box-sizing:border-box}",
      ".coach-bar{background:linear-gradient(135deg,rgba(56,189,248,0.14),rgba(16,185,129,0.12));border:1px solid var(--accent);border-radius:14px;padding:12px 14px;margin-bottom:12px;display:flex;flex-direction:column;gap:8px}",
      ".coach-status{font-size:13px;font-weight:800;color:#38bdf8;display:none}",
      ".coach-status.show{display:block}",
      ".rp-box{background:linear-gradient(145deg,rgba(168,85,247,0.15),rgba(15,23,42,0.9));border:1px solid rgba(168,85,247,0.45);border-radius:16px;padding:14px;margin-bottom:14px}",
      ".rp-stage{margin-top:10px;background:rgba(5,8,17,0.75);border-radius:12px;padding:12px;display:none}",
      ".rp-stage.show{display:block}",
      ".rp-bubble{padding:9px 12px;border-radius:12px;margin-bottom:8px;font-size:14px;direction:ltr;text-align:left;font-family:'Plus Jakarta Sans',sans-serif}",
      ".rp-bot{background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.3);color:#e0f2fe}",
      ".rp-you{background:rgba(168,85,247,0.18);border:1px solid rgba(168,85,247,0.45);color:#f3e8ff}",
      ".dict-card{background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:14px;margin-bottom:12px}",
      ".dict-input{width:100%;background:rgba(5,8,17,0.8);color:#fff;border:1px solid rgba(148,163,184,0.28);border-radius:10px;padding:10px 12px;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;direction:ltr;margin-top:8px;box-sizing:border-box}",
      ".fc-modal{background:#0f172a;border:1px solid rgba(148,163,184,0.25);border-radius:20px;padding:20px;width:92%;max-width:420px;text-align:center;color:#f8fafc;max-height:85vh;overflow-y:auto}",
      ".fc-card{background:linear-gradient(145deg,#1e293b,#0f172a);border:1px solid var(--accent);border-radius:16px;padding:26px 16px;min-height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;margin:14px 0;transition:0.2s}",
      ".fc-front{font-family:'Plus Jakarta Sans',sans-serif;font-size:19px;font-weight:800;direction:ltr;color:#fff}",
      ".fc-back{font-size:14px;color:#cbd5e1;line-height:1.6;margin-top:10px;display:none}",
      ".fc-card.flipped .fc-back{display:block}",
      ".ctrl-btn.on{background:var(--accent);color:#050811;border-color:var(--accent);font-weight:900}",
      ".price-box{background:rgba(245,158,11,0.14);border:1px dashed rgba(245,158,11,0.6);border-radius:14px;padding:10px 12px;margin:10px 0;text-align:center}",
      ".price-main{font-size:20px;font-weight:900;color:#fbbf24}",
      ".price-old{font-size:13px;color:#94a3b8;text-decoration:line-through;margin-right:6px}",
      ".price-sub{font-size:11.5px;color:#cbd5e1;margin-top:2px}",
      ".pkg-wa-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}",
      ".pkg-wa-btn{display:block;text-decoration:none;background:rgba(34,197,94,0.16);border:1px solid rgba(34,197,94,0.45);color:#86efac;border-radius:12px;padding:9px 8px;font-size:12px;font-weight:800;text-align:center}",
      ".xray-w{background:rgba(212,175,55,0.18);border-bottom:2px solid #d4af37;color:#fde68a;border-radius:5px;padding:0 4px;cursor:pointer;display:inline-block;margin:0 1px;transition:0.15s}",".xray-w:hover{background:rgba(212,175,55,0.34);color:#fff}",".xray-tip{display:none;background:linear-gradient(145deg,rgba(212,175,55,0.16),rgba(15,23,42,0.96));border:1px solid rgba(212,175,55,0.48);border-radius:13px;padding:10px 12px;margin-bottom:10px;font-size:12.5px;color:#fef3c7;line-height:1.6}",".xray-tip.show{display:block;animation:fadeIn 0.2s ease}",".line-card.active-karaoke{border-color:var(--accent) !important;background:rgba(56,189,248,0.11) !important;box-shadow:0 0 18px rgba(56,189,248,0.18);transition:0.25s}",".adv-drawer{display:none;flex-wrap:wrap;gap:6px;margin-top:9px;padding-top:9px;border-top:1px dashed rgba(148,163,184,0.22);width:100%}",".adv-drawer.open{display:flex}",".weak-item{display:flex;justify-content:space-between;align-items:center;background:rgba(30,41,59,0.7);border:1px solid rgba(239,68,68,0.3);border-radius:11px;padding:9px 12px;margin-bottom:8px}"
    ].join("");
    document.head.appendChild(st);
  }

  let audioCtx = null;
  function playSfx(type) {
    if (localStorage.getItem("alp_muted") === "true") return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (freq, start, dur, wave, vol) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave || "sine";
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.exponentialRampToValueAtTime(vol || 0.12, now + start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      };
      if (type === "correct") { tone(587.33, 0, 0.12, "triangle", 0.13); tone(880, 0.09, 0.22, "triangle", 0.14); }
      else if (type === "wrong") { tone(220, 0, 0.16, "sawtooth", 0.07); tone(185, 0.12, 0.18, "sawtooth", 0.07); }
      else if (type === "win") { tone(523.25, 0, 0.12, "triangle", 0.13); tone(659.25, 0.1, 0.12, "triangle", 0.13); tone(783.99, 0.2, 0.14, "triangle", 0.14); tone(1046.5, 0.31, 0.3, "triangle", 0.15); }
      else if (type === "star") { tone(740, 0, 0.1, "sine", 0.1); tone(987.77, 0.07, 0.15, "sine", 0.1); }
    } catch (e) {}
  }

  function speakUS(text, rate, onEnd) {
    try {
      if (!("speechSynthesis" in window)) { if (onEnd) onEnd(); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = rate || 0.92;
      const voices = window.speechSynthesis.getVoices();
      const us = voices.find(v => v.lang === "en-US" && /Google|Samantha|Aria|Jenny|Guy/i.test(v.name)) ||
                 voices.find(v => v.lang && v.lang.startsWith("en-US"));
      if (us) u.voice = us;
      if (onEnd) u.onend = onEnd;
      window.speechSynthesis.speak(u);
    } catch (e) { if (onEnd) onEnd(); }
  }

  function cleanWords(str) {
    return (str || "").toLowerCase()
      .replace(/\bgonna\b/g, "going to").replace(/\bwanna\b/g, "want to").replace(/\bgotta\b/g, "got to")
      .replace(/['’]/g, "").replace(/[^a-z0-9\s]/g, " ").trim().split(/\s+/).filter(Boolean);
  }

  function editDist(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return dp[m][n];
  }

  function getWeakWords() {
    try { return JSON.parse(localStorage.getItem("alp_weak_words") || "[]"); }
    catch (e) { return []; }
  }

  function addWeakWords(wordsArr) {
    if (!wordsArr || !wordsArr.length) return;
    let list = getWeakWords();
    wordsArr.forEach(raw => {
      const w = String(raw || "").replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, "");
      if (w.length < 3) return;
      if (!list.some(x => x.toLowerCase() === w.toLowerCase())) list.unshift(w);
    });
    if (list.length > 80) list = list.slice(0, 80);
    localStorage.setItem("alp_weak_words", JSON.stringify(list));
  }

  function removeWeakWord(word) {
    const list = getWeakWords().filter(x => x.toLowerCase() !== word.toLowerCase());
    localStorage.setItem("alp_weak_words", JSON.stringify(list));
  }

  function scorePronunciation(targetText, spokenText) {
    const origTokens = (targetText || "").trim().split(/\s+/).filter(Boolean);
    const spokenWords = cleanWords(spokenText);
    const used = new Set();
    let matched = 0;
    const missed = [];
    const results = origTokens.map(tok => {
      const norm = cleanWords(tok)[0] || "";
      if (!norm) return { word: tok, ok: true };
      let foundIdx = -1;
      for (let i = 0; i < spokenWords.length; i++) {
        if (used.has(i)) continue;
        const sw = spokenWords[i];
        const maxLen = Math.max(norm.length, sw.length);
        if (sw === norm || (maxLen >= 5 && (1 - editDist(norm, sw) / maxLen) >= 0.78)) {
          foundIdx = i; break;
        }
      }
      if (foundIdx !== -1) { used.add(foundIdx); matched++; return { word: tok, ok: true }; }
      missed.push(tok); return { word: tok, ok: false };
    });
    if (missed.length) addWeakWords(missed);
    const pct = origTokens.length ? Math.round((matched / origTokens.length) * 100) : 0;
    return { pct: pct, results: results };
  }

  async function ensureMicReady() {
    if (location.protocol !== "https:" && location.hostname !== "localhost") {
      throw new Error("الميكروفون يتطلب رابط HTTPS آمن (افتح من GitHub Pages).");
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("المتصفح لا يدعم الميكروفون.");
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(t => t.stop());
  }

  function getRemainingTrials() {
    const val = localStorage.getItem("alp_ai_trials");
    if (val === null) { localStorage.setItem("alp_ai_trials", "3"); return 3; }
    return Math.max(0, parseInt(val, 10) || 0);
  }
  function consumeTrial() {
    const rem = getRemainingTrials();
    if (rem <= 0) return false;
    localStorage.setItem("alp_ai_trials", String(rem - 1));
    return true;
  }
  function getSavedPhrases() {
    try { return JSON.parse(localStorage.getItem("alp_saved_phrases") || "[]"); }
    catch (e) { return []; }
  }
  function isPhraseSaved(en) {
    return getSavedPhrases().some(x => (x.en || "").toLowerCase() === (en || "").toLowerCase());
  }
  function toggleSavePhrase(en, tip, levelCode) {
    let list = getSavedPhrases();
    const exists = list.some(x => (x.en || "").toLowerCase() === (en || "").toLowerCase());
    if (exists) list = list.filter(x => (x.en || "").toLowerCase() !== (en || "").toLowerCase());
    else { list.unshift({ en: en, tip: tip || "جملة ترديد من الدرس", level: levelCode, savedAt: Date.now() }); playSfx("star"); }
    localStorage.setItem("alp_saved_phrases", JSON.stringify(list));
    return !exists;
  }
  function verifyCode(rawCode) {
    if (window.ALP_AUTH && window.ALP_AUTH.verifyCode) return window.ALP_AUTH.verifyCode(rawCode);
    const cfg = getConfig();
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) return false;
    const list = (cfg.validCodes || []).map(c => c.trim().toUpperCase());
    return list.includes(code);
  }
  function getFreeLimit(levelKey) {
    if (window.ALP_AUTH && window.ALP_AUTH.getFreeLessonLimit) return window.ALP_AUTH.getFreeLessonLimit(levelKey);
    return levelKey === "a1" ? 5 : 2;
  }
  function isVipUnlocked() {
    const cfg = getConfig();
    if (cfg.enablePaywall === false) return true;
    return localStorage.getItem("alp_vip_unlocked") === "true";
  }
  function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const last = localStorage.getItem("alp_last_day");
    let streak = parseInt(localStorage.getItem("alp_streak") || "0", 10);
    if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      streak = (last === yesterday) ? streak + 1 : 1;
      localStorage.setItem("alp_streak", String(streak));
      localStorage.setItem("alp_last_day", today);
    }
    return streak;
  }
  function getDailyCount() {
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("alp_daily_date") !== today) {
      localStorage.setItem("alp_daily_date", today); localStorage.setItem("alp_daily_cnt", "0"); return 0;
    }
    return parseInt(localStorage.getItem("alp_daily_cnt") || "0", 10);
  }
  function incDailyCount() { const c = getDailyCount() + 1; localStorage.setItem("alp_daily_cnt", String(c)); return c; }
  function getXP() { return parseInt(localStorage.getItem("alp_xp") || "0", 10); }
  function showToast(msg) {
    const t = document.getElementById("xpToast"); if (!t) return;
    t.textContent = msg; t.style.display = "block";
    clearTimeout(t._tm); t._tm = setTimeout(() => { t.style.display = "none"; }, 2600);
  }
  function addXP(points, label) {
    const total = getXP() + points;
    localStorage.setItem("alp_xp", String(total));
    const el = document.getElementById("xpPill"); if (el) el.textContent = "⚡ " + total + " XP";
    if (label) showToast(label + " (+" + points + " XP)");
  }
  function wrapTappableWords(sentence) {
    return String(sentence || "").split(/(\s+)/).map(part => {
      if (!part.trim()) return part;
      const clean = part.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, "");
      if (!clean) return escHtml(part);
      return '<span class="tap-w" data-w="' + escHtml(clean) + '">' + escHtml(part) + '</span>';
    }).join("");
  }

  const XRAY_RULES = [
    { re: /\bgoing to\b/gi, street: "gonna", note: "في الشارع الأمريكي بتتخطف لـ gonna" },
    { re: /\bwant to\b/gi, street: "wanna", note: "بتتدمج بسرعة لـ wanna" },
    { re: /\bgot to\b/gi, street: "gotta", note: "بتتنطق gotta" },
    { re: /\bhave to\b/gi, street: "hafta", note: "الـ v بتقلب f خفيفة: hafta" },
    { re: /\bkind of\b/gi, street: "kinda", note: "بتتختصر لـ kinda" },
    { re: /\bout of\b/gi, street: "outta", note: "بتتختصر لـ outta" },
    { re: /\blet me\b/gi, street: "lemme", note: "بتتدمج لـ lemme" },
    { re: /\bmeet you\b/gi, street: "meetcha", note: "T + You بتقلب تشا: meetcha" },
    { re: /\babout you\b/gi, street: "boutcha", note: "T + You بتقلب تشا: boutcha" },
    { re: /\bdid you\b/gi, street: "didja", note: "D + You بتقلب جا: didja" },
    { re: /\bcould you\b/gi, street: "couldja", note: "D + You بتقلب جا: couldja" },
    { re: /\bwould you\b/gi, street: "wouldja", note: "D + You بتقلب جا: wouldja" },
    { re: /\bdon't you\b/gi, street: "doncha", note: "T + You بتقلب تشا: doncha" },
    { re: /\bwhat are you\b/gi, street: "whatcha", note: "بتتدمج كلها لـ whatcha" },
    { re: /\ba lot of\b/gi, street: "a lodda", note: "Flap-T + ربط سريع: a lodda" },
    { re: /\b(pretty|water|better|little|city|later|matter|meeting)\b/gi, street: "Flap-T (d خفيفة)", note: "حرف T بين متحركين بيتنطق d خفيفة وسريعة (Flap-T)" },
    { re: /\b(interview|internet|twenty|center)\b/gi, street: "Silent T", note: "حرف T بعد N بيختفي في الكلام الأمريكي السريع" }
  ];

  function renderSonicXray(sentence) {
    let html = escHtml(sentence || "");
    XRAY_RULES.forEach((rule, idx) => {
      html = html.replace(rule.re, (match) => {
        return '<span class="xray-w" data-xi="' + idx + '" data-xm="' + escHtml(match) + '">' + match + '</span>';
      });
    });
    return html;
  }

  function syncSavedTheme() {
    try {
      if (localStorage.getItem("alp_theme") === "light") document.documentElement.setAttribute("data-theme", "light");
      else document.documentElement.removeAttribute("data-theme");
    } catch (e) {}
  }

  function launchConfetti() {
    try {
      const c = document.createElement("canvas");
      c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;";
      c.width = window.innerWidth; c.height = window.innerHeight;
      document.body.appendChild(c);
      const ctx = c.getContext("2d");
      const colors = ["#f8e3a1", "#d4af37", "#38bdf8", "#10b981", "#a855f7"];
      const parts = Array.from({ length: 58 }, () => ({
        x: c.width * 0.5 + (Math.random() - 0.5) * 160,
        y: c.height * 0.45,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 4,
        sz: Math.random() * 6 + 4,
        rot: Math.random() * 360,
        vr: (Math.random() - 0.5) * 14,
        col: colors[Math.floor(Math.random() * colors.length)]
      }));
      let frame = 0;
      function tick() {
        ctx.clearRect(0, 0, c.width, c.height);
        parts.forEach(p => {
          p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.rot += p.vr;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
          ctx.fillStyle = p.col; ctx.fillRect(-p.sz / 2, -p.sz / 2, p.sz, p.sz * 0.65);
          ctx.restore();
        });
        if (++frame < 72) requestAnimationFrame(tick);
        else c.remove();
      }
      tick();
    } catch (e) {}
  }

  window.initStudioLevel = function (levelKey, lessonsData, unitNames) {
    syncSavedTheme();
    injectProStyles();
    const cfg = getConfig();
    const lvl = (cfg.levels && cfg.levels[levelKey]) || {
      code: levelKey.toUpperCase(), name: "المستوى", accent: "#38bdf8", accent2: "#0284c7", storageKey: levelKey + "_done_v1"
    };
    const root = document.documentElement;
    root.style.setProperty("--accent", lvl.accent);
    root.style.setProperty("--accent-2", lvl.accent2);
    root.style.setProperty("--accent-glow", hexToRgba(lvl.accent, 0.24));
    document.title = lvl.name + " " + lvl.code + " | " + (cfg.brandName || "أكاديمية الاستماع الأمريكي");

    let completed = [];
    try { completed = JSON.parse(localStorage.getItem(lvl.storageKey) || "[]"); } catch (e) { completed = []; }
    const streak = updateStreak();
    let currentNum = 1, loopA = null, loopB = null;
    let mediaRecorder = null, recStream = null, recChunks = [], recUrl = null;
    let activeRecog = null, autoPlayMode = false, sleepTimerId = null, sleepMins = 0;
    let coachRunning = false, coachTimer = null, ladderStep = 0;
    let rpActive = false, rpIdx = 0, rpSessionId = 0;

    const waPhone = cfg.whatsappNumber || "201098872363";
    const waText = encodeURIComponent(cfg.supportMessage || "أهلاً، عايز كود تفعيل ميزات PRO بعرض الـ 99 جنيه");
    const waUrl = "https://wa.me/" + waPhone + "?text=" + waText;
    const waPkg50 = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent("أهلاً، عايز كود تفعيل مستوى " + lvl.code + " (50 ج.م) عبر فودافون كاش");
    const waPkg99 = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent("أهلاً، عايز كود تفعيل الباقة الكاملة PRO (99 ج.م مدى الحياة) عبر فودافون كاش");

    const waveBarsHtml = Array.from({ length: 24 }, (_, i) => {
      const delay = ((i % 7) * 0.11).toFixed(2), dur = (0.55 + (i % 5) * 0.12).toFixed(2);
      return '<span class="wave-bar" style="animation-delay:' + delay + 's;animation-duration:' + dur + 's"></span>';
    }).join("");
    const isMuted = localStorage.getItem("alp_muted") === "true";

    document.body.innerHTML = [
      '<div class="topbar">',
        '<div class="brand-wrap"><h1 id="topTitle">' + escHtml(lvl.name) + ' <span>' + escHtml(lvl.code) + '</span></h1></div>',
        '<div class="gamify-pills">',
          '<span class="g-pill">🔥 ' + streak + '</span>',
          '<span class="g-pill" id="xpPill">⚡ ' + getXP() + ' XP</span>',
          '<span class="g-pill sfx-btn" id="sfxToggle">' + (isMuted ? "🔇" : "🔊") + '</span>',
          '<span class="g-pill vip" id="vipBadge">' + (isVipUnlocked() ? "👑 PRO" : "🔓 ترقية PRO") + '</span>',
        '</div>',
        '<a href="index.html" id="homeLink" class="nav-btn">⬅ الرئيسية</a>',
        '<button id="backToList" class="nav-btn" style="display:none;">⬅ الدروس</button>',
      '</div>',
      '<div id="listView" class="container">',
        '<div class="progress-card">',
          '<div class="progress-row"><span>إنجازك في مستوى ' + escHtml(lvl.code) + ' (باقة PRO بـ 100 ج.م مدى الحياة)</span><strong id="progressText">0 / ' + lessonsData.length + ' درس</strong></div>',
          '<div class="bar-bg"><div class="bar-fill" id="progressBar"></div></div>',
          '<div class="daily-box"><div class="daily-row"><span>🎯 هدف النهاردة (3 دروس)</span><strong id="dailyText">0 / 3</strong></div><div class="daily-bar-bg"><div class="daily-bar-fill" id="dailyBar"></div></div></div>',
          '<div class="quick-tools-grid">',
            '<button class="q-tool-btn" id="openFlashcardsBtn">🃏 فلاش كاردز <span class="pro-pill">PRO</span></button>',
            '<button class="q-tool-btn" id="openWeakBtn">🎯 بنك أخطائي (<span id="weakCount">0</span>) <span class="pro-pill">PRO</span></button>',
            '<button class="q-tool-btn" id="shareCardBtn" style="grid-column:1/-1;">📸 تحميل بطاقة إنجازي للمشاركة ستوري</button>',
          '</div>',
          '<div class="cert-banner" id="certBanner"><span style="font-size:13px;font-weight:700;">🏆 أتممت مستوى ' + escHtml(lvl.code) + ' بنجاح! شهادتك جاهزة.</span><button id="certBtn" class="cert-btn">استخراج الشهادة 👑</button></div>',
        '</div>',
        '<div id="unitsContainer"></div>',
      '</div>',
      '<div id="lessonView" class="container">',
        '<div class="studio-player">',
          '<div class="room-title-ar" id="roomAr"></div><div class="room-title-en" id="roomEn"></div>',
          '<div class="wave-box" id="waveBox">' + waveBarsHtml + '</div>',
          '<audio id="audioPlayer" preload="metadata"></audio>',
          '<div class="scrub-wrap"><span class="time-lbl" id="curTime">0:00</span><input type="range" id="scrubBar" class="scrub-bar" min="0" max="100" value="0" step="0.1" /><span class="time-lbl" id="durTime">0:00</span></div>',
          '<div class="player-main-btns" dir="ltr"><button class="skip-btn" id="skipBack">⏪ 10s</button><button class="play-fab" id="playFab">▶</button><button class="skip-btn" id="skipFwd">10s ⏩</button></div>',
          '<div class="audio-tools-row"><div class="tool-group"><button class="ctrl-btn spd" data-rate="0.75">0.75x</button><button class="ctrl-btn spd active" data-rate="1">1x</button><button class="ctrl-btn spd" data-rate="1.25">1.25x</button><button class="ctrl-btn" id="slowRew5Btn" title="إعادة آخر 5 ثواني بسرعة بطيئة">⏪ -5ث بطيء</button><button class="ctrl-btn" id="saveFlashBtn" title="حفظ الجملة في بطاقات المراجعة">⭐ بطاقاتي</button><button class="ctrl-btn" id="advToolsToggle">⚙ أدوات الاستوديو</button></div><button class="done-btn" id="doneBtn">✓ تم الإنجاز</button><div class="adv-drawer" id="advDrawer"><button class="ctrl-btn" id="ladderBtn">🪜 سُلّم السرعة 👑</button><button class="ctrl-btn" id="offlineBtn">📥 حفظ بدون نت 👑</button><button class="ctrl-btn" id="abLoopBtn">🔁 تكرار A-B 👑</button><button class="ctrl-btn" id="autoPlayBtn">🚗 وضع المواصلات 👑</button><button class="ctrl-btn" id="sleepBtn">🌙 مؤقت نوم 👑</button></div></div>',
        '</div>',
        '<div class="tabs" id="tabsBar">',
          '<button class="tab active" data-tab="0">1️⃣ الاستماع</button><button class="tab" data-tab="1">2️⃣ فخاخ النطق</button><button class="tab" data-tab="2">3️⃣ النص والترجمة</button><button class="tab" data-tab="3">4️⃣ ترديد AI</button><button class="tab" data-tab="4">5️⃣ الاختبار</button><button class="tab" data-tab="5">6️⃣ إملاء 👑</button>',
        '</div>',
        '<div class="panel active" id="tab0"><h3>🎧 الخطوة 1: الاستماع الأعمى</h3><p class="hint">اسمع الحوار بالسرعة الأمريكية الطبيعية أولاً بدون فتح النص.</p><div style="margin-bottom:12px;"><button class="q-tool-btn" id="exportPdfBtn" style="width:100%;">📄 تصدير ملخص الدرس PDF للطباعة والمراجعة <span class="pro-pill">PRO</span></button></div><div class="notes-box"><div style="font-size:13px;font-weight:800;">📝 دفتر ملاحظاتي لهذا الدرس</div><textarea id="lessonNoteInput" placeholder="اكتب هنا أي كلمة جديدة أو ملاحظة..."></textarea></div></div>',
        '<div class="panel" id="tab1"><h3>🎯 الخطوة 2: فخاخ النطق والتعبيرات</h3><div id="trapsBox"></div></div>',
        '<div class="panel" id="tab2"><h3>📜 الخطوة 3: النص الكامل + أشعة X للنطق</h3><div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:10px;"><button class="toggle-tr" id="toggleXrayBtn" style="flex:1;margin:0;border-color:rgba(212,175,55,0.55);color:#fde68a;">🔬 أشعة X: مفعّلة</button><button class="toggle-tr" id="toggleTrBtn" style="flex:1;margin:0;">العربي</button><button class="toggle-tr" id="toggleEnBtn" style="flex:1;margin:0;">الإنجليزي</button></div><div class="xray-tip" id="xrayTipBox"></div><div id="transcriptBox"></div></div>',
        '<div class="panel" id="tab3"><h3>🗣️ الخطوة 4: المحادثة التفاعلية وتقييم النطق AI</h3><div class="rp-box"><div style="font-size:14px;font-weight:900;color:#d8b4fe;margin-bottom:4px;">🎭 وضع المحادثة التفاعلية (Roleplay AI)</div><button class="q-tool-btn" id="rpStartBtn" style="width:100%;border-color:#a855f7;color:#fff;">🎙️ ابدأ المحادثة التفاعلية مع AI</button><div class="rp-stage" id="rpStage"><div id="rpLog"></div><div id="rpActionRow" style="display:flex;gap:8px;margin-top:8px;"></div></div></div><div class="coach-bar"><button class="q-tool-btn" id="coachBtn" style="border-color:var(--accent);color:#fff;">🤖 جلسة الترديد الآلي <span class="pro-pill">PRO</span></button><div class="coach-status" id="coachStatus"></div></div><p class="hint" id="aiTrialHint"></p><div id="shadowBox"></div><div class="recorder-box" style="margin-top:14px;"><div class="rec-title">🎙️ مسجّل المقارنة الحرة</div><div class="rec-sub" id="recStatus">سجّل نفسك وأنت بتقرأ الحوار كامل واسمع صوتك</div><div class="rec-controls"><button class="rec-btn" id="recBtn">● ابدأ التسجيل</button></div><div class="rec-playback" id="recPlayback"><audio id="recAudio" controls></audio></div></div></div>',
        '<div class="panel" id="tab4"><h3>📝 الخطوة 5: اختبار الفهم السريع</h3><div id="quizBox"></div></div>',
        '<div class="panel" id="tab5"><h3>✍️ الخطوة 6: تحدي «اسمع واكتب» <span class="pro-pill">PRO</span></h3><div id="dictationBox"></div></div>',
        '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;"><button class="nav-btn" id="prevLessonBtn" style="flex:1;padding:11px;">➡ الدرس السابق</button><button class="nav-btn" id="nextLessonBtn" style="flex:1;padding:11px;border-color:var(--accent);color:var(--accent);">الدرس التالي ⬅</button></div>',
      '</div>',
      '<div class="word-bar" id="wordBar"><span class="word-bar-txt" id="wordBarTxt"></span><button class="icon-mini-btn" id="wordBarSpk">🔊 بطيء</button><a class="icon-mini-btn" id="wordBarTr" target="_blank" style="text-decoration:none;">🌐 ترجمة</a><button class="icon-mini-btn" id="wordBarClose">✕</button></div>',
      '<div class="modal-backdrop" id="fcModal"><div class="fc-modal"><div style="display:flex;justify-content:space-between;align-items:center;"><h3 style="margin:0;">🃏 مراجعة الفلاش كاردز</h3><span id="fcCounter" style="font-size:12px;color:#94a3b8;font-weight:700;"></span></div><div class="fc-card" id="fcCard"><div class="fc-front" id="fcFront"></div><div class="fc-back" id="fcBack"></div></div><div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px;"><button class="icon-mini-btn" id="fcPrev">➡ السابق</button><button class="icon-mini-btn" id="fcSpk">🔊 نطق</button><button class="icon-mini-btn" id="fcNext">التالي ⬅</button></div><button class="vip-close-btn" id="fcCloseBtn" style="width:100%;">إغلاق</button></div></div>',
      '<div class="modal-backdrop" id="weakModal"><div class="fc-modal"><h3 style="margin:0 0 6px;">🎯 بنك أخطائي الذكي</h3><div id="weakListBox" style="text-align:right;max-height:50vh;overflow-y:auto;"></div><button class="vip-close-btn" id="weakCloseBtn" style="width:100%;margin-top:10px;">إغلاق</button></div></div>',
      '<div class="modal-backdrop" id="vipModal"><div class="vip-modal"><div class="vip-icon">👑</div><h2>تفعيل ميزات PRO الذكية</h2><div class="price-box"><div><span class="price-old">200 ج.م</span><span class="price-main">99 ج.م فقط</span></div><div class="price-sub">50 ج.م للمستوى • 99 ج.م لكل المستويات مدى الحياة</div></div><input type="text" id="vipCodeInput" class="code-input" placeholder="PRO-XXXX-XX" autocomplete="off" /><div class="vip-err" id="vipErr"></div><button class="vip-activate-btn" id="vipActivateBtn">🔓 تفعيل الكود الآن</button><div class="pkg-wa-grid"><a href="' + waPkg50 + '" target="_blank" class="pkg-wa-btn">اطلب ' + escHtml(lvl.code) + ' (50 ج.م)</a><a href="' + waPkg99 + '" target="_blank" class="pkg-wa-btn">الباقة الكاملة (99 ج.م)</a></div><a href="' + waUrl + '" target="_blank" class="vip-wa-btn" style="margin-top:8px;">💬 تواصل واتساب العام</a><button class="vip-close-btn" id="vipCloseBtn">إغلاق</button></div></div>',
      '<div class="xp-toast" id="xpToast"></div>'
    ].join("");

    const audio = document.getElementById("audioPlayer");
    const waveBox = document.getElementById("waveBox");
    const playFab = document.getElementById("playFab");
    const scrubBar = document.getElementById("scrubBar");
    const curTimeEl = document.getElementById("curTime");
    const durTimeEl = document.getElementById("durTime");
    const abLoopBtn = document.getElementById("abLoopBtn");
    const autoPlayBtn = document.getElementById("autoPlayBtn");
    const sleepBtn = document.getElementById("sleepBtn");
    const ladderBtn = document.getElementById("ladderBtn");
    const offlineBtn = document.getElementById("offlineBtn");
    const vipModal = document.getElementById("vipModal");
    const vipBadge = document.getElementById("vipBadge");
    const recBtn = document.getElementById("recBtn");
    const recStatus = document.getElementById("recStatus");
    const recPlayback = document.getElementById("recPlayback");
    const recAudio = document.getElementById("recAudio");
    const sfxToggle = document.getElementById("sfxToggle");
    const wordBar = document.getElementById("wordBar");
    const coachBtn = document.getElementById("coachBtn");
    const coachStatus = document.getElementById("coachStatus");

    function requirePro(cb) { if (isVipUnlocked()) cb(); else openVipModal(); }
    function requireProOrTrial(cb) {
      if (isVipUnlocked()) { cb(); return; }
      const rem = getRemainingTrials();
      if (rem > 0) { consumeTrial(); updateTrialHint(); cb(); }
      else { showToast("🔒 خلصت محاولاتك المجانية الـ 3"); openVipModal(); }
    }
    function updateTrialHint() {
      const el = document.getElementById("aiTrialHint"); if (!el) return;
      el.innerHTML = isVipUnlocked()
        ? 'اضغط <strong>🎤 قيّم نطقي AI</strong> جنب أي جملة (مفتوح بلا حدود 👑):'
        : 'اضغط <strong>🎤 قيّم نطقي AI</strong> للتجربة (متبقي لك <strong>' + getRemainingTrials() + '</strong> محاولات):';
    }

    sfxToggle.onclick = () => {
      const nextMuted = localStorage.getItem("alp_muted") !== "true";
      localStorage.setItem("alp_muted", String(nextMuted));
      sfxToggle.textContent = nextMuted ? "🔇" : "🔊";
      if (!nextMuted) playSfx("star");
    };

    playFab.onclick = () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); };
    audio.addEventListener("play", () => { playFab.textContent = "⏸"; waveBox.classList.add("playing"); });
    audio.addEventListener("pause", () => { playFab.textContent = "▶"; waveBox.classList.remove("playing"); });
    audio.addEventListener("ended", () => {
      playFab.textContent = "▶"; waveBox.classList.remove("playing");
      if (ladderStep > 0) {
        if (ladderStep === 1) { ladderStep = 2; audio.playbackRate = 1.0; audio.currentTime = 0; audio.play().catch(() => {}); return; }
        if (ladderStep === 2) { ladderStep = 3; audio.playbackRate = 1.25; audio.currentTime = 0; audio.play().catch(() => {}); return; }
        ladderStep = 0; audio.playbackRate = 1.0; ladderBtn.classList.remove("on"); playSfx("win"); addXP(25, "🪜 سُلّم السرعة");
      }
      if (autoPlayMode && currentNum < lessonsData.length) {
        setTimeout(() => { openLesson(currentNum + 1); audio.play().catch(() => {}); }, 1200);
      }
    });
    audio.addEventListener("loadedmetadata", () => { scrubBar.max = audio.duration || 100; durTimeEl.textContent = fmtTime(audio.duration); });
    let xrayEnabled = true;
    const advToggle = document.getElementById("advToolsToggle");
    
    const slowRew5Btn = document.getElementById("slowRew5Btn");
    let slowRew5Timer = null;
    if (slowRew5Btn) {
      slowRew5Btn.addEventListener("click", () => {
        clearTimeout(slowRew5Timer);
        const origRate = audio.playbackRate || 1;
        audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5);
        audio.playbackRate = 0.75;
        slowRew5Btn.classList.add("active");
        audio.play().catch(() => {});
        slowRew5Timer = setTimeout(() => {
          audio.playbackRate = origRate;
          slowRew5Btn.classList.remove("active");
        }, 6800);
      });
    }
    const saveFlashBtn = document.getElementById("saveFlashBtn");
    if (saveFlashBtn) {
      saveFlashBtn.addEventListener("click", () => {
        try {
          const cur = (typeof lessonsData !== "undefined" && lessonsData[currentNum - 1]) ? lessonsData[currentNum - 1] : null;
          if (!cur) return;
          const saved = JSON.parse(localStorage.getItem("alp_saved_vocab") || "[]");
          const enText = (cur.title || ("Lesson " + currentNum)).trim();
          const arText = (cur.subtitle || cur.titleAr || "درس استوديو أمريكي").trim();
          const key = enText.toLowerCase();
          if (!saved.some((x) => (x.en || "").toLowerCase() === key)) {
            saved.unshift({ id: "lsn_" + Date.now(), en: enText, tip: arText, ar: arText, level: (typeof LEVEL_CODE !== "undefined" ? LEVEL_CODE : "PRO"), ctx: cur.en || "" });
            localStorage.setItem("alp_saved_vocab", JSON.stringify(saved));
          }
          saveFlashBtn.textContent = "⭐ تم الحفظ!";
          setTimeout(() => { saveFlashBtn.textContent = "⭐ بطاقاتي"; }, 1800);
        } catch (e) {}
      });
    }
    const advDrawer = document.getElementById("advDrawer");
    if (advToggle && advDrawer) {
      advToggle.onclick = () => {
        advDrawer.classList.toggle("open");
        advToggle.classList.toggle("on", advDrawer.classList.contains("open"));
      };
    }

    audio.addEventListener("timeupdate", () => {
      if (loopA !== null && loopB !== null && audio.currentTime >= loopB) audio.currentTime = loopA;
      scrubBar.value = audio.currentTime; curTimeEl.textContent = fmtTime(audio.currentTime);
      if (audio.duration > 0) {
        const cards = document.querySelectorAll("#transcriptBox .line-card");
        if (cards.length) {
          const ratio = Math.min(0.999, Math.max(0, audio.currentTime / audio.duration));
          const activeIdx = Math.floor(ratio * cards.length);
          cards.forEach((c, ci) => c.classList.toggle("active-karaoke", ci === activeIdx));
        }
      }
    });
    scrubBar.addEventListener("input", () => { audio.currentTime = parseFloat(scrubBar.value); });
    document.getElementById("skipBack").onclick = () => { audio.currentTime = Math.max(0, audio.currentTime - 10); };
    document.getElementById("skipFwd").onclick = () => { audio.currentTime = Math.min(audio.duration || 999, audio.currentTime + 10); };

    document.querySelectorAll(".spd").forEach(btn => {
      btn.onclick = () => {
        ladderStep = 0; ladderBtn.classList.remove("on");
        audio.playbackRate = parseFloat(btn.dataset.rate);
        document.querySelectorAll(".spd").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      };
    });

    ladderBtn.onclick = () => requirePro(() => {
      if (ladderStep > 0) { ladderStep = 0; audio.playbackRate = 1.0; ladderBtn.classList.remove("on"); }
      else { ladderStep = 1; ladderBtn.classList.add("on"); audio.playbackRate = 0.8; audio.currentTime = 0; audio.play().catch(() => {}); }
    });

    async function checkOfflineStatus(url) {
      offlineBtn.classList.remove("on"); offlineBtn.textContent = "📥 بدون نت 👑";
      if (!("caches" in window)) return;
      try {
        const cache = await caches.open("alp-offline-audio-v1");
        if (await cache.match(url)) { offlineBtn.classList.add("on"); offlineBtn.textContent = "✅ محفوظ أوفلاين"; }
      } catch (e) {}
    }

    offlineBtn.onclick = () => requirePro(async () => {
      if (!("caches" in window) || !audio.src) return;
      offlineBtn.textContent = "⏳ جاري الحفظ...";
      try {
        const cache = await caches.open("alp-offline-audio-v1");
        await cache.add(audio.src);
        offlineBtn.classList.add("on"); offlineBtn.textContent = "✅ محفوظ أوفلاين"; playSfx("star");
      } catch (e) { offlineBtn.textContent = "📥 بدون نت 👑"; showToast("تعذر الحفظ الأوفلاين"); }
    });

    function resetAB() { loopA = null; loopB = null; abLoopBtn.classList.remove("ab-active"); abLoopBtn.textContent = "🔁 A-B 👑"; }
    abLoopBtn.onclick = () => requirePro(() => {
      if (loopA === null) { loopA = audio.currentTime; abLoopBtn.classList.add("ab-active"); abLoopBtn.textContent = "A: " + fmtTime(loopA); }
      else if (loopB === null) { if (audio.currentTime <= loopA + 0.5) { resetAB(); return; } loopB = audio.currentTime; abLoopBtn.textContent = "🔁 " + fmtTime(loopA) + "-" + fmtTime(loopB); audio.currentTime = loopA; audio.play().catch(() => {}); }
      else resetAB();
    });

    autoPlayBtn.onclick = () => requirePro(() => { autoPlayMode = !autoPlayMode; autoPlayBtn.classList.toggle("on", autoPlayMode); });
    sleepBtn.onclick = () => requirePro(() => {
      if (sleepTimerId) { clearTimeout(sleepTimerId); sleepTimerId = null; }
      sleepMins = sleepMins === 0 ? 15 : (sleepMins === 15 ? 30 : 0);
      sleepBtn.classList.toggle("on", sleepMins > 0);
      sleepBtn.textContent = sleepMins > 0 ? ("🌙 " + sleepMins + "د") : "🌙 نوم 👑";
      if (sleepMins > 0) sleepTimerId = setTimeout(() => { audio.pause(); sleepMins = 0; sleepBtn.classList.remove("on"); sleepBtn.textContent = "🌙 نوم 👑"; }, sleepMins * 60000);
    });

    document.getElementById("wordBarClose").onclick = () => wordBar.classList.remove("show");
    function showWordBar(word) {
      document.getElementById("wordBarTxt").textContent = word;
      document.getElementById("wordBarSpk").onclick = () => speakUS(word, 0.72);
      document.getElementById("wordBarTr").href = "https://translate.google.com/?sl=en&tl=ar&text=" + encodeURIComponent(word);
      wordBar.classList.add("show"); speakUS(word, 0.82);
    }

    let fcList = [], fcIdx = 0;
    const fcModal = document.getElementById("fcModal"), fcCard = document.getElementById("fcCard");
    function renderFlashcard() {
      if (!fcList.length) { document.getElementById("fcCounter").textContent = "0 / 0"; document.getElementById("fcFront").textContent = "لا توجد جمل محفوظة بعد!"; document.getElementById("fcBack").textContent = ""; return; }
      const item = fcList[fcIdx];
      document.getElementById("fcCounter").textContent = (fcIdx + 1) + " / " + fcList.length;
      document.getElementById("fcFront").textContent = item.en; document.getElementById("fcBack").textContent = item.tip || "";
      fcCard.classList.remove("flipped");
    }
    document.getElementById("openFlashcardsBtn").onclick = () => requirePro(() => { fcList = getSavedPhrases(); fcIdx = 0; renderFlashcard(); fcModal.classList.add("open"); });
    fcCard.onclick = () => fcCard.classList.toggle("flipped");
    document.getElementById("fcSpk").onclick = (e) => { e.stopPropagation(); if (fcList[fcIdx]) speakUS(fcList[fcIdx].en); };
    document.getElementById("fcNext").onclick = () => { if (fcList.length) { fcIdx = (fcIdx + 1) % fcList.length; renderFlashcard(); } };
    document.getElementById("fcPrev").onclick = () => { if (fcList.length) { fcIdx = (fcIdx - 1 + fcList.length) % fcList.length; renderFlashcard(); } };
    document.getElementById("fcCloseBtn").onclick = () => fcModal.classList.remove("open");

    const weakModal = document.getElementById("weakModal");
    function renderWeakModal() {
      const box = document.getElementById("weakListBox"), list = getWeakWords();
      document.getElementById("weakCount").textContent = list.length;
      if (!list.length) { box.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:18px;">مفيش أخطاء مسجلة حالياً!</div>'; return; }
      box.innerHTML = list.map(w => '<div class="weak-item"><strong style="font-family:\'Plus Jakarta Sans\',sans-serif;font-size:15px;color:#fca5a5;">' + escHtml(w) + '</strong><div style="display:flex;gap:6px;"><button class="icon-mini-btn w-spk" data-w="' + escHtml(w) + '">🔊 نطق</button><button class="icon-mini-btn w-done" data-w="' + escHtml(w) + '" style="color:#4ade80;border-color:#22c55e;">✓ أتقنتها</button></div></div>').join("");
      box.querySelectorAll(".w-spk").forEach(b => { b.onclick = () => speakUS(b.dataset.w, 0.78); });
      box.querySelectorAll(".w-done").forEach(b => { b.onclick = () => { removeWeakWord(b.dataset.w); playSfx("correct"); renderWeakModal(); }; });
    }
    document.getElementById("openWeakBtn").onclick = () => { if (!isVipUnlocked()) { openVipModal(); return; } renderWeakModal(); weakModal.classList.add("open"); };
    document.getElementById("weakCloseBtn").onclick = () => weakModal.classList.remove("open");

    const rpStartBtn = document.getElementById("rpStartBtn"), rpStage = document.getElementById("rpStage"), rpLog = document.getElementById("rpLog"), rpActionRow = document.getElementById("rpActionRow");
    function stopRoleplay() {
      rpSessionId++; rpActive = false; rpStage.classList.remove("show");
      rpStartBtn.textContent = "🎙️ ابدأ المحادثة التفاعلية مع AI";
      if (activeRecog) { try { activeRecog.abort(); } catch (e) {} activeRecog = null; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
    rpStartBtn.onclick = () => {
      if (rpActive) { stopRoleplay(); return; }
      requireProOrTrial(() => {
        const l = lessonsData.find(x => x.n === currentNum), lines = (l && l.lines) || [];
        if (lines.length < 2) { showToast("لا يوجد حوار كافٍ"); return; }
        audio.pause(); stopCoach(); rpSessionId++; const sid = rpSessionId;
        rpActive = true; rpIdx = 0; rpStartBtn.textContent = "⏹ إنهاء المحادثة"; rpStage.classList.add("show"); rpLog.innerHTML = "";
        runRoleplayTurn(lines, sid);
      });
    };
    function runRoleplayTurn(lines, sid) {
      if (!rpActive || sid !== rpSessionId) return;
      if (rpIdx >= lines.length || rpIdx >= 6) { rpActionRow.innerHTML = '<div style="color:#4ade80;font-weight:800;">🎉 أحسنت!</div>'; playSfx("win"); addXP(35, "🎭 Roleplay AI"); return; }
      const botLine = lines[rpIdx][1], userLine = lines[rpIdx + 1] ? lines[rpIdx + 1][1] : null, userAr = lines[rpIdx + 1] ? lines[rpIdx + 1][2] : "";
      rpLog.innerHTML = '<div class="rp-bubble rp-bot">🤖 <strong>AI:</strong> ' + escHtml(botLine) + '</div>';
      rpActionRow.innerHTML = '<div style="font-size:12px;color:#94a3b8;">🔊 استمع...</div>';
      speakUS(botLine, 0.92, () => {
        if (!rpActive || sid !== rpSessionId) return;
        if (!userLine) { rpIdx += 2; runRoleplayTurn(lines, sid); return; }
        rpLog.innerHTML += '<div class="rp-bubble rp-you">🎙️ <strong>دورك:</strong> ' + escHtml(userLine) + '<div style="font-size:11px;color:#cbd5e1;direction:rtl;text-align:right;">(' + escHtml(userAr) + ')</div></div>';
        rpActionRow.innerHTML = '<button class="icon-mini-btn" id="rpSpeakBtn" style="flex:1;justify-content:center;border-color:#a855f7;color:#fff;padding:9px;">🎤 رد بصوتك</button><button class="icon-mini-btn" id="rpSkipBtn">تخطي ⬅</button>';
        document.getElementById("rpSkipBtn").onclick = () => { rpIdx += 2; runRoleplayTurn(lines, sid); };
        const spkBtn = document.getElementById("rpSpeakBtn");
        spkBtn.onclick = async () => {
          try { await ensureMicReady(); } catch (e) { showToast(e.message); return; }
          const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SR) { showToast("استخدم Google Chrome"); return; }
          if (activeRecog) { try { activeRecog.abort(); } catch (e) {} }
          const recog = new SR(); recog.lang = "en-US"; recog.interimResults = false; recog.maxAlternatives = 3; activeRecog = recog;
          spkBtn.classList.add("listening"); spkBtn.textContent = "🎙️ يتحدث...";
          let done = false;
          recog.onresult = (e) => {
            done = true;
            const tr = [...e.results[0]].map(x => x.transcript).join(" ");
            const sc = scorePronunciation(userLine, tr);
            playSfx(sc.pct >= 60 ? "correct" : "wrong");
            showToast("🎯 دقة ردك: " + sc.pct + "%");
            rpIdx += 2; setTimeout(() => runRoleplayTurn(lines, sid), 800);
          };
          recog.onerror = () => { if (!done && rpActive && sid === rpSessionId) { spkBtn.classList.remove("listening"); spkBtn.textContent = "🎤 حاول تاني"; } };
          recog.onend = () => { spkBtn.classList.remove("listening"); activeRecog = null; };
          try { recog.start(); } catch (e) {}
        };
      });
    }

    document.getElementById("shareCardBtn").onclick = () => {
      const c = document.createElement("canvas"); c.width = 540; c.height = 960;
      const ctx = c.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 540, 960); grad.addColorStop(0, "#0f172a"); grad.addColorStop(1, "#020617");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, 540, 960);
      ctx.strokeStyle = lvl.accent; ctx.lineWidth = 4; ctx.strokeRect(24, 24, 492, 912);
      ctx.fillStyle = lvl.accent; ctx.font = "bold 28px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(cfg.brandName || "أكاديمية الاستماع الأمريكي", 270, 120);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 46px sans-serif"; ctx.fillText("إنجازي اليوم 🏆", 270, 220);
      ctx.fillStyle = "#fbbf24"; ctx.font = "bold 36px sans-serif"; ctx.fillText(lvl.code + " • " + completed.length + " / " + lessonsData.length + " درس", 270, 420);
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 36px sans-serif"; ctx.fillText("🔥 " + streak + " يوم • ⚡ " + getXP() + " XP", 270, 530);
      const a = document.createElement("a"); a.download = "progress-" + lvl.code + ".png"; a.href = c.toDataURL("image/png"); a.click();
      playSfx("win");
    };

    document.getElementById("certBtn").onclick = () => requirePro(() => { window.location.href = "certificate.html?level=" + encodeURIComponent(levelKey); });
    document.getElementById("exportPdfBtn").onclick = () => requirePro(() => {
      const l = lessonsData.find(x => x.n === currentNum); if (!l) return;
      const note = localStorage.getItem("alp_note_" + levelKey + "_" + currentNum) || "";
      const w = window.open("", "_blank"); if (!w) return;
      w.document.write('<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>' + escHtml(l.ar) + '</title><style>body{font-family:Arial,sans-serif;padding:24px;line-height:1.7}.en{direction:ltr;text-align:left;font-weight:bold}</style></head><body><h1>' + escHtml(lvl.code) + ' - ' + escHtml(l.ar) + '</h1>' + (l.lines || []).map(ln => '<div class="en">' + escHtml(ln[1]) + '</div><div>' + escHtml(ln[2]) + '</div>').join("") + (note ? '<h2>ملاحظاتي</h2><p>' + escHtml(note) + '</p>' : '') + '<script>window.onload=function(){window.print();};<\/script></body></html>');
      w.document.close();
    });

    function stopCoach() {
      coachRunning = false; clearTimeout(coachTimer);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      coachBtn.innerHTML = '🤖 جلسة الترديد الآلي <span class="pro-pill">PRO</span>';
      coachStatus.classList.remove("show");
    }

    coachBtn.onclick = () => requirePro(() => {
      if (coachRunning) { stopCoach(); return; }
      const l = lessonsData.find(x => x.n === currentNum), list = (l && l.shadow) || [];
      if (!list.length) return;
      audio.pause(); stopRoleplay(); coachRunning = true;
      coachBtn.textContent = "⏹ إيقاف المدرّب الآلي"; coachStatus.classList.add("show");
      let idx = 0;
      function runNext() {
        if (!coachRunning) return;
        if (idx >= list.length) { stopCoach(); playSfx("win"); addXP(30, "🤖 جلسة الترديد"); return; }
        const sentence = list[idx];
        coachStatus.textContent = "🔊 (" + (idx + 1) + "/" + list.length + "): " + sentence;
        speakUS(sentence, 0.9, () => {
          if (!coachRunning) return;
          let sec = 4;
          function tick() {
            if (!coachRunning) return;
            if (sec <= 0) { idx++; runNext(); return; }
            coachStatus.textContent = "🎙️ ردّد الآن... (" + sec + " ث)"; sec--;
            coachTimer = setTimeout(tick, 1000);
          }
          tick();
        });
      }
      runNext();
    });

    function stopRecorderIfRunning() {
      if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
      recStream?.getTracks?.().forEach(t => t.stop()); recStream = null;
      if (activeRecog) { try { activeRecog.abort(); } catch (e) {} activeRecog = null; }
      stopCoach(); stopRoleplay();
    }

    recBtn.onclick = async () => {
      if (mediaRecorder && mediaRecorder.state === "recording") { mediaRecorder.stop(); return; }
      try {
        await ensureMicReady();
        audio.pause(); stopCoach(); stopRoleplay();
        recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        const mime = pickMimeType();
        mediaRecorder = mime ? new MediaRecorder(recStream, { mimeType: mime }) : new MediaRecorder(recStream);
        mediaRecorder.ondataavailable = e => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
        mediaRecorder.onstop = () => {
          recStream?.getTracks?.().forEach(t => t.stop()); recStream = null;
          const blob = new Blob(recChunks, { type: mediaRecorder.mimeType || mime || "audio/webm" });
          if (recUrl) URL.revokeObjectURL(recUrl);
          recUrl = URL.createObjectURL(blob);
          recAudio.src = recUrl; recPlayback.style.display = "block";
          recBtn.classList.remove("recording"); recBtn.textContent = "● سجّل محاولة جديدة";
          recStatus.textContent = "تم التسجيل! قارنه بالمتحدث الأمريكي";
          playSfx("correct"); addXP(15, "🎙️ مقارنة صوتية");
        };
        mediaRecorder.start();
        recBtn.classList.add("recording"); recBtn.textContent = "⏹ إيقاف التسجيل";
        recStatus.textContent = "جاري التسجيل الآن...";
      } catch (err) { recStatus.textContent = err.message || "يرجى السماح بصلاحية الميكروفون."; }
    };

    function runPronunciationCheck(targetText, btnEl, resultBoxEl) {
      requireProOrTrial(async () => {
        try { await ensureMicReady(); }
        catch (err) {
          resultBoxEl.classList.add("show");
          resultBoxEl.innerHTML = '<div style="font-size:12px;color:#fca5a5;">' + escHtml(err.message) + '</div>';
          return;
        }
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
          resultBoxEl.classList.add("show");
          resultBoxEl.innerHTML = '<div style="font-size:12px;color:#fbbf24;">⚠️ استخدم <strong>Google Chrome</strong> للتقييم الصوتي.</div>';
          return;
        }
        if (activeRecog) { try { activeRecog.abort(); } catch (e) {} activeRecog = null; }
        audio.pause(); stopCoach(); stopRoleplay();
        const recog = new SR(); recog.lang = "en-US"; recog.interimResults = false; recog.maxAlternatives = 3; activeRecog = recog;
        btnEl.classList.add("listening"); btnEl.textContent = "🎙️ انطق الجملة الآن...";
        recog.onresult = (e) => {
          const transcript = [...e.results[0]].map(x => x.transcript).join(" | ");
          const scored = scorePronunciation(targetText, transcript);
          const pct = scored.pct;
          let cls = "score-lo", msg = "حاول مرة تانية ببطء ووضوح";
          if (pct >= 80) { cls = "score-hi"; msg = "🔥 نطق أمريكي ممتاز!"; playSfx("win"); launchConfetti(); addXP(20, "🎯 دقة " + pct + "%"); }
          else if (pct >= 50) { cls = "score-mid"; msg = "👏 جيد جداً"; playSfx("correct"); addXP(10, "👍 دقة " + pct + "%"); }
          else { playSfx("wrong"); }
          const wordsHtml = scored.results.map(r => '<span class="' + (r.ok ? "w-ok" : "w-miss") + '">' + escHtml(r.word) + '</span>').join(" ");
          resultBoxEl.classList.add("show");
          resultBoxEl.innerHTML = '<div class="score-head"><span>' + msg + '</span><span class="score-badge ' + cls + '">' + pct + '% دقة</span></div><div class="score-words">' + wordsHtml + '</div><div class="heard-txt">Heard: "' + escHtml(transcript) + '"</div>';
        };
        recog.onerror = (ev) => {
          const map = { "not-allowed": "إذن الميكروفون مرفوض.", "no-speech": "لم يُسمع صوت واضح.", "audio-capture": "الميكروفون غير متاح.", "network": "مشكلة شبكة." };
          resultBoxEl.classList.add("show");
          resultBoxEl.innerHTML = '<div style="font-size:12px;color:#fca5a5;">' + escHtml(map[ev.error] || "لم يتم التقاط صوت واضح.") + '</div>';
        };
        recog.onend = () => { btnEl.classList.remove("listening"); btnEl.textContent = "🎤 قيّم نطقي AI"; activeRecog = null; };
        try { recog.start(); } catch (e) { btnEl.classList.remove("listening"); btnEl.textContent = "🎤 قيّم نطقي AI"; }
      });
    }

    function openTab(idx) {
      if (idx === 5 && !isVipUnlocked()) { openVipModal(); return; }
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      document.querySelector('.tab[data-tab="' + idx + '"]')?.classList.add("active");
      document.getElementById("tab" + idx)?.classList.add("active");
    }
    document.querySelectorAll(".tab").forEach(t => { t.onclick = () => openTab(parseInt(t.dataset.tab, 10)); });
    document.getElementById("toggleTrBtn").onclick = () => document.getElementById("transcriptBox").classList.toggle("hide-ar");
    document.getElementById("toggleEnBtn").onclick = () => document.getElementById("transcriptBox").classList.toggle("hide-en");

    function openVipModal(reasonText) {
      if (window.ALP_AUTH && window.ALP_AUTH.openUpgradeModal) {
        window.ALP_AUTH.openUpgradeModal(reasonText || ("افتح جميع دروس " + lvl.code + " والـ 160 درس وكل الأدوات بـ 100 ج.م مرة واحدة مدى الحياة."), () => {
          vipBadge.textContent = "👑 PRO";
          playSfx("win"); launchConfetti();
          addXP(100, "👑 تم تفعيل PRO");
          updateTrialHint();
          renderList();
        });
        return;
      }
      document.getElementById("vipErr").textContent = "";
      document.getElementById("vipCodeInput").value = "";
      vipModal.classList.add("open");
    }
    vipBadge.onclick = () => { if (!isVipUnlocked()) openVipModal(); };
    document.getElementById("vipCloseBtn").onclick = () => vipModal.classList.remove("open");
    document.getElementById("vipActivateBtn").onclick = () => {
      if (verifyCode(document.getElementById("vipCodeInput").value)) {
        localStorage.setItem("alp_vip_unlocked", "true"); vipModal.classList.remove("open"); vipBadge.textContent = "👑 PRO";
        playSfx("win"); addXP(100, "👑 تم تفعيل PRO"); updateTrialHint(); renderList();
      } else { playSfx("wrong"); document.getElementById("vipErr").textContent = "الكود غير صحيح."; }
    };

    function updateDailyUI() {
      const cnt = getDailyCount(), pct = Math.min(100, Math.round((cnt / 3) * 100));
      document.getElementById("dailyText").textContent = cnt + " / 3 دروس" + (cnt >= 3 ? " ✅" : "");
      document.getElementById("dailyBar").style.width = pct + "%";
    }

    function renderList() {
      const box = document.getElementById("unitsContainer"); box.innerHTML = "";
      const all = lessonsData.slice().sort((a, b) => a.n - b.n);
      document.getElementById("weakCount").textContent = getWeakWords().length;
      unitNames.forEach((uName, uIdx) => {
        const uLessons = all.filter(l => Math.floor((l.n - 1) / 5) === uIdx);
        if (!uLessons.length) return;
        const h = document.createElement("div"); h.className = "unit-header"; h.textContent = uName; box.appendChild(h);
        const list = document.createElement("div"); list.className = "lesson-list";
        const freeLimit = getFreeLimit(levelKey);
        const proNow = isVipUnlocked();
        uLessons.forEach(l => {
          const isDone = completed.includes(l.n);
          const isLocked = !proNow && l.n > freeLimit;
          const card = document.createElement("div");
          card.className = "lesson-card" + (isDone ? " done" : "") + (isLocked ? " locked-lesson" : "");
          if (isLocked) card.style.opacity = "0.82";
          card.onclick = () => {
            if (isLocked) {
              openVipModal("الدرس " + l.n + " في " + lvl.code + " متاح في باقة PRO — افتح الـ 160 درس + معمل اللهجة والقواعد والقراءة بـ 100 ج.م مرة واحدة مدى الحياة.");
              return;
            }
            openLesson(l.n);
          };
          const tagHtml = !proNow
            ? (isLocked
                ? '<span class="pro-pill" style="margin-right:6px;">🔒 PRO</span>'
                : '<span style="background:rgba(16,185,129,0.16);color:#6ee7b7;border:1px solid rgba(16,185,129,0.35);font-size:10px;padding:1px 6px;border-radius:99px;margin-right:6px;font-weight:800;">مجاني</span>')
            : "";
          card.innerHTML = '<div class="badge">' + (isLocked ? "🔒" : (isDone ? "✓" : l.n)) + '</div><div class="l-meta"><div class="l-ar">' + escHtml(l.ar) + tagHtml + '</div><div class="l-en">' + escHtml(l.en) + '</div></div><div class="l-arrow">' + (isLocked ? "👑" : "‹") + '</div>';
          list.appendChild(card);
        });
        box.appendChild(list);
      });
      const totalCount = all.length || 40, pct = totalCount ? Math.round((completed.length / totalCount) * 100) : 0;
      document.getElementById("progressText").innerHTML = '<span dir="ltr">' + completed.length + " / " + totalCount + "</span> درس (" + pct + "%)";
      document.getElementById("progressBar").style.width = pct + "%";
      updateDailyUI();
      document.getElementById("certBanner").classList.toggle("show", totalCount > 0 && completed.length >= totalCount);
    }

    function openLesson(num) {
      if (!isVipUnlocked() && num > getFreeLimit(levelKey)) {
        openVipModal("أنهيت الدروس المجانية في " + lvl.code + "! افتح باقي الـ 160 درس وكل الأدوات بـ 100 ج.م مرة واحدة مدى الحياة.");
        return;
      }
      const l = lessonsData.find(x => x.n === num); if (!l) return;
      currentNum = num; ladderStep = 0; ladderBtn.classList.remove("on");
      resetAB(); stopRecorderIfRunning(); wordBar.classList.remove("show");
      recPlayback.style.display = "none"; recStatus.textContent = "سجّل نفسك وأنت بتقرأ الحوار كامل واسمع صوتك";
      document.getElementById("listView").style.display = "none"; document.getElementById("lessonView").style.display = "block";
      document.getElementById("homeLink").style.display = "none"; document.getElementById("backToList").style.display = "inline-block";
      document.getElementById("topTitle").innerHTML = escHtml(lvl.code) + " • الدرس <span>" + l.n + "</span>";
      document.getElementById("roomAr").textContent = l.ar; document.getElementById("roomEn").textContent = l.en;

      const prefix = (cfg.audioPaths && cfg.audioPaths[levelKey]) || ("audio/" + levelKey + "/" + levelKey + "_");
      const primarySrc = prefix + pad(l.n) + ".mp3";
      const spacedSrc = (levelKey === "a2" && l.n === 7) ? primarySrc.replace(/_/g, " ") : "";

      delete audio.dataset.retriedSpace;
      audio.onerror = () => {
        if (spacedSrc && audio.dataset.retriedSpace !== "1") {
          audio.dataset.retriedSpace = "1";
          audio.src = spacedSrc;
          audio.load();
        }
      };
      audio.src = primarySrc;

      checkOfflineStatus(audio.src);
      scrubBar.value = 0; curTimeEl.textContent = "0:00"; durTimeEl.textContent = "0:00";

      const noteEl = document.getElementById("lessonNoteInput"), noteKey = "alp_note_" + levelKey + "_" + num;
      noteEl.value = localStorage.getItem(noteKey) || "";
      noteEl.oninput = () => localStorage.setItem(noteKey, noteEl.value);

      const trapsBox = document.getElementById("trapsBox"); trapsBox.innerHTML = "";
      (l.traps || []).forEach(t => {
        const card = document.createElement("div"); card.className = "trap-card"; const saved = isPhraseSaved(t.p);
        card.innerHTML = '<div class="trap-head"><div class="trap-phrase" style="margin-bottom:0;">' + escHtml(t.p) + '</div><div class="trap-actions"><button class="icon-mini-btn spk-btn">🔊 اسمع</button><button class="icon-mini-btn star-btn ' + (saved ? "saved" : "") + '">' + (saved ? "★ محفوظ" : "☆ حفظ") + '</button></div></div><div class="trap-tip">' + escHtml(t.t) + '</div>';
        card.querySelector(".spk-btn").onclick = () => speakUS(t.p);
        const starBtn = card.querySelector(".star-btn");
        starBtn.onclick = () => { const nowSaved = toggleSavePhrase(t.p, t.t, lvl.code); starBtn.classList.toggle("saved", nowSaved); starBtn.textContent = nowSaved ? "★ محفوظ" : "☆ حفظ"; };
        trapsBox.appendChild(card);
      });

      try {
        localStorage.setItem("alp_last_lesson", JSON.stringify({
          levelKey: levelKey,
          code: lvl.code,
          num: l.n,
          ar: l.ar,
          en: l.en,
          url: levelKey + ".html?lesson=" + l.n
        }));
      } catch (e) {}

      const trBox = document.getElementById("transcriptBox");
      const xrayTipBox = document.getElementById("xrayTipBox");
      const toggleXrayBtn = document.getElementById("toggleXrayBtn");
      trBox.classList.remove("hide-ar", "hide-en");
      if (xrayTipBox) xrayTipBox.classList.remove("show");

      function drawTranscript() {
        trBox.innerHTML = (l.lines || []).map((line, li) =>
          '<div class="line-card spk-' + escHtml(line[0]) + '" data-li="' + li + '">' +
            '<div class="line-en">' + (xrayEnabled ? renderSonicXray(line[1]) : wrapTappableWords(line[1])) + '</div>' +
            '<div class="line-ar">' + escHtml(line[2]) + '</div>' +
          '</div>'
        ).join("");
        trBox.querySelectorAll(".line-en").forEach(el => {
          el.onclick = (e) => {
            if (trBox.classList.contains("hide-en") && !el.classList.contains("revealed")) { el.classList.add("revealed"); return; }
            if (e.target.classList.contains("xray-w")) {
              const r = XRAY_RULES[parseInt(e.target.dataset.xi, 10)];
              const m = e.target.dataset.xm || e.target.textContent;
              if (r && xrayTipBox) {
                xrayTipBox.innerHTML = '<strong>🔬 أشعة X:</strong> <span dir="ltr" style="color:#fff;font-family:Plus Jakarta Sans,sans-serif;">' + escHtml(m) + '</span> ⬅ <span dir="ltr" style="color:#38bdf8;font-weight:900;font-family:Plus Jakarta Sans,sans-serif;">' + escHtml(r.street) + '</span><br>' + escHtml(r.note);
                xrayTipBox.classList.add("show");
              }
              speakUS(m, 0.78);
              return;
            }
            if (e.target.classList.contains("tap-w")) showWordBar(e.target.dataset.w);
          };
        });
      }
      drawTranscript();
      if (toggleXrayBtn) {
        toggleXrayBtn.textContent = xrayEnabled ? "🔬 أشعة X: مفعّلة" : "🔬 أشعة X: متوقفة";
        toggleXrayBtn.onclick = () => {
          xrayEnabled = !xrayEnabled;
          toggleXrayBtn.textContent = xrayEnabled ? "🔬 أشعة X: مفعّلة" : "🔬 أشعة X: متوقفة";
          if (!xrayEnabled && xrayTipBox) xrayTipBox.classList.remove("show");
          drawTranscript();
        };
      }

      updateTrialHint();
      const shadowBox = document.getElementById("shadowBox"); shadowBox.innerHTML = "";
      (l.shadow || []).forEach((s, i) => {
        const card = document.createElement("div"); card.className = "shadow-card"; const saved = isPhraseSaved(s);
        card.innerHTML = '<div class="shadow-top"><div class="shadow-num">' + (i + 1) + '</div><div class="shadow-en">' + escHtml(s) + '</div></div><div class="shadow-actions"><button class="icon-mini-btn ai-btn" style="border-color:var(--accent);color:var(--accent);">🎤 قيّم نطقي AI</button><button class="icon-mini-btn spk-btn">🔊 اسمع</button><button class="icon-mini-btn star-btn ' + (saved ? "saved" : "") + '">' + (saved ? "★ محفوظ" : "☆ حفظ") + '</button></div><div class="score-box"></div>';
        const aiBtn = card.querySelector(".ai-btn"), scoreBox = card.querySelector(".score-box");
        aiBtn.onclick = () => runPronunciationCheck(s, aiBtn, scoreBox);
        card.querySelector(".spk-btn").onclick = () => speakUS(s);
        const starBtn = card.querySelector(".star-btn");
        starBtn.onclick = () => { const nowSaved = toggleSavePhrase(s, "جملة ترديد من درس: " + l.ar, lvl.code); starBtn.classList.toggle("saved", nowSaved); starBtn.textContent = nowSaved ? "★ محفوظ" : "☆ حفظ"; };
        shadowBox.appendChild(card);
      });

      const dictBox = document.getElementById("dictationBox"); dictBox.innerHTML = "";
      const dictSentences = (l.shadow && l.shadow.length) ? l.shadow.slice(0, 3) : (l.lines || []).slice(0, 3).map(x => x[1]);
      dictSentences.forEach((sent, idx) => {
        const card = document.createElement("div"); card.className = "dict-card";
        card.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:13px;">جملة الإملاء #' + (idx + 1) + '</strong><div style="display:flex;gap:6px;"><button class="icon-mini-btn d-play">🔊 اسمع</button><button class="icon-mini-btn d-slow">🐢 بطيء</button></div></div><input type="text" class="dict-input" placeholder="اكتب الجملة بالإنجليزي هنا..." autocomplete="off" /><button class="icon-mini-btn d-check" style="margin-top:8px;border-color:var(--accent);color:var(--accent);">✓ صحّح إجابتي</button><div class="score-box"></div>';
        card.querySelector(".d-play").onclick = () => speakUS(sent, 0.92);
        card.querySelector(".d-slow").onclick = () => speakUS(sent, 0.72);
        const inp = card.querySelector(".dict-input"), resBox = card.querySelector(".score-box");
        card.querySelector(".d-check").onclick = () => {
          const scored = scorePronunciation(sent, inp.value);
          const cls = scored.pct >= 80 ? "score-hi" : (scored.pct >= 50 ? "score-mid" : "score-lo");
          if (scored.pct >= 80) { playSfx("win"); addXP(20, "✍️ إملاء ممتاز!"); } else if (scored.pct >= 50) { playSfx("correct"); addXP(10, "👍 إملاء جيد"); } else playSfx("wrong");
          resBox.classList.add("show");
          resBox.innerHTML = '<div class="score-head"><span>النتيجة:</span><span class="score-badge ' + cls + '">' + scored.pct + '%</span></div><div class="score-words">' + scored.results.map(r => '<span class="' + (r.ok ? "w-ok" : "w-miss") + '">' + escHtml(r.word) + '</span>').join(" ") + '</div>';
        };
        dictBox.appendChild(card);
      });

      document.getElementById("quizBox").innerHTML = (l.quiz || []).map((q, qi) => '<div class="quiz-q" id="qq-' + qi + '"><p>' + (qi + 1) + '. ' + escHtml(q.q) + '</p>' + q.o.map((opt, oi) => '<button class="opt-btn" data-qi="' + qi + '" data-oi="' + oi + '" data-a="' + q.a + '">' + escHtml(opt) + '</button>').join("") + '<div class="quiz-exp" id="qexp-' + qi + '">💡 ' + escHtml(q.e) + '</div></div>').join("");
      document.querySelectorAll("#quizBox .opt-btn").forEach(btn => {
        btn.onclick = () => {
          const qi = parseInt(btn.dataset.qi, 10), oi = parseInt(btn.dataset.oi, 10), correct = parseInt(btn.dataset.a, 10);
          const parent = document.getElementById("qq-" + qi), btns = parent.querySelectorAll(".opt-btn");
          btns.forEach(b => b.disabled = true);
          if (oi === correct) { btn.classList.add("correct"); playSfx("correct"); addXP(10, "✅ إجابة صحيحة"); }
          else { btn.classList.add("wrong"); btns[correct].classList.add("correct"); playSfx("wrong"); }
          document.getElementById("qexp-" + qi).style.display = "block";
        };
      });

      document.getElementById("prevLessonBtn").style.visibility = num > 1 ? "visible" : "hidden";
      document.getElementById("nextLessonBtn").style.visibility = num < lessonsData.length ? "visible" : "hidden";

      const doneBtn = document.getElementById("doneBtn");
      function syncDoneBtn() {
        const isDone = completed.includes(currentNum);
        doneBtn.classList.toggle("is-done", isDone);
        doneBtn.textContent = isDone ? "✓ مكتمل" : "✓ تم الإنجاز";
      }
      syncDoneBtn();

      doneBtn.onclick = () => {
        const idx = completed.indexOf(currentNum);
        if (idx === -1) {
          completed.push(currentNum);
          localStorage.setItem(lvl.storageKey, JSON.stringify(completed));
          incDailyCount();
          playSfx("win"); launchConfetti();
          addXP(50, "✓ إتمام الدرس " + currentNum);
        } else {
          completed.splice(idx, 1);
          localStorage.setItem(lvl.storageKey, JSON.stringify(completed));
        }
        syncDoneBtn();
        renderList();
      };

      openTab(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.getElementById("prevLessonBtn").onclick = () => {
      if (currentNum > 1) openLesson(currentNum - 1);
    };
    document.getElementById("nextLessonBtn").onclick = () => {
      if (currentNum < lessonsData.length) openLesson(currentNum + 1);
    };
    document.getElementById("backToList").onclick = () => {
      audio.pause();
      stopRecorderIfRunning();
      wordBar.classList.remove("show");
      document.getElementById("lessonView").style.display = "none";
      document.getElementById("listView").style.display = "block";
      document.getElementById("backToList").style.display = "none";
      document.getElementById("homeLink").style.display = "inline-block";
      document.getElementById("topTitle").innerHTML = escHtml(lvl.name) + " <span>" + escHtml(lvl.code) + "</span>";
      renderList();
    };

    renderList();
    try {
      const params = new URLSearchParams(location.search);
      const qLesson = parseInt(params.get("lesson") || "0", 10);
      if (qLesson > 0) openLesson(qLesson);
    } catch (e) {}
  };
})();

/* === ALP_V50_METRO_MODE === */
(function () {
  function initMetroMode() {
    var audio = document.querySelector("audio");
    if (!audio || document.getElementById("alpMetroFab")) return;

    var repeatTarget = 1;
    var repeatCount = 0;
    var metroActive = false;

    var css =
      '#alpMetroFab { position: fixed; left: 14px; bottom: 84px; z-index: 950; padding: 9px 14px; border-radius: 999px; border: 1px solid rgba(212,175,55,0.45); background: rgba(12,17,29,0.92); color: #f6df96; font-family: "Cairo", system-ui, sans-serif; font-size: 12px; font-weight: 900; box-shadow: 0 10px 26px rgba(0,0,0,0.45); cursor: pointer; backdrop-filter: blur(12px); }\n' +
      'html[data-theme="light"] #alpMetroFab { background: rgba(255,255,255,0.95); color: #8a6209; border-color: rgba(184,134,11,0.4); }\n' +
      '#alpMetroOverlay { position: fixed; inset: 0; z-index: 100050; background: radial-gradient(circle at top, #131c31 0%, #050811 70%); color: #f8fafc; display: none; flex-direction: column; justify-content: space-between; padding: 20px 18px 28px; font-family: "Cairo", system-ui, sans-serif; direction: rtl; }\n' +
      '#alpMetroOverlay.open { display: flex; }\n' +
      '.mo-top { display: flex; justify-content: space-between; align-items: center; }\n' +
      '.mo-badge { font-size: 12px; font-weight: 900; color: #f6df96; background: rgba(212,175,55,0.16); padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(212,175,55,0.35); }\n' +
      '.mo-close { padding: 8px 14px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.08); color: #fff; font-family: inherit; font-weight: 800; cursor: pointer; }\n' +
      '.mo-center { text-align: center; padding: 12px 6px; }\n' +
      '.mo-lesson { font-size: 16px; font-weight: 900; color: #94a3b8; margin-bottom: 14px; }\n' +
      '.mo-line { font-family: "Plus Jakarta Sans", system-ui, sans-serif; direction: ltr; font-size: 22px; font-weight: 800; line-height: 1.5; color: #ffffff; min-height: 96px; display: flex; align-items: center; justify-content: center; padding: 16px; border-radius: 20px; background: rgba(255,255,255,0.05); border: 1px solid rgba(212,175,55,0.28); }\n' +
      '.mo-big-ctrls { display: flex; align-items: center; justify-content: center; gap: 18px; margin: 18px 0 14px; }\n' +
      '.mo-cbtn { width: 62px; height: 62px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.08); color: #fff; font-size: 22px; cursor: pointer; }\n' +
      '.mo-cbtn.play { width: 82px; height: 82px; font-size: 30px; background: linear-gradient(135deg, #e5c158, #b48619); color: #090d16; border: none; box-shadow: 0 12px 30px rgba(212,175,55,0.4); }\n' +
      '.mo-pills { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }\n' +
      '.mo-pill { padding: 9px 14px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.07); color: #e2e8f0; font-family: inherit; font-size: 12.5px; font-weight: 800; cursor: pointer; }\n';
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var fab = document.createElement("button");
    fab.id = "alpMetroFab";
    fab.type = "button";
    fab.textContent = "🚗 وضع المواصلات";
    document.body.appendChild(fab);

    var ov = document.createElement("div");
    ov.id = "alpMetroOverlay";
    ov.innerHTML =
      '<div class="mo-top">' +
        '<span class="mo-badge">🚗 وضع المواصلات والاستماع التلقائي</span>' +
        '<button type="button" class="mo-close" id="moClose">✕ خروج</button>' +
      '</div>' +
      '<div class="mo-center">' +
        '<div class="mo-lesson" id="moLessonTitle">جاري التشغيل...</div>' +
        '<div class="mo-line" id="moLiveLine">اضغط تشغيل للاستماع بدون لمس الشاشة</div>' +
      '</div>' +
      '<div>' +
        '<div class="mo-big-ctrls">' +
          '<button type="button" class="mo-cbtn" id="moPrev">⏮</button>' +
          '<button type="button" class="mo-cbtn play" id="moPlay">▶</button>' +
          '<button type="button" class="mo-cbtn" id="moNext">⏭</button>' +
        '</div>' +
        '<div class="mo-pills">' +
          '<button type="button" class="mo-pill" id="moRepBtn">🔁 تكرار الدرس: 1x</button>' +
          '<button type="button" class="mo-pill" id="moSpdBtn">⚡ السرعة: 1.0x</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);

    var moPlay = document.getElementById("moPlay");
    var moLessonTitle = document.getElementById("moLessonTitle");
    var moLiveLine = document.getElementById("moLiveLine");
    var moRepBtn = document.getElementById("moRepBtn");
    var moSpdBtn = document.getElementById("moSpdBtn");

    function updateMediaSession() {
      if (!("mediaSession" in navigator)) return;
      var titleEl = document.getElementById("lessonTitle") || document.querySelector("h1, h2");
      var title = titleEl ? titleEl.textContent.trim() : document.title;
      moLessonTitle.textContent = title;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: title,
          artist: "أكاديمية الاستماع الأمريكي PRO",
          album: "American Listening Studio"
        });
        navigator.mediaSession.setActionHandler("play", function () { audio.play().catch(function () {}); });
        navigator.mediaSession.setActionHandler("pause", function () { audio.pause(); });
        navigator.mediaSession.setActionHandler("previoustrack", function () {
          var prev = document.getElementById("prevLessonBtn") || document.querySelector("[data-prev]");
          if (prev) prev.click();
        });
        navigator.mediaSession.setActionHandler("nexttrack", function () {
          var next = document.getElementById("nextLessonBtn") || document.querySelector("[data-next]");
          if (next) next.click();
        });
      } catch (e) {}
    }

    function syncLine() {
      if (!metroActive) return;
      var active = document.querySelector(".line.active, .transcript-line.active, .kar-active");
      if (active && active.textContent.trim()) {
        moLiveLine.textContent = active.textContent.trim();
      }
      var titleEl = document.getElementById("lessonTitle");
      if (titleEl) moLessonTitle.textContent = titleEl.textContent.trim();
    }

    fab.onclick = function () {
      metroActive = true;
      ov.classList.add("open");
      updateMediaSession();
      syncLine();
      moPlay.textContent = audio.paused ? "▶" : "⏸";
    };
    document.getElementById("moClose").onclick = function () {
      metroActive = false;
      ov.classList.remove("open");
    };
    moPlay.onclick = function () {
      if (audio.paused) audio.play().catch(function () {});
      else audio.pause();
    };
    document.getElementById("moPrev").onclick = function () {
      audio.currentTime = Math.max(0, audio.currentTime - 5);
    };
    document.getElementById("moNext").onclick = function () {
      var nextBtn = document.getElementById("nextLessonBtn");
      if (nextBtn) { nextBtn.click(); setTimeout(function () { audio.play().catch(function () {}); updateMediaSession(); }, 350); }
      else { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5); }
    };
    moRepBtn.onclick = function () {
      repeatTarget = repeatTarget === 1 ? 2 : (repeatTarget === 2 ? 3 : 1);
      repeatCount = 0;
      moRepBtn.textContent = "🔁 تكرار الدرس: " + repeatTarget + "x";
    };
    var speeds = [0.8, 1.0, 1.15];
    var spdIdx = 1;
    moSpdBtn.onclick = function () {
      spdIdx = (spdIdx + 1) % speeds.length;
      audio.playbackRate = speeds[spdIdx];
      moSpdBtn.textContent = "⚡ السرعة: " + speeds[spdIdx] + "x";
    };

    audio.addEventListener("play", function () {
      moPlay.textContent = "⏸";
      updateMediaSession();
    });
    audio.addEventListener("pause", function () {
      moPlay.textContent = "▶";
    });
    audio.addEventListener("timeupdate", syncLine);
    audio.addEventListener("ended", function () {
      if (repeatTarget > 1 && repeatCount < repeatTarget - 1) {
        repeatCount++;
        audio.currentTime = 0;
        audio.play().catch(function () {});
        return;
      }
      repeatCount = 0;
      if (metroActive) {
        var nextBtn = document.getElementById("nextLessonBtn");
        if (nextBtn) {
          setTimeout(function () {
            nextBtn.click();
            setTimeout(function () { audio.play().catch(function () {}); updateMediaSession(); }, 400);
          }, 900);
        }
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMetroMode);
  else initMetroMode();
})();
