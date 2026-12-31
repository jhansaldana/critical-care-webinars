// Vista de celular: barra inferior en todas las páginas; en la portada, pantallas Hoy, Agenda, Evento y Más.
// Usa los mismos eventos, horarios y funciones de index.html (no vuelve a leer la hoja).
(function(){
'use strict';
const es = window.IDIOMA !== 'en', L = (a, b) => es ? a : b, raiz = document.documentElement;
const angosto = matchMedia('(max-width:720px)'), inicio = raiz.classList.contains('m-inicio');
const svg = d => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  hoy: svg('<path d="M2 13h5l2.5-8 4 14 2.5-6h6"/>'), agenda: svg('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  video: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8z"/>'), cursos: svg('<path d="M12 5L2 9.5 12 14l10-4.5zM6 11.5V16c3.5 3 8.500 3 12 0v-4.500"/>'),
  mas: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'), guardar: svg('<path d="M6 4h12v16l-6-4.500L6 20z"/>'),
  volver: svg('<path d="M15 5l-7 7 7 7"/>'), lupa: svg('<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>')
};

// ---- Barra inferior ----
const pagina = (location.pathname.match(/([^/]*?)(?:\.html)?$/) || [])[1] || 'index';
const nav = document.createElement('nav'); nav.className = 'm-nav'; nav.setAttribute('aria-label', L('Principal', 'Main'));
nav.innerHTML = [['hoy','./index.html#hoy',L('Hoy','Today'),I.hoy], ['agenda','./index.html#agenda',L('Agenda','Schedule'),I.agenda], ['videoteca','./videoteca.html',L('Videoteca','Videos'),I.video],
  ['cursos','./cursos.html',L('Cursos','Courses'),I.cursos], ['mas','./index.html#mas',L('Más','More'),I.mas]]
  .map(([k, u, n, i]) => `<a href="${inicio && u.includes('#') ? u.slice(u.indexOf('#')) : u}" data-k="${k}">${i}<span data-original>${n}</span></a>`).join('');
function marcar(k){ nav.querySelectorAll('a').forEach(a => a.dataset.k === k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); }
document.body.append(nav);
if (!inicio) marcar(pagina === 'videoteca' || pagina === 'cursos' ? pagina : pagina.startsWith('ruta-') ? 'videoteca' : 'mas');
function letras(){
  if (!angosto.matches || document.getElementById('m-letras')) return;
  document.head.append(Object.assign(document.createElement('link'), {id:'m-letras', rel:'stylesheet', href:'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap'}));
}
letras(); angosto.addEventListener('change', letras);
if (!inicio) { interior(); return; }

// ---- Páginas interiores ----
function interior(){
  raiz.classList.add('m-otra', 'mp-' + pagina);
  const hacer = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; }, $ = s => document.querySelector(s);
  if (pagina !== 'videoteca' && pagina !== 'cursos') {
    const ruta = pagina.startsWith('ruta-'), a = hacer('a', 'm-atras', `${I.volver}<span data-original>${ruta ? L('Videoteca', 'Videos') : L('Más', 'More')}</span>`); a.href = ruta ? './videoteca.html' : './index.html#mas'; $('header').before(a);
    if (pagina !== 'congresos' && pagina !== 'guias') return;
  }
  const form = $('#filters'), sel = [...form.querySelectorAll('select')], clear = $('#clear'), lista = $('#list');
  // En celular, cada filtro muestra su propio nombre en vez de «Todos»
  const originales = sel.map(x => x.options[0].text);
  const rotulos = () => sel.forEach((x, i) => { x.options[0].text = angosto.matches ? x.parentNode.firstChild.nodeValue.trim() : originales[i]; });
  const lapiz = document.createElement('canvas').getContext('2d');
  let temas = null, todos = false;
  function ajustar(){
    lapiz.font = '600 16px Figtree, system-ui, sans-serif';
    sel.forEach(x => { x.classList.toggle('puesto', !!x.value); const o = x.selectedOptions[0]; x.style.setProperty('--w', Math.min(230, Math.ceil(lapiz.measureText(o ? o.text : '').width) + 54) + 'px'); });
    if (temas) pintarTemas();
  }
  const pronto = () => setTimeout(ajustar, 0);
  form.addEventListener('input', pronto); clear.addEventListener('click', pronto);
  rotulos(); angosto.addEventListener('change', () => { rotulos(); pronto(); });
  document.addEventListener('DOMContentLoaded', pronto); // después de traducir
  if (document.fonts) document.fonts.addEventListener('loadingdone', pronto);

  if (pagina === 'congresos' || pagina === 'guias') return;
  if (pagina === 'cursos') {
    const u = 'https://simulamos.tiendup.com/curso/introduccion-a-la-ensenanza-basada-en-simulacion-clinica';
    const p = hacer('section', 'm-promo', `<div class="m-tarjeta borde"><h2 data-original>${L('20 % de descuento en Simulamos', '20% off at Simulamos')}</h2><p data-original>${L('Curso de pago: Introducción a la Enseñanza Basada en Simulación Clínica, del Dr. Federico Ferrero.', 'Paid course, in Spanish: introduction to simulation-based teaching, by Dr. Federico Ferrero.')}</p><div class="m-dos"><button type="button" class="m-boton linea" data-original>${L('Copiar CCW20', 'Copy CCW20')}</button><a class="m-boton" href="${u}" target="_blank" rel="noopener noreferrer" data-original>${L('Ver el curso', 'See the course')}</a></div></div>`);
    p.querySelector('button').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('CCW20'); b.textContent = L('Código copiado', 'Code copied'); } catch(x) { b.textContent = 'CCW20'; } };
    $('#lock').before(p); return;
  }

  // Videoteca: sin filtros, se empieza por los temas
  temas = hacer('section', 'm-temas', ''); lista.before(temas);
  const tema = $('#tema'), leer = o => { const m = o.text.match(/^(.*) \((\d+)\)$/); return m ? {v:o.value, t:m[1], n:+m[2]} : null; };
  function pintarTemas(){
    const libre = clear.hidden; temas.hidden = !libre; raiz.classList.toggle('m-explora', libre);
    if (!libre) return;
    const l = [...tema.options].slice(1).map(leer).filter(Boolean).sort((a, b) => b.n - a.n), max = l.length ? l[0].n : 1, e = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
    temas.innerHTML = `<h2 data-original>${L('Explora por tema', 'Browse by topic')}</h2>${l.slice(0, todos ? 99 : 8).map(x => `<button type="button" data-t="${e(x.v)}"><span><span data-original>${e(x.t)}</span><i aria-hidden="true" style="width:${Math.max(3, Math.round(x.n / max * 100))}%"></i></span><b>${x.n}</b></button>`).join('')}${l.length > 8 ? `<button type="button" class="todos" aria-expanded="${todos}" data-original>${todos ? L('Ver menos temas', 'Show fewer topics') : L(`Ver los ${l.length} temas`, `See all ${l.length} topics`)}</button>` : ''}<h2 class="rec" data-original>${L('Más recientes', 'Most recent')}</h2>`;
  }
  const avisar = () => form.dispatchEvent(new Event('input'));
  temas.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.classList.contains('todos')) { todos = !todos; pintarTemas(); temas.querySelector('.todos').focus({preventScroll:true}); return; }
    history.pushState(null, '', location.href); // «atrás» del teléfono vuelve a los temas
    tema.value = b.dataset.t; avisar(); ajustar(); scrollTo(0, 0); tema.focus({preventScroll:true});
  });
  addEventListener('popstate', () => {
    const p = new URLSearchParams(location.search);
    [['q', $('#q')], ...sel.map(x => [x.id, x])].forEach(([k, x]) => { x.value = p.get(k) || ''; }); avisar(); ajustar();
  });
  // Las que piden registro llevan un botón distinto
  const marcas = () => lista.querySelectorAll('.video').forEach(v => v.classList.toggle('pide', !!v.querySelector('.tag.reg')));
  new MutationObserver(marcas).observe(lista, {childList:true}); marcas();
}

