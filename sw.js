/* Eleven Degree — receives a picture shared from Android's Share menu (WhatsApp, Photos, ...) and hands it to the app.
   Put this file next to index.html in the GitHub repository (same folder as manifest.json). */
var CACHE = 'ed-share-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'POST' || !/\/share-target$/.test(u.pathname)) return;
  e.respondWith((async function () {
    try {
      var fd = await e.request.formData();
      var f = fd.get('image');
      if (f && f.size) {
        var c = await caches.open(CACHE);
        await c.put('shared-image', new Response(f, { headers: { 'Content-Type': f.type || 'image/jpeg' } }));
      }
    } catch (err) {}
    return Response.redirect(new URL('./?share=1', self.registration.scope).href, 303);
  })());
});
