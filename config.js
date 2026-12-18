window.PLATFORM_CONFIG = {
  // 1. هوية المنصة
  brandName: "أكاديمية الاستماع الأمريكي",
  brandEn: "AMERICAN LISTENING PRO",
  tagline: "افهم الأمريكان بالسرعة الطبيعية بدون ترجمة في عقلك",

  // 2. بيانات الواتساب والبيع
  whatsappNumber: "201098872363",
  supportMessage: "أهلاً، جرّبت تطبيق أكاديمية الاستماع الأمريكي وعايز أشترك وأحصل على كود تفعيل ميزات PRO",

  // 3. إعدادات القفل والتجربة المجانية
  enablePaywall: true,
  freeLessonsPerLevel: 40,

  // 4. أكواد تفعيل ثابتة (فاضية عشان الاعتماد يبقى على أكواد admin.html فقط)
  validCodes: [],

  // 5. مسارات ملفات الصوت
  audioPaths: {
    a1: "audio/a1/a1_",
    a2: "audio/a1/a2/a2_",
    b1: "audio/b1/b1_",
    b2: "audio/b2/b2_"
  },

  // 6. إعدادات المستويات الأربعة ومفاتيح حفظ التقدم
  levels: {
    a1: {
      code: "A1",
      name: "المستوى الأول",
      accent: "#38bdf8",
      accent2: "#0284c7",
      storageKey: "a1_done_v2"
    },
    a2: {
      code: "A2",
      name: "المستوى الثاني",
      accent: "#a855f7",
      accent2: "#7e22ce",
      storageKey: "a2_done_v1"
    },
    b1: {
      code: "B1",
      name: "المستوى الثالث",
      accent: "#10b981",
      accent2: "#059669",
      storageKey: "b1_done_v1"
    },
    b2: {
      code: "B2",
      name: "المستوى الرابع",
      accent: "#f59e0b",
      accent2: "#d97706",
      storageKey: "b2_done_v1"
    }
  }
};