// ---- Datos ----
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enlace = ev => /^https?:\/\//i.test(ev.link || '') ? ev.link : '';
const tr = s => window.T ? window.T(s) : s;
const inst = ev => dateTimeLima(ev.date, ev.time).getTime();
const fin = ev => inst(ev) + (parseDurationMinutes(ev.duration) ?? 60) * 60000;
const vivo = ev => isOngoingEvent(ev), pasado = ev => Date.now() >= fin(ev);
const ver = ev => getDisplayInfo(ev);
const loc = es ? 'es-PE' : 'en-US';
const fecha = (d, o) => { const s = new Date(d + 'T12:00:00').toLocaleDateString(loc, o); return s[0].toUpperCase() + s.slice(1); };
const diaLargo = d => { const s = fecha(d, {weekday:'long', day:'numeric', month:'long'}); return es ? s.replace(',', '') : s; };
const otraZona = new Date().getTimezoneOffset() !== 300;
const horario = () => timeMode === 'lima' ? L('Hora de Lima', 'Lima time') : L('Tu hora local', 'Your local time');
const anteriores = () => archive.prev ? archive.prev.flat : [];
const buscarEv = id => [...events, ...proximos, ...anteriores()].find(e => eventUrlId(e) === id);

// Guardados: quedan solo en este celular
const KG = 'ccw_guardados';
let guardados = new Set();
try {
  const min = formatISO(addDays(new Date(), -15));
  guardados = new Set(JSON.parse(localStorage.getItem(KG) || '[]').filter(x => typeof x === 'string' && x.slice(0, 10) >= min));
} catch(e) {}
function alternar(id){
  guardados.has(id) ? guardados.delete(id) : guardados.add(id);
  try { localStorage.setItem(KG, JSON.stringify([...guardados])); } catch(e) {}
}
const btnGuardar = ev => { const id = eventUrlId(ev), si = guardados.has(id);
  return `<button type="button" class="m-guardar" data-g="${esc(id)}" aria-pressed="${si}" aria-label="${esc(L('Guardar: ', 'Save: ') + ev.title)}">${I.guardar}</button>`; };

// ---- Estructura ----
const app = document.createElement('div'); app.className = 'm-app';
app.innerHTML = '<main id="m-vista"></main><div id="m-extra"><div id="m-invitar"></div></div>';
nav.before(app);
const vista = app.querySelector('#m-vista'), extra = app.querySelector('#m-extra');
let estado = 'cargando', pant = '', idEv = '', previa = false, scrolls = {};
const f = { semana:'siete', dia:null, q:'', lang:'', cert:false, guard:false, tema:'' };

