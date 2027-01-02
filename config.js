window.PLATFORM_CONFIG = {
  // 1. هوية المنصة
  brandName: "أكاديمية الاستماع الأمريكي",
  brandEn: "AMERICAN LISTENING PRO",
  tagline: "افهم الأمريكان بالسرعة الطبيعية بدون ترجمة في عقلك",

  // 2. بيانات الواتساب والبيع (عرض موحّد: 100 ج.م مرة واحدة مدى الحياة)
  whatsappNumber: "201098872363",
  vodafoneCashNumber: "01098872363",
  priceProEgp: 100,
  supportMessage:
    "أهلاً، جرّبت الدروس المجانية في أكاديمية الاستماع الأمريكي وعايز أفعّل باقة PRO (100 ج.م مدى الحياة) عبر فودافون كاش (01098872363).",

  // 3. إعدادات القفل والتجربة المجانية الذكية (تذوّق مجاني من كل مستوى وأداة)
  enablePaywall: true,
  freeLessonsByLevel: {
    a1: 5,
    a2: 2,
    b1: 2,
    b2: 2
  },
  freeAccentSecrets: 3,
  freeGrammarRules: 3,
  freeReadingPerLevel: 2,

  // 4. أكواد تفعيل ثابتة اختيارية (بالإضافة للأكواد المولّدة من admin.html)
  validCodes: [],

  // 5. مسارات ملفات الصوت (en-US-AndrewNeural)
  audioPaths: {
    a1: "audio/a1/a1_",
    a2: "audio/a2/a2_",
    b1: "audio/b1/b1_",
    b2: "audio/b2/b2_",
    reading: "audio/reading/",
    grammar: "audio/grammar/",
    accent: "audio/accent/"
  },

  // 6. إعدادات المستويات الأربعة ومفاتيح حفظ التقدم
  levels: {
    a1: {
      code: "A1",
      name: "المستوى الأول",
      accent: "#38bdf8",
      accent2: "#0284c7",
      storageKey: "a1_done_v2",
      tier: "freemium"
    },
    a2: {
      code: "A2",
      name: "المستوى الثاني",
      accent: "#a855f7",
      accent2: "#7e22ce",
      storageKey: "a2_done_v1",
      tier: "pro"
    },
    b1: {
      code: "B1",
      name: "المستوى الثالث",
      accent: "#10b981",
      accent2: "#059669",
      storageKey: "b1_done_v1",
      tier: "pro"
    },
    b2: {
      code: "B2",
      name: "المستوى الرابع",
      accent: "#f59e0b",
      accent2: "#d97706",
      storageKey: "b2_done_v1",
      tier: "pro"
    }
  }
};

