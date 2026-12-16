// =====================================================
// محرك الاستوديو الاحترافي v2 - American Listening Pro
// يتضمن: مقيّم النطق الذكي + مؤثرات صوتية + حفظ المفضلة + A-B Loop + مسجّل الصوت + VIP
// =====================================================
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
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // حقن تنسيقات الميزات الجديدة تلقائياً بدون تعديل studio.css
  function injectProStyles() {
    if (document.getElementById("alp-pro-styles")) return;
    const st = document.createElement("style");
    st.id = "alp-pro-styles";
    st.textContent = `
      .icon-mini-btn {
        background: rgba(15, 23, 42, 0.9);
        color: #cbd5e1;
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 9px;
        padding: 5px 9px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        transition: 0.18s;
      }
      .icon-mini-btn:hover { border-color: var(--accent); color: #fff; }
      .icon-mini-btn.saved { background: rgba(245, 158, 11, 0.18); border-color: #fbbf24; color: #fbbf24; }
      .icon-mini-btn.listening {
        background: rgba(239, 68, 68, 0.22);
        border-color: #ef4444;
        color: #fca5a5;
        animation: pulseRec 1.1s infinite;
      }
      .trap-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 5px; flex-wrap: wrap; }
      .trap-actions { display: flex; gap: 5px; }
      .shadow-card {
        background: var(--surface-2);
        border: 1px solid var(--border);
        border-radius: 14px;
        padding: 13px 14px;
        margin-bottom: 10px;
      }
      .shadow-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
      .shadow-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
      .score-box {
        margin-top: 10px;
        background: rgba(5, 8, 17, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 11px;
        padding: 10px 12px;
        display: none;
      }
      .score-box.show { display: block; animation: fadeIn 0.2s ease; }
      .score-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 12px; font-weight: 800; }
      .score-badge { padding: 2px 9px; border-radius: 99px; font-size: 12px; font-weight: 900; }
      .score-hi { background: rgba(34, 197, 94, 0.18); color: #4ade80; }
      .score-mid { background: rgba(245, 158, 11, 0.18); color: #fbbf24; }
      .score-lo { background: rgba(239, 68, 68, 0.18); color: #f87171; }
      .score-words { direction: ltr; text-align: left; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; font-weight: 700; line-height: 1.7; }
      .w-ok { color: #4ade80; margin-right: 5px; display: inline-block; }
      .w-miss { color: #f87171; text-decoration: underline wavy #ef4444; margin-right: 5px; display: inline-block; }
      .heard-txt { direction: ltr; text-align: left; font-size: 11px; color: #94a3b8; margin-top: 5px; font-family: 'Plus Jakarta Sans', sans-serif; }
      .sfx-btn { cursor: pointer; }
      .xp-toast {
        position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%);
        background: linear-gradient(90deg, #22c55e, #10b981); color: #052e16;
        padding: 9px 18px; border-radius: 99px; font-size: 13px; font-weight: 900;
        box-shadow: 0 12px 30px rgba(0,0,0,0.45); z-index: 120; display: none;
      }
    `;
    document.head.appendChild(st);
  }

  // مؤثرات صوتية خفيفة بدون ملفات خارجية (Web Audio API)
  let audioCtx = null;
  function playSfx(type) {
    if (localStorage.getItem("alp_muted") === "true") return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const tone = (freq, start, dur, wave = "sine", vol = 0.12) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.015);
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

  // نطق الجملة منفردة باللهجة الأمريكية
  function speakUS(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const us = voices.find(v => v.lang === "en-US" && /Google|Samantha|Aria|Jenny|Guy/i.test(v.name)) ||
                 voices.find(v => v.lang && v.lang.startsWith("en-US"));
      if (us) u.voice = us;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // خوارزمية مقارنة النطق الذكي (كلمة بكلمة)
  function cleanWords(str) {
    return (str || "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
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
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return dp[m][n];
  }

  function scorePronunciation(targetText, spokenText) {
    const origTokens = (targetText || "").trim().split(/\s+/).filter(Boolean);
    const spokenWords = cleanWords(spokenText);
    const used = new Set();
    let matched = 0;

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
      return { word: tok, ok: false };
    });

    const pct = origTokens.length ? Math.round((matched / origTokens.length) * 100) : 0;
    return { pct, results };
  }

  // المفضلة (بنك التعبيرات المحفوظة)
  function getSavedPhrases() {
    try { return JSON.parse(localStorage.getItem("alp_saved_phrases") || "[]"); }
    catch (e) { return []; }
  }

  function isPhraseSaved(en) {
    return getSavedPhrases().some(x => x.en.toLowerCase() === (en || "").toLowerCase());
  }

  function toggleSavePhrase(en, tip, levelCode) {
    let list = getSavedPhrases();
    const exists = list.some(x => x.en.toLowerCase() === (en || "").toLowerCase());
    if (exists) {
      list = list.filter(x => x.en.toLowerCase() !== (en || "").toLowerCase());
    } else {
      list.unshift({ en, tip: tip || "جملة ترديد من الدرس", level: levelCode, savedAt: Date.now() });
      playSfx("star");
    }
    localStorage.setItem("alp_saved_phrases", JSON.stringify(list));
    return !exists;
  }

  // التحقق من كود VIP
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
    if (!cfg.enablePaywall) return true;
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

  function getXP() { return parseInt(localStorage.getItem("alp_xp") || "0", 10); }

  function showToast(msg) {
    const t = document.getElementById("xpToast");
    if (!t) return;
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.style.display = "none"; }, 2200);
  }

  function addXP(points, label) {
    const total = getXP() + points;
    localStorage.setItem("alp_xp", String(total));
    const el = document.getElementById("xpPill");
    if (el) el.textContent = `⚡ ${total} XP`;
    if (label) showToast(`${label} (+${points} XP)`);
  }

  window.initStudioLevel = function (levelKey, lessonsData, unitNames) {
    injectProStyles();
    const cfg = getConfig();
    const lvl = (cfg.levels && cfg.levels[levelKey]) || {
      code: levelKey.toUpperCase(),
      name: "المستوى",
      accent: "#38bdf8",
      accent2: "#0284c7",
      storageKey: `${levelKey}_done_v1`
    };

    const root = document.documentElement;
    root.style.setProperty("--accent", lvl.accent);
    root.style.setProperty("--accent-2", lvl.accent2);
    root.style.setProperty("--accent-glow", hexToRgba(lvl.accent, 0.24));
    document.title = `${lvl.name} ${lvl.code} | ${cfg.brandName || "أكاديمية الاستماع الأمريكي"}`;

    let completed = [];
    try { completed = JSON.parse(localStorage.getItem(lvl.storageKey) || "[]"); }
    catch (e) { completed = []; }

    const streak = updateStreak();
    let currentNum = 1;
    let loopA = null, loopB = null;
    let mediaRecorder = null, recChunks = [], recUrl = null;
    let activeRecog = null;

    const waText = encodeURIComponent(cfg.supportMessage || "أهلاً، عايز كود تفعيل المنصة");
    const waUrl = `https://wa.me/${cfg.whatsappNumber || "201000000000"}?text=${waText}`;

    const waveBarsHtml = Array.from({ length: 24 }, (_, i) => {
      const delay = ((i % 7) * 0.11).toFixed(2);
      const dur = (0.55 + (i % 5) * 0.12).toFixed(2);
      return `<span class="wave-bar" style="animation-delay:${delay}s;animation-duration:${dur}s"></span>`;
    }).join("");

    const isMuted = localStorage.getItem("alp_muted") === "true";

    document.body.innerHTML = `
      <div class="topbar">
        <div class="brand-wrap">
          <h1 id="topTitle">${lvl.name} <span>${lvl.code}</span></h1>
        </div>
        <div class="gamify-pills">
          <span class="g-pill" title="أيام الالتزام">🔥 ${streak}</span>
          <span class="g-pill" id="xpPill" title="نقاط الخبرة">⚡ ${getXP()} XP</span>
          <span class="g-pill sfx-btn" id="sfxToggle" title="تشغيل/كتم المؤثرات">${isMuted ? "🔇" : "🔊"}</span>
          <span class="g-pill vip" id="vipBadge">${isVipUnlocked() ? "👑 VIP" : "🔒 تفعيل"}</span>
        </div>
        <a href="index.html" id="homeLink" class="nav-btn">⬅ الرئيسية</a>
        <button id="backToList" class="nav-btn" style="display:none;">⬅ الدروس</button>
      </div>

      <div id="listView" class="container">
        <div class="progress-card">
          <div class="progress-row">
            <span>إنجازك في مستوى ${lvl.code}</span>
            <strong id="progressText">0 / 40 درس</strong>
          </div>
          <div class="bar-bg"><div class="bar-fill" id="progressBar"></div></div>
          <div class="cert-banner" id="certBanner">
            <span style="font-size:13px;font-weight:700;">🏆 أتممت مستوى ${lvl.code} بنجاح! شهادتك جاهزة.</span>
            <a href="certificate.html?level=${levelKey}" class="cert-btn">استخراج الشهادة ⬅</a>
          </div>
        </div>
        <div id="unitsContainer"></div>
      </div>

      <div id="lessonView" class="container">
        <div class="studio-player">
          <div class="room-title-ar" id="roomAr"></div>
          <div class="room-title-en" id="roomEn"></div>

          <div class="wave-box" id="waveBox">${waveBarsHtml}</div>

          <audio id="audioPlayer" preload="metadata"></audio>

          <div class="scrub-wrap">
            <span class="time-lbl" id="curTime">0:00</span>
            <input type="range" id="scrubBar" class="scrub-bar" min="0" max="100" value="0" step="0.1" />
            <span class="time-lbl" id="durTime">0:00</span>
          </div>

          <div class="player-main-btns">
            <button class="skip-btn" id="skipBack">⏪ 10ث</button>
            <button class="play-fab" id="playFab" aria-label="تشغيل">▶</button>
            <button class="skip-btn" id="skipFwd">10ث ⏩</button>
          </div>

          <div class="audio-tools-row">
            <div class="tool-group">
              <button class="ctrl-btn spd" data-rate="0.75">0.75x</button>
              <button class="ctrl-btn spd active" data-rate="1">1x</button>
              <button class="ctrl-btn spd" data-rate="1.25">1.25x</button>
              <button class="ctrl-btn" id="abLoopBtn">🔁 تكرار A-B</button>
            </div>
            <button class="done-btn" id="doneBtn">✓ تم الإنجاز</button>
          </div>
        </div>

        <div class="tabs" id="tabsBar">
          <button class="tab active" data-tab="0">1️⃣ الاستماع</button>
          <button class="tab" data-tab="1">2️⃣ فخاخ النطق</button>
          <button class="tab" data-tab="2">3️⃣ النص والترجمة</button>
          <button class="tab" data-tab="3">4️⃣ استوديو الترديد AI</button>
          <button class="tab" data-tab="4">5️⃣ الاختبار</button>
        </div>

        <div class="panel active" id="tab0">
          <h3>🎧 الخطوة 1: الاستماع الأعمى</h3>
          <p class="hint">اسمع الحوار بالسرعة الأمريكية الطبيعية أولاً بدون فتح النص. استخدم زر <strong>تكرار A-B</strong> لتكرار أي جملة صعبة تلقائياً حتى تلقطها أذنك 100%.</p>
          <div class="trap-card" style="border-right-color: var(--accent);">
            <div class="trap-tip">
              <strong>مراحل ملف الاستوديو (5 دقائق):</strong><br>
              1. الحوار بالسرعة الأمريكية الطبيعية.<br>
              2. تفكيك واضح للتعبيرات والربط الصوتي.<br>
              3. ترديد جملة بجملة مع وقفات صمت حقيقية.<br>
              4. تثبيت أهم 3 تعبيرات أمريكية في الدرس.<br>
              5. التحدي النهائي بالسرعة الكاملة.
            </div>
          </div>
        </div>

        <div class="panel" id="tab1">
          <h3>🎯 الخطوة 2: فخاخ النطق والتعبيرات</h3>
          <p class="hint">اسمع نطق كل تعبير منفرداً (🔊) أو احفظه بالنجوم (⭐) لمراجعته لاحقاً في بنك التعبيرات:</p>
          <div id="trapsBox"></div>
        </div>

        <div class="panel" id="tab2">
          <h3>📜 الخطوة 3: النص الكامل والترجمة</h3>
          <button class="toggle-tr" id="toggleTrBtn">إخفاء / إظهار الترجمة العربية</button>
          <div id="transcriptBox"></div>
        </div>

        <div class="panel" id="tab3">
          <h3>🗣️ الخطوة 4: استوديو الترديد والتقييم الذكي</h3>
          <p class="hint">اضغط <strong>🎤 قيّم نطقي AI</strong> جنب أي جملة وانطقها بصوت واضح لتحصل على نسبة دقة فورية، أو سجّل صوتك بالكامل في المسجّل بالأسفل:</p>
          <div id="shadowBox"></div>
          <div class="recorder-box" style="margin-top:14px;">
            <div class="rec-title">🎙️ مسجّل المقارنة الحرة</div>
            <div class="rec-sub" id="recStatus">سجّل نفسك وأنت بتقرأ الحوار كامل واسمع صوتك</div>
            <div class="rec-controls">
              <button class="rec-btn" id="recBtn">● ابدأ التسجيل</button>
            </div>
            <div class="rec-playback" id="recPlayback">
              <audio id="recAudio" controls></audio>
            </div>
          </div>
        </div>

        <div class="panel" id="tab4">
          <h3>📝 الخطوة 5: اختبار الفهم السريع</h3>
          <div id="quizBox"></div>
        </div>

        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
          <button class="nav-btn" id="prevLessonBtn" style="flex:1;padding:11px;">➡ الدرس السابق</button>
          <button class="nav-btn" id="nextLessonBtn" style="flex:1;padding:11px;border-color:var(--accent);color:var(--accent);">الدرس التالي ⬅</button>
        </div>
      </div>

      <div class="modal-backdrop" id="vipModal">
        <div class="vip-modal">
          <div class="vip-icon">👑</div>
          <h2>تفعيل الوصول الكامل VIP</h2>
          <p>أول درسين في كل مستوى مفتوحين مجاناً للتجربة. أدخل كود التفعيل لفتح الـ 160 درس بالكامل مع الشهادات مدى الحياة.</p>
          <input type="text" id="vipCodeInput" class="code-input" placeholder="PRO-XXXX-XX" autocomplete="off" />
          <div class="vip-err" id="vipErr"></div>
          <button class="vip-activate-btn" id="vipActivateBtn">🔓 تفعيل الكود الآن</button>
          <a href="${waUrl}" target="_blank" class="vip-wa-btn">💬 ليس لديك كود؟ اطلب الاشتراك عبر واتساب</a>
          <button class="vip-close-btn" id="vipCloseBtn">إغلاق والمتابعة بالنسخة المجانية</button>
        </div>
      </div>

      <div class="xp-toast" id="xpToast"></div>
    `;

    const audio = document.getElementById("audioPlayer");
    const waveBox = document.getElementById("waveBox");
    const playFab = document.getElementById("playFab");
    const scrubBar = document.getElementById("scrubBar");
    const curTimeEl = document.getElementById("curTime");
    const durTimeEl = document.getElementById("durTime");
    const abLoopBtn = document.getElementById("abLoopBtn");
    const vipModal = document.getElementById("vipModal");
    const vipBadge = document.getElementById("vipBadge");
    const recBtn = document.getElementById("recBtn");
    const recStatus = document.getElementById("recStatus");
    const recPlayback = document.getElementById("recPlayback");
    const recAudio = document.getElementById("recAudio");
    const sfxToggle = document.getElementById("sfxToggle");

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
    audio.addEventListener("ended", () => { playFab.textContent = "▶"; waveBox.classList.remove("playing"); });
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
        audio.playbackRate = parseFloat(btn.dataset.rate);
        document.querySelectorAll(".spd").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      };
    });

    function resetAB() {
      loopA = null; loopB = null;
      abLoopBtn.classList.remove("ab-active");
      abLoopBtn.textContent = "🔁 تكرار A-B";
    }

    abLoopBtn.onclick = () => {
      if (loopA === null) {
        loopA = audio.currentTime;
        abLoopBtn.classList.add("ab-active");
        abLoopBtn.textContent = `A: ${fmtTime(loopA)} • حدد B`;
      } else if (loopB === null) {
        if (audio.currentTime <= loopA + 0.5) { resetAB(); return; }
        loopB = audio.currentTime;
        abLoopBtn.textContent = `🔁 ${fmtTime(loopA)} - ${fmtTime(loopB)}`;
        audio.currentTime = loopA;
        audio.play().catch(() => {});
      } else {
        resetAB();
      }
    };

    function stopRecorderIfRunning() {
      if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
      if (activeRecog) { try { activeRecog.stop(); } catch (e) {} activeRecog = null; }
    }

    recBtn.onclick = async () => {
      if (mediaRecorder && mediaRecorder.state === "recording") { mediaRecorder.stop(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        recStatus.textContent = "المتصفح لا يدعم التسجيل — جرّب Chrome أو Safari.";
        return;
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
          playSfx("correct");
          addXP(15, "🎙️ تدريب نطق رائع");
        };
        mediaRecorder.start();
        recBtn.classList.add("recording");
        recBtn.textContent = "⏹ إيقاف التسجيل";
        recStatus.textContent = "جاري التسجيل الآن... تحدث بصوت واضح!";
      } catch (err) {
        recStatus.textContent = "يرجى السماح بصلاحية الميكروفون من المتصفح.";
      }
    };

    function runPronunciationCheck(targetText, btnEl, resultBoxEl) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        resultBoxEl.classList.add("show");
        resultBoxEl.innerHTML = `<div style="font-size:12px;color:#fbbf24;">⚠️ متصفحك لا يدعم التقييم الصوتي المباشر — افتح المنصة من <strong>Google Chrome</strong> أو استخدم مسجّل المقارنة بالأسفل.</div>`;
        return;
      }

      if (activeRecog) {
        try { activeRecog.stop(); } catch (e) {}
        activeRecog = null;
      }

      audio.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();

      const recog = new SR();
      recog.lang = "en-US";
      recog.interimResults = false;
      recog.maxAlternatives = 1;
      activeRecog = recog;

      btnEl.classList.add("listening");
      btnEl.textContent = "🎙️ انطق الجملة الآن...";

      recog.onresult = (e) => {
        const transcript = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
        const { pct, results } = scorePronunciation(targetText, transcript);

        let cls = "score-lo", msg = "حاول مرة تانية ببطء ووضوح";
        if (pct >= 80) {
          cls = "score-hi";
          msg = "🔥 نطق أمريكي ممتاز!";
          playSfx("win");
          addXP(20, `🎯 دقة نطق ${pct}%`);
        } else if (pct >= 50) {
          cls = "score-mid";
          msg = "👏 جيد جداً — قربت توصل للإتقان!";
          playSfx("correct");
          addXP(10, `👍 دقة نطق ${pct}%`);
        } else {
          playSfx("wrong");
        }

        const wordsHtml = results.map(r => `<span class="${r.ok ? "w-ok" : "w-miss"}">${escHtml(r.word)}</span>`).join(" ");
        resultBoxEl.classList.add("show");
        resultBoxEl.innerHTML = `
          <div class="score-head">
            <span>${msg}</span>
            <span class="score-badge ${cls}">${pct}% دقة</span>
          </div>
          <div class="score-words">${wordsHtml}</div>
          <div class="heard-txt">Heard: "${escHtml(transcript)}"</div>
        `;
      };

      recog.onerror = () => {
        resultBoxEl.classList.add("show");
        resultBoxEl.innerHTML = `<div style="font-size:12px;color:#fca5a5;">لم يتم التقاط صوت واضح — تأكد من السماح للميكروفون وتحدث قريباً من الهاتف.</div>`;
      };

      recog.onend = () => {
        btnEl.classList.remove("listening");
        btnEl.textContent = "🎤 قيّم نطقي AI";
        activeRecog = null;
      };

      try { recog.start(); } catch (e) {
        btnEl.classList.remove("listening");
        btnEl.textContent = "🎤 قيّم نطقي AI";
      }
    }

    function openTab(idx) {
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      const tabBtn = document.querySelector(`.tab[data-tab="${idx}"]`);
      if (tabBtn) tabBtn.classList.add("active");
      const panel = document.getElementById("tab" + idx);
      if (panel) panel.classList.add("active");
    }

    document.querySelectorAll(".tab").forEach(t => {
      t.onclick = () => openTab(parseInt(t.dataset.tab, 10));
    });
    document.getElementById("toggleTrBtn").onclick = () => {
      document.getElementById("transcriptBox").classList.toggle("hide-ar");
    };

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
        vipBadge.textContent = "👑 VIP";
        playSfx("win");
        addXP(100, "👑 تم تفعيل VIP بنجاح");
        renderList();
      } else {
        playSfx("wrong");
        document.getElementById("vipErr").textContent = "الكود غير صحيح — تأكد من كتابته أو اطلبه عبر واتساب.";
      }
    };

    function renderList() {
      const box = document.getElementById("unitsContainer");
      box.innerHTML = "";
      const all = lessonsData.slice().sort((a, b) => a.n - b.n);
      const unlocked = isVipUnlocked();
      const freeLimit = cfg.freeLessonsPerLevel || 2;

      unitNames.forEach((uName, uIdx) => {
        const uLessons = all.filter(l => Math.floor((l.n - 1) / 5) === uIdx);
        if (!uLessons.length) return;
        const h = document.createElement("div");
        h.className = "unit-header";
        h.textContent = uName;
        box.appendChild(h);

        const list = document.createElement("div");
        list.className = "lesson-list";
        uLessons.forEach(l => {
          const isDone = completed.includes(l.n);
          const isLocked = !unlocked && l.n > freeLimit;
          const card = document.createElement("div");
          card.className = "lesson-card" + (isDone ? " done" : "") + (isLocked ? " locked-lesson" : "");
          card.onclick = () => isLocked ? openVipModal() : openLesson(l.n);

          const freeTag = (!unlocked && l.n <= freeLimit) ? `<span class="tag-free">مجاني</span>` : "";
          card.innerHTML = `
            <div class="badge">${isLocked ? "🔒" : (isDone ? "✓" : l.n)}</div>
            <div class="l-meta">
              <div class="l-ar">${escHtml(l.ar)} ${freeTag}</div>
              <div class="l-en">${escHtml(l.en)}</div>
            </div>
            <div class="l-arrow">${isLocked ? "🔑" : "‹"}</div>
          `;
          list.appendChild(card);
        });
        box.appendChild(list);
      });

      const totalCount = all.length || 40;
      const pct = Math.round((completed.length / totalCount) * 100);
      document.getElementById("progressText").textContent = `${completed.length} / ${totalCount} درس (${pct}%)`;
      document.getElementById("progressBar").style.width = pct + "%";

      const certBanner = document.getElementById("certBanner");
      if (completed.length >= totalCount) certBanner.classList.add("show");
      else certBanner.classList.remove("show");
    }

    function openLesson(num) {
      const l = lessonsData.find(x => x.n === num);
      if (!l) return;

      const unlocked = isVipUnlocked();
      const freeLimit = cfg.freeLessonsPerLevel || 2;
      if (!unlocked && num > freeLimit) { openVipModal(); return; }

      currentNum = num;
      resetAB();
      stopRecorderIfRunning();
      recPlayback.style.display = "none";
      recStatus.textContent = "سجّل نفسك وأنت بتقرأ الحوار كامل واسمع صوتك";

      document.getElementById("listView").style.display = "none";
      document.getElementById("lessonView").style.display = "block";
      document.getElementById("homeLink").style.display = "none";
      document.getElementById("backToList").style.display = "inline-block";
      document.getElementById("topTitle").innerHTML = `${lvl.code} • الدرس <span>${l.n}</span>`;

      document.getElementById("roomAr").textContent = l.ar;
      document.getElementById("roomEn").textContent = l.en;

      const prefix = (cfg.audioPaths && cfg.audioPaths[levelKey]) || `audio/${levelKey}/${levelKey}_`;
      audio.src = `${prefix}${pad(l.n)}.mp3`;
      scrubBar.value = 0; curTimeEl.textContent = "0:00"; durTimeEl.textContent = "0:00";

      // تبويب 2: فخاخ النطق مع زر السماع + الحفظ بالمفضلة
      const trapsBox = document.getElementById("trapsBox");
      trapsBox.innerHTML = "";
      (l.traps || []).forEach(t => {
        const card = document.createElement("div");
        card.className = "trap-card";
        const saved = isPhraseSaved(t.p);
        card.innerHTML = `
          <div class="trap-head">
            <div class="trap-phrase" style="margin-bottom:0;">${escHtml(t.p)}</div>
            <div class="trap-actions">
              <button class="icon-mini-btn spk-btn">🔊 اسمع</button>
              <button class="icon-mini-btn star-btn ${saved ? "saved" : ""}">${saved ? "★ محفوظ" : "☆ حفظ"}</button>
            </div>
          </div>
          <div class="trap-tip">${escHtml(t.t)}</div>
        `;
        card.querySelector(".spk-btn").onclick = () => speakUS(t.p);
        const starBtn = card.querySelector(".star-btn");
        starBtn.onclick = () => {
          const nowSaved = toggleSavePhrase(t.p, t.t, lvl.code);
          starBtn.classList.toggle("saved", nowSaved);
          starBtn.textContent = nowSaved ? "★ محفوظ" : "☆ حفظ";
          if (nowSaved) showToast("⭐ تم الحفظ في بنك التعبيرات!");
        };
        trapsBox.appendChild(card);
      });

      // تبويب 3: النص والترجمة
      const trBox = document.getElementById("transcriptBox");
      trBox.classList.remove("hide-ar");
      trBox.innerHTML = (l.lines || []).map(line => `
        <div class="line-card spk-${line[0]}">
          <div class="line-en">${escHtml(line[1])}</div>
          <div class="line-ar">${escHtml(line[2])}</div>
        </div>
      `).join("");

      // تبويب 4: استوديو الترديد + مقيّم النطق الذكي AI
      const shadowBox = document.getElementById("shadowBox");
      shadowBox.innerHTML = "";
      (l.shadow || []).forEach((s, i) => {
        const card = document.createElement("div");
        card.className = "shadow-card";
        const saved = isPhraseSaved(s);
        card.innerHTML = `
          <div class="shadow-top">
            <div class="shadow-num">${i + 1}</div>
            <div class="shadow-en">${escHtml(s)}</div>
          </div>
          <div class="shadow-actions">
            <button class="icon-mini-btn ai-btn" style="border-color:var(--accent);color:var(--accent);">🎤 قيّم نطقي AI</button>
            <button class="icon-mini-btn spk-btn">🔊 اسمع</button>
            <button class="icon-mini-btn star-btn ${saved ? "saved" : ""}">${saved ? "★ محفوظ" : "☆ حفظ"}</button>
          </div>
          <div class="score-box"></div>
        `;
        const aiBtn = card.querySelector(".ai-btn");
        const scoreBox = card.querySelector(".score-box");
        aiBtn.onclick = () => runPronunciationCheck(s, aiBtn, scoreBox);
        card.querySelector(".spk-btn").onclick = () => speakUS(s);
        const starBtn = card.querySelector(".star-btn");
        starBtn.onclick = () => {
          const nowSaved = toggleSavePhrase(s, `جملة ترديد من درس: ${l.ar}`, lvl.code);
          starBtn.classList.toggle("saved", nowSaved);
          starBtn.textContent = nowSaved ? "★ محفوظ" : "☆ حفظ";
          if (nowSaved) showToast("⭐ تم الحفظ في بنك التعبيرات!");
        };
        shadowBox.appendChild(card);
      });

      // تبويب 5: الاختبار مع المؤثرات الصوتية
      document.getElementById("quizBox").innerHTML = (l.quiz || []).map((q, qi) => `
        <div class="quiz-q" id="qq-${qi}">
          <p>${qi + 1}. ${escHtml(q.q)}</p>
          ${q.o.map((opt, oi) => `<button class="opt-btn" data-qi="${qi}" data-oi="${oi}" data-a="${q.a}">${escHtml(opt)}</button>`).join("")}
          <div class="quiz-exp" id="qexp-${qi}">💡 ${escHtml(q.e)}</div>
        </div>
      `).join("");

      document.querySelectorAll("#quizBox .opt-btn").forEach(btn => {
        btn.onclick = () => {
          const qi = parseInt(btn.dataset.qi, 10);
          const oi = parseInt(btn.dataset.oi, 10);
          const correct = parseInt(btn.dataset.a, 10);
          const parent = document.getElementById("qq-" + qi);
          const btns = parent.querySelectorAll(".opt-btn");
          btns.forEach(b => b.disabled = true);
          if (oi === correct) {
            btn.classList.add("correct");
            playSfx("correct");
            addXP(10, "✅ إجابة صحيحة");
          } else {
            btn.classList.add("wrong");
            btns[correct].classList.add("correct");
            playSfx("wrong");
          }
          document.getElementById("qexp-" + qi).style.display = "block";
        };
      });

      document.getElementById("prevLessonBtn").style.visibility = num > 1 ? "visible" : "hidden";
      document.getElementById("nextLessonBtn").style.visibility = num < lessonsData.length ? "visible" : "hidden";

      updateDoneBtn();
      openTab(0);
      window.scrollTo(0, 0);
    }

    document.getElementById("prevLessonBtn").onclick = () => openLesson(currentNum - 1);
    document.getElementById("nextLessonBtn").onclick = () => openLesson(currentNum + 1);

    function closeLesson() {
      audio.pause();
      resetAB();
      stopRecorderIfRunning();
      document.getElementById("lessonView").style.display = "none";
      document.getElementById("listView").style.display = "block";
      document.getElementById("homeLink").style.display = "inline-block";
      document.getElementById("backToList").style.display = "none";
      document.getElementById("topTitle").innerHTML = `${lvl.name} <span>${lvl.code}</span>`;
      renderList();
    }
    document.getElementById("backToList").onclick = closeLesson;

    function updateDoneBtn() {
      const b = document.getElementById("doneBtn");
      const isDone = completed.includes(currentNum);
      b.className = "done-btn" + (isDone ? " is-done" : "");
      b.textContent = isDone ? "
