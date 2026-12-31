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
    "أهلاً، جرّبت الدروس المجانية في أكاديمية الاستماع الأمريكي وعايز أفعّل باقة PRO (100 ج.م مدى الحياة) عبر فودافون كاش / إنستاباي (01098872363).",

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
        '<div class="alp-um-price">',
          '<div class="alp-um-price-val">' + price + ' ج.م <span style="font-size:12px;font-weight:800;color:#6ee7b7;">• مرة واحدة مدى الحياة</span></div>',
          '<div class="alp-um-price-sub">بدون اشتراك شهري • تفعيل فوري خلال دقائق بعد التحويل</div>',
        '</div>',
        '<div class="alp-um-paybox">',
          '<div>',
            '<div style="font-size:11px;color:#94a3b8;font-weight:700;">فودافون كاش / إنستاباي:</div>',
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
