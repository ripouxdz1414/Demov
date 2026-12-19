/* Demov Service Worker
   - لا يخزن أي بيانات (حتى لا تظهر نسخة قديمة من التطبيق أو الرسائل)
   - يعرض الإشعارات ويفتح الصفحة المناسبة عند الضغط عليها */

const SW_VERSION = "demov-sw-20261219";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

// مطلوب ليعتبر المتصفح التطبيق قابلاً للتثبيت — كل الطلبات تمر مباشرة للشبكة
self.addEventListener("fetch", (event) => {
  // لا تعترض شيئاً: المتصفح يتعامل مع الطلب بشكل عادي
});

// عند الضغط على إشعار الهاتف
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const msg = { page: data.page || "", openChat: Boolean(data.openChat) };

  event.waitUntil(
    (async () => {
      const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });

      for (const client of list) {
        if ("focus" in client) {
          await client.focus();
          client.postMessage(msg);
          return;
        }
      }

      if (self.clients.openWindow) {
        const win = await self.clients.openWindow("./");
        if (win) {
          setTimeout(() => {
            try { win.postMessage(msg); } catch (_) {}
          }, 1500);
        }
      }
    })()
  );
});
