# ZIYOX — Digital Book Store

واجهة متجر عربية RTL مبنية باستخدام Next.js App Router وTypeScript وTailwind CSS، ومتصلة بقاعدة Supabase التي تم تجهيزها في المرحلة الأولى.

## المتطلبات
- Node.js 20+
- npm
- مشروع Supabase الذي أُنشئ للمتجر

## التشغيل المحلي
1. انسخ `.env.example` إلى `.env.local`.
2. أدخل `NEXT_PUBLIC_SUPABASE_URL` و`NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. ثبّت الحزم: `npm install`
4. شغّل: `npm run dev`
5. افتح `http://localhost:3000`.

## متغيرات البيئة
- `NEXT_PUBLIC_SUPABASE_URL`: رابط المشروع.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Publishable key أو anon key القديم. هذا المفتاح مخصص للعميل ويخضع لـRLS.
- `SUPABASE_SERVICE_ROLE_KEY`: خادم فقط، لا تستخدمه في Client Components ولا تضف بادئة NEXT_PUBLIC.
- `PAYMOB_API_KEY`, `PAYMOB_SECRET_KEY`, `OPENAI_API_KEY`: تُستخدم في مراحل الدفع والمساعد الذكي فقط.

## الصفحات المنجزة في هذه المرحلة
- الرئيسية، الكتب والبحث، تفاصيل الكتاب.
- تسجيل الدخول، مكتبتي، طلباتي، سلة أولية.
- الخصوصية، الاسترجاع، الشروط، التواصل.
- الوضع الليلي والنهاري، تصميم متجاوب وRTL.

## ملاحظات تنفيذية مهمة
- السلة في هذه النسخة واجهة أولية؛ لم يُنفذ إنشاء الطلب أو الدفع بعد.
- زر إضافة للسلة موجّه مؤقتاً لتسجيل الدخول؛ ربط السلة وإكمال checkout ضمن مرحلة الدفع/تكامل المتجر.
- لا توجد روابط تنزيل فعلية بعد. يجب أن تصدر Signed URLs من Route Handler موثّق يتحقق من عضوية `library` لكل مستخدم.
- لا تستخدم `SUPABASE_SERVICE_ROLE_KEY` إلا في بيئة الخادم وبأقل صلاحيات لازمة.
- سياسة الخصوصية والاسترجاع والشروط نصوص أولية وليست استشارة قانونية.
- `cover_path` و`sample_path` في البيانات يجب أن يكونا روابط صالحة أو يتم تحويل مسارات Storage إلى روابط عامة في طبقة العرض.
- أضف مديراً أولياً من عملية آمنة server-side؛ لا تسمح للمستخدم بتعديل `profiles.role` بنفسه.

## النشر على Vercel
1. ارفع المشروع إلى مستودع Git خاص.
2. اربطه بـVercel.
3. أضف متغيرات البيئة المطلوبة في إعدادات المشروع.
4. نفّذ Deploy ثم راجع سجلات البناء.
5. اضبط Site URL وRedirect URLs في Supabase Auth على نطاق الإنتاج.
6. اربط نطاق المتجر وفعّل HTTPS.

## قبل الإنتاج
يلزم إكمال السلة، checkout، إنشاء الطلب server-side، Paymob HMAC webhook، منح عناصر المكتبة بصورة idempotent، إرسال البريد، signed downloads، إدارة المحتوى، واختبارات الأمان والتكامل.
