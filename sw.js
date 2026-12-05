const CACHE_NAME = "novatech-app-v1";
const APP_SHELL = [
    "./",
    "./frontend/index.html",
    "./frontend/shop.html",
    "./frontend/about.html",
    "./frontend/CustumerReviews.html",
    "./frontend/contact.html",
    "./css/style.css",
    "./js/script.js",
    "./js/react-app.js",
    "./data/products.json"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL).catch(() => {}))
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET" || event.request.url.includes("/api/")) return;
    event.respondWith(
        fetch(event.request)
            .then((res) => {
                if (res && res.status === 200 && event.request.url.startsWith(self.location.origin)) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
                }
                return res;
            })
            .catch(() => caches.match(event.request))
    );
});
