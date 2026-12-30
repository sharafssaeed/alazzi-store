# متجر العزي للشحن الإلكتروني

واجهة متجر عربية RTL مبنية باستخدام React + Vite، مع ربط اختياري بقاعدة بيانات Supabase.

## التشغيل محلياً
1. ثبّت Node.js إصدار 18 أو أحدث.
2. افتح مجلد المشروع في الطرفية.
3. نفّذ:
   ```bash
   npm install
   cp .env.example .env
   npm run dev
   ```
4. افتح الرابط الذي يظهر في الطرفية.

## ربط Supabase
1. افتح مشروعك في Supabase.
2. من SQL Editor شغّل محتوى `supabase/schema.sql`.
3. من Project Settings ثم API انسخ Project URL والمفتاح العام (publishable/anon).
4. ضع القيم في `.env`:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_KEY
   ```
5. أعد تشغيل `npm run dev`.

إذا لم تضف بيانات Supabase، ستظهر منتجات تجريبية داخل الواجهة.

## تفعيل طلب واتساب
أضف رقم واتساب بصيغة دولية من دون علامة + في ملف `.env`:
```env
VITE_WHATSAPP_NUMBER=9677XXXXXXXX
```
ثم أعد تشغيل التطبيق. استبدل الرقم برقم المتجر الحقيقي.

## رفع المشروع إلى GitHub
1. أنشئ مستودعاً جديداً على GitHub.
2. ارفع جميع الملفات والمجلدات، ولا ترفع مجلد `node_modules`.
3. لا ترفع ملف `.env` أو أي مفاتيح سرية. ملف `.env.example` آمن كنموذج فقط.

## النشر المجاني المؤقت على Vercel
1. سجّل الدخول إلى Vercel واختر Add New Project.
2. اربط مستودع GitHub.
3. أضف متغيري البيئة `VITE_SUPABASE_URL` و`VITE_SUPABASE_ANON_KEY`، وأضف `VITE_WHATSAPP_NUMBER` عند الحاجة.
4. اضغط Deploy.

## ملاحظات مهمة
- أسعار تحويل العملات في `src/App.jsx` قيم ابتدائية تقديرية وليست أسعار صرف مباشرة. عدّلها حسب أسعارك الفعلية قبل البيع.
- هذه نسخة واجهة أولية متصلة بقراءة المنتجات من Supabase. لا تتضمن بعد تسجيل دخول الإدارة أو إنشاء الطلبات أو الدفع الإلكتروني.
- لا تضع أبداً مفتاح `service_role` داخل الواجهة أو GitHub. استخدم المفتاح العام فقط مع سياسات RLS مناسبة.