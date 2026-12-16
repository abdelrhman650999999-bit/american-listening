// ==========================================
// غرفة التحكم المركزية - American Listening Pro
// عدّل البيانات هنا فتتغير في المنصة كلها تلقائياً
// ==========================================
window.PLATFORM_CONFIG = {
  brandName: "أكاديمية الاستماع الأمريكي",
  brandEn: "AMERICAN LISTENING PRO",
  tagline: "تدرّب على فهم اللهجة الأمريكية الحقيقية من A1 حتى طلاقة B2",
  
  // بيانات التواصل والشراء (حط رقمك بكود الدولة بدون +)
  whatsappNumber: "201000000000",
  supportMessage: "أهلاً، عايز أشترك وأحصل على كود تفعيل منصة الاستماع الأمريكي",
  
  // نظام الحماية والأكواد
  // خليه false لو عايز المنصة كلها مفتوحة للتجربة، وخليه true لما تبدأ تبيع
  enablePaywall: true,
  freeLessonsPerLevel: 2, // أول درسين في كل مستوى مفتوحين مجاناً كعينة مبهرة
  
  // الأكواد الصالحة للتفعيل (تقدر تزود أي أكواد جديدة هنا)
  validCodes: [
    "PRO-2026-VIP",
    "GOLD-US-100",
    "KING-A1B2-99",
    "DEMO-1000-PRO"
  ],

  // مسارات الصوت الدقيقة (متعدّلهاش عشان متطابقة مع مستودعك)
  audioPaths: {
    a1: "audio/a1/a1_",
    a2: "audio/a1/a2/a2_",
    b1: "audio/b1/b1_",
    b2: "audio/b2/b2_"
  },

  // إعدادات المستويات الأربعة
  levels: {
    a1: { code: "A1", name: "المستوى الأول", accent: "#38bdf8", accent2: "#0284c7", storageKey: "a1_done_v2" },
    a2: { code: "A2", name: "المستوى الثاني", accent: "#a855f7", accent2: "#7e22ce", storageKey: "a2_done_v1" },
    b1: { code: "B1", name: "المستوى الثالث", accent: "#10b981", accent2: "#059669", storageKey: "b1_done_v1" },
    b2: { code: "B2", name: "المستوى الرابع", accent: "#f59e0b", accent2: "#d97706", storageKey: "b2_done_v1" }
  }
};
