// Farol da Aprovação — service worker (funciona offline)
const VERSAO = "farol-v7-1";
const ARQUIVOS = ["./", "./index.html", "./config.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Página: rede primeiro (pega atualizações), cache se offline
  if (req.mode === "navigate") {
    e.respondWith(fetch(req, {cache: "no-store"}).then(r => { const c = r.clone(); caches.open(VERSAO).then(x => x.put("./index.html", c)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  // config.js: rede primeiro (pega mudanças de configuração), cache se offline
  if (url.origin === location.origin && url.pathname.endsWith("/config.js")) {
    e.respondWith(fetch(req, {cache: "no-store"}).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSAO).then(x => x.put(req, c)); } return r; })
      .catch(() => caches.match(req, {ignoreSearch: true})));
    return;
  }
  // Fontes, biblioteca de login (versão fixa) e arquivos do app: cache primeiro.
  // As chamadas ao Supabase (outro endereço) nunca passam pelo cache.
  const cdn = ["cdn.jsdelivr.net", "unpkg.com", "cdnjs.cloudflare.com"].includes(url.host) && /supabase-js(@|\/)2\.45\.4/.test(url.pathname);
  if (url.origin === location.origin || cdn || url.host.endsWith("fonts.googleapis.com") || url.host.endsWith("fonts.gstatic.com")) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(VERSAO).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