// =========================================================================
// Unified Auth, Dual-Format Code Verification & Luxury 100 EGP Upgrade Modal
// =========================================================================
(function () {
  function getConfig() {
    var base = window.PLATFORM_CONFIG || {};
    try {
      var ov = JSON.parse(localStorage.getItem("alp_brand_override") || "null");
      if (ov && typeof ov === "object") return Object.assign({}, base, ov);
    } catch (e) {}
    return base;
  }

  function isPro() {
    var cfg = getConfig();
    if (cfg.enablePaywall === false) return true;
    return localStorage.getItem("alp_vip_unlocked") === "true";
  }

  function getFreeLessonLimit(levelKey) {
    var cfg = getConfig();
    if (cfg.freeLessonsByLevel && typeof cfg.freeLessonsByLevel[levelKey] === "number") {
      return cfg.freeLessonsByLevel[levelKey];
    }
    return levelKey === "a1" ? 5 : 2;
  }

  // Accepts BOTH admin.html format (PRO-XXXX-YYYY, KING_ALEX_2026_SECURE)
  // AND legacy format (PRO-XXXX-YY, ALP_2026_KING) + manual validCodes
  function verifyCode(rawCode) {
    var cfg = getConfig();
    var code = String(rawCode || "").trim().toUpperCase();
    if (!code) return false;

    var manual = (cfg.validCodes || []).map(function (c) {
      return String(c || "").trim().toUpperCase();
    });
    if (manual.indexOf(code) !== -1) return true;

    // Format 1: PRO-XXXX-YYYY (admin.html & key-generator.html)
    var m4 = code.match(/^(PRO-[A-Z0-9]{4})-(\d{4})$/);
    if (m4) {
      var payload = m4[1];
      var expected = m4[2];
      var str = payload + "|KING_ALEX_2026_SECURE";
      var hash = 0;
      for (var i = 0; i < str.length; i++) {
        hash = (hash * 31 + str.charCodeAt(i) * (i + 5)) % 10000;
      }
      if (String(hash).padStart(4, "0") === expected) return true;
    }

    // Format 2: PRO-XXXX-YY (legacy studio.js & certificate.html)
    var m2 = code.match(/^PRO-([A-Z0-9]{4})-(\d{2})$/);
    if (m2) {
      var body = m2[1];
      var check = parseInt(m2[2], 10);
      var salt = "ALP_2026_KING";
      var sum = 0;
      for (var j = 0; j < body.length; j++) sum += body.charCodeAt(j) * (j + 7);
      for (var k = 0; k < salt.length; k++) sum += salt.charCodeAt(k) * (k + 3);
      if (sum % 97 === check) return true;
    }

    return false;
  }

  function unlockPro(rawCode) {
    if (!verifyCode(rawCode)) return false;
    localStorage.setItem("alp_vip_unlocked", "true");
    try {
      window.dispatchEvent(new CustomEvent("alp:pro-unlocked"));
    } catch (e) {}
    return true;
  }

  function getWhatsappUrl(customMessage) {
    var cfg = getConfig();
    var phone = cfg.whatsappNumber || "201098872363";
    var msg =
      customMessage ||
      cfg.supportMessage ||
      "أهلاً، عايز أفعّل باقة PRO في أكاديمية الاستماع الأمريكي (100 ج.م مدى الحياة) عبر فودافون كاش (01098872363).";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
  }

  function ensureModalDom() {
    if (document.getElementById("alpUnifiedModal")) return;
    var style = document.createElement("style");
    style.id = "alpUnifiedModalStyles";
    style.textContent = [
      "#alpUnifiedModal{position:fixed;inset:0;background:rgba(2,4,10,0.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);display:none;align-items:center;justify-content:center;padding:16px;z-index:9999;direction:rtl;font-family:'Cairo',system-ui,sans-serif;}",
      "#alpUnifiedModal.open{display:flex;}",
      ".alp-um-card{background:linear-gradient(160deg,#131826,#080a11);border:1px solid rgba(212,175,55,0.48);border-radius:24px;padding:22px 18px 18px;width:100%;max-width:420px;text-align:center;color:#f8fafc;box-shadow:0 30px 70px rgba(0,0,0,0.82);max-height:92vh;overflow-y:auto;}",
      ".alp-um-crown{width:50px;height:50px;border-radius:16px;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;background:rgba(212,175,55,0.14);border:1px solid rgba(212,175,55,0.42);color:#f6df96;}",
      ".alp-um-title{font-size:18px;font-weight:900;margin:0 0 6px;color:#fff;}",
      ".alp-um-reason{font-size:12.5px;color:#cbd5e1;line-height:1.6;margin:0 0 12px;}",
      ".alp-um-price{background:linear-gradient(150deg,rgba(212,175,55,0.15),rgba(16,185,129,0.08));border:1px solid rgba(212,175,55,0.45);border-radius:16px;padding:12px;margin-bottom:12px;}",
      ".alp-um-price-val{font-size:24px;font-weight:900;color:#f6df96;line-height:1.2;}",
      ".alp-um-price-sub{font-size:11.5px;color:#cbd5e1;margin-top:4px;line-height:1.5;}",
      ".alp-um-paybox{display:flex;align-items:center;justify-content:space-between;gap:8px;background:rgba(4,6,12,0.85);border:1px dashed rgba(56,189,248,0.45);border-radius:13px;padding:9px 12px;margin-bottom:10px;text-align:right;}",
      ".alp-um-paynum{font-family:'Plus Jakarta Sans',monospace;font-size:14px;font-weight:800;color:#38bdf8;direction:ltr;display:inline-block;}",
      ".alp-um-copy{background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;border-radius:9px;padding:6px 11px;font-size:11.5px;font-weight:800;cursor:pointer;font-family:inherit;white-space:nowrap;}",
      ".alp-um-input{width:100%;background:#04060c;border:1px solid rgba(255,255,255,0.18);border-radius:12px;padding:12px;color:#fff;font-family:'Plus Jakarta Sans',monospace;font-size:14.5px;font-weight:800;text-align:center;letter-spacing:1.5px;text-transform:uppercase;direction:ltr;outline:none;box-sizing:border-box;}",
      ".alp-um-input:focus{border-color:#d4af37;box-shadow:0 0 0 3px rgba(212,175,55,0.18);}",
      ".alp-um-err{color:#f87171;font-size:11.5px;font-weight:700;min-height:18px;margin:5px 0 7px;}",
      ".alp-um-btn{width:100%;border:none;border-radius:13px;padding:12px;font-size:13.5px;font-weight:900;cursor:pointer;font-family:inherit;background:linear-gradient(135deg,#f6df96,#d4af37);color:#090702;box-shadow:0 10px 24px rgba(212,175,55,0.28);}",
      ".alp-um-wa{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;box-sizing:border-box;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.45);color:#6ee7b7;text-decoration:none;padding:11px;border-radius:13px;font-size:13px;font-weight:800;margin-top:9px;}",
      ".alp-um-close{background:transparent;border:none;color:#8492a8;font-size:12.5px;font-weight:700;cursor:pointer;margin-top:11px;padding:5px 10px;font-family:inherit;}"
    ].join("");
    document.head.appendChild(style);

    var cfg = getConfig();
    var cashNum = cfg.vodafoneCashNumber || "01098872363";
    var price = cfg.priceProEgp || 100;

    var wrap = document.createElement("div");
    wrap.id = "alpUnifiedModal";
    wrap.innerHTML = [
      '<div class="alp-um-card">',
        '<div class="alp-um-crown" aria-hidden="true">',
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="#f6df96"><path d="M2 18h20v2H2v-2zm0-2l2-10 5 4 3-6 3 6 5-4 2 10H2z"/></svg>',
        '</div>',
        '<h2 class="alp-um-title">افتح أكاديمية الاستماع PRO بالكامل</h2>',
        '<p class="alp-um-reason" id="alpUmReason">افتح جميع المستويات (A1–B2 • 160 درس) + معمل اللهجة + قواعد الشارع + مختبر القراءة + الشهادات.</p>',
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px;text-align:right;font-size:11.5px;font-weight:800;color:#e2e8f0;">',
          '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:7px 9px;">✅ 160 درس A1–B2</div>',
          '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:7px 9px;">✅ 200 قصة + 20 رواية</div>',
          '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:7px 9px;">✅ محاكي الكول سنتر</div>',
          '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:7px 9px;">✅ وضع المواصلات والنوم</div>',
          '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:7px 9px;">✅ معمل اللهجة والقواعد</div>',
          '<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:7px 9px;">✅ شهادات + تحديثات للأبد</div>',
        '</div>',
        '<div class="alp-um-price">',
          '<div style="font-size:11px;font-weight:900;color:#fbbf24;margin-bottom:3px;">🔥 عرض أول 100 مشترك في 2027 • وفر 67%</div>',
          '<div class="alp-um-price-val"><span style="text-decoration:line-through;font-size:14px;color:#94a3b8;margin-left:6px;">300 ج.م</span>' + price + ' ج.م <span style="font-size:12px;font-weight:800;color:#6ee7b7;">• مدى الحياة</span></div>',
          '<div class="alp-um-price-sub">دفع مرة واحدة بدون تجديد شهري • تفعيل فوري خلال 60 ثانية على واتساب</div>',
        '</div>',
        '<div class="alp-um-paybox">',
          '<div>',
            '<div style="font-size:11px;color:#94a3b8;font-weight:700;">فودافون كاش:</div>',
            '<span class="alp-um-paynum" id="alpUmCashNum">' + cashNum + '</span>',
          '</div>',
          '<button type="button" class="alp-um-copy" id="alpUmCopyBtn">📋 نسخ الرقم</button>',
        '</div>',
        '<input type="text" id="alpUmInput" class="alp-um-input" placeholder="PRO-XXXX-XXXX" autocomplete="off" />',
        '<div class="alp-um-err" id="alpUmErr"></div>',
        '<button type="button" class="alp-um-btn" id="alpUmActivate">🔓 تفعيل باقة PRO الآن</button>',
        '<a href="' + getWhatsappUrl() + '" target="_blank" rel="noopener noreferrer" class="alp-um-wa" id="alpUmWa">💬 حوّلت المبلغ؟ اطلب الكود على واتساب</a>',
        '<button type="button" class="alp-um-close" id="alpUmClose">إغلاق والمتابعة في الجزء المجاني</button>',
      '</div>'
    ].join("");
    document.body.appendChild(wrap);

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) wrap.classList.remove("open");
    });
    document.getElementById("alpUmClose").onclick = function () {
      wrap.classList.remove("open");
    };
    document.getElementById("alpUmCopyBtn").onclick = function () {
      var btn = document.getElementById("alpUmCopyBtn");
      var num = document.getElementById("alpUmCashNum").textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(num).then(function () {
          btn.textContent = "✅ تم النسخ!";
          setTimeout(function () { btn.textContent = "📋 نسخ الرقم"; }, 2200);
        }).catch(function () {
          btn.textContent = num;
        });
      } else {
        btn.textContent = num;
      }
    };
  }

  var activeOnUnlocked = null;

  function openUpgradeModal(reasonText, onUnlocked) {
    ensureModalDom();
    activeOnUnlocked = typeof onUnlocked === "function" ? onUnlocked : null;
    var modal = document.getElementById("alpUnifiedModal");
    var reasonEl = document.getElementById("alpUmReason");
    var inputEl = document.getElementById("alpUmInput");
    var errEl = document.getElementById("alpUmErr");
    var waEl = document.getElementById("alpUmWa");

    if (reasonText) {
      reasonEl.textContent = reasonText;
    } else {
      reasonEl.textContent =
        "افتح جميع المستويات (A1–B2 • 160 درس) + معمل اللهجة + قواعد الشارع + مختبر القراءة + تقييم النطق AI والشهادات.";
    }
    waEl.href = getWhatsappUrl();
    inputEl.value = "";
    errEl.textContent = "";

    var actBtn = document.getElementById("alpUmActivate");
    actBtn.onclick = function () {
      if (unlockPro(inputEl.value)) {
        modal.classList.remove("open");
        if (activeOnUnlocked) activeOnUnlocked();
      } else {
        errEl.textContent = "الكود غير صحيح — تأكد من نسخه كاملاً أو تواصل معنا على واتساب.";
      }
    };
    inputEl.onkeydown = function (e) {
      if (e.key === "Enter") actBtn.click();
    };
    modal.classList.add("open");
  }

  window.ALP_AUTH = {
    getConfig: getConfig,
    isPro: isPro,
    getFreeLessonLimit: getFreeLessonLimit,
    verifyCode: verifyCode,
    unlockPro: unlockPro,
    getWhatsappUrl: getWhatsappUrl,
    openUpgradeModal: openUpgradeModal
  };
})();