function fila(ev, conFecha){
  const d = ver(ev), v = vivo(ev), p = pasado(ev);
  const meta = [v ? L('En vivo', 'Live now') : p ? L('Terminó', 'Ended') : '', conFecha ? fecha(d.date, {weekday:'short', day:'numeric'}) : '', tr(ev.language || ''), hasCertificate(ev) ? L('Con certificado', 'Certificate') : '', TEMAS(ev.category)].filter(Boolean).join(' · ');
  return `<article class="m-ev${v ? ' vivo' : p ? ' pasado' : ''}"><div class="h">${d.time}</div><a class="ir" href="#evento=${encodeURIComponent(eventUrlId(ev))}"><span class="t" data-original>${esc(ev.title)}</span>${ev.organizer ? `<span class="o" data-original>${esc(ev.organizer)}</span>` : ''}<span class="m" data-original>${esc(meta)}</span></a>${btnGuardar(ev)}</article>`;
}
const zonaBtn = () => otraZona || timeMode === 'local' ? `<button type="button" class="m-texto" data-a="zona">${timeMode === 'lima' ? L('Ver en mi hora', 'Show my time') : L('Ver en hora de Lima', 'Show Lima time')}</button>` : '';

// Línea del día: un latido por cada horario con sesiones
function linea(lista){
  const W = 342, H = 92, ts = [...new Set(lista.map(inst))].sort((a, b) => a - b);
  if (!ts.length) return '';
  const ahora = Date.now(), h = 3600000, a0 = Math.min(ts[0], Math.max(ahora, ts[0] - 2 * h)) - h * .6, b0 = Math.max(ts.at(-1), Math.min(ahora, ts.at(-1) + 2 * h)) + h * .6;
  const sep = Math.min(26, (W - 40) / ts.length), x = ts.map(t => (t - a0) / (b0 - a0) * W);
  // Separación mínima para que dos latidos no se encimen
  x.forEach((v, i) => x[i] = Math.max(v, i ? x[i - 1] + sep : 20));
  for (let i = x.length - 1; i >= 0; i--) x[i] = Math.min(x[i], i === x.length - 1 ? W - 20 : x[i + 1] - sep);
  const pts = [[a0, 0], ...ts.map((t, i) => [t, x[i]]), [b0, W]];
  let nx = ahora <= a0 ? 0 : W;
  for (let i = 1; i < pts.length; i++) if (ahora >= pts[i - 1][0] && ahora < pts[i][0]) { nx = pts[i - 1][1] + (ahora - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]) * (pts[i][1] - pts[i - 1][1]); break; }
  const k = Math.min(1, sep / 26), n = v => v.toFixed(1);
  const d = 'M0 52' + x.map(c => `H${n(c - 13 * k)}L${n(c - 8 * k)} 47L${n(c - 4 * k)} 52L${n(c)} 14L${n(c + 5 * k)} 66L${n(c + 9 * k)} 52`).join('') + `H${W}`;
  const hora = t => { const D = new Date(t); return timeMode === 'lima' ? D.toLocaleTimeString('en-GB', {timeZone:'America/Lima', hour:'2-digit', minute:'2-digit'}) : D.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'}); };
  let ult = -99; const rot = ts.map((t, i) => { const c = Math.min(W - 20, Math.max(20, x[i])); if (c - ult < 44) return ''; ult = c; return `<text x="${n(c)}" y="87" fill="${t < ahora ? '#a7a3c0' : '#e3be80'}">${hora(t)}</text>`; }).join('');
  const dentro = ahora > a0 && ahora < b0;
  return `<svg class="m-dia" role="img" aria-label="${esc(L('Horarios de las sesiones: ', 'Session times: ') + ts.map(hora).join(', '))}" viewBox="0 0 ${W} ${H}"><defs><clipPath id="m-c1"><path d="M0 0H${n(nx)}V${H}H0z"/></clipPath><clipPath id="m-c2"><path d="M${n(nx)} 0H${W}V${H}H${n(nx)}z"/></clipPath></defs>
<path d="${d}" clip-path="url(#m-c1)" fill="none" stroke="#676d9c" stroke-width="2" stroke-linejoin="round"/><path d="${d}" clip-path="url(#m-c2)" fill="none" stroke="#c9a15f" stroke-width="2.5" stroke-linejoin="round"/>${dentro ? `<circle cx="${n(nx)}" cy="52" r="5" fill="#ece7d8"/>` : ''}${rot}</svg>`;
}
function falta(ev){
  const m = Math.ceil((inst(ev) - Date.now()) / 60000);
  if (m < 60) return L(`Empieza en ${m} min`, `Starts in ${m} min`);
  const r = m % 60, s = `${Math.floor(m / 60)} h${r ? ` ${r} min` : ''}`;
  return L(`Empieza en ${s}`, `Starts in ${s}`);
}
function nombreDia(d, hoy){
  if (d === hoy) return L('Hoy', 'Today');
  return d === formatISO(addDays(new Date(hoy + 'T00:00:00'), 1)) ? L('Mañana', 'Tomorrow') : diaLargo(d);
}

