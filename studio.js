// =====================================================
// محرك الاستوديو الاحترافي - American Listening Pro
// =====================================================
(function () {
  const DEFAULT_CFG = window.PLATFORM_CONFIG || {};

  // دعم التعديل المباشر للبراند من لوحة المدير (White-Label Demo)
  function getConfig() {
    try {
      const ov = JSON.parse(localStorage.getItem("alp_brand_override") || "null");
      if (ov && typeof ov === "object") {
        return Object.assign({}, DEFAULT_CFG, ov);
      }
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

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  // التحقق من صحة كود التفعيل (يدعم الأكواد اليدوية + أكواد لوحة المدير الذكية PRO-XXXX-CC)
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
      for (let i = 0; i < body.length; i++) {
        sum += body.charCodeAt(i) * (i + 7);
      }
      for (let i = 0; i < salt.length; i++) {
        sum += salt.charCodeAt(i) * (i + 3);
      }
      return (sum % 97) === check;
    }
    return false;
  }

  function isVipUnlocked() {
    const cfg = getConfig();
    if (!cfg.enablePaywall) return true;
    return localStorage.getItem("alp_vip_unlocked") === "true";
  }

  // نظام التحفيز (Streak + XP)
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

  function getXP() {
    return parseInt(localStorage.getItem("alp_xp") || "0", 10);
  }

  function addXP(points) {
    const total = getXP() + points;
    localStorage.setItem("alp_xp", String(total));
    const el = document.getElementById("xpPill");
    if (el) el.textContent = `⚡ ${total} XP`;
  }

  window.initStudioLevel = function (levelKey, lessonsData, unitNames) {
    const cfg = getConfig();
    const lvl = (cfg.levels && cfg.levels[levelKey]) || {
      code: levelKey.toUpperCase(),
      name: "المستوى",
      accent: "#38bdf8",
      accent2: "#0284c7",
      storageKey: `${levelKey}_done_v1`
    };

    // تفعيل لون المستوى المميز
    const root = document.documentElement;
    root.style.setProperty("--accent", lvl.accent);
    root.style.setProperty("--accent-2", lvl.accent2);
    root.style.setProperty("--accent-glow", hexToRgba(lvl.accent, 0.24));

    document.title = `${lvl.name} ${lvl.code} | ${cfg.brandName || "أكاديمية الاستماع الأمريكي"}`;

    let completed = [];
    try {
      completed = JSON.parse(localStorage.getItem(lvl.storageKey) || "[]");
    } catch (e) {
      completed = [];
    }

    const streak = updateStreak();
    let currentNum = 1;
    let loopA = null;
    let loopB = null;
    let mediaRecorder = null;
    let recChunks = [];
    let recUrl = null;

    // بناء واجهة الصفحة بالكامل تلقائياً
    const waText = encodeURIComponent(cfg.supportMessage || "أهلاً، عايز كود تفعيل المنصة");
    const waUrl = `https://wa.me/${cfg.whatsappNumber || "201000000000"}?text=${waText}`;

    const waveBarsHtml = Array.from({ length: 24 }, (_, i) => {
      const delay = ((i % 7) * 0.11).toFixed(2);
      const dur = (0.55 + (i % 5) * 0.12).toFixed(2);
      return `<span class="wave-bar" style="animation-delay:${delay}s;animation-duration:${dur}s"></span>`;
    }).join("");

    document.body.innerHTML = `
      <div class="topbar">
        <div class="brand-wrap">
          <h1 id="topTitle">${lvl.name} <span>${lvl.code}</span></h1>
        </div>
        <div class="gamify-pills">
          <span class="g-pill" title="أيام الالتزام">🔥 ${streak}</span>
          <span class="g-pill" id="xpPill" title="نقاط الخبرة">⚡ ${getXP()} XP</span>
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
          <button class="tab" data-tab="3">4️⃣ استوديو الترديد</button>
          <button class="tab" data-tab="4">5️⃣ الاختبار</button>
        </div>

        <div class="panel active" id="tab0">
          <h3>🎧 الخطوة 1: الاستماع الأعمى</h3>
          <p class="hint">اسمع الحوار بالسرعة الأمريكية الطبيعية أولاً بدون فتح النص. تقدر تستخدم زر <strong>تكرار A-B</strong> لتكرار أي جملة صعبة أوتوماتيك لحد ما أذنك تلقطها 100%.</p>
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
          <p class="hint">أهم التعبيرات والاختصارات الأمريكية اللي بتتقال بسرعة في الدرس:</p>
          <div id="trapsBox"></div>
        </div>

        <div class="panel" id="tab2">
          <h3>📜 الخطوة 3: النص الكامل والترجمة</h3>
          <button class="toggle-tr" id="toggleTrBtn">إخفاء / إظهار الترجمة العربية</button>
          <div id="transcriptBox"></div>
        </div>

        <div class="panel" id="tab3">
          <h3>🗣️ الخطوة 4: استوديو الترديد (Shadowing)</h3>
          <p class="hint">سجّل صوتك وأنت بتردد الجمل، واسمع نطقك مباشرة عشان تقارنه بصوت المتحدث الأمريكي:</p>
          <div class="recorder-box">
            <div class="rec-title">🎙️ مسجّل النطق الشخصي</div>
            <div class="rec-sub" id="recStatus">اضغط تسجيل وردّد جملة من الجمل تحت بصوت واضح</div>
            <div class="rec-controls">
              <button class="rec-btn" id="recBtn">● ابدأ التسجيل</button>
            </div>
            <div class="rec-playback" id="recPlayback">
              <audio id="recAudio" controls></audio>
            </div>
          </div>
          <div id="shadowBox"></div>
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
    `;

    // عناصر التحكم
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

    // وظائف مشغل الصوت والموجات
    playFab.onclick = () => {
      if (audio.paused) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    };

    audio.addEventListener("play", () => {
      playFab.textContent = "⏸";
      waveBox.classList.add("playing");
    });

    audio.addEventListener("pause", () => {
      playFab.textContent = "▶";
      waveBox.classList.remove("playing");
    });

    audio.addEventListener("ended", () => {
      playFab.textContent = "▶";
      waveBox.classList.remove("playing");
    });

    audio.addEventListener("loadedmetadata", () => {
      scrubBar.max = audio.duration || 100;
      durTimeEl.textContent = fmtTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
      if (loopA !== null && loopB !== null && audio.currentTime >= loopB) {
        audio.currentTime = loopA;
      }
      scrubBar.value = audio.currentTime;
      curTimeEl.textContent = fmtTime(audio.currentTime);
    });

    scrubBar.addEventListener("input", () => {
      audio.currentTime = parseFloat(scrubBar.value);
    });

    document.getElementById("skipBack").onclick = () => {
      audio.currentTime = Math.max(0, audio.currentTime - 10);
    };

    document.getElementById("skipFwd").onclick = () => {
      audio.currentTime = Math.min(audio.duration || 999, audio.currentTime + 10);
    };

    document.querySelectorAll(".spd").forEach(btn => {
      btn.onclick = () => {
        audio.playbackRate = parseFloat(btn.dataset.rate);
        document.querySelectorAll(".spd").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      };
    });

    function resetAB() {
      loopA = null;
      loopB = null;
      abLoopBtn.classList.remove("ab-active");
      abLoopBtn.textContent = "🔁 تكرار A-B";
    }

    abLoopBtn.onclick = () => {
      if (loopA === null) {
        loopA = audio.currentTime;
        abLoopBtn.classList.add("ab-active");
        abLoopBtn.textContent = `A: ${fmtTime(loopA)} • حدد B`;
      } else if (loopB === null) {
        if (audio.currentTime <= loopA + 0.5) {
          resetAB();
          return;
        }
        loopB = audio.currentTime;
        abLoopBtn.textContent = `🔁 ${fmtTime(loopA)} - ${fmtTime(loopB)}`;
        audio.currentTime = loopA;
        audio.play().catch(() => {});
      } else {
        resetAB();
      }
    };

    // مسجّل الصوت (Shadowing Recorder)
    function stopRecorderIfRunning() {
      if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
      }
    }

    recBtn.onclick = async () => {
      if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        recStatus.textContent = "المتصفح لا يدعم التسجيل الصوتي — جرّب Chrome أو Safari.";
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
          recStatus.textContent = "تم التسجيل! اسمع صوتك وقارنه بالمتحدث الأمريكي (+15 XP)";
          addXP(15);
        };
        mediaRecorder.start();
        recBtn.classList.add("recording");
        recBtn.textContent = "⏹ إيقاف التسجيل";
        recStatus.textContent = "جاري التسجيل الآن... ردّد الجملة بصوت واضح!";
      } catch (err) {
        recStatus.textContent = "يرجى السماح بصلاحية الميكروفون من المتصفح لتسجيل نطقك.";
      }
    };

    // التبويبات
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

    // بوابة VIP
    function openVipModal() {
      document.getElementById("vipErr").textContent = "";
      document.getElementById("vipCodeInput").value = "";
      vipModal.classList.add("open");
    }

    vipBadge.onclick = () => {
      if (!isVipUnlocked()) openVipModal();
    };

    document.getElementById("vipCloseBtn").onclick = () => vipModal.classList.remove("open");

    document.getElementById("vipActivateBtn").onclick = () => {
      const val = document.getElementById("vipCodeInput").value;
      if (verifyCode(val)) {
        localStorage.setItem("alp_vip_unlocked", "true");
        vipModal.classList.remove("open");
        vipBadge.textContent = "👑 VIP";
        addXP(100);
        renderList();
      } else {
        document.getElementById("vipErr").textContent = "الكود غير صحيح — تأكد من كتابته بشكل سليم أو تواصل عبر واتساب.";
      }
    };

    // عرض قائمة الدروس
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
              <div class="l-ar">${l.ar} ${freeTag}</div>
              <div class="l-en">${l.en}</div>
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

    // فتح درس
    function openLesson(num) {
      const l = lessonsData.find(x => x.n === num);
      if (!l) return;

      const unlocked = isVipUnlocked();
      const freeLimit = cfg.freeLessonsPerLevel || 2;
      if (!unlocked && num > freeLimit) {
        openVipModal();
        return;
      }

      currentNum = num;
      resetAB();
      stopRecorderIfRunning();
      recPlayback.style.display = "none";
      recStatus.textContent = "اضغط تسجيل وردّد جملة من الجمل تحت بصوت واضح";

      document.getElementById("listView").style.display = "none";
      document.getElementById("lessonView").style.display = "block";
      document.getElementById("homeLink").style.display = "none";
      document.getElementById("backToList").style.display = "inline-block";
      document.getElementById("topTitle").innerHTML = `${lvl.code} • الدرس <span>${l.n}</span>`;

      document.getElementById("roomAr").textContent = l.ar;
      document.getElementById("roomEn").textContent = l.en;

      const prefix = (cfg.audioPaths && cfg.audioPaths[levelKey]) || `audio/${levelKey}/${levelKey}_`;
      audio.src = `${prefix}${pad(l.n)}.mp3`;
      scrubBar.value = 0;
      curTimeEl.textContent = "0:00";
      durTimeEl.textContent = "0:00";

      document.getElementById("trapsBox").innerHTML = (l.traps || []).map(t => `
        <div class="trap-card">
          <div class="trap-phrase">${t.p}</div>
          <div class="trap-tip">${t.t}</div>
        </div>
      `).join("");

      const trBox = document.getElementById("transcriptBox");
      trBox.classList.remove("hide-ar");
      trBox.innerHTML = (l.lines || []).map(line => `
        <div class="line-card spk-${line[0]}">
          <div class="line-en">${line[1]}</div>
          <div class="line-ar">${line[2]}</div>
        </div>
      `).join("");

      document.getElementById("shadowBox").innerHTML = (l.shadow || []).map((s, i) => `
        <div class="shadow-item">
          <div class="shadow-num">${i + 1}</div>
          <div class="shadow-en">${s}</div>
        </div>
      `).join("");

      document.getElementById("quizBox").innerHTML = (l.quiz || []).map((q, qi) => `
        <div class="quiz-q" id="qq-${qi}">
          <p>${qi + 1}. ${q.q}</p>
          ${q.o.map((opt, oi) => `<button class="opt-btn" data-qi="${qi}" data-oi="${oi}" data-a="${q.a}">${opt}</button>`).join("")}
          <div class="quiz-exp" id="qexp-${qi}">💡 ${q.e}</div>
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
            addXP(10);
          } else {
            btn.classList.add("wrong");
            btns[correct].classList.add("correct");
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
      b.textContent = isDone ? "✓ مكتمل" : "✓ تم الإنجاز";
    }

    document.getElementById("doneBtn").onclick = () => {
      if (completed.includes(currentNum)) {
        completed = completed.filter(x => x !== currentNum);
      } else {
        completed.push(currentNum);
        addXP(25);
      }
      localStorage.setItem(lvl.storageKey, JSON.stringify(completed));
      updateDoneBtn();
    };

    renderList();
  };
})();