/* === ALP_V42_GLOBAL_UX === */
(function () {
  var savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("alp_theme") === "light" ? "light" : "dark";
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", savedTheme);

  function getPageName() {
    var p = (location.pathname || "").split("/").pop() || "index.html";
    return p.toLowerCase();
  }

  function applyTheme(t) {
    var next = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("alp_theme", next); } catch (e) {}
    var dockThemeIco = document.getElementById("alpDockThemeIco");
    var dockThemeLbl = document.getElementById("alpDockThemeLbl");
    if (dockThemeIco) dockThemeIco.textContent = next === "light" ? "🌙" : "☀️";
    if (dockThemeLbl) dockThemeLbl.textContent = next === "light" ? "غامق" : "فاتح";
    var homeBtn = document.getElementById("themeToggle");
    if (homeBtn) homeBtn.textContent = next === "light" ? "🌙" : "☀️";
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(cur === "light" ? "dark" : "light");
  }

  function collectAlpData() {
    var data = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && (k.indexOf("alp_") === 0 || k === "vip_unlocked" || k === "pro_unlocked")) {
          data[k] = localStorage.getItem(k);
        }
      }
    } catch (e) {}
    return {
      v: 42,
      ts: new Date().toISOString(),
      data: data
    };
  }

  function encodeBackup(obj) {
    var json = JSON.stringify(obj);
    var bytes = new TextEncoder().encode(json);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return "ALP-BK-" + btoa(bin);
  }

  function decodeBackup(raw) {
    var str = String(raw || "").trim();
    if (!str) throw new Error("empty");
    if (str.indexOf("ALP-BK-") === 0) {
      var bin = atob(str.slice(7));
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      str = new TextDecoder().decode(bytes);
    }
    var parsed = JSON.parse(str);
    var payload = parsed && parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
    if (!payload || typeof payload !== "object") throw new Error("invalid");
    return payload;
  }

  function restorePayload(payload) {
    var count = 0;
    Object.keys(payload).forEach(function (k) {
      if (k.indexOf("alp_") === 0 || k === "vip_unlocked" || k === "pro_unlocked") {
        localStorage.setItem(k, String(payload[k]));
        count++;
      }
    });
    return count;
  }

  function injectGlobalStyles() {
    if (document.getElementById("alpV42Styles")) return;
    var page = getPageName();
    var isSubpage = ["interview.html", "roleplay.html", "shadowing.html", "stories.html", "podcast.html", "coach.html", "flashcards.html", "dictation.html", "reels.html", "callcenter.html", "accent.html", "grammar.html", "reading.html", "placement.html", "certificate.html"].indexOf(page) !== -1;

    var css = "";
    if (isSubpage) {
      css +=
        'body { padding-bottom: 92px !important; }\n' +
        'html[data-theme="light"] body { background: linear-gradient(180deg, #faf7f2 0%, #f3ede2 100%) !important; color: #171c26 !important; }\n' +
        'html[data-theme="light"] .topbar, html[data-theme="light"] header, html[data-theme="light"] .sticky-head { background: rgba(250,247,242,0.92) !important; border-color: rgba(18,24,38,0.10) !important; color: #171c26 !important; }\n' +
        'html[data-theme="light"] .card, html[data-theme="light"] .panel, html[data-theme="light"] .box, html[data-theme="light"] .word-card, html[data-theme="light"] .lesson-card, html[data-theme="light"] .q-card, html[data-theme="light"] .cert-card, html[data-theme="light"] .stat-card, html[data-theme="light"] .hero, html[data-theme="light"] .intro-card, html[data-theme="light"] .result-card { background: #ffffff !important; border-color: rgba(18,24,38,0.11) !important; color: #171c26 !important; box-shadow: 0 10px 28px rgba(18,24,38,0.06) !important; }\n' +
        'html[data-theme="light"] h1, html[data-theme="light"] h2, html[data-theme="light"] h3, html[data-theme="light"] .q-en, html[data-theme="light"] .title, html[data-theme="light"] .word-en, html[data-theme="light"] .ans-en { color: #111827 !important; }\n' +
        'html[data-theme="light"] p, html[data-theme="light"] .sub, html[data-theme="light"] .q-ar, html[data-theme="light"] .ans-ar, html[data-theme="light"] .muted, html[data-theme="light"] .desc { color: #4b5563 !important; }\n' +
        'html[data-theme="light"] .ans-box, html[data-theme="light"] .xray, html[data-theme="light"] .xray-box, html[data-theme="light"] .example-box { background: #f8f5ef !important; border-color: rgba(180,130,20,0.28) !important; color: #1f2937 !important; }\n' +
        'html[data-theme="light"] .trap-warn { background: #fffbeb !important; border-color: rgba(217,119,6,0.32) !important; color: #92400e !important; }\n' +
        'html[data-theme="light"] .opt, html[data-theme="light"] .m-btn, html[data-theme="light"] .pill, html[data-theme="light"] .tab, html[data-theme="light"] .back-btn, html[data-theme="light"] .chip { background: #f4f1ea !important; border-color: rgba(18,24,38,0.14) !important; color: #1f2937 !important; }\n' +
        'html[data-theme="light"] .m-btn.primary, html[data-theme="light"] .btn-primary { background: linear-gradient(135deg, #c8941e, #a8760f) !important; color: #ffffff !important; border-color: transparent !important; }\n' +
        'html[data-theme="light"] .m-btn.ai { background: rgba(16,185,129,0.14) !important; color: #065f46 !important; border-color: rgba(16,185,129,0.35) !important; }\n' +
        'html[data-theme="light"] .opt.correct { background: rgba(16,185,129,0.16) !important; border-color: #10b981 !important; color: #065f46 !important; }\n' +
        'html[data-theme="light"] .opt.wrong { background: rgba(239,68,68,0.14) !important; border-color: #ef4444 !important; color: #991b1b !important; }\n' +
        'html[data-theme="light"] input, html[data-theme="light"] textarea, html[data-theme="light"] select { background: #ffffff !important; color: #111827 !important; border-color: rgba(18,24,38,0.18) !important; }\n' +
        '.alp-sub-dock { position: fixed; left: 50%; bottom: 12px; transform: translateX(-50%); width: min(520px, calc(100% - 20px)); background: rgba(12,17,29,0.88); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,0.11); border-radius: 20px; padding: 6px 8px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; z-index: 9990; box-shadow: 0 14px 36px rgba(0,0,0,0.45); font-family: "Cairo", system-ui, sans-serif; direction: rtl; }\n' +
        'html[data-theme="light"] .alp-sub-dock { background: rgba(255,255,255,0.92); border-color: rgba(18,24,38,0.12); box-shadow: 0 14px 32px rgba(18,24,38,0.14); }\n' +
        '.alp-sd-item { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 6px 2px; border-radius: 13px; text-decoration: none; border: none; background: transparent; color: #94a3b8; font-family: inherit; font-size: 10px; font-weight: 800; cursor: pointer; transition: 0.18s; }\n' +
        'html[data-theme="light"] .alp-sd-item { color: #526071; }\n' +
        '.alp-sd-item.active { background: rgba(212,175,55,0.16); color: #f6df96; }\n' +
        'html[data-theme="light"] .alp-sd-item.active { background: rgba(184,134,11,0.14); color: #8a6209; }\n' +
        '.alp-sd-ico { font-size: 16px; line-height: 1; }\n';
    }

    css +=
      '#alpBackupModal { position: fixed; inset: 0; background: rgba(4,7,14,0.82); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 100001; font-family: "Cairo", system-ui, sans-serif; direction: rtl; }\n' +
      '#alpBackupModal.open { display: flex; }\n' +
      '.alp-bm-card { width: 100%; max-width: 440px; background: #0f172a; color: #f8fafc; border: 1px solid rgba(212,175,55,0.38); border-radius: 22px; padding: 20px; box-shadow: 0 24px 60px rgba(0,0,0,0.65); position: relative; }\n' +
      'html[data-theme="light"] .alp-bm-card { background: #ffffff; color: #171c26; border-color: rgba(184,134,11,0.35); }\n' +
      '.alp-bm-close { position: absolute; top: 12px; left: 12px; width: 32px; height: 32px; border-radius: 50%; border: 1px solid rgba(148,163,184,0.28); background: transparent; color: inherit; font-weight: 900; cursor: pointer; }\n' +
      '.alp-bm-title { font-size: 17px; font-weight: 900; margin: 0 0 4px; color: #f6df96; }\n' +
      'html[data-theme="light"] .alp-bm-title { color: #8a6209; }\n' +
      '.alp-bm-sub { font-size: 12px; color: #94a3b8; margin: 0 0 14px; line-height: 1.6; }\n' +
      'html[data-theme="light"] .alp-bm-sub { color: #4b5563; }\n' +
      '.alp-bm-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }\n' +
      '.alp-bm-btn { padding: 10px 12px; border-radius: 12px; border: 1px solid rgba(212,175,55,0.35); background: rgba(212,175,55,0.12); color: inherit; font-family: inherit; font-size: 12.5px; font-weight: 800; cursor: pointer; }\n' +
      '.alp-bm-btn.primary { background: linear-gradient(135deg, #d4af37, #b48619); color: #090d16; border: none; }\n' +
      '.alp-bm-ta { width: 100%; min-height: 76px; border-radius: 12px; border: 1px solid rgba(148,163,184,0.28); background: rgba(2,6,23,0.65); color: #f8fafc; padding: 10px; font-family: monospace; font-size: 11.5px; direction: ltr; box-sizing: border-box; margin-bottom: 10px; }\n' +
      'html[data-theme="light"] .alp-bm-ta { background: #f8f5ef; color: #111827; }\n' +
      '.alp-bm-msg { font-size: 12px; font-weight: 800; min-height: 18px; text-align: center; margin-top: 6px; }\n';

    var style = document.createElement("style");
    style.id = "alpV42Styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function ensureBackupModal() {
    if (document.getElementById("alpBackupModal")) return;
    var wrap = document.createElement("div");
    wrap.id = "alpBackupModal";
    wrap.innerHTML =
      '<div class="alp-bm-card">' +
        '<button type="button" class="alp-bm-close" id="alpBmClose">✕</button>' +
        '<h3 class="alp-bm-title">💾 حفظ واسترجاع تقدّمك</h3>' +
        '<p class="alp-bm-sub">احفظ دروسك المكتملة، سلسلة الأيام، خزنة الكلمات وتفعيل PRO عشان لو غيّرت موبايلك أو مسحت بيانات المتصفح ترجّع كل حاجة في ثانية.</p>' +
        '<div class="alp-bm-row">' +
          '<button type="button" class="alp-bm-btn primary" id="alpBmCopy">📋 نسخ كود الحفظ</button>' +
          '<button type="button" class="alp-bm-btn" id="alpBmDownload">⬇️ تحميل ملف JSON</button>' +
        '</div>' +
        '<textarea class="alp-bm-ta" id="alpBmInput" placeholder="الصق كود ALP-BK-... هنا للاسترجاع"></textarea>' +
        '<div class="alp-bm-row">' +
          '<button type="button" class="alp-bm-btn primary" id="alpBmRestore">♻️ استرجاع من الكود</button>' +
          '<label class="alp-bm-btn" style="text-align:center;display:block;">📂 رفع ملف JSON<input type="file" id="alpBmFile" accept=".json,.txt" style="display:none;"></label>' +
        '</div>' +
        '<div class="alp-bm-msg" id="alpBmMsg"></div>' +
      '</div>';
    document.body.appendChild(wrap);

    var msg = document.getElementById("alpBmMsg");
    var ta = document.getElementById("alpBmInput");
    document.getElementById("alpBmClose").onclick = function () { wrap.classList.remove("open"); };
    wrap.onclick = function (e) { if (e.target === wrap) wrap.classList.remove("open"); };

    document.getElementById("alpBmCopy").onclick = function () {
      var code = encodeBackup(collectAlpData());
      ta.value = code;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(function () {
          msg.style.color = "#34d399";
          msg.textContent = "✅ تم نسخ كود النسخة الاحتياطية — احفظه في واتساب أو الملاحظات!";
        }).catch(function () {
          msg.style.color = "#fbbf24";
          msg.textContent = "تم توليد الكود في المربع — انسخه يدوياً.";
        });
      } else {
        msg.style.color = "#fbbf24";
        msg.textContent = "تم توليد الكود في المربع — انسخه يدوياً.";
      }
    };

    document.getElementById("alpBmDownload").onclick = function () {
      var blob = new Blob([JSON.stringify(collectAlpData(), null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "american-listening-backup.json";
      a.click();
      msg.style.color = "#34d399";
      msg.textContent = "✅ تم تحميل ملف النسخة الاحتياطية!";
    };

    document.getElementById("alpBmRestore").onclick = function () {
      try {
        var n = restorePayload(decodeBackup(ta.value));
        msg.style.color = "#34d399";
        msg.textContent = "✅ تم استرجاع " + n + " عنصر بنجاح! جاري تحديث الصفحة...";
        setTimeout(function () { location.reload(); }, 900);
      } catch (e) {
        msg.style.color = "#f87171";
        msg.textContent = "❌ الكود غير صالح — تأكد إنك نسخته بالكامل.";
      }
    };

    document.getElementById("alpBmFile").onchange = function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var n = restorePayload(decodeBackup(reader.result));
          msg.style.color = "#34d399";
          msg.textContent = "✅ تم استرجاع " + n + " عنصر من الملف! جاري التحديث...";
          setTimeout(function () { location.reload(); }, 900);
        } catch (e) {
          msg.style.color = "#f87171";
          msg.textContent = "❌ ملف النسخة الاحتياطية غير صالح.";
        }
      };
      reader.readAsText(file);
    };
  }

  function openBackupModal() {
    ensureBackupModal();
    document.getElementById("alpBmMsg").textContent = "";
    document.getElementById("alpBackupModal").classList.add("open");
  }

  function injectSubpageDock() {
    var page = getPageName();
    var subpages = ["interview.html", "roleplay.html", "shadowing.html", "stories.html", "accent.html", "grammar.html", "reading.html", "placement.html", "certificate.html"];
    if (subpages.indexOf(page) === -1 || document.getElementById("alpSubDock")) return;
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var nav = document.createElement("nav");
    nav.id = "alpSubDock";
    nav.className = "alp-sub-dock";
    nav.setAttribute("aria-label", "التنقل السريع");
    nav.innerHTML =
      '<a href="index.html" class="alp-sd-item"><span class="alp-sd-ico">🏠</span><span>الرئيسية</span></a>' +
      '<a href="callcenter.html" class="alp-sd-item' + (page === "callcenter.html" ? " active" : "") + '"><span class="alp-sd-ico">🎧</span><span>كول سنتر</span></a>' +
      '<a href="interview.html" class="alp-sd-item' + (page === "interview.html" ? " active" : "") + '"><span class="alp-sd-ico">💼</span><span>المقابلات</span></a>' +
      '<a href="stories.html" class="alp-sd-item' + (page === "stories.html" ? " active" : "") + '"><span class="alp-sd-ico">📖</span><span>القصص</span></a>' +
      '<button type="button" class="alp-sd-item" id="alpDockBackup"><span class="alp-sd-ico">💾</span><span>حفظ</span></button>' +
      '<button type="button" class="alp-sd-item" id="alpDockTheme"><span class="alp-sd-ico" id="alpDockThemeIco">' + (isLight ? "🌙" : "☀️") + '</span><span id="alpDockThemeLbl">' + (isLight ? "غامق" : "فاتح") + '</span></button>';
    document.body.appendChild(nav);
    document.getElementById("alpDockBackup").onclick = openBackupModal;
    document.getElementById("alpDockTheme").onclick = toggleTheme;
  }

  window.ALP_BACKUP = {
    openModal: openBackupModal,
    toggleTheme: toggleTheme,
    applyTheme: applyTheme
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      injectGlobalStyles();
      injectSubpageDock();
    });
  } else {
    injectGlobalStyles();
    injectSubpageDock();
  }

  function showGoldToast(msg) {
    var old = document.getElementById("alpGoldToast");
    if (old) old.remove();
    var t = document.createElement("div");
    t.id = "alpGoldToast";
    t.style.cssText = "position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:99999;background:linear-gradient(135deg,#182442,#0a1020);color:#f8e3a1;border:1px solid rgba(212,175,55,0.65);border-radius:16px;padding:12px 18px;font-family:Cairo,sans-serif;font-size:13px;font-weight:900;box-shadow:0 16px 40px rgba(0,0,0,0.55);max-width:92vw;text-align:center;";
    t.textContent = msg;
    document.body.appendChild(t);
    try { if (navigator.vibrate) navigator.vibrate(25); } catch (e) {}
    setTimeout(function () { if (t.parentNode) t.remove(); }, 3800);
  }

  function buildMagicSyncUrl() {
    var dump = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf("alp_") === 0) dump[k] = localStorage.getItem(k);
    }
    var jsonStr = JSON.stringify(dump);
    var b64 = btoa(unescape(encodeURIComponent(jsonStr)));
    var base = location.origin + location.pathname.replace(/[^/]*$/, "index.html");
    return base + "?sync=" + encodeURIComponent(b64);
  }

  function checkIncomingMagicSync() {
    try {
      var params = new URLSearchParams(location.search);
      var raw = params.get("sync");
      if (!raw) return;
      var decoded = decodeURIComponent(escape(atob(raw)));
      var obj = JSON.parse(decoded);
      if (obj && typeof obj === "object") {
        Object.keys(obj).forEach(function (k) {
          if (k.indexOf("alp_") === 0) localStorage.setItem(k, obj[k]);
        });
        if (history.replaceState) {
          history.replaceState(null, "", location.pathname);
        }
        window.dispatchEvent(new CustomEvent("alp:pro-unlocked"));
        showGoldToast("✨ تم استعادة كل تقدّمك وعضوية PRO بنجاح!");
      }
    } catch (e) {}
  }

  var _origOpenBackup = openBackupModal;
  openBackupModal = function () {
    _origOpenBackup();
    var card = document.querySelector("#alpBackupModal .alp-bm-card");
    if (card && !document.getElementById("alpMagicSyncBtn")) {
      var btn = document.createElement("button");
      btn.id = "alpMagicSyncBtn";
      btn.type = "button";
      btn.style.cssText = "width:100%;margin-top:10px;padding:11px 14px;border-radius:13px;border:none;background:linear-gradient(135deg,#f3d27a,#bd8b18);color:#090d16;font-family:Cairo,sans-serif;font-size:13px;font-weight:900;cursor:pointer;";
      btn.textContent = "🔗 نسخ رابط المزامنة السحرية (انقل حسابك لأي موبايل بضغطة)";
      btn.onclick = function () {
        var url = buildMagicSyncUrl();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            showGoldToast("🔗 تم نسخ رابط المزامنة السحرية! احفظه في رسائل واتساب لنفسك.");
          }).catch(function () { prompt("انسخ رابط المزامنة السحرية:", url); });
        } else {
          prompt("انسخ رابط المزامنة السحرية:", url);
        }
      };
      card.appendChild(btn);
    }
  };
  window.ALP_BACKUP.openModal = openBackupModal;
  window.ALP_BACKUP.buildMagicSyncUrl = buildMagicSyncUrl;
  window.ALP_BACKUP.showToast = showGoldToast;
  checkIncomingMagicSync();

})();


