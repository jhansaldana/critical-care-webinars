// Página instalable: apertura sin internet, aviso sin conexión e invitación a instalar en el celular.
(function(){
const es = window.IDIOMA !== 'en', t = (a, b) => es ? a : b;
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
const medir = n => { if (typeof gtag === 'function') gtag('event', n); };
const estilo = document.createElement('style');
estilo.textContent = `.ccw-red{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;max-width:460px;margin:auto;padding:11px 14px;border:1px solid var(--accent,#c9a15f);border-radius:8px;background:#1a2140;color:#ece7d8;font-size:14px;text-align:center}
.ccw-red[hidden]{display:none}
.ccw-instalar{display:flex;align-items:center;gap:12px;margin:0 0 20px;padding:12px;border:1px solid var(--line,#2b3358);border-radius:10px;background:var(--panel,#141a33);color:var(--ink,#ece7d8);font-size:14px;line-height:1.4}
.ccw-instalar img{width:44px;height:44px;border-radius:10px;flex:none}
.ccw-instalar p{flex:1;min-width:0;margin:0}
.ccw-instalar button{min-height:44px;border-radius:6px;font:inherit;font-weight:700;cursor:pointer;flex:none}
.ccw-instalar .si{padding:0 14px;border:0;background:var(--accent,#c9a15f);color:var(--accent-ink,#14162a)}
.ccw-instalar .no{width:44px;border:0;background:none;color:var(--ink-dim,#a7a3c0);font-size:22px}`;
document.head.append(estilo);

function listo(f){ document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f(); }
listo(() => {
  const a = document.createElement('div'); a.className = 'ccw-red'; a.setAttribute('role', 'status'); a.hidden = navigator.onLine;
  const s = document.createElement('span'); s.setAttribute('data-original', '');
  s.textContent = t('Sin conexión. Ves la última copia guardada; los enlaces y videos necesitan internet.', 'You are offline. This is the last saved copy; links and videos need internet.');
  a.append(s); document.body.append(a);
  addEventListener('offline', () => a.hidden = false); addEventListener('online', () => a.hidden = true);
});

// Invitación: solo en la portada, solo en celular, y no vuelve a salir si se cierra
const K = 'ccw-instalar-no', ua = navigator.userAgent;
const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
let cerrada = false; try { cerrada = localStorage.getItem(K) === '1'; } catch(e) {}
const portada = /\/(index\.html)?$/.test(location.pathname);
function invitar(texto, accion){
  listo(() => {
    const h = document.querySelector('header'); if (!h || document.querySelector('.ccw-instalar')) return;
    const d = document.createElement('div'); d.className = 'ccw-instalar';
    d.innerHTML = '<img src="./iconos/icono-192.png" alt=""><p data-original></p>';
    d.querySelector('p').textContent = texto;
    const cerrar = () => { d.remove(); try { localStorage.setItem(K, '1'); } catch(e) {} };
    if (accion) { const b = document.createElement('button'); b.className = 'si'; b.setAttribute('data-original', ''); b.textContent = t('Instalar', 'Install'); b.onclick = () => accion(d); d.append(b); }
    const x = document.createElement('button'); x.className = 'no'; x.textContent = '×'; x.setAttribute('aria-label', t('Ocultar', 'Hide')); x.onclick = cerrar; d.append(x);
    const m = document.getElementById('m-invitar'); // vista de celular
    if (m && matchMedia('(max-width:720px)').matches) m.append(d); else h.after(d);
  });
}
if (portada && !instalada && !cerrada) {
  if (/iPhone|iPod/.test(ua)) {
    // Dentro de Instagram, Facebook, etc. no existe la opción de agregar a inicio
    if (!/Instagram|FBAN|FBAV|FB_IAB|LinkedInApp|Line\//.test(ua)) invitar(t('Ten CCW en tu iPhone: toca Compartir y luego «Agregar a inicio».', 'Keep CCW on your iPhone: tap Share, then “Add to Home Screen”.'));
  } else addEventListener('beforeinstallprompt', e => {
    if (!/Android/.test(ua)) return;
    e.preventDefault();
    invitar(t('Ten CCW a la mano, con su ícono en tu celular.', 'Keep CCW handy, with its own icon on your phone.'), async d => { d.remove(); e.prompt(); });
  });
}
addEventListener('appinstalled', () => { medir('app_instalada'); const d = document.querySelector('.ccw-instalar'); if (d) d.remove(); });
})();