// ---- Hoy ----
// Próximo congreso recomendado: la lista se pide aparte, para no retrasar la agenda
let pidioCongresos = false;
function proximoCongreso(){
  if (!window.CONGRESOS) {
    if (!pidioCongresos) { pidioCongresos = true; const s = document.createElement('script'); s.src = './congresos-datos.js'; s.onload = () => { if (pant === 'hoy') pintar(); }; document.head.append(s); }
    return '';
  }
  const hoy = new Date().toLocaleDateString('en-CA'), c = window.CONGRESOS.filter(d => d.g !== 'curso' && d.i >= hoy)[0]; if (!c) return '';
  const D = s => new Date(s + 'T12:00:00'), a = D(c.i), b = D(c.f), m = (d, o) => d.toLocaleDateString(loc, o).toLowerCase();
  const r = es ? (a.getMonth() === b.getMonth() ? `${a.getDate()} al ${b.getDate()} de ${m(b, {month:'long'})}` : `${a.getDate()} de ${m(a, {month:'long'})} al ${b.getDate()} de ${m(b, {month:'long'})}`) : new Intl.DateTimeFormat(loc, {day:'numeric', month:'long'}).formatRange(a, b);
  return `<section class="m-tarjeta"><span class="m-dim" data-original>${L('Próximo congreso recomendado', 'Next recommended conference')}</span><h2 data-original>${esc(c.t)}</h2><p class="m-dim" data-original>${esc(`${r} · ${c.sede[es ? 0 : 1]}`)}</p><a class="m-texto" style="display:flex;align-items:center" href="./congresos.html">${L('Ver todos los recomendados', 'See all recommendations')}</a></section>`;
}
function pintarHoy(){
  const hoy = getTodayStrForMode(), deHoy = events.filter(e => ver(e).date === hoy).sort((a, b) => inst(a) - inst(b));
  const sig = proximos.filter(e => inst(e) > Date.now()).sort((a, b) => inst(a) - inst(b))[0];
  const enVivo = proximos.filter(vivo).sort((a, b) => inst(b) - inst(a));
  const heroe = sig && ver(sig).date === hoy ? sig : enVivo[0] || sig;
  const n = deHoy.length, resumen = L(`${n} ${n === 1 ? 'sesión' : 'sesiones'} hoy, ${proximos.length} en los próximos 7 días. ${horario()}.`, `${n} ${n === 1 ? 'session' : 'sessions'} today, ${proximos.length} in the next 7 days. ${horario()}.`);
  const dia = heroe ? ver(heroe).date : hoy, del = dia === hoy ? deHoy : proximos.filter(e => ver(e).date === dia);
  const lista = [...new Set([...enVivo, ...del.filter(e => !pasado(e))])].filter(e => e !== heroe).sort((a, b) => inst(a) - inst(b)), ya = deHoy.filter(pasado).length;
  let h = `<div class="m-pila"><div class="m-marca"><img src="./IMG_5085.jpg" alt=""><div class="n"><b data-original>CCW Academy</b><span data-original>${L('Cuidados críticos de todo el mundo, en un solo lugar', 'Critical care education worldwide, in one place')}</span></div><button type="button" class="m-idioma" data-a="idioma" aria-label="${L('Cambiar a inglés', 'Switch to Spanish')}">${es ? 'ES' : 'EN'}</button></div>
<div><h1 tabindex="-1" data-original>${diaLargo(hoy)}</h1><div class="m-sub"><span class="m-dim" data-original>${resumen}</span>${zonaBtn()}</div></div>${deHoy.some(e => !pasado(e)) ? linea(deHoy) : ''}`;
  if (heroe) {
    const v = vivo(heroe), d = ver(heroe), u = enlace(heroe), id = encodeURIComponent(eventUrlId(heroe));
    h += `<section class="m-sig${v ? ' vivo' : ''}"><div class="fila"><span data-original>${v ? L('En vivo ahora', 'Live now') : d.date === hoy ? falta(heroe) : L('Próximo: ', 'Next: ') + nombreDia(d.date, hoy)}</span><b>${d.time}</b></div>
<a class="ir" href="#evento=${id}"><span class="tit" data-original>${esc(heroe.title)}</span><span class="org" data-original>${esc(heroe.organizer)}</span></a>
<div class="m-dos">${u ? `<a class="lleno" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${L('Unirme', 'Join')}</a>` : `<a class="lleno" href="#evento=${id}">${L('Ver detalles', 'See details')}</a>`}<button type="button" class="vacio" data-cal="${esc(eventUrlId(heroe))}">${L('Al calendario', 'Add to calendar')}</button></div></section>`;
  } else h += `<section class="m-tarjeta"><h2>${L('No quedan webinars esta semana', 'No more webinars this week')}</h2><p class="m-dim">${L('La nueva agenda sale el domingo a las 20:00, hora de Lima.', 'The new schedule opens on Sunday at 20:00, Lima time.')}</p><a class="m-boton" href="./videoteca.html">${L('Ver la videoteca', 'Go to the video library')}</a></section>`;
  if (lista.length || ya) h += `<div class="m-lista">${dia !== hoy && lista.length ? `<h2 data-original>${nombreDia(dia, hoy)}</h2>` : ''}${lista.map(e => fila(e)).join('')}${ya ? `<div class="m-nada" style="padding:4px 0"><button type="button" class="m-texto" data-a="hoy-agenda">${L(`Ver ${ya === 1 ? 'la sesión' : `las ${ya} sesiones`} de hoy que ya ${ya === 1 ? 'terminó' : 'terminaron'}`, `See today’s ${ya} ended ${ya === 1 ? 'session' : 'sessions'}`)}</button></div>` : ''}</div>`;
  h += `<section class="m-tarjeta"><h2 data-original>${L('Únete a la comunidad CCW', 'Join the CCW community')}</h2><p class="m-dim" data-original>${L('Avisos de webinars y conversación con colegas.', 'Webinar alerts and conversation with colleagues.')}</p><div class="m-dos"><a class="m-boton" href="https://chat.whatsapp.com/EoX5VRcvvAVIYwllDUgN9p" target="_blank" rel="noopener noreferrer" data-original>WhatsApp</a><a class="m-boton linea" href="https://www.instagram.com/ccw_criticalcare/" target="_blank" rel="noopener noreferrer" data-original>Instagram</a></div></section>`;
  h += `<section class="m-tarjeta"><h2 data-original>${L('Boletín gratuito de CCW', 'Free CCW newsletter')}</h2><p class="m-dim" data-original>${L('Evidencia en cuidados intensivos y los webinars de la semana, en tu correo.', 'Critical care evidence and the week’s webinars, in your inbox. In Spanish.')}</p><a class="m-texto" style="display:flex;align-items:center" href="https://jhansaldana.substack.com/subscribe" target="_blank" rel="noopener noreferrer" data-original>${L('Recibir el boletín', 'Get the newsletter')}</a></section>`;
  h += proximoCongreso();
  h += `<section class="m-tarjeta"><span class="m-dim" data-original>${L('Ruta de aprendizaje', 'Learning path')}</span><h2 data-original>${L('Ventilación mecánica: de cero a SDRA', 'Mechanical ventilation: from zero to ARDS')}</h2><p class="m-dim" data-original>${L('10 videos en orden, con una pregunta para cada paso.', '10 videos in order, with a question for each step. In Spanish.')}</p><a class="m-texto" style="display:flex;align-items:center" href="./ruta-ventilacion.html" data-original>${L('Empezar la ruta', 'Start the path')}</a></section>`;
  h += `<section class="m-tarjeta borde"><h2>${L('20 % de descuento en Simulamos', '20% off at Simulamos')}</h2><p class="m-dim">${L('Curso de enseñanza basada en simulación clínica, con el código CCW20.', 'Simulation-based teaching course (in Spanish), with code CCW20.')}</p><button type="button" class="m-texto" data-a="simulamos">${L('Ver beneficio', 'See the offer')}</button></section></div>`;
  vista.innerHTML = h;
}

