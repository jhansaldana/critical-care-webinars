// Apertura sin internet. Siempre pide primero la versión nueva; la copia guardada solo se usa si no hay conexión.
// Solo se guarda lo que está en esta lista. Nunca el ingreso ni las listas de suscriptores.
const COPIA = 'ccw-4';
const PAGINAS = ['./index.html','./videoteca.html','./cursos.html','./congresos.html','./guias.html','./recursos.html','./ruta-ventilacion.html','./acerca.html','./apoyar.html',
  './idioma.js','./temas.js','./app.js','./movil.js','./movil.css','./paginas.css','./videoteca-muestra.js','./cursos-muestra.js','./congresos-datos.js','./guias-datos.js',
  './IMG_5085.jpg','./CCW%20PORTADA.png','./yape-qr.jpg','./plin-qr.jpg','./manifest.webmanifest','./iconos/icono-192.png'];
const PAPA = 'https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js';
const propias = new Set(PAGINAS.map(p => new URL(p, self.registration.scope).pathname));
const inicio = new URL('./', self.registration.scope).pathname;

// Dirección con la que se guarda cada archivo, o null si no se guarda
function clave(url){
  const u = new URL(url);
  if (u.origin === location.origin) {
    if (u.pathname === inicio) return new URL('./index.html', self.registration.scope).href;
    return propias.has(u.pathname) ? u.origin + u.pathname : null;
  }
  if (u.href === PAPA) return u.href;
  // Agenda semanal (hoja de Google publicada)
  if (u.hostname === 'docs.google.com' && u.pathname.endsWith('/pub') && u.searchParams.get('output') === 'csv') return u.href;
  return null;
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(COPIA);
  await Promise.allSettled([...PAGINAS, PAPA].map(p => c.add(p)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('ccw-') && k !== COPIA) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const k = clave(e.request.url);
  if (!k) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      if (r.ok || r.type === 'opaque') { const copia = r.clone(); e.waitUntil(caches.open(COPIA).then(c => c.put(k, copia)).catch(() => {})); }
      return r;
    } catch (err) {
      const g = await (await caches.open(COPIA)).match(k);
      if (g) return g;
      throw err;
    }
  })());
});
