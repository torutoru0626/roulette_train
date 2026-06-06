/**
 * 山手線ルーレット旅 - Service Worker
 * オフライン起動とキャッシュ管理
 */

const CACHE_NAME = 'yamanote-roulette-v2';

/** キャッシュ対象ファイル */
const CACHE_URLS = [
  './',
  './index.html',
  './manifest.json'
];

/** インストール時：静的アセットをキャッシュ */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

/** アクティベート時：古いキャッシュを削除 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

/**
 * フェッチ時：キャッシュファースト戦略
 * ネットワークが使えない場合はキャッシュから返す
 */
self.addEventListener('fetch', (event) => {
  // POST や外部リクエストはそのまま通す
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 同一オリジンのリクエストのみキャッシュ対象
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request)
      .then((cached) => {
        const fetchPromise = fetch(event.request)
          .then((response) => {
            // 成功したレスポンスをキャッシュに保存
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, clone);
              });
            }
            return response;
          })
          .catch(() => cached);

        return cached || fetchPromise;
      })
  );
});