// =========================================================================
// v20.1 Universal Light Mode Engine (syncs alp_theme across all 26+ pages)
// =========================================================================
(function () {
  function applyUniversalLightMode() {
    if (localStorage.getItem("alp_theme") !== "light") return;
    if (!document.body) return;
    document.body.classList.add("light-mode");

    // If page already has dedicated light-mode CSS, don't override it
    var styles = document.querySelectorAll("style");
    for (var i = 0; i < styles.length; i++) {
      if (styles[i].textContent && styles[i].textContent.indexOf("light-mode") !== -1) {
        return;
      }
    }
    if (document.getElementById("alpUniversalLightCss")) return;

    var st = document.createElement("style");
    st.id = "alpUniversalLightCss";
    st.textContent = [
      "body.light-mode{--bg:#f8fafc;--bg-2:#f1f5f9;--surface:#ffffff;--surface-2:#f1f5f9;--card:#ffffff;--card2:#f1f5f9;--text:#0f172a;--ink:#0f172a;--muted:#475569;--border:rgba(15,23,42,0.12);--gold:#b45309;--gold-l:#b45309;--gold-soft:rgba(217,155,24,0.12);background:#f8fafc !important;color:#0f172a !important;}",
      "body.light-mode header,body.light-mode .topbar,body.light-mode .nav,body.light-mode .top-bar{background:rgba(255,255,255,0.94) !important;border-bottom-color:rgba(15,23,42,0.12) !important;color:#0f172a !important;}",
      "body.light-mode .card,body.light-mode .panel,body.light-mode .reader-card,body.light-mode .phone-screen,body.light-mode .exam-box,body.light-mode .player-card,body.light-mode .story-card,body.light-mode .sec-card,body.light-mode .quiz-card,body.light-mode .voc-pop,body.light-mode .pro-wall{background:#ffffff !important;border-color:rgba(15,23,42,0.12) !important;color:#0f172a !important;box-shadow:0 8px 24px rgba(15,23,42,0.06) !important;}",
      "body.light-mode h1,body.light-mode h2,body.light-mode h3,body.light-mode .title,body.light-mode .track-title,body.light-mode .caller-name{color:#0f172a !important;}",
      "body.light-mode p,body.light-mode .muted,body.light-mode .sub,body.light-mode .track-sub,body.light-mode small{color:#475569 !important;}",
      "body.light-mode .back-btn,body.light-mode .m-btn,body.light-mode .q-btn,body.light-mode .t-btn,body.light-mode .p-pill,body.light-mode .cc-mode-btn,body.light-mode .exam-opt,body.light-mode .mode-card,body.light-mode .q-item,body.light-mode .c-btn{background:#f1f5f9 !important;border-color:rgba(15,23,42,0.14) !important;color:#0f172a !important;}",
      "body.light-mode .m-btn.primary,body.light-mode .btn-gold,body.light-mode .btn.gold,body.light-mode .c-play{background:linear-gradient(135deg,#f5c542,#d99b18) !important;color:#0f172a !important;border-color:transparent !important;}",
      "body.light-mode .p-pill.active,body.light-mode .cc-mode-btn.active,body.light-mode .mode-card.active,body.light-mode .q-item.active{background:rgba(245,197,66,0.18) !important;border-color:#d99b18 !important;color:#92400e !important;}",
      "body.light-mode input,body.light-mode select,body.light-mode textarea{background:#ffffff !important;color:#0f172a !important;border-color:rgba(15,23,42,0.18) !important;}"
    ].join("");
    document.head.appendChild(st);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyUniversalLightMode);
  } else {
    applyUniversalLightMode();
  }
})();


