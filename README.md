# Kiro AI – Gemini + Vercel

## إعداد Vercel
1. ارفع جميع ملفات المشروع إلى جذر مستودع GitHub.
2. في Vercel > Project > Settings > Environment Variables أضف:
   - الاسم: `GEMINI_API_KEY`
   - القيمة: مفتاح Gemini API الذي أنشأته من Google AI Studio.
   - البيئة: Production (وأضف Preview/Development إذا كنت تستخدمهما).
3. لا تضع المفتاح داخل ملفات الإضافة أو GitHub أو ترسله في المحادثات.
4. بعد إضافة المفتاح أو تغييره، نفّذ Redeploy لآخر إصدار.

## اختبار الخدمة
- الصحة: `https://YOUR-PROJECT.vercel.app/api/health` أو `/health`
- الشرح: `POST https://YOUR-PROJECT.vercel.app/api/explain` مع JSON مثل `{"question":"اشرح مفهوم الضغط"}`.

ملاحظة: ظهور `configured: true` يعني أن متغير المفتاح موجود فقط، ولا يؤكد أن Google تقبله. إذا ظهر `API key not valid` فأنشئ/انسخ مفتاح Gemini API صالحًا من Google AI Studio، وتأكد أنك لم تضع مفتاح خدمة أخرى، ثم حدّث قيمة `GEMINI_API_KEY` في Vercel وأعد النشر. لا ترسل المفتاح لأي شخص.

## إعداد الإضافة
افتح إعدادات Kiro AI واحفظ رابط مشروع Vercel الأساسي فقط:
`https://YOUR-PROJECT.vercel.app`

لا تضف `/api/explain` أو `/api/health` إلى الرابط المحفوظ.
