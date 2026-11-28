// Lea – Offline-Speicher + tägliche Erinnerung. Bei jeder neuen Version die Nummer erhöhen.
const CACHE = "lea-v3";
const KEEP = [CACHE, "lea-state"];
const FILES = ["./", "./index.html", "./app.js", "./content.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "./fonts/figtree-latin.woff2", "./fonts/figtree-latin-ext.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => !KEEP.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Erst Internet versuchen (immer neueste Version), sonst aus dem Speicher
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});

// Tägliche Erinnerung (nur wo das Handy es erlaubt, z. B. Android mit installierter App)
async function remind() {
  const c = await caches.open("lea-state"), r = await c.match("state");
  if (!r) return;
  const s = await r.json(), now = new Date(), td = now.toLocaleDateString("sv");
  const [h, m] = (s.time || "19:00").split(":").map(Number);
  if (!s.on || s.done === td || s.notified === td || now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
  s.notified = td; await c.put("state", new Response(JSON.stringify(s)));
  return self.registration.showNotification(s.title || "Lea", { body: s.body || "", icon: "icon-192.png", badge: "icon-192.png", tag: "lea-daily" });
}
self.addEventListener("periodicsync", e => { if (e.tag === "lea-daily") e.waitUntil(remind()); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(list => list.length ? list[0].focus() : self.clients.openWindow("./")));
});
