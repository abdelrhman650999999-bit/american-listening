window.PLATFORM_CONFIG = {
  // 1. هوية المنصة
  brandName: "أكاديمية الاستماع الأمريكي",
  brandEn: "AMERICAN LISTENING PRO",
  tagline: "افهم الأمريكان بالسرعة الطبيعية بدون ترجمة في عقلك",

  // 2. بيانات الواتساب والبيع (باقتان: مجاني A1 + PRO بـ 100 ج.م)
  whatsappNumber: "201098872363",
  priceProEgp: 100,
  supportMessage: "أهلاً، جرّبت A1 المجاني في أكاديمية الاستماع الأمريكي وعايز أفعّل باقة PRO بـ 100 ج.م عبر فودافون كاش (01098872363).",

  // 3. إعدادات القفل والتجربة المجانية
  enablePaywall: true,
  freeLevels: ["a1"],
  freeLessonsPerLevel: 40, // تنطبق على A1 فقط

  // 4. أكواد تفعيل ثابتة (اتركها فاضية للاعتماد على أكواد PRO المولّدة / admin.html)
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
      tier: "free"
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
