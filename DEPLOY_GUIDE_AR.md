# نشر English Learning Hub وربطه بقاعدة بيانات

## الخدمات المطلوبة
- Supabase: الحسابات وقاعدة البيانات والمزامنة.
- Netlify: استضافة الموقع وإصدار الرابط العام.

## 1) إعداد Supabase
1. أنشئ مشروعاً جديداً في https://supabase.com/dashboard.
2. افتح SQL Editor وشغّل محتوى `supabase/schema.sql` بالكامل.
3. من Project Settings > API انسخ Project URL وPublishable/anon key.
4. من Authentication > URL Configuration أضف رابط Netlify بعد النشر إلى Site URL وRedirect URLs.
5. اختر سياسة تأكيد البريد الإلكتروني المناسبة لك من Authentication > Providers > Email.

## 2) النشر على Netlify
1. ارفع مجلد المشروع إلى مستودع GitHub خاص بك أو اربطه من Netlify.
2. في Netlify اختر Add new site > Import an existing project.
3. Build command: `npm run build`، وPublish directory: `dist`.
4. أضف متغيري البيئة `SUPABASE_URL` و`SUPABASE_ANON_KEY` من Site configuration > Environment variables.
5. نفّذ Deploy site. سيصدر Netlify رابطاً عاماً للموقع.

## 3) ما الذي تتم مزامنته؟
يتم تخزين مفاتيح حالة التطبيق الحالية لكل مستخدم مسجل الدخول في جدول `elh_user_state`، بما يشمل تقدم التعلم والإعدادات والمصادر الشخصية وسجلها. لكل مستخدم صفوفه الخاصة وتحميها سياسات RLS. تظل نسخة محلية متاحة دون تسجيل الدخول، وتُرفع القيم المحلية للحساب عند أول دخول إذا لم تكن موجودة في السحابة.

## ملاحظات أمنية
- لا تضع Service Role Key في الواجهة أو في متغيرات البناء؛ استخدم Publishable/anon key فقط.
- لا تشارك ملف `.env` أو مفاتيح المشروع.
- قاعدة البيانات مصممة لمزامنة بيانات كل مستخدم مع حسابه، وليست مكتبة عامة مشتركة بين جميع المستخدمين.

## تفعيل البحث داخل YouTube في قسم Shadowing
1. أنشئ مفتاح YouTube Data API v3 من Google Cloud Console وفعّل YouTube Data API v3 للمشروع.
2. قيّد المفتاح باستخدام HTTP referrers على نطاق موقعك فقط، وقيّده أيضاً على YouTube Data API v3.
3. في إعدادات Netlify > Site configuration > Environment variables أضف المتغير `YOUTUBE_API_KEY` وضع قيمة المفتاح.
4. أعد تشغيل Deploy حتى يُضمّن المفتاح في نسخة البناء.

ملاحظات مهمة: المفتاح مخصص للبحث عن الفيديوهات فقط ويُضمّن في واجهة الموقع، لذلك يجب تقييده بالنطاق وواجهة API كما سبق. مشغل YouTube لا يتيح استخراج ترجمة تلقائية لكل فيديو عام؛ أضف النص المتاح يدوياً في صندوق الترجمة بالصيغة `00:03 | English sentence | الجملة العربية`. بعض الفيديوهات تمنع التضمين من إعدادات أصحابها.