// ---- Agenda ----
const base = () => f.semana === 'prev' ? anteriores() : f.guard ? [...new Set([...events, ...proximos])] : f.semana === 'siete' ? proximos : events;
const amplia = () => !!(f.q.trim() || f.guard || f.tema); // estas búsquedas recorren toda la semana
function diasSemana(){
  const w = WEEKS.find(x => x.key === f.semana), s = new Set(w ? Object.keys(w.dayNames) : []);
  base().forEach(e => s.add(ver(e).date));
  return [...s].sort();
}
const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pasa(ev, menos){
  if (menos !== 'dia' && !amplia() && ver(ev).date !== f.dia) return false;
  if (f.guard && !guardados.has(eventUrlId(ev))) return false;
  if (f.lang && !(ev.language || '').includes(f.lang)) return false;
  if (f.cert && !hasCertificate(ev)) return false;
  if (menos !== 'tema' && f.tema && !TEMAS(ev.category).split(' · ').includes(f.tema)) return false;
  const q = llano(f.q.trim());
  return !q || llano([ev.title, ev.organizer, ev.category, TEMAS_BUSCAR(ev.category)].filter(Boolean).join(' ')).includes(q);
}
function pintarAgenda(){
  const dias = diasSemana(), hoy = getTodayStrForMode(), w = WEEKS.find(x => x.key === f.semana);
  if (!dias.includes(f.dia)) f.dia = dias.includes(hoy) ? hoy : dias[0];
  const langs = ['Español', 'English', 'Português', 'Français'].filter(l => base().some(e => (e.language || '').includes(l)));
  if (f.lang && !langs.includes(f.lang)) f.lang = '';
  const cuenta = {}; base().forEach(e => TEMAS(e.category).split(' · ').filter(Boolean).forEach(t => cuenta[t] = (cuenta[t] || 0) + 1));
  if (f.tema && !cuenta[f.tema]) f.tema = '';
  const btn = (k, on, t) => `<button type="button" data-f="${k}" aria-pressed="${on}">${t}</button>`;
  vista.innerHTML = `<div class="m-pila"><div><h1 tabindex="-1">${L('Agenda', 'Schedule')}</h1><div class="m-sub"><span class="m-dim" data-original>${w ? esc(tr(w.label).replace(/(,| de) \d{4}$/, '')) : L('Lo que viene, sin los que ya terminaron', 'What’s ahead, without ended sessions')}. ${horario()}.</span>${zonaBtn()}</div></div>
${f.semana === 'prev' ? '' : `<div class="m-filtros m-que" role="group" aria-label="${L('Qué mostrar', 'What to show')}">${[['siete', L('Próximos 7 días', 'Next 7 days')], ['current', L('Semana completa', 'Full week')]].map(([k, t]) => `<button type="button" data-s="${k}" aria-pressed="${f.semana === k}" data-original>${t}</button>`).join('')}</div>`}
<div class="m-dias" role="group" aria-label="${L('Elegir día', 'Choose a day')}">${dias.map(d => `<button type="button" data-d="${d}" class="${d === hoy ? 'hoy' : d < hoy ? 'ido' : ''}" aria-label="${diaLargo(d)}"><span data-original>${fecha(d, {weekday:'short'}).replace('.', '').slice(0, 3)}</span><b>${+d.slice(8)}</b></button>`).join('')}</div>
<label class="m-buscar">${I.lupa}<input type="search" id="m-q" autocomplete="off" aria-label="${L('Buscar en la agenda', 'Search the schedule')}" placeholder="${L('Buscar en la agenda', 'Search the schedule')}" value="${esc(f.q)}"></label>
<div class="m-filtros" role="group" aria-label="${L('Filtros', 'Filters')}">${btn('guard', f.guard, L('Guardados', 'Saved'))}<select id="m-tema" class="${f.tema ? 'puesto' : ''}" aria-label="${L('Tema', 'Topic')}"><option value="">${L('Tema', 'Topic')}</option>${Object.keys(cuenta).sort((a, b) => a.localeCompare(b, loc)).map(t => `<option data-original value="${esc(t)}"${t === f.tema ? ' selected' : ''}>${esc(t)} (${cuenta[t]})</option>`).join('')}</select>${langs.map(l => btn('lang:' + l, f.lang === l, esc(tr(l)))).join('')}${btn('cert', f.cert, L('Con certificado', 'Certificate'))}</div>
<div class="m-lista" id="m-lista"></div>
<button type="button" class="m-texto" data-a="semana">${f.semana === 'prev' ? L('Volver a lo próximo', 'Back to upcoming') : anteriores().length ? L('Ver la semana anterior', 'See last week') : ''}</button></div>`;
  pintarLista();
}
function pintarLista(){
  const hoy = getTodayStrForMode(), l = base().filter(e => pasa(e)).sort((a, b) => inst(a) - inst(b)), g = {};
  l.forEach(e => (g[ver(e).date] ||= []).push(e));
  vista.querySelectorAll('.m-dias button').forEach(b => b.setAttribute('aria-pressed', String(!amplia() && b.dataset.d === f.dia)));
  const vacio = f.guard && !guardados.size ? L('Todavía no guardas eventos. Toca la cinta junto a un evento para tenerlo aquí.', 'No saved events yet. Tap the ribbon next to an event to keep it here.')
    : amplia() || f.lang || f.cert ? L('No hay eventos con esos filtros.', 'No events match those filters.') : L('No hay eventos publicados para este día.', 'No events published for this day.');
  const hayFiltro = amplia() || f.lang || f.cert;
  vista.querySelector('#m-lista').innerHTML = (l.length ? Object.keys(g).sort().map(d => `<h2 data-original>${nombreDia(d, hoy)} (${g[d].length})</h2>${g[d].map(e => fila(e)).join('')}`).join('') : `<p class="m-nada">${vacio}</p>`)
    + (hayFiltro ? `<button type="button" class="m-texto" data-a="limpiar">${L('Quitar filtros', 'Clear filters')}</button>` : '');
}

