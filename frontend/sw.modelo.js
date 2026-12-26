// Modelo do service worker do VFO. O vite.config.js preenche a versão e a lista.
const CACHE = 'vfo-__VERSAO__';
const ARQUIVOS = /*__ARQUIVOS__*/[];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith('vfo-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

// Página e lista de doações: internet primeiro, cópia guardada se estiver offline.
async function internetPrimeiro(pedido, chave) {
  const cache = await caches.open(CACHE);
  try {
    const resposta = await fetch(pedido);
    if (resposta.ok) cache.put(chave, resposta.clone());
    return resposta;
  } catch (erro) {
    const guardada = await cache.match(chave, { ignoreVary: true });
    if (guardada) return guardada;
    throw erro;
  }
}

self.addEventListener('fetch', (evento) => {
  const { request } = evento;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    evento.respondWith(internetPrimeiro(request, './'));
  } else if (url.pathname.endsWith('/dados/doacoes.json')) {
    evento.respondWith(internetPrimeiro(request, 'dados/doacoes.json'));
  } else {
    // ignoreVary: há servidores que marcam os arquivos com "Vary: Origin", o que impediria achar a cópia.
    evento.respondWith(caches.match(request, { ignoreVary: true }).then((r) => r || fetch(request)));
  }
});
