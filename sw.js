/* Tríade Obras — service worker v13.
   Estratégia de atualização (corrigida após a v8 não chegar ao celular):
   - NETWORK-FIRST para navegação, index.html, app.js e styles.css:
     com internet, sempre busca a versão mais nova no servidor
     (revalidando, sem confiar no cache HTTP); sem internet, usa a
     cópia guardada. Era o cache-first antigo que prendia o aparelho
     na versão anterior mesmo depois de publicar.
   - Assets estáveis (ícone, manifest): cache-first com revalidação
     em segundo plano.
   - skipWaiting + clients.claim: a versão nova assume na hora; a
     página recarrega uma única vez ao perceber a troca (app.js),
     ou mostra o aviso "Nova versão disponível" se houver um
     lançamento aberto. */
const CACHE_NAME = 'triade-obras-v13';
const APP_SHELL = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './icon.svg'];
const CORE_FILES = ['/', '/index.html', '/app.js', '/styles.css'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => Promise.all(
      // 'reload' ignora o cache HTTP: o precache nunca guarda arquivo velho.
      APP_SHELL.map(url => cache.add(new Request(url, { cache: 'reload' })).catch(() => {}))
    ))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function isCoreRequest(request, url) {
  if (request.mode === 'navigate') return true;
  return CORE_FILES.some(path => url.pathname === path || url.pathname.endsWith(path));
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    // 'no-cache' revalida no servidor: se mudou, vem o arquivo novo;
    // se não mudou, o servidor responde 304 e o navegador usa a cópia.
    const response = await fetch(request, { cache: 'no-cache' });
    if (response && response.ok) cache.put(request, response.clone()).catch(() => {});
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true })
      || await cache.match('./index.html')
      || await cache.match('./');
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirstRevalidate(request, event) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request, { cache: 'no-cache' })
    .then(response => {
      if (response && response.ok) cache.put(request, response.clone()).catch(() => {});
      return response;
    })
    .catch(() => null);
  if (cached) {
    event.waitUntil(network);
    return cached;
  }
  const response = await network;
  if (response) return response;
  return cache.match('./index.html');
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // terceiros: rede direto
  if (isCoreRequest(request, url)) {
    event.respondWith(networkFirst(request));
  } else {
    event.respondWith(cacheFirstRevalidate(request, event));
  }
});