// ---- Evento ----
function pintarEvento(){
  const ev = buscarEv(idEv), arriba = `<div class="m-arriba"><button type="button" data-a="volver" aria-label="${L('Volver', 'Back')}">${I.volver}</button>${ev ? btnGuardar(ev) : ''}</div>`;
  if (!ev) { vista.innerHTML = `<div class="m-pila">${arriba}<h1 tabindex="-1">${L('Este evento ya no está en la agenda', 'This event is no longer in the schedule')}</h1><p class="m-dim">${L('Puede haber terminado o cambiado de fecha.', 'It may have ended or changed date.')}</p><a class="m-boton" href="#agenda">${L('Ver la agenda', 'See the schedule')}</a></div>`; return; }
  const d = ver(ev), t = new Date(inst(ev)), u = enlace(ev), p = pasado(ev), v = vivo(ev), min = parseDurationMinutes(ev.duration);
  const zona = z => { const o = z ? {timeZone:z} : {}, dd = t.toLocaleDateString('en-CA', o), n = Math.round((new Date(dd + 'T00:00') - new Date(d.date + 'T00:00')) / 864e5);
    return `${n ? `<small>${n > 0 ? '+' : '−'}${Math.abs(n)} ${L('día', 'day')}</small> ` : ''}${t.toLocaleTimeString('en-GB', {...o, hour:'2-digit', minute:'2-digit'})}`; };
  const ciud = [[L('Ciudad de México', 'Mexico City'), 'America/Mexico_City'], ['Buenos Aires', 'America/Argentina/Buenos_Aires'], ['Madrid', 'Europe/Madrid'], [L('Nueva Delhi', 'New Delhi'), 'Asia/Kolkata']];
  if (timeMode === 'local') ciud.unshift(['Lima', 'America/Lima']); else if (otraZona) ciud.unshift([L('Tu hora local', 'Your local time'), '']);
  const dato = (a, b) => b ? `<dt>${a}</dt><dd data-original>${esc(b)}</dd>` : '';
  vista.innerHTML = `<div class="m-pila">${arriba}<div class="m-pila" style="gap:10px"><h1 tabindex="-1" data-original>${esc(ev.title)}</h1><div class="m-dim" data-original>${esc(ev.organizer)}</div></div>
<section class="m-tarjeta" style="gap:0"><div class="m-hora"><div><b data-original>${diaLargo(d.date)}</b><span class="m-dim" data-original>${horario()}${v ? L(' · En vivo ahora', ' · Live now') : p ? L(' · Ya terminó', ' · Ended') : ''}</span></div><span class="g">${d.time}</span></div>${ciud.map(([n, z]) => `<div class="m-ciudad"><span data-original>${n}</span><b>${zona(z)}</b></div>`).join('')}</section>
<dl>${dato(L('Temas', 'Topics'), TEMAS(ev.category).split(' · ').join(', '))}${dato(L('Idioma', 'Language'), tr(ev.language || ''))}${dato(L('Duración', 'Length'), min ? `${min} min` : '')}${dato(L('Certificado', 'Certificate'), hasCertificate(ev) ? ev.certificate.replace(/^(s[ií]|yes)(?![a-záéíóúñ])/i, L('Sí', 'Yes')) : /^no$/i.test(ev.certificate) ? 'No' : L('No especificado', 'Not specified'))}</dl></div>
<div class="m-pie"><div>${u ? `<a class="m-boton" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${p ? L('Abrir enlace del evento', 'Open event link') : L('Unirme al webinar', 'Join the webinar')}</a>` : `<p class="m-dim">${L('El organizador todavía no publica el enlace.', 'The organizer has not published the link yet.')}</p>`}
<div class="m-dos"><button type="button" class="m-boton linea" data-cal="${esc(idEv)}">${L('Al calendario', 'Add to calendar')}</button><a class="m-boton linea" href="${esc(whatsappShareUrl(ev, d.date, d.time))}" target="_blank" rel="noopener noreferrer">${L('Enviar por WhatsApp', 'Send by WhatsApp')}</a></div></div></div>`;
}

