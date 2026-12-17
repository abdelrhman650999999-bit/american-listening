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

  function injectProStyles() {
    if (document.getElementById("alp-pro-styles")) return;
    const st = document.createElement("style");
    st.id = "alp-pro-styles";
    st.textContent = [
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
      ".weak-item{display:flex;justify-content:space-between;align-items:center;background:rgba(30,41,59,0.7);border:1px solid rgba(239,68,68,0.3);border-radius:11px;padding:9px 12px;margin-bottom:8px}"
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
      if (type === "correct") {
        tone(587.33, 0, 0.12, "triangle", 0.13);
        tone(880, 0.09, 0.22, "triangle", 0.14);
      } else if (type === "wrong") {
        tone(220, 0, 0.16, "sawtooth", 0.07);
        tone(185, 0.12, 0.18, "sawtooth", 0.07);
      } else if (type === "win") {
        tone(523.25, 0, 0.12, "triangle", 0.13);
        tone(659.25, 0.1, 0.12, "triangle", 0.13);
        tone(783.99, 0.2, 0.14, "triangle", 0.14);
        tone(1046.5, 0.31, 0.3, "triangle", 0.15);
      } else if (type === "star") {
        tone(740, 0, 0.1, "sine", 0.1);
        tone(987.77, 0.07, 0.15, "sine", 0.1);
      }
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
    return (str || "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9\s]/g, " ").trim().split(/\s+/).filter(Boolean);
  }

  function editDist(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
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
      if (!list.some(x => x.toLowerCase() === w.toLowerCase())) {
        list.unshift(w);
      }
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
        if (sw === norm || (norm.length >= 4 && editDist(norm, sw) <= 1)) {
          foundIdx = i;
          break;
        }
      }
      if (foundIdx !== -1) {
        used.add(foundIdx);
        matched++;
        return { word: tok, ok: true };
      }
      missed.push(tok);
      return { word: tok, ok: false };
    });
    if (missed.length) addWeakWords(missed);
    const pct = origTokens.length ? Math.round((matched / origTokens.length) * 100) : 0;
    return { pct: pct, results: results };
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
    if (exists) {
      list = list.filter(x => (x.en || "").toLowerCase() !== (en || "").toLowerCase());
    } else {
      list.unshift({ en: en, tip: tip || "جملة ترديد من الدرس", level: levelCode, savedAt: Date.now() });
      playSfx("star");
    }
    localStorage.setItem("alp_saved_phrases", JSON.stringify(list));
    return !exists;
  }

  function verifyCode(rawCode) {
    const cfg = getConfig();
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) return false;
    const list = (cfg.validCodes || []).map(c => c.trim().toUpperCase());
    if (list.includes(code)) return true;
    const match = code.match(/^PRO-([A-Z0-9]{4})-(\d{2})$/);
    if (match) {
      const body = match[1];
      const check = parseInt(match[2], 10);
      const salt = "ALP_2026_KING";
      let sum = 0;
      for (let i = 0; i < body.length; i++) sum += body.charCodeAt(i) * (i + 7);
      for (let i = 0; i < salt.length; i++) sum += salt.charCodeAt(i) * (i + 3);
      return (sum % 97) === check;
    }
    return false;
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
      localStorage.setItem("alp_daily_date", today);
      localStorage.setItem("alp_daily_cnt", "0");
      return 0;
    }
    return parseInt(localStorage.getItem("alp_daily_cnt") || "0", 10);
  }

  function incDailyCount() {
    const c = getDailyCount() + 1;
    localStorage.setItem("alp_daily_cnt", String(c));
    return c;
  }

  function getXP() { return parseInt(localStorage.getItem("alp_xp") || "0", 10); }

  function showToast(msg) {
    const t = document.getElementById("xpToast");
    if (!t) return;
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.style.display = "none"; }, 2600);
  }

  function addXP(points, label) {
    const total = getXP() + points;
    localStorage.setItem("alp_xp", String(total));
    const el = document.getElementById("xpPill");
    if (el) el.textContent = "⚡ " + total + " XP";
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

  window.initStudioLevel = function (levelKey, lessonsData, unitNames) {
    injectProStyles();
    const cfg = getConfig();
    const lvl = (cfg.levels && cfg.levels[levelKey]) || {
      code: levelKey.toUpperCase(),
      name: "المستوى",
      accent: "#38bdf8",
      accent2: "#0284c7",
      storageKey: levelKey + "_done_v1"
    };

    const root = document.documentElement;
    root.style.setProperty("--accent", lvl.accent);
    root.style.setProperty("--accent-2", lvl.accent2);
    root.style.setProperty("--accent-glow", hexToRgba(lvl.accent, 0.24));
    document.title = lvl.name + " " + lvl.code + " | " + (cfg.brandName || "أكاديمية الاستماع الأمريكي");

    let completed = [];
    try { completed = JSON.parse(localStorage.getItem(lvl.storageKey) || "[]"); }
    catch (e) { completed = []; }

    const streak = updateStreak();
    let currentNum = 1;
    let loopA = null, loopB = null;
    let mediaRecorder = null, recChunks = [], recUrl = null;
    let activeRecog = null;
    let autoPlayMode = false;
    let sleepTimerId = null, sleepMins = 0;
    let coachRunning = false, coachTimer = null;
    let ladderStep = 0;
    let rpActive = false, rpIdx = 0;

    const waText = encodeURIComponent(cfg.supportMessage || "أهلاً، عايز كود تفعيل ميزات PRO بعرض الـ 99 جنيه");
    const waUrl = "https://wa.me/" + (cfg.whatsappNumber || "201098872363") + "?text=" + waText;

    const waveBarsHtml = Array.from({ length: 24 }, (_, i) => {
      const delay = ((i % 7) * 0.11).toFixed(2);
      const dur = (0.55 + (i % 5) * 0.12).toFixed(2);
      return '<span class="wave-bar" style="animation-delay:' + delay + 's;animation-duration:' + dur + 's"></span>';
    }).join("");

    const isMuted = localStorage.getItem("alp_muted") === "true";

    document.body.innerHTML = [
      '<div class="topbar">',
        '<div class="brand-wrap"><h1 id="topTitle">' + escHtml(lvl.name) + ' <span>' + escHtml(lvl.code) + '</span></h1></div>',
        '<div class="gamify-pills">',
          '<span class="g-pill" title="أيام الالتزام">🔥 ' + streak + '</span>',
          '<span class="g-pill" id="xpPill" title="نقاط الخبرة">⚡ ' + getXP() + ' XP</span>',
          '<span class="g-pill sfx-btn" id="sfxToggle" title="تشغيل/كتم المؤثرات">' + (isMuted ? "🔇" : "🔊") + '</span>',
          '<span class="g-pill vip" id="vipBadge">' + (isVipUnlocked() ? "👑 PRO" : "🔓 ترقية PRO") + '</span>',
        '</div>',
        '<a href="index.html" id="homeLink" class="nav-btn">⬅ الرئيسية</a>',
        '<button id="backToList" class="nav-btn" style="display:none;">⬅ الدروس</button>',
      '</div>',
      '<div id="listView" class="container">',
        '<div class="progress-card">',
          '<div class="progress-row">',
            '<span>إنجازك في مستوى ' + escHtml(lvl.code) + ' (كل الدروس مجانية)</span>',
            '<strong id="progressText">0 / 40 درس</strong>',
          '</div>',
          '<div class="bar-bg"><div class="bar-fill" id="progressBar"></div></div>',
          '<div class="daily-box">',
            '<div class="daily-row"><span>🎯 هدف النهاردة (3 دروس)</span><strong id="dailyText">0 / 3</strong></div>',
            '<div class="daily-bar-bg"><div class="daily-bar-fill" id="dailyBar"></div></div>',
          '</div>',
          '<div class="quick-tools-grid">',
            '<button class="q-tool-btn" id="openFlashcardsBtn">🃏 فلاش كاردز <span class="pro-pill">PRO</span></button>',
            '<button class="q-tool-btn" id="openWeakBtn">🎯 بنك أخطائي (<span id="weakCount">0</span>) <span class="pro-pill">PRO</span></button>',
            '<button class="q-tool-btn" id="shareCardBtn" style="grid-column:1/-1;">📸 تحميل بطاقة إنجازي للمشاركة ستوري</button>',
          '</div>',
          '<div class="cert-banner" id="certBanner">',
            '<span style="font-size:13px;font-weight:700;">🏆 أتممت مستوى ' + escHtml(lvl.code) + ' بنجاح! شهادتك جاهزة.</span>',
            '<button id="certBtn" class="cert-btn">استخراج الشهادة 👑</button>',
          '</div>',
        '</div>',
        '<div id="unitsContainer"></div>',
      '</div>',
      '<div id="lessonView" class="container">',
        '<div class="studio-player">',
          '<div class="room-title-ar" id="roomAr"></div>',
          '<div class="room-title-en" id="roomEn"></div>',
          '<div class="wave-box" id="waveBox">' + waveBarsHtml + '</div>',
          '<audio id="audioPlayer" preload="metadata"></audio>',
          '<div class="scrub-wrap">',
            '<span class="time-lbl" id="curTime">0:00</span>',
            '<input type="range" id="scrubBar" class="scrub-bar" min="0" max="100" value="0" step="0.1" />',
            '<span class="time-lbl" id="durTime">0:00</span>',
          '</div>',
          '<div class="player-main-btns">',
            '<button class="skip-btn" id="skipBack">⏪ 10ث</button>',
            '<button class="play-fab" id="playFab" aria-label="تشغيل">▶</button>',
            '<button class="skip-btn" id="skipFwd">10ث ⏩</button>',
          '</div>',
          '<div class="audio-tools-row">',
            '<div class="tool-group">',
              '<button class="ctrl-btn spd" data-rate="0.75">0.75x</button>',
              '<button class="ctrl-btn spd active" data-rate="1">1x</button>',
              '<button class="ctrl-btn spd" data-rate="1.25">1.25x</button>',
              '<button class="ctrl-btn" id="ladderBtn">🪜 سُلّم 👑</button>',
              '<button class="ctrl-btn" id="offlineBtn">📥 بدون نت 👑</button>',
              '<button class="ctrl-btn" id="abLoopBtn">🔁 A-B 👑</button>',
              '<button class="ctrl-btn" id="autoPlayBtn">🚗 مواصلات 👑</button>',
              '<button class="ctrl-btn" id="sleepBtn">🌙 نوم 👑</button>',
            '</div>',
            '<button class="done-btn" id="doneBtn">✓ تم الإنجاز</button>',
          '</div>',
        '</div>',
        '<div class="tabs" id="tabsBar">',
          '<button class="tab active" data-tab="0">1️⃣ الاستماع</button>',
          '<button class="tab" data-tab="1">2️⃣ فخاخ النطق</button>',
          '<button class="tab" data-tab="2">3️⃣ النص والترجمة</button>',
          '<button class="tab" data-tab="3">4️⃣ ترديد ومحادثة AI</button>',
          '<button class="tab" data-tab="4">5️⃣ الاختبار</button>',
          '<button class="tab" data-tab="5">6️⃣ اسمع واكتب 👑</button>',
        '</div>',
        '<div class="panel active" id="tab0">',
          '<h3>🎧 الخطوة 1: الاستماع الأعمى</h3>',
          '<p class="hint">اسمع الحوار بالسرعة الأمريكية الطبيعية أولاً بدون فتح النص. تقدر تصدّر ملخص الدرس كامل PDF أو تكتب ملاحظاتك الخاصة تحت:</p>',
          '<div style="margin-bottom:12px;"><button class="q-tool-btn" id="exportPdfBtn" style="width:100%;">📄 تصدير ملخص الدرس PDF للطباعة والمراجعة <span class="pro-pill">PRO</span></button></div>',
          '<div class="trap-card" style="border-right-color: var(--accent);"><div class="trap-tip"><strong>مراحل ملف الاستوديو (5 دقائق):</strong><br>1. الحوار بالسرعة الأمريكية الطبيعية.<br>2. تفكيك واضح للتعبيرات والربط الصوتي.<br>3. ترديد جملة بجملة مع وقفات صمت حقيقية.<br>4. تثبيت أهم 3 تعبيرات أمريكية في الدرس.<br>5. التحدي النهائي بالسرعة الكاملة.</div></div>',
          '<div class="notes-box"><div style="font-size:13px;font-weight:800;">📝 دفتر ملاحظاتي لهذا الدرس (يتحفظ تلقائياً)</div><textarea id="lessonNoteInput" placeholder="اكتب هنا أي كلمة جديدة أو ملاحظة سمعتها في الدرس..."></textarea></div>',
        '</div>',
        '<div class="panel" id="tab1"><h3>🎯 الخطوة 2: فخاخ النطق والتعبيرات</h3><p class="hint">اسمع نطق كل تعبير منفرداً (🔊) أو احفظه بالنجوم (⭐) لمراجعته في الفلاش كاردز:</p><div id="trapsBox"></div></div>',
        '<div class="panel" id="tab2"><h3>📜 الخطوة 3: النص الكامل والترجمة</h3><p class="hint">💡 اضغط على أي كلمة إنجليزية عشان تسمع نطقها فوراً أو تترجمها!</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;"><button class="toggle-tr" id="toggleTrBtn" style="flex:1;margin:0;">إخفاء/إظهار العربي</button><button class="toggle-tr" id="toggleEnBtn" style="flex:1;margin:0;">إخفاء/إظهار الإنجليزي</button></div><div id="transcriptBox"></div></div>',
        '<div class="panel" id="tab3">',
          '<h3>🗣️ الخطوة 4: المحادثة التفاعلية وتقييم النطق AI</h3>',
          '<div class="rp-box"><div style="font-size:14px;font-weight:900;color:#d8b4fe;margin-bottom:4px;">🎭 وضع المحادثة التفاعلية (Roleplay AI)</div><div style="font-size:12px;color:#cbd5e1;margin-bottom:10px;">التطبيق هيتكلم دور في الحوار، وأنت هترد عليه بصوتك في الدور التاني!</div><button class="q-tool-btn" id="rpStartBtn" style="width:100%;border-color:#a855f7;color:#fff;">🎙️ ابدأ المحادثة التفاعلية مع AI</button><div class="rp-stage" id="rpStage"><div id="rpLog"></div><div id="rpActionRow" style="display:flex;gap:8px;margin-top:8px;"></div></div></div>',
          '<div class="coach-bar"><button class="q-tool-btn" id="coachBtn" style="border-color:var(--accent);color:#fff;">🤖 جلسة الترديد الآلي (بدون لمس الموبايل) <span class="pro-pill">PRO</span></button><div class="coach-status" id="coachStatus"></div></div>',
          '<p class="hint" id="aiTrialHint">اضغط <strong>🎤 قيّم نطقي AI</strong> جنب أي جملة لتحصل على نسبة دقة فورية:</p>',
          '<div id="shadowBox"></div>',
          '<div class="recorder-box" style="margin-top:14px;"><div class="rec-title">🎙️ مسجّل المقارنة الحرة</div><div class="rec-sub" id="recStatus">سجّل نفسك وأنت بتقرأ الحوار كامل واسمع صوتك</div><div class="rec-controls"><button class="rec-btn" id="recBtn">● ابدأ التسجيل</button></div><div class="rec-playback" id="recPlayback"><audio id="recAudio" controls></audio></div></div>',
        '</div>',
        '<div class="panel" id="tab4"><h3>📝 الخطوة 5: اختبار الفهم السريع</h3><div id="quizBox"></div></div>',
        '<div class="panel" id="tab5"><h3>✍️ الخطوة 6: تحدي «اسمع واكتب» (Dictation) <span class="pro-pill">PRO</span></h3><p class="hint">اسمع الجملة واكتب اللي سمعته بالإنجليزي عشان تختبر دقة سمعك حرف بحرف:</p><div id="dictationBox"></div></div>',
        '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;"><button class="nav-btn" id="prevLessonBtn" style="flex:1;padding:11px;">➡ الدرس السابق</button><button class="nav-btn" id="nextLessonBtn" style="flex:1;padding:11px;border-color:var(--accent);color:var(--accent);">الدرس التالي ⬅</button></div>',
      '</div>',
      '<div class="word-bar" id="wordBar"><span class="word-bar-txt" id="wordBarTxt"></span><button class="icon-mini-btn" id="wordBarSpk">🔊 بطيء</button><a class="icon-mini-btn" id="wordBarTr" target="_blank" style="text-decoration:none;">🌐 ترجمة</a><button class="icon-mini-btn" id="wordBarClose">✕</button></div>',
      '<div class="modal-backdrop" id="fcModal"><div class="fc-modal"><div style="display:flex;justify-content:space-between;align-items:center;"><h3 style="margin:0;">🃏 مراجعة الفلاش كاردز</h3><span id="fcCounter" style="font-size:12px;color:#94a3b8;font-weight:700;"></span></div><div class="fc-card" id="fcCard"><div class="fc-front" id="fcFront"></div><div class="fc-back" id="fcBack"></div><div style="font-size:11px;color:#64748b;margin-top:14px;">(اضغط على البطاقة لقلبها)</div></div><div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px;"><button class="icon-mini-btn" id="fcPrev">➡ السابق</button><button class="icon-mini-btn" id="fcSpk">🔊 نطق</button><button class="icon-mini-btn" id="fcNext">التالي ⬅</button></div><button class="vip-close-btn" id="fcCloseBtn" style="width:100%;">إغلاق</button></div></div>',
      '<div class="modal-backdrop" id="weakModal"><div class="fc-modal"><h3 style="margin:0 0 6px;">🎯 بنك أخطائي الذكي</h3><p style="font-size:12px;color:#94a3b8;margin-bottom:12px;">الكلمات اللي غلطت في نطقها أو إملائها — اسمع نطقها الصح واضغط ✓ لما تتقنها:</p><div id="weakListBox" style="text-align:right;max-height:50vh;overflow-y:auto;"></div><button class="vip-close-btn" id="weakCloseBtn" style="width:100%;margin-top:10px;">إغلاق</button></div></div>',
      '<div class="modal-backdrop" id="vipModal"><div class="vip-modal"><div class="vip-icon">👑</div><h2>تفعيل ميزات PRO الذكية</h2><div class="price-box"><div><span class="price-old">200 ج.م</span><span class="price-main">99 ج.م فقط</span></div><div class="price-sub">دفعة واحدة مدى الحياة — بدون أي اشتراك شهري (فودافون كاش / إنستاباي)</div></div><p style="font-size:12.5px;">بتفتحلك: <strong>المحادثة التفاعلية AI، تقييم النطق بلا حدود، حفظ الدروس بدون نت، سُلّم السرعة، بنك أخطائك، تحدي الإملاء، المدرّب الآلي، الفلاش كاردز، تصدير PDF، والشهادات الرسمية</strong>.</p><input type="text" id="vipCodeInput" class="code-input" placeholder="PRO-XXXX-XX" autocomplete="off" /><div class="vip-err" id="vipErr"></div><button class="vip-activate-btn" id="vipActivateBtn">🔓 تفعيل الكود الآن</button><a href="' + waUrl + '" target="_blank" class="vip-wa-btn">💬 اطلب كود PRO الآن عبر واتساب (99 ج.م)</a><button class="vip-close-btn" id="vipCloseBtn">إغلاق والمتابعة مجاناً</button></div></div>',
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

    function requirePro(cb) {
      if (isVipUnlocked()) cb();
      else openVipModal();
    }

    function requireProOrTrial(cb) {
      if (isVipUnlocked()) { cb(); return; }
      const rem = getRemainingTrials();
      if (rem > 0) {
        consumeTrial();
        const left = getRemainingTrials();
        showToast(left > 0 ? ("🎁 تجربة مجانية! تبقى لك " + left + " محاولات AI") : "🎁 دي آخر تجربة مجانية للـ AI!");
        updateTrialHint();
        cb();
      } else {
        showToast("🔒 خلصت محاولاتك المجانية الـ 3 — فعّل PRO بـ 99 ج.م مدى الحياة!");
        openVipModal();
      }
    }

    function updateTrialHint() {
      const el = document.getElementById("aiTrialHint");
      if (!el) return;
      if (isVipUnlocked()) {
        el.innerHTML = 'اضغط <strong>🎤 قيّم نطقي AI</strong> جنب أي جملة لتحصل على نسبة دقة فورية (مفتوح بلا حدود 👑):';
      } else {
        const rem = getRemainingTrials();
        el.innerHTML = 'اضغط <strong>🎤 قيّم نطقي AI</strong> للتجربة (متبقي لك <strong>' + rem + '</strong> محاولات مجانية):';
      }
    }

    sfxToggle.onclick = () => {
      const nextMuted = localStorage.getItem("alp_muted") !== "true";
      localStorage.setItem("alp_muted", String(nextMuted));
      sfxToggle.textContent = nextMuted ? "🔇" : "🔊";
      if (!nextMuted) playSfx("star");
    };

    playFab.onclick = () => {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    };
    audio.addEventListener("play", () => { playFab.textContent = "⏸"; waveBox.classList.add("playing"); });
    audio.addEventListener("pause", () => { playFab.textContent = "▶"; waveBox.classList.remove("playing"); });
    audio.addEventListener("ended", () => {
      playFab.textContent = "▶";
      waveBox.classList.remove("playing");
      if (ladderStep > 0) {
        if (ladderStep === 1) {
          ladderStep = 2; audio.playbackRate = 1.0; audio.currentTime = 0;
          showToast("🪜 سُلّم السرعة (2/3): السرعة الطبيعية 1.0x");
          audio.play().catch(() => {});
          return;
        } else if (ladderStep === 2) {
          ladderStep = 3; audio.playbackRate = 1.25; audio.currentTime = 0;
          showToast("🪜 سُلّم السرعة (3/3): السرعة الفائقة 1.25x 🔥");
          audio.play().catch(() => {});
          return;
        } else {
          ladderStep = 0; audio.playbackRate = 1.0;
          ladderBtn.classList.remove("on");
          playSfx("win");
          addXP(25, "🪜 أتممت تمرين سُلّم السرعة!");
        }
      }
      if (autoPlayMode && currentNum < lessonsData.length) {
        showToast("🚗 جاري تشغيل الدرس التالي تلقائياً...");
        setTimeout(() => { openLesson(currentNum + 1); audio.play().catch(() => {}); }, 1200);
      }
    });
    audio.addEventListener("loadedmetadata", () => {
      scrubBar.max = audio.duration || 100;
      durTimeEl.textContent = fmtTime(audio.duration);
    });
    audio.addEventListener("timeupdate", () => {
      if (loopA !== null && loopB !== null && audio.currentTime >= loopB) audio.currentTime = loopA;
      scrubBar.value = audio.currentTime;
      curTimeEl.textContent = fmtTime(audio.currentTime);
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
      if (ladderStep > 0) {
        ladderStep = 0; audio.playbackRate = 1.0;
        ladderBtn.classList.remove("on");
        showToast("تم إيقاف سُلّم السرعة");
      } else {
        ladderStep = 1;
        ladderBtn.classList.add("on");
        audio.playbackRate = 0.8;
        audio.currentTime = 0;
        audio.play().catch(() => {});
        showToast("🪜 سُلّم السرعة (1/3): البداية ببطء 0.8x");
      }
    });

    async function checkOfflineStatus(url) {
      offlineBtn.classList.remove("on");
      offlineBtn.textContent = "📥 بدون نت 👑";
      if (!("caches" in window)) return;
      try {
        const cache = await caches.open("alp-offline-audio-v1");
        const match = await cache.match(url);
        if (match) { offlineBtn.classList.add("on"); offlineBtn.textContent = "✅ محفوظ أوفلاين"; }
      } catch (e) {}
    }

    offlineBtn.onclick = () => requirePro(async () => {
      if (!("caches" in window)) { showToast("متصفحك لا يدعم الحفظ الأوفلاين"); return; }
      const url = audio.src;
      if (!url) return;
      offlineBtn.textContent = "⏳ جاري الحفظ...";
      try {
        const cache = await caches.open("alp-offline-audio-v1");
        await cache.add(url);
        offlineBtn.classList.add("on");
        offlineBtn.textContent = "✅ محفوظ أوفلاين";
        playSfx("star");
        showToast("📥 تم حفظ الدرس! تقدر تسمعه في المترو بدون نت");
      } catch (e) {
        offlineBtn.textContent = "📥 بدون نت 👑";
        showToast("تأكد من اتصالك بالإنترنت أثناء الحفظ");
      }
    });

    function resetAB() {
      loopA = null; loopB = null;
      abLoopBtn.classList.remove("ab-active");
      abLoopBtn.textContent = "🔁 A-B 👑";
    }

    abLoopBtn.onclick = () => requirePro(() => {
      if (loopA === null) {
        loopA = audio.currentTime;
        abLoopBtn.classList.add("ab-active");
        abLoopBtn.textContent = "A: " + fmtTime(loopA) + " • حدد B";
      } else if (loopB === null) {
        if (audio.currentTime <= loopA + 0.5) { resetAB(); return; }
        loopB = audio.currentTime;
        abLoopBtn.textContent = "🔁 " + fmtTime(loopA) + " - " + fmtTime(loopB);
        audio.currentTime = loopA;
        audio.play().catch(() => {});
      } else { resetAB(); }
    });

    autoPlayBtn.onclick = () => requirePro(() => {
      autoPlayMode = !autoPlayMode;
      autoPlayBtn.classList.toggle("on", autoPlayMode);
      showToast(autoPlayMode ? "🚗 تم تفعيل وضع المواصلات (تشغيل متواصل)" : "تم إيقاف وضع المواصلات");
    });

    sleepBtn.onclick = () => requirePro(() => {
      if (sleepTimerId) { clearTimeout(sleepTimerId); sleepTimerId = null; }
      sleepMins = sleepMins === 0 ? 15 : (sleepMins === 15 ? 30 : 0);
      if (sleepMins > 0) {
        sleepBtn.classList.add("on");
        sleepBtn.textContent = "🌙 " + sleepMins + "د";
        showToast("🌙 سيتوقف الصوت تلقائياً بعد " + sleepMins + " دقيقة");
        sleepTimerId = setTimeout(() => {
          audio.pause(); autoPlayMode = false; autoPlayBtn.classList.remove("on");
          sleepMins = 0; sleepBtn.classList.remove("on"); sleepBtn.textContent = "🌙 نوم 👑";
          showToast("🌙 انتهى مؤقت النوم — تصبح على خير!");
        }, sleepMins * 60000);
      } else {
        sleepBtn.classList.remove("on"); sleepBtn.textContent = "🌙 نوم 👑";
        showToast("تم إلغاء مؤقت النوم");
      }
    });

    document.getElementById("wordBarClose").onclick = () => wordBar.classList.remove("show");
    function showWordBar(word) {
      document.getElementById("wordBarTxt").textContent = word;
      document.getElementById("wordBarSpk").onclick = () => speakUS(word, 0.72);
      document.getElementById("wordBarTr").href = "https://translate.google.com/?sl=en&tl=ar&text=" + encodeURIComponent(word);
      wordBar.classList.add("show");
      speakUS(word, 0.82);
    }

    let fcList = [], fcIdx = 0;
    const fcModal = document.getElementById("fcModal");
    const fcCard = document.getElementById("fcCard");
    function renderFlashcard() {
      if (!fcList.length) {
        document.getElementById("fcCounter").textContent = "0 / 0";
        document.getElementById("fcFront").textContent = "لا توجد جمل محفوظة بعد!";
        document.getElementById("fcBack").textContent = "اضغط على زر (☆ حفظ) جنب أي تعبير أو جملة في الدروس عشان تظهرلك هنا.";
        fcCard.classList.add("flipped");
        return;
      }
      const item = fcList[fcIdx];
      document.getElementById("fcCounter").textContent = (fcIdx + 1) + " / " + fcList.length;
      document.getElementById("fcFront").textContent = item.en;
      document.getElementById("fcBack").textContent = item.tip || "";
      fcCard.classList.remove("flipped");
    }
    document.getElementById("openFlashcardsBtn").onclick = () => requirePro(() => {
      fcList = getSavedPhrases(); fcIdx = 0; renderFlashcard(); fcModal.classList.add("open");
    });
    fcCard.onclick = () => fcCard.classList.toggle("flipped");
    document.getElementById("fcSpk").onclick = (e) => { e.stopPropagation(); if (fcList[fcIdx]) speakUS(fcList[fcIdx].en); };
    document.getElementById("fcNext").onclick = () => { if (fcList.length) { fcIdx = (fcIdx + 1) % fcList.length; renderFlashcard(); } };
    document.getElementById("fcPrev").onclick = () => { if (fcList.length) { fcIdx = (fcIdx - 1 + fcList.length) % fcList.length; renderFlashcard(); } };
    document.getElementById("fcCloseBtn").onclick = () => fcModal.classList.remove("open");

    const weakModal = document.getElementById("weakModal");
    function renderWeakModal() {
      const box = document.getElementById("weakListBox");
      const list = getWeakWords();
      document.getElementById("weakCount").textContent = list.length;
      if (!list.length) {
        box.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:18px;">مفيش أخطاء مسجلة حالياً! جرّب تقييم النطق AI أو تحدي الإملاء وأي كلمة تغلط فيها هتتجمع هنا أوتوماتيك.</div>';
        return;
      }
      box.innerHTML = list.map(w => [
        '<div class="weak-item">',
          '<strong style="font-family:\'Plus Jakarta Sans\',sans-serif;font-size:15px;color:#fca5a5;">' + escHtml(w) + '</strong>',
          '<div style="display:flex;gap:6px;">',
            '<button class="icon-mini-btn w-spk" data-w="' + escHtml(w) + '">🔊 نطق</button>',
            '<button class="icon-mini-btn w-done" data-w="' + escHtml(w) + '" style="color:#4ade80;border-color:#22c55e;">✓ أتقنتها</button>',
          '</div>',
        '</div>'
      ].join("")).join("");
      box.querySelectorAll(".w-spk").forEach(b => { b.onclick = () => speakUS(b.dataset.w, 0.78); });
      box.querySelectorAll(".w-done").forEach(b => {
        b.onclick = () => { removeWeakWord(b.dataset.w); playSfx("correct"); renderWeakModal(); };
      });
    }
    document.getElementById("openWeakBtn").onclick = () => {
      const cnt = getWeakWords().length;
      if (!isVipUnlocked()) {
        if (cnt > 0) showToast("🎯 عندك " + cnt + " كلمة في بنك أخطائك — فعّل PRO عشان تصلحهم!");
        openVipModal();
        return;
      }
      renderWeakModal();
      weakModal.classList.add("open");
    };
    document.getElementById("weakCloseBtn").onclick = () => weakModal.classList.remove("open");

    const rpStartBtn = document.getElementById("rpStartBtn");
    const rpStage = document.getElementById("rpStage");
    const rpLog = document.getElementById("rpLog");
    const rpActionRow = document.getElementById("rpActionRow");

    function stopRoleplay() {
      rpActive = false;
      rpStage.classList.remove("show");
      rpStartBtn.textContent = "🎙️ ابدأ المحادثة التفاعلية مع AI";
      if (activeRecog) { try { activeRecog.stop(); } catch (e) {} activeRecog = null; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }

    rpStartBtn.onclick = () => {
      if (rpActive) { stopRoleplay(); return; }
      requireProOrTrial(() => {
        const l = lessonsData.find(x => x.n === currentNum);
        const lines = (l && l.lines) || [];
        if (lines.length < 2) { showToast("لا يوجد حوار كافٍ في هذا الدرس"); return; }
        audio.pause();
        rpActive = true; rpIdx = 0;
        rpStartBtn.textContent = "⏹ إنهاء المحادثة";
        rpStage.classList.add("show");
        rpLog.innerHTML = "";
        runRoleplayTurn(lines);
      });
    };

    function runRoleplayTurn(lines) {
      if (!rpActive) return;
      if (rpIdx >= lines.length || rpIdx >= 6) {
        rpActionRow.innerHTML = '<div style="color:#4ade80;font-weight:800;font-size:13px;">🎉 أحسنت! أتممت المحادثة التفاعلية بنجاح!</div>';
        playSfx("win"); addXP(35, "🎭 أتممت محادثة Roleplay AI!");
        return;
      }
      const botLine = lines[rpIdx][1];
      const userLine = lines[rpIdx + 1] ? lines[rpIdx + 1][1] : null;
      const userAr = lines[rpIdx + 1] ? lines[rpIdx + 1][2] : "";
      rpLog.innerHTML = '<div class="rp-bubble rp-bot">🤖 <strong>AI:</strong> ' + escHtml(botLine) + '</div>';
      rpActionRow.innerHTML = '<div style="font-size:12px;color:#94a3b8;">🔊 استمع لرد الذكاء الاصطناعي...</div>';
      speakUS(botLine, 0.92, () => {
        if (!rpActive) return;
        if (!userLine) { rpIdx += 2; runRoleplayTurn(lines); return; }
        rpLog.innerHTML += '<div class="rp-bubble rp-you">🎙️ <strong>دورك تقول:</strong> ' + escHtml(userLine) + '<div style="font-size:11px;color:#cbd5e1;direction:rtl;text-align:right;margin-top:4px;">(' + escHtml(userAr) + ')</div></div>';
        rpActionRow.innerHTML = '<button class="icon-mini-btn" id="rpSpeakBtn" style="flex:1;justify-content:center;border-color:#a855f7;color:#fff;padding:9px;">🎤 اضغط ورد بصوتك</button><button class="icon-mini-btn" id="rpSkipBtn">تخطي ⬅</button>';
        document.getElementById("rpSkipBtn").onclick = () => { rpIdx += 2; runRoleplayTurn(lines); };
        const spkBtn = document.getElementById("rpSpeakBtn");
        spkBtn.onclick = () => {
          const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SR) { showToast("افتح من Google Chrome للتحدث بالمايك"); return; }
          if (activeRecog) { try { activeRecog.stop(); } catch (e) {} }
          const recog = new SR();
          recog.lang = "en-US"; recog.interimResults = false; activeRecog = recog;
          spkBtn.classList.add("listening"); spkBtn.textContent = "🎙️ بتكلم دلوقتي...";
          recog.onresult = (e) => {
            const tr = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
            const sc = scorePronunciation(userLine, tr);
            playSfx(sc.pct >= 60 ? "correct" : "wrong");
            showToast("🎯 دقة ردك: " + sc.pct + "%");
            rpIdx += 2;
            setTimeout(() => runRoleplayTurn(lines), 900);
          };
          recog.onerror = () => { spkBtn.classList.remove("listening"); spkBtn.textContent = "🎤 حاول تاني"; };
          try { recog.start(); } catch (e) {}
        };
      });
    }

    document.getElementById("shareCardBtn").onclick = () => {
      const c = document.createElement("canvas");
      c.width = 540; c.height = 960;
      const ctx = c.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 540, 960);
      grad.addColorStop(0, "#0f172a"); grad.addColorStop(1, "#020617");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, 540, 960);
      ctx.strokeStyle = lvl.accent; ctx.lineWidth = 4; ctx.strokeRect(24, 24, 492, 912);
      ctx.fillStyle = lvl.accent; ctx.font = "bold 28px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(cfg.brandName || "أكاديمية الاستماع الأمريكي", 270, 120);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 46px sans-serif"; ctx.fillText("إنجازي اليوم 🏆", 270, 220);
      ctx.fillStyle = "#1e293b"; ctx.fillRect(60, 290, 420, 380);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 24px sans-serif"; ctx.fillText("المستوى الحالي", 270, 350);
      ctx.fillStyle = lvl.accent; ctx.font = "bold 48px sans-serif";
      ctx.fillText(lvl.code + " • " + completed.length + " / " + (lessonsData.length || 40) + " درس", 270, 415);
      ctx.fillStyle = "#fbbf24"; ctx.font = "bold 36px sans-serif"; ctx.fillText("🔥 " + streak + " يوم التزام", 270, 515);
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 36px sans-serif"; ctx.fillText("⚡ " + getXP() + " XP", 270, 595);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "22px sans-serif"; ctx.fillText("درّب أذنك على الإنجليزي الأمريكي مجاناً", 270, 790);
      ctx.fillStyle = lvl.accent; ctx.font = "bold 20px sans-serif"; ctx.fillText("abdelrhman650999999-bit.github.io", 270, 840);
      const a = document.createElement("a");
      a.download = "my-english-progress-" + lvl.code + ".png";
      a.href = c.toDataURL("image/png"); a.click();
      playSfx("win"); showToast("📸 تم تحميل بطاقة إنجازك — شاركها ستوري!");
    };

    document.getElementById("certBtn").onclick = () => requirePro(() => {
      window.location.href = "certificate.html?level=" + encodeURIComponent(levelKey);
    });

    document.getElementById("exportPdfBtn").onclick = () => requirePro(() => {
      const l = lessonsData.find(x => x.n === currentNum);
      if (!l) return;
      const note = localStorage.getItem("alp_note_" + levelKey + "_" + currentNum) || "";
      const w = window.open("", "_blank");
      if (!w) { showToast("يرجى السماح بفتح النوافذ المنبثقة للطباعة"); return; }
      const html = [
        '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>' + escHtml(l.ar) + '</title>',
        '<style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a;line-height:1.7}h1{color:#0284c7;margin-bottom:4px}h2{border-bottom:2px solid #e2e8f0;padding-bottom:6px;margin-top:22px}.en{direction:ltr;text-align:left;font-weight:bold;color:#1e293b}.ar{color:#475569;margin-bottom:10px}.trap{background:#f8fafc;border-right:4px solid #0284c7;padding:8px 12px;margin-bottom:8px}</style></head><body>',
        '<h1>' + escHtml(lvl.code) + ' - الدرس ' + l.n + ': ' + escHtml(l.ar) + '</h1>',
        '<div class="en">' + escHtml(l.en) + '</div>',
        '<h2>🎯 فخاخ النطق والتعبيرات</h2>',
        (l.traps || []).map(t => '<div class="trap"><div class="en">' + escHtml(t.p) + '</div><div>' + escHtml(t.t) + '</div></div>').join(""),
        '<h2>📜 النص الكامل والترجمة</h2>',
        (l.lines || []).map(ln => '<div class="en">' + escHtml(ln[1]) + '</div><div class="ar">' + escHtml(ln[2]) + '</div>').join(""),
        note ? '<h2>📝 ملاحظاتي الشخصية</h2><p>' + escHtml(note).replace(/\n/g, "<br>") + '</p>' : '',
        '<script>window.onload=function(){window.print();};<\/script></body></html>'
      ].join("");
      w.document.write(html); w.document.close();
    });

    function stopCoach() {
      coachRunning = false;
      clearTimeout(coachTimer);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      coachBtn.innerHTML = '🤖 جلسة الترديد الآلي (بدون لمس الموبايل) <span class="pro-pill">PRO</span>';
      coachStatus.classList.remove("show");
    }

    coachBtn.onclick = () => requirePro(() => {
      if (coachRunning) { stopCoach(); return; }
      const l = lessonsData.find(x => x.n === currentNum);
      const list = (l && l.shadow) || [];
      if (!list.length) return;
      audio.pause();
      coachRunning = true;
      coachBtn.textContent = "⏹ إيقاف المدرّب الآلي";
      coachStatus.classList.add("show");
      let idx = 0;
      function runNext() {
        if (!coachRunning) return;
        if (idx >= list.length) { stopCoach(); playSfx("win"); addXP(30, "🤖 أتممت جلسة الترديد الآلي!"); return; }
        const sentence = list[idx];
        coachStatus.textContent = "🔊 اسمع الجملة (" + (idx + 1) + "/" + list.length + "): " + sentence;
        speakUS(sentence, 0.9, () => {
          if (!coachRunning) return;
          let sec = 4;
          function tick() {
            if (!coachRunning) return;
            if (sec <= 0) { idx++; runNext(); return; }
            coachStatus.textContent = "🎙️ دورك تردد دلوقتي بصوت عالي... (" + sec + " ث)";
            sec--;
            coachTimer = setTimeout(tick, 1000);
          }
          tick();
        });
      }
      runNext();
    });

    function stopRecorderIfRunning() {
      if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
      if (activeRecog) { try { activeRecog.stop(); } catch (e) {} activeRecog = null; }
      stopCoach();
      stopRoleplay();
    }

    recBtn.onclick = async () => {
      if (mediaRecorder && mediaRecorder.state === "recording") { mediaRecorder.stop(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        recStatus.textContent = "المتصفح لا يدعم التسجيل — جرّب Chrome أو Safari."; return;
      }
      try {
        audio.pause();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = e => { if (e.data.size > 0) recChunks.push(e.data); };
        mediaRecorder.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          const blob = new Blob(recChunks, { type: "audio/webm" });
          if (recUrl) URL.revokeObjectURL(recUrl);
          recUrl = URL.createObjectURL(blob);
          recAudio.src = recUrl;
          recPlayback.style.display = "block";
          recBtn.classList.remove("recording");
          recBtn.textContent = "● سجّل محاولة جديدة";
          recStatus.textContent = "تم التسجيل! اسمع صوتك وقارنه بالمتحدث الأمريكي";
          playSfx("correct"); addXP(15, "🎙️ تدريب نطق رائع");
        };
        mediaRecorder.start();
        recBtn.classList.add("recording"); recBtn.textContent = "⏹ إيقاف التسجيل";
        recStatus.textContent = "جاري التسجيل الآن... تحدث بصوت واضح!";
      } catch (err) { recStatus.textContent = "يرجى السماح بصلاحية الميكروفون من المتصفح."; }
    };

    function runPronunciationCheck(targetText, btnEl, resultBoxEl) {
      requireProOrTrial(() => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
          resultBoxEl.classList.add("show");
          resultBoxEl.innerHTML = '<div style="font-size:12px;color:#fbbf24;">⚠️ متصفحك لا يدعم التقييم الصوتي المباشر — افتح المنصة من <strong>Google Chrome</strong>.</div>';
          return;
        }
        if (activeRecog) { try { activeRecog.stop(); } catch (e) {} activeRecog = null; }
        audio.pause();
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        const recog = new SR();
        recog.lang = "en-US"; recog.interimResults = false; recog.maxAlternatives = 1;
        activeRecog = recog;
        btnEl.classList.add("listening"); btnEl.textContent = "🎙️ انطق الجملة الآن...";
        recog.onresult = (e) => {
          const transcript = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
          const scored = scorePronunciation(targetText, transcript);
          const pct = scored.pct;
          let cls = "score-lo", msg = "حاول مرة تانية ببطء ووضوح";
          if (pct >= 80) { cls = "score-hi"; msg = "🔥 نطق أمريكي ممتاز!"; playSfx("win"); addXP(20, "🎯 دقة نطق " + pct + "%"); }
          else if (pct >= 50) { cls = "score-mid"; msg = "👏 جيد جداً — قربت توصل للإتقان!"; playSfx("correct"); addXP(10, "👍 دقة نطق " + pct + "%"); }
          else { playSfx("wrong"); }
          const wordsHtml = scored.results.map(r => '<span class="' + (r.ok ? "w-ok" : "w-miss") + '">' + escHtml(r.word) + '</span>').join(" ");
          resultBoxEl.classList.add("show");
          resultBoxEl.innerHTML = [
            '<div class="score-head"><span>' + msg + '</span><span class="score-badge ' + cls + '">' + pct + '% دقة</span></div>',
            '<div class="score-words">' + wordsHtml + '</div>',
            '<div class="heard-txt">Heard: "' + escHtml(transcript) + '"</div>'
          ].join("");
        };
        recog.onerror = () => {
          resultBoxEl.classList.add("show");
          resultBoxEl.innerHTML = '<div style="font-size:12px;color:#fca5a5;">لم يتم التقاط صوت واضح — تأكد من السماح للميكروفون وتحدث قريباً من الهاتف.</div>';
        };
        recog.onend = () => { btnEl.classList.remove("listening"); btnEl.textContent = "🎤 قيّم نطقي AI"; activeRecog = null; };
        try { recog.start(); } catch (e) { btnEl.classList.remove("listening"); btnEl.textContent = "🎤 قيّم نطقي AI"; }
      });
    }

    function openTab(idx) {
      if (idx === 5 && !isVipUnlocked()) { openVipModal(); return; }
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      const tabBtn = document.querySelector('.tab[data-tab="' + idx + '"]');
      if (tabBtn) tabBtn.classList.add("active");
      const panel = document.getElementById("tab" + idx);
      if (panel) panel.classList.add("active");
    }

    document.querySelectorAll(".tab").forEach(t => { t.onclick = () => openTab(parseInt(t.dataset.tab, 10)); });
    document.getElementById("toggleTrBtn").onclick = () => document.getElementById("transcriptBox").classList.toggle("hide-ar");
    document.getElementById("toggleEnBtn").onclick = () => document.getElementById("transcriptBox").classList.toggle("hide-en");

    function openVipModal() {
      document.getElementById("vipErr").textContent = "";
      document.getElementById("vipCodeInput").value = "";
      vipModal.classList.add("open");
    }
    vipBadge.onclick = () => { if (!isVipUnlocked()) openVipModal(); };
    document.getElementById("vipCloseBtn").onclick = () => vipModal.classList.remove("open");
    document.getElementById("vipActivateBtn").onclick = () => {
      if (verifyCode(document.getElementById("vipCodeInput").value)) {
        localStorage.setItem("alp_vip_unlocked", "true");
        vipModal.classList.remove("open");
        vipBadge.textContent = "👑 PRO";
        playSfx("win"); addXP(100, "👑 تم تفعيل PRO بنجاح!");
        updateTrialHint();
        renderList();
      } else {
        playSfx("wrong");
        document.getElementById("vipErr").textContent = "الكود غير صحيح — تأكد من كتابته أو اطلبه عبر واتساب.";
      }
    };

    function updateDailyUI() {
      const cnt = getDailyCount();
      const pct = Math.min(100, Math.round((cnt / 3) * 100));
      document.getElementById("dailyText").textContent = cnt + " / 3 دروس" + (cnt >= 3 ? " ✅" : "");
      document.getElementById("dailyBar").style.width = pct + "%";
    }

    function renderList() {
      const box = document.getElementById("unitsContainer");
      box.innerHTML = "";
      const all = lessonsData.slice().sort((a, b) => a.n - b.n);
      document.getElementById("weakCount").textContent = getWeakWords().length;
      unitNames.forEach((uName, uIdx) => {
        const uLessons = all.filter(l => Math.floor((l.n - 1) / 5) === uIdx);
        if (!uLessons.length) return;
        const h = document.createElement("div");
        h.className = "unit-header"; h.textContent = uName; box.appendChild(h);
        const list = document.createElement("div");
        list.className = "lesson-list";
        uLessons.forEach(l => {
          const isDone = completed.includes(l.n);
          const card = document.createElement("div");
          card.className = "lesson-card" + (isDone ? " done" : "");
          card.onclick = () => openLesson(l.n);
          card.innerHTML = [
            '<div class="badge">' + (isDone ? "✓" : l.n) + '</div>',
            '<div class="l-meta"><div class="l-ar">' + escHtml(l.ar) + '</div><div class="l-en">' + escHtml(l.en) + '</div></div>',
            '<div class="l-arrow">‹</div>'
          ].join("");
          list.appendChild(card);
        });
        box.appendChild(list);
      });
      const totalCount = all.length || 40;
      const pct = Math.round((completed.length / totalCount) * 100);
      document.getElementById("progressText").textContent = completed.length + " / " + totalCount + " درس (" + pct + "%)";
      document.getElementById("progressBar").style.width = pct + "%";
      updateDailyUI();
      const certBanner = document.getElementById("certBanner");
      if (completed.length >= totalCount) certBanner.classList.add("show");
      else certBanner.classList.remove("show");
    }

    function openLesson(num) {
      const l = lessonsData.find(x => x.n === num);
      if (!l) return;
      currentNum = num;
      ladderStep = 0; ladderBtn.classList.remove("on");
      resetAB(); stopRecorderIfRunning(); wordBar.classList.remove("show");
      recPlayback.style.display = "none";
      recStatus.textContent = "سجّل نفسك وأنت بتقرأ الحوار كامل واسمع صوتك";
      document.getElementById("listView").style.display = "none";
      document.getElementById("lessonView").style.display = "block";
      document.getElementById("homeLink").style.display = "none";
      document.getElementById("backToList").style.display = "inline-block";
      document.getElementById("topTitle").innerHTML = escHtml(lvl.code) + " • الدرس <span>" + l.n + "</span>";
      document.getElementById("roomAr").textContent = l.ar;
      document.getElementById("roomEn").textContent = l.en;
      const prefix = (cfg.audioPaths && cfg.audioPaths[levelKey]) || ("audio/" + levelKey + "/" + levelKey + "_");
      audio.src = prefix + pad(l.n) + ".mp3";
      checkOfflineStatus(audio.src);
      scrubBar.value = 0; curTimeEl.textContent = "0:00"; durTimeEl.textContent = "0:00";

      const noteEl = document.getElementById("lessonNoteInput");
      const noteKey = "alp_note_" + levelKey + "_" + num;
      noteEl.value = localStorage.getItem(noteKey) || "";
      noteEl.oninput = () => localStorage.setItem(noteKey, noteEl.value);

      const trapsBox = document.getElementById("trapsBox");
      trapsBox.innerHTML = "";
      (l.traps || []).forEach(t => {
        const card = document.createElement("div");
        card.className = "trap-card";
        const saved = isPhraseSaved(t.p);
        card.innerHTML = [
          '<div class="trap-head">',
            '<div class="trap-phrase" style="margin-bottom:0;">' + escHtml(t.p) + '</div>',
            '<div class="trap-actions">',
              '<button class="icon-mini-btn spk-btn">🔊 اسمع</button>',
              '<button class="icon-mini-btn star-btn ' + (saved ? "saved" : "") + '">' + (saved ? "★ محفوظ" : "☆ حفظ") + '</button>',
            '</div>',
          '</div>',
          '<div class="trap-tip">' + escHtml(t.t) + '</div>'
        ].join("");
        card.querySelector(".spk-btn").onclick = () => speakUS(t.p);
        const starBtn = card.querySelector(".star-btn");
        starBtn.onclick = () => {
          const nowSaved = toggleSavePhrase(t.p, t.t, lvl.code);
          starBtn.classList.toggle("saved", nowSaved);
          starBtn.textContent = nowSaved ? "★ محفوظ" : "☆ حفظ";
          if (nowSaved) showToast("⭐ تم الحفظ في الفلاش كاردز!");
        };
        trapsBox.appendChild(card);
      });

      const trBox = document.getElementById("transcriptBox");
      trBox.classList.remove("hide-ar", "hide-en");
      trBox.innerHTML = (l.lines || []).map(line => [
        '<div class="line-card spk-' + escHtml(line[0]) + '">',
          '<div class="line-en">' + wrapTappableWords(line[1]) + '</div>',
          '<div class="line-ar">' + escHtml(line[2]) + '</div>',
        '</div>'
      ].join("")).join("");
      trBox.querySelectorAll(".line-en").forEach(el => {
        el.onclick = (e) => {
          if (trBox.classList.contains("hide-en") && !el.classList.contains("revealed")) { el.classList.add("revealed"); return; }
          if (e.target.classList.contains("tap-w")) showWordBar(e.target.dataset.w);
        };
      });

      updateTrialHint();
      const shadowBox = document.getElementById("shadowBox");
      shadowBox.innerHTML = "";
      (l.shadow || []).forEach((s, i) => {
        const card = document.createElement("div");
        card.className = "shadow-card";
        const saved = isPhraseSaved(s);
        card.innerHTML = [
          '<div class="shadow-top"><div class="shadow-num">' + (i + 1) + '</div><div class="shadow-en">' + escHtml(s) + '</div></div>',
          '<div class="shadow-actions">',
            '<button class="icon-mini-btn ai-btn" style="border-color:var(--accent);color:var(--accent);">🎤 قيّم نطقي AI</button>',
            '<button class="icon-mini-btn spk-btn">🔊 اسمع</button>',
            '<button class="icon-mini-btn star-btn ' + (saved ? "saved" : "") + '">' + (saved ? "★ محفوظ" : "☆ حفظ") + '</button>',
          '</div>',
          '<div class="score-box"></div>'
        ].join("");
        const aiBtn = card.querySelector(".ai-btn");
        const scoreBox = card.querySelector(".score-box");
        aiBtn.onclick = () => runPronunciationCheck(s, aiBtn, scoreBox);
        card.querySelector(".spk-btn").onclick = () => speakUS(s);
        const starBtn = card.querySelector(".star-btn");
        starBtn.onclick = () => {
          const nowSaved = toggleSavePhrase(s, "جملة ترديد من درس: " + l.ar, lvl.code);
          starBtn.classList.toggle("saved", nowSaved);
          starBtn.textContent = nowSaved ? "★ محفوظ" : "☆ حفظ";
          if (nowSaved) showToast("⭐ تم الحفظ في الفلاش كاردز!");
        };
        shadowBox.appendChild(card);
      });

      const dictBox = document.getElementById("dictationBox");
      dictBox.innerHTML = "";
      const dictSentences = (l.shadow && l.shadow.length) ? l.shadow.slice(0, 3) : (l.lines || []).slice(0, 3).map(x => x[1]);
      dictSentences.forEach((sent, idx) => {
        const card = document.createElement("div");
        card.className = "dict-card";
        card.innerHTML = [
          '<div style="display:flex;justify-content:space-between;align-items:center;">',
            '<strong style="font-size:13px;">جملة الإملاء #' + (idx + 1) + '</strong>',
            '<div style="display:flex;gap:6px;"><button class="icon-mini-btn d-play">🔊 اسمع</button><button class="icon-mini-btn d-slow">🐢 بطيء</button></div>',
          '</div>',
          '<input type="text" class="dict-input" placeholder="اكتب الجملة بالإنجليزي هنا..." autocomplete="off" />',
          '<button class="icon-mini-btn d-check" style="margin-top:8px;border-color:var(--accent);color:var(--accent);">✓ صحّح إجابتي</button>',
          '<div class="score-box"></div>'
        ].join("");
        card.querySelector(".d-play").onclick = () => speakUS(sent, 0.92);
        card.querySelector(".d-slow").onclick = () => speakUS(sent, 0.72);
        const inp = card.querySelector(".dict-input");
        const resBox = card.querySelector(".score-box");
        card.querySelector(".d-check").onclick = () => {
          const scored = scorePronunciation(sent, inp.value);
          const cls = scored.pct >= 80 ? "score-hi" : (scored.pct >= 50 ? "score-mid" : "score-lo");
          if (scored.pct >= 80) { playSfx("win"); addXP(20, "✍️ إملاء ممتاز!"); }
          else if (scored.pct >= 50) { playSfx("correct"); addXP(10, "👍 إملاء جيد"); }
          else { playSfx("wrong"); }
          const wordsHtml = scored.results.map(r => '<span class="' + (r.ok ? "w-ok" : "w-miss") + '">' + escHtml(r.word) + '</span>').join(" ");
          resBox.classList.add("show");
          resBox.innerHTML = '<div class="score-head"><span>النتيجة:</span><span class="score-badge ' + cls + '">' + scored.pct + '%</span></div><div class="score-words">' + wordsHtml + '</div>';
        };
        dictBox.appendChild(card);
      });

      document.getElementById("quizBox").innerHTML = (l.quiz || []).map((q, qi) => [
        '<div class="quiz-q" id="qq-' + qi + '">',
          '<p>' + (qi + 1) + '. ' + escHtml(q.q) + '</p>',
          q.o.map((opt, oi) => '<button class="opt-btn" data-qi="' + qi + '" data-oi="' + oi + '" data-a="' + q.a + '">' + escHtml(opt) + '</button>').join(""),
          '<div class="quiz-exp" id="qexp-' + qi + '">💡 ' + escHtml(q.e) + '</div>',
        '</div>'
      ].join("")).join("");

      document.querySelectorAll("#quizBox .opt-btn").forEach(btn => {
        btn.onclick = () => {
          const qi = parseInt(btn.dataset.qi, 10), oi = parseInt(btn.dataset.oi, 10), correct = parseInt(btn.dataset.a, 10);
          const parent = document.getElementById("qq-" + qi);
          const btns = parent.querySelectorAll(".opt-btn");
          btns.forEach(b => b.disabled = true);
          if (oi === correct) { btn.classList.add("correct"); playSfx("correct"); addXP(10, "✅ إجابة صحيحة"); }
          else { btn.classList.add("wrong"); btns[correct].classList.add("correct"); playSfx("wrong"); }
          document.getElementById("qexp-" + qi).style.display = "block";
        };
      });

      document.getElementById("prevLessonBtn").style.visibility = num > 1 ? "visible" : "hidden";
      document.getElementById("nextLessonBtn").style.visibility = num < lessonsData.length ? "visible" : "hidden";
      updateDoneBtn(); openTab(0); window.scrollTo(0, 0);
    }

    document.getElementById("prevLessonBtn").onclick = () => openLesson(currentNum - 1);
    document.getElementById("nextLessonBtn").onclick = () => openLesson(currentNum + 1);

    function closeLesson() {
      audio.pause(); resetAB(); stopRecorderIfRunning(); wordBar.classList.remove("show");
      document.getElementById("lessonView").style.display = "none";
      document.getElementById("listView").style.display = "block";
      document.getElementById("homeLink").style.display = "inline-block";
      document.getElementById("backToList").style.display = "none";
      document.getElementById("topTitle").innerHTML = escHtml(lvl.name) + " <span>" + escHtml(lvl.code) + "</span>";
      renderList();
    }
    document.getElementById("backToList").onclick = closeLesson;

    function updateDoneBtn() {
      const b = document.getElementById("doneBtn");
      const isDone = completed.includes(currentNum);
      b.className = "done-btn" + (isDone ? " is-done" : "");
      b.textContent = isDone ? "✓ مكتمل" : "✓ تم الإنجاز";
    }

    document.getElementById("doneBtn").onclick = () => {
      if (completed.includes(currentNum)) {
        completed = completed.filter(x => x !== currentNum);
      } else {
        completed.push(currentNum); playSfx("win"); addXP(25, "🏆 أحسنت! أتممت الدرس");
        const dc = incDailyCount();
        if (dc === 3) setTimeout(() => addXP(50, "🎯 أنجزت هدف النهاردة (3 دروس)!"), 1400);
      }
      localStorage.setItem(lvl.storageKey, JSON.stringify(completed));
      updateDoneBtn();
    };

    renderList();
  };
})();
