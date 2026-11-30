English Learning Hub - standalone copy / نسخة الموقع على جهازك

تشغيل سريع (بدون تثبيت أي شيء):
1) فك الضغط.
2) افتح الملف dist/index.html بالمتصفح (دبل كليك).

لتعديل الكود وإعادة البناء (يحتاج Node.js 18 أو أحدث):
  npm install
  npm run build        (يعيد إنشاء مجلد dist)

الملفات:
  dist/        الموقع الجاهز (HTML + JS + CSS + الصور والصوت)
  src/App.tsx  كود الواجهة والصفحات (React + TypeScript)
  src/style.css  التنسيق
  src/data.ts, words.ts, idioms.ts, videos.ts  المحتوى (المنشورات، الكلمات، الأمثال، الفيديوهات)
  src/instinct-files.tsx  بديل بسيط لمكتبة المنصة التي كان الموقع يعمل عليها

ملاحظات مهمة:
- الفيديوهات العشرة تتحمل من موقع Wikimedia Commons، فتحتاج إنترنت لتشغيلها. روابط المصادر الخارجية تفتح مواقعها.
- النقاط والأيام المتتالية واللون المختار تُحفظ في المتصفح على هذا الجهاز (localStorage).
- زر "إضافة مصدر" (إرسال للمساعد) لا يعمل في النسخة المحلية.
- النطق الصوتي يعتمد على المتصفح (speechSynthesis).
- الصور الخلفية من Pexels (المصور مذكور في أسفل كل صفحة)، ورسوماتي بالأسلحة/السيارات من عملي أنا.
- الترجمة والشرح العربي من كتابتي ولم يُراجعا على قاموس.

English: Open dist/index.html in a browser. To rebuild: npm install, then npm run build (Node 18+). The 10 videos stream from Wikimedia Commons, so they need internet. Progress is stored in the browser's localStorage. The "add resource" button needs the original platform and does nothing here.

تحديث 30 نوفمبر 2026:
- صفحة إضافة المصدر أصبحت تعمل محلياً: اسم المصدر، روابط متعددة، ملاحظات، نص ملصوق، صورة/لقطة شاشة (حتى 2MB)، وربط المصدر بأكثر من قسم ومستوى CEFR.
- فحص تكرار الروابط قبل الحفظ، مع تجاهل الرابط المكرر، ومعاينة وموافقة صريحة قبل الإضافة.
- المصادر المضافة تظهر في المكتبة العامة ونتائج البحث والأقسام التي ربطتها بها.
- سجل الإضافات والحذف مؤرخ، ويمكن حذف أي مصدر محلي.
- البيانات تحفظ في localStorage على نفس المتصفح والجهاز. لا تتزامن تلقائياً بين الأجهزة ولا تُرفع إلى قاعدة بيانات؛ امسح بيانات المتصفح بحذر حتى لا تفقد إضافاتك.
- رفع الصور محدود بـ 2MB للصورة الواحدة لتقليل استهلاك مساحة المتصفح.

تحديث 30 نوفمبر 2026 - Backend:
- أُضيف تسجيل حساب بالبريد وكلمة المرور عبر Supabase Auth من صفحة /account.
- أُضيفت مزامنة سحابية لحالة التطبيق ومصادرك وتقدمك بين الأجهزة بعد تسجيل الدخول.
- بيانات كل مستخدم محفوظة في جدول elh_user_state ومحكومة بسياسات Row Level Security.
- يلزم إعداد Supabase وتشغيل supabase/schema.sql وضبط متغيرات البيئة قبل تفعيل المزامنة.
- راجع DEPLOY_GUIDE_AR.md للنشر على Netlify وربط Supabase.
- لا توجد مفاتيح سرية داخل ملفات المصدر. لا تستخدم Service Role Key في الواجهة.


تحديث مشغّل الوسائط داخل الموقع:
- زر «شاهد هنا» في أقسام التدريب يفتح نافذة مشغّل داخل الموقع بدلاً من نقل المستخدم مباشرة إلى تبويب جديد.
- يدعم روابط MP4/WebM/MP3/WAV/M4A وروابط YouTube القابلة للتضمين.
- يحاول عرض منشورات Facebook داخل نافذة مضمّنة. قد تمنع الخصوصية أو سياسات Facebook ذلك؛ يوجد رابط للمصدر الأصلي كحل بديل.
- صفحة الفيديوهات المرخّصة كانت تحتوي بالفعل على مشغّل مباشر داخل الصفحة، وكذلك ملفات الصوت المحلية لها مشغّلات HTML audio.

Shadowing Studio:
The Shadowing section now includes YouTube video search (requires YOUTUBE_API_KEY / YouTube Data API v3), an embedded player, a bilingual transcript editor, timestamp-based sentence navigation, and practice tips. Public YouTube captions are not automatically extractable for every video; users can paste available captions using: 00:03 | English sentence | Arabic translation. Some videos may disallow embedding.