// ---- Más ----
function pintarMas(){
  const prop = document.querySelector('.submit-event-link').href, a = (u, n, d, fuera) => `<a href="${u}"${fuera ? ' target="_blank" rel="noopener noreferrer"' : ''}><span data-original>${n}</span>${d ? `<span data-original>${d}</span>` : ''}</a>`;
  vista.innerHTML = `<div class="m-pila"><h1 tabindex="-1">${L('Más', 'More')}</h1><div class="m-menu">
<button type="button" data-a="guardados"><span>${L('Eventos guardados', 'Saved events')}</span><span>${[...guardados].filter(buscarEv).length}</span></button>
${a('./congresos.html', L('Congresos y cursos recomendados', 'Recommended conferences and courses'))}${a('./guias.html', L('Guías 2026 de cuidados críticos', '2026 critical care guidelines'))}${a('./recursos.html', L('Recursos', 'Resources'))}${a(esc(prop), L('Proponer un evento', 'Submit an event'), 'WhatsApp', 1)}${a('https://chat.whatsapp.com/EoX5VRcvvAVIYwllDUgN9p', L('Comunidad CCW', 'CCW community'), 'WhatsApp', 1)}${a('https://jhansaldana.substack.com/subscribe', L('Boletín gratuito', 'Free newsletter'), L('Correo', 'Email'), 1)}${a('./acerca.html', L('Acerca de CCW', 'About CCW'))}${a('./apoyar.html', L('Apoyar a CCW', 'Support CCW'))}
<button type="button" data-a="idioma"><span data-original>${L('Idioma', 'Language')}</span><span data-original>${es ? 'Español' : 'English'}</span></button>
<button type="button" data-a="zona"><span data-original>${L('Horarios', 'Times')}</span><span data-original>${horario()}</span></button></div></div>`;
}

