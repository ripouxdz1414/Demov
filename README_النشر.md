# خطوات النشر بالترتيب

## أ) الخادم (Cloudflare Worker)
1. Workers & Pages → الـ Worker `demovdz` → Edit code → الصق محتوى `worker/worker.js` → Deploy.
2. Storage & Databases → KV → Create → الاسم `DEMOV_KV`.
3. Worker → Settings → Bindings → KV namespace → Variable name: `DEMOV_KV`.
4. Settings → Variables and Secrets → Secret باسم `ADMIN_TOKEN` وقيمته كلمة سر الإدارة.
5. اختبر: افتح رابط الـ Worker فيظهر `{"ok":true,...}`.

## ب) الموقع
1. ضع `demov_icon_512.png` داخل مجلد `site/` بجانب index.html.
2. افتح `site/privacy.html` واكتب بريدك في آخره.
3. Cloudflare Pages → Create → Direct Upload → ارفع محتوى مجلد `site/` (مع مجلد .well-known).
4. تأكد أن هذه الروابط تفتح: `/`, `/privacy.html`, `/manifest.json`.

## ج) حزمة الأندرويد
1. ادخل على pwabuilder.com وضع رابط موقعك → Package for stores → Android.
2. Package ID: `com.demov.app` (أو غيّره وغيّره أيضاً في assetlinks.json).
3. اختر إنشاء مفتاح توقيع جديد واحفظ ملف المفتاح وكلمة سره في مكان آمن (لا يمكن تعويضه).
4. حمّل الحزمة: ستجد ملف `.aab` للرفع، وملف `assetlinks.json` جاهزاً بالبصمة.

## د) Google Play Console
1. أنشئ حساب مطوّر (25 دولاراً مرة واحدة) وأكمل التحقق من الهوية.
2. Create app → الاسم واللغة العربية → تطبيق مجاني.
3. املأ: Store listing من ملف `playstore/store-listing.txt`، وData safety من `playstore/data-safety.md`.
4. أضف لقطات شاشة للهاتف (2 على الأقل)، وأيقونة 512×512، وصورة مميزة 1024×500.
5. Production (أو Closed testing أولاً) → ارفع ملف `.aab` → أرسل للمراجعة.
6. بعد النشر: انسخ بصمة SHA-256 من Play Console (App signing) إلى `site/.well-known/assetlinks.json` وأعد رفع الموقع، لتختفي شريط المتصفح داخل التطبيق.

## ملاحظات
- حسابات المطوّرين الشخصية الجديدة تتطلب غالباً اختباراً مغلقاً بـ 12 مختبراً لمدة 14 يوماً قبل الإنتاج.
- التطبيق يجمع هوية وموقعاً: صرّح بذلك بدقة في استبيان البيانات.
