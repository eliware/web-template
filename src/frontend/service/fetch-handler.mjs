import cacheResponse from "./response-cache.mjs";

const cacheablePaths = new Set([
  "/",
  "/client.js",
  "/styles.css",
  "/manifest.webmanifest",
  "/service-worker.js",
  "/icons/template.svg",
  "/screenshots/web-template-desktop.png",
  "/screenshots/web-template-mobile.png",
]);

export default function registerOfflineFetchHandler(scope, cacheName) {
  scope.addEventListener("fetch", (event) => {
    const requestUrl = new URL(event.request.url);
    if (event.request.method !== "GET" || requestUrl.origin !== scope.location.origin) return;
    if (!cacheablePaths.has(requestUrl.pathname)) return;

    if (!requestUrl.pathname.startsWith("/screenshots/")) {
      event.respondWith(
        scope.fetch(event.request).then(
          (response) =>
            response.ok ? cacheResponse(scope, event.request, response, cacheName) : response,
          () =>
            scope.caches
              .open(cacheName)
              .then((cache) => cache.match(event.request))
              .then((cached) => cached ?? new Response(null, { status: 503 }))
              .catch(() => new Response(null, { status: 503 })),
        ),
      );
      return;
    }

    event.respondWith(
      scope.caches
        .open(cacheName)
        .then((cache) => cache.match(event.request))
        .catch(() => undefined)
        .then((cached) => {
          if (cached) return cached;
          return scope.fetch(event.request).then((response) => {
            if (response.ok) {
              return cacheResponse(scope, event.request, response, cacheName);
            }
            return response;
          });
        })
        .catch(() => new Response(null, { status: 503 })),
    );
  });
}