// ---- Navegación ----
function pintar(){
  if (!angosto.matches) return;
  if (estado !== 'listo' && pant !== 'mas') {
    vista.innerHTML = estado === 'error' ? `<div class="m-pila"><h1 tabindex="-1">${L('No pudimos cargar la agenda', 'We could not load the schedule')}</h1><p class="m-dim">${L('Revisa tu conexión e inténtalo de nuevo.', 'Check your connection and try again.')}</p><button type="button" class="m-boton" data-a="reintentar">${L('Reintentar', 'Try again')}</button></div>` : `<p class="m-dim" role="status">${L('Cargando eventos…', 'Loading events…')}</p>`;
    return;
  }
  ({hoy:pintarHoy, agenda:pintarAgenda, evento:pintarEvento, mas:pintarMas})[pant]();
}
function ruta(){
  const h = location.hash, m = h.match(/^#evento=(.+)$/), antes = pant, clave = pant + idEv;
  if (antes) scrolls[clave] = scrollY; // aún se ve la pantalla anterior
  idEv = ''; if (m) { try { idEv = decodeURIComponent(m[1]); } catch(e) { idEv = m[1]; } }
  pant = m ? 'evento' : h === '#agenda' || h === '#eventsContainer' ? 'agenda' : h === '#mas' ? 'mas' : 'hoy';
  previa = !!antes;
  raiz.classList.toggle('m-detalle', pant === 'evento'); marcar(pant); extra.hidden = pant !== 'hoy';
  pintar();
  if (!angosto.matches) return;
  scrollTo(0, antes === 'evento' ? scrolls[pant] || 0 : 0);
  if (antes) { const t = vista.querySelector('h1'); if (t) t.focus({preventScroll:true}); }
}
history.scrollRestoration = angosto.matches ? 'manual' : 'auto';
angosto.addEventListener('change', () => { history.scrollRestoration = angosto.matches ? 'manual' : 'auto'; pintar(); });
addEventListener('hashchange', ruta);

const quitar = () => Object.assign(f, {q:'', lang:'', cert:false, guard:false, tema:''});
// Tocar otra vez la pestaña abierta vuelve arriba; en Agenda, además, al día de hoy
nav.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a || a.dataset.k !== pant) return;
  if (pant === 'agenda') { quitar(); f.semana = 'siete'; f.dia = null; pintar(); }
  scrollTo(0, 0);
});
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const D = b.dataset;
  if (D.g) {
    alternar(D.g); const si = guardados.has(D.g);
    if (f.guard && pant === 'agenda') pintarLista(); else app.querySelectorAll('.m-guardar').forEach(x => { if (x.dataset.g === D.g) x.setAttribute('aria-pressed', String(si)); });
    return;
  }
  if (D.cal) { const ev = buscarEv(D.cal); if (ev) exportICS([ev], `event-${ev.date}-${ev.time.replace(':', '')}.ics`); return; }
  if (D.s) { quitar(); f.semana = D.s; f.dia = null; pintarAgenda(); vista.querySelector(`[data-s="${D.s}"]`).focus({preventScroll:true}); return; }
  if (D.d) {
    f.dia = D.d;
    if (amplia()) { f.q = ''; f.guard = false; f.tema = ''; pintarAgenda(); vista.querySelector(`[data-d="${D.d}"]`).focus({preventScroll:true}); } else pintarLista();
    return;
  }
  if (D.f) {
    const [k, v] = D.f.split(':'); if (k === 'lang') f.lang = f.lang === v ? '' : v; else f[k] = !f[k];
    vista.querySelectorAll('[data-f]').forEach(x => { const [k2, v2] = x.dataset.f.split(':'); x.setAttribute('aria-pressed', String(k2 === 'lang' ? f.lang === v2 : f[k2])); });
    pintarLista(); return;
  }
  switch (D.a) {
    case 'zona': f.dia = null; document.getElementById('toggleLocalTimeBtn').click(); pintar(); break;
    case 'idioma': { const o = document.querySelector('.idiomas button[aria-pressed="false"]'); if (o) o.click(); break; }
    case 'simulamos': document.getElementById('ccws-banner-open').click(); break;
    case 'hoy-agenda': quitar(); f.semana = 'current'; f.dia = getTodayStrForMode(); location.hash = '#agenda'; break;
    case 'guardados': quitar(); f.semana = 'current'; f.guard = true; location.hash = '#agenda'; break;
    case 'limpiar': quitar(); pintarAgenda(); break;
    case 'semana': quitar(); f.semana = f.semana === 'prev' ? 'siete' : 'prev'; f.dia = null; pintarAgenda(); scrollTo(0, 0); break;
    case 'volver': if (previa) history.back(); else location.hash = '#hoy'; break;
    case 'reintentar': estado = 'cargando'; pintar(); loadAll(); break;
  }
});
app.addEventListener('input', e => { if (e.target.id === 'm-q') { f.q = e.target.value; pintarLista(); } });
app.addEventListener('change', e => { if (e.target.id === 'm-tema') { f.tema = e.target.value; e.target.classList.toggle('puesto', !!f.tema); pintarLista(); } });

// index.html avisa cuando los eventos están listos o cuando falla la carga (también cada 5 minutos)
document.addEventListener('ccw-eventos', () => {
  const primera = estado !== 'listo'; estado = 'listo';
  if (primera) { pintar(); return; }
  if (pant === 'agenda') pintarLista(); else if (pant === 'hoy') pintar();
});
document.addEventListener('ccw-eventos-error', () => { if (estado !== 'listo') { estado = 'error'; pintar(); } });
const refrescar = () => { if (estado === 'listo' && pant === 'hoy' && !document.hidden && !vista.contains(document.activeElement)) pintar(); };
setInterval(refrescar, 30000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  // Instalada, la página puede quedar abierta varios días: al volver, pasa a la semana nueva
  if (formatISO(getWeekWithSundayCutoff().start) !== WEEKS[0].start) location.reload(); else refrescar();
});

// Un enlace compartido (?event=…) abre directamente el detalle
const pedido = new URLSearchParams(location.search).get('event');
if (pedido && !location.hash && angosto.matches) history.replaceState(null, '', location.pathname + location.search + '#evento=' + encodeURIComponent(pedido));
ruta();
})();