/* === ALP_V21_FLOATING_PRO_CONVERSION_PILL === */
(function () {
  function mountFloatProPill() {
    if (window.ALP_AUTH && window.ALP_AUTH.isPro()) return;
    if (document.getElementById("alpFloatProPill")) return;
    try {
      if (sessionStorage.getItem("alp_float_dismissed") === "1") return;
    } catch (e) {}

    var st = document.createElement("style");
    st.textContent = [
      "#alpFloatProPill{position:fixed;left:12px;bottom:78px;z-index:9200;display:flex;align-items:center;gap:6px;background:linear-gradient(135deg,#f5c542,#d4af37);color:#090d16;border-radius:999px;padding:7px 12px 7px 8px;box-shadow:0 12px 28px rgba(0,0,0,0.45);font-family:'Cairo',system-ui,sans-serif;direction:rtl;font-size:11.5px;font-weight:900;cursor:pointer;border:1px solid rgba(255,255,255,0.45);}",
      "#alpFloatProPill button.alp-fp-x{background:rgba(0,0,0,0.16);border:none;color:#090d16;width:20px;height:20px;border-radius:50%;font-size:12px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;line-height:1;}",
      "@media (min-width:900px){#alpFloatProPill{bottom:24px;left:24px;font-size:12.5px;padding:9px 15px 9px 10px;}}"
    ].join("");
    document.head.appendChild(st);

    var pill = document.createElement("div");
    pill.id = "alpFloatProPill";
    pill.innerHTML = '<span>👑 افتح PRO مدى الحياة (100 ج.م)</span><button type="button" class="alp-fp-x" aria-label="إغلاق">×</button>';
    pill.addEventListener("click", function (ev) {
      if (ev.target && ev.target.classList && ev.target.classList.contains("alp-fp-x")) {
        pill.remove();
        try { sessionStorage.setItem("alp_float_dismissed", "1"); } catch (e) {}
        return;
      }
      if (window.ALP_AUTH && window.ALP_AUTH.openUpgradeModal) {
        window.ALP_AUTH.openUpgradeModal();
      }
    });
    document.body.appendChild(pill);

    window.addEventListener("alp:pro-unlocked", function () {
      var el = document.getElementById("alpFloatProPill");
      if (el) el.remove();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFloatProPill);
  } else {
    mountFloatProPill();
  }
})();

/* === ALP_V300_SECRET_30TAP_REELS === */
(function () {
  if (window.__ALP_SECRET_30TAP_INIT) return;
  window.__ALP_SECRET_30TAP_INIT = true;

  var tapCount = 0;
  var lastTapTime = 0;
  var hintTimer = null;

  function showHint(text) {
    try {
      var el = document.getElementById("alpSecretTapHint");
      if (!el) {
        el = document.createElement("div");
        el.id = "alpSecretTapHint";
        el.style.cssText =
          "position:fixed;bottom:88px;right:14px;z-index:9998;background:rgba(15,23,42,0.92);border:1px solid rgba(245,200,76,0.55);color:#fde68a;padding:5px 11px;border-radius:999px;font-family:'Cairo',system-ui,sans-serif;font-size:11.5px;font-weight:800;pointer-events:none;box-shadow:0 8px 20px rgba(0,0,0,0.45);direction:rtl;";
        document.body.appendChild(el);
      }
      el.textContent = text;
      el.style.display = "block";
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function () {
        if (el) el.style.display = "none";
      }, 900);
    } catch (e) {}
  }

  document.addEventListener("pointerdown", function (e) {
    var path = (window.location.pathname || "").toLowerCase();
    if (path.indexOf("reels.html") !== -1) return;
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.tagName === "INPUT" || tgt.tagName === "TEXTAREA" || tgt.tagName === "SELECT") return;

    var now = Date.now();
    if (now - lastTapTime > 950) {
      tapCount = 1;
    } else {
      tapCount++;
    }
    lastTapTime = now;

    if (tapCount >= 25 && tapCount < 30) {
      showHint("🎬 باقي " + (30 - tapCount) + " ضغطات لفتح الريلز");
    } else if (tapCount >= 30) {
      tapCount = 0;
      lastTapTime = 0;
      window.location.href = "reels.html";
    }
  }, true);
})();
