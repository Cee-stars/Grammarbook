/* オフラインで動かすためのキャッシュ。ファイルを更新したら VERSION を上げる。 */
var VERSION = "v14";
var CACHE = "grammarbook-" + VERSION;
var SHELL = [
  "./",
  "./index.html",
  "./assets/app.css?v=14",
  "./assets/app.js?v=14",
  "./assets/seed.js?v=14",
  "./manifest.webmanifest?v=14",
  "./assets/icon-192.png?v=14",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png?v=14"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);

  /* Google Fonts: あれば使い、無ければネットワーク。失敗しても落とさない */
  if (url.origin !== self.location.origin) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
          return res;
        }).catch(function () { return hit; });
      })
    );
    return;
  }

  /* 自サイト: ネットワーク優先。つながらないときだけキャッシュを使う。
     キャッシュ優先にすると、更新した項目が端末に届かないため。 */
  e.respondWith(
    /* no-store でブラウザの HTTP キャッシュを通さない。通すと、更新した
       ファイルが最大10分間ふるいまま返ってくる（Pages の max-age=600）。
       控えは下の caches に自分で持つので、オフラインは効いたまま。 */
    fetch(req, { cache: "no-store" }).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || caches.match("./index.html");
      });
    })
  );
});
