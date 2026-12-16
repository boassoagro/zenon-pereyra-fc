{
/* ============ Utilidades ============ */
const C = window.CLUB;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const fecha = s => { const [y, m, d] = s.split("-").map(Number); return `${d} ${MESES[m - 1]} ${y}`; };
const ini = n => n.split(" ").map(p => p[0]).slice(0, 2).join("");
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ============ Escudo (provisorio: reemplazar por el escudo real) ============ */
const CREST = `<img src="img/escudo.webp" alt="Escudo del Zenón Pereyra F.B.C." loading="lazy">`;
const SILUETA = `<svg viewBox="0 0 100 110"><circle cx="50" cy="34" r="20"/><path d="M8 110c0-30 18-48 42-48s42 18 42 48z"/></svg>`;


/* ============ Redes ============ */
const ICON = {
  Instagram: '<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 5.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  Facebook: '<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8z"/></svg>',
  YouTube: '<svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>',
  WhatsApp: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>'
};
$("#socials").innerHTML = C.redes.map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${ICON[r.red] || ""}<span>${esc(r.usuario)}</span></a>`).join("");
$("#yr").textContent = new Date().getFullYear();

/* ============ Sponsors ============ */
{ const sp = window.SPONSORS || [], el = $("#sponsors");
  if (!sp.length) el.remove();
  else el.querySelector(".wrap").innerHTML = sp.map(x => { const inner = x.logo ? `<img src="${esc(x.logo)}" alt="${esc(x.nombre)}">` : `<span>${esc(x.nombre)}</span>`;
    return x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div>${inner}</div>`; }).join(""); }

/* ============ Menú móvil ============ */
const burger = $(".burger"), menu = $("#menu");
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* ============ Piezas reutilizables ============ */
const noticias = [...window.NOTICIAS].sort((a, b) => b.fecha.localeCompare(a.fecha));
const pic = (n, extra = "") => `<div class="pic" data-c="${esc(n.cat)}" ${extra}>${CREST}</div>`;
const newsCard = n => `<a class="card" href="#noticia-${esc(n.id)}">${pic(n)}<div class="pad"><span class="tag">${esc(n.cat)}</span><h3>${esc(n.titulo)}</h3><span class="muted">${esc(n.resumen)}</span><span class="date">${fecha(n.fecha)}</span></div></a>`;
const person = p => `<div class="person"><div class="av">${esc(ini(p.nombre))}</div><div><b>${esc(p.nombre)}</b><small>${esc(p.cargo)}</small>${p.socio ? `<small class="nsoc">Socio N° ${esc(p.socio)}</small>` : ""}</div></div>`;
const head = (titulo, texto, tabs, activo) => `<div class="hero"><div class="wrap pagehead"><h1>${titulo}</h1>${texto ? `<p>${texto}</p>` : ""}${tabs ? `<div class="tabs" role="tablist">${tabs.map(([id, t]) => `<a role="tab" href="#${id}" class="${id === activo ? "on" : ""}" aria-selected="${id === activo}">${t}</a>`).join("")}</div>` : ""}</div></div>`;
const resClass = (gf, gc) => gf > gc ? "G" : gf < gc ? "P" : "E";

/* ============ Socios: número de activos ============ */
let sociosActivos = null;
async function cargarSocios() {
  if (sociosActivos !== null) return sociosActivos;
  sociosActivos = C.sociosActivosRespaldo;
  if (C.sociosCsvUrl) {
    try {
      const t = await (await fetch(C.sociosCsvUrl)).text();
      const filas = t.trim().split(/\r?\n/).map(l => l.split(","));
      const col = filas[0].findIndex(h => h.trim().toUpperCase() === "ESTADO");
      if (col >= 0) sociosActivos = filas.slice(1).filter(f => (f[col] || "").trim().toLowerCase() === "activo").length;
    } catch {}
  }
  return sociosActivos;
}
function animarNumero(el, fin) {
  if (!el) return;
  const t0 = performance.now(), dur = 900;
  const paso = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(fin * (1 - (1 - k) ** 3)).toLocaleString("es-AR"); if (k < 1) requestAnimationFrame(paso); };
  requestAnimationFrame(paso);
}

/* ============ Páginas ============ */
const P = {};

P.inicio = () => {
  const [d, ...resto] = noticias;
  return `
  <div class="hero"><div class="wrap home-hero">
    <div>
      <h1>Zenón Pereyra F.B.C.</h1>
      <p class="lead">El club del pueblo. Fútbol, familia y comunidad: toda la actualidad de la Primera, las Inferiores y la Escuelita.</p>
      <p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><a class="btn" href="#socios">Hacete socio</a><a class="btn ghost" href="#futbol-superiores">Ver el plantel</a></p>
    </div>
    <div class="crestbig">${CREST}</div>
  </div></div>
  <section class="block"><div class="wrap">
    <div class="secthead"><h2>Últimas noticias</h2><a href="#noticias">Todas las noticias →</a></div>
    <a class="feature" href="#noticia-${esc(d.id)}">${pic(d)}<div class="pad"><span class="tag">${esc(d.cat)}</span><h2>${esc(d.titulo)}</h2><p class="muted" style="margin:0">${esc(d.resumen)}</p><span class="date">${fecha(d.fecha)}</span></div></a>
    <div class="strip">
      <div class="stat"><span>Socios activos</span><b id="cnt-home">–</b><a href="#socios" style="font-weight:600">Asociate →</a></div>
      <div class="stat alt" id="ultimo"><span class="muted">Último partido · Primera</span><div class="match"><span>ZPFBC</span><span class="sc">–</span></div><span class="date">Cargando…</span></div>
      <div class="stat alt"><span class="muted">Escuelita 2027</span><h3 style="margin:6px 0">Inscripción abierta</h3><a href="#futbol-escuelita" style="font-weight:600;color:var(--rojo)">Más info →</a></div>
    </div>
    <div class="grid" style="margin-top:20px">${resto.slice(0, 4).map(newsCard).join("")}</div>
  </div></section>`;
};
P.inicio.after = async () => {
  cargarLiga().then(() => {
    const el = $("#ultimo"); if (!el || !liga) { if (el) el.querySelector(".date").textContent = "Ver en la Liga"; return; }
    const jugados = torneosDe("Primera").flatMap(t => t.fixture.filter(f => f[4] !== null).map(f => [f, etiqueta(t)])).sort((a, b) => b[0][1].localeCompare(a[0][1]));
    if (!jugados.length) return; const [[, dia, local, rival, gf, gc], torneo] = jugados[0];
    el.innerHTML = `<span class="muted">Último partido · Primera</span><div class="match"><span>ZPFBC</span><span class="sc">${esc(gf)} - ${esc(gc)}</span><span style="font-size:20px">${esc(lindo(rival))}</span></div><span class="date">${esc(torneo)} · ${local ? "local" : "visitante"} · ${fecha(dia)}</span>`;
  });
  animarNumero($("#cnt-home"), await cargarSocios());
};

/* ----- CLUB ----- */
const TABS_CLUB = [["club-historia", "Historia"], ["club-comision", "Comisión Directiva"], ["club-estatuto", "Estatuto"], ["club-palmares", "Palmarés"], ["club-sede", "Sede y Estadio"]];
const club = (act, cuerpo) => head("El Club", "", TABS_CLUB, act) + `<section class="block"><div class="wrap">${cuerpo}</div></section>`;

P["club-historia"] = () => { const H = window.HISTORIA; return club("club-historia", `
  <div class="two"><div><h2>Nuestra historia</h2><p class="sample">Contenido de ejemplo</p><p style="font-size:18px">${esc(H.intro)}</p>
  <ol class="timeline">${H.hitos.map(h => `<li><b>${esc(h.anio)}</b>${esc(h.texto)}</li>`).join("")}</ol></div>
  <div><h2>Palmarés</h2><div style="display:grid;gap:10px;margin-bottom:28px">${window.PALMARES.map(t => `<a class="person" style="text-decoration:none" href="#titulo-${esc(t.id)}"><div class="av" style="background:var(--rojo)">${t.anio % 100 < 10 ? "0" : ""}${t.anio % 100}</div><div><b>${esc(t.titulo)}</b><small>${t.anio} · ${esc(t.torneo)}</small></div></a>`).join("")}</div>
  <h2>Menciones especiales</h2><div style="display:grid;gap:10px">${H.menciones.map(m => `<div class="benef"><div><b>${esc(m.nombre)}</b>${esc(m.texto)}</div></div>`).join("")}</div></div></div>`); };

P["club-comision"] = () => { const K = window.COMISION; return club("club-comision", `<h2>Comisión Directiva ${esc(K.periodo)}</h2><p class="sample">Números de socio provisorios</p>
  <div class="people" style="margin-top:20px">${K.cargos.flatMap(c => c.nombres.map((n, i) => person({ nombre: n.nombre, socio: n.socio, cargo: (c.cada && c.cada[i]) || ({ "Vocales titulares": "Vocal titular", "Vocales suplentes": "Vocal suplente", "Síndicos": "Síndico/a" })[c.cargo] || c.cargo }))).join("")}</div>
  <h3 class="posgroup" style="margin-top:40px">Colaboradores</h3><div class="people">${K.colaboradores.map(n => person({ nombre: n, cargo: "Colaborador/a" })).join("")}</div>`); };

P["club-estatuto"] = () => { const E = window.ESTATUTO; return club("club-estatuto", `<h2>Estatuto social</h2><p style="max-width:65ch">${esc(E.estado)}</p>
  ${E.pdf ? `<p><a class="btn" href="${esc(E.pdf)}" target="_blank">Ver estatuto completo (PDF)</a></p>` : ""}
  <div class="benef" style="margin-top:20px">${E.capitulos.map(c => `<div><b>${esc(c.t)}</b>${esc(c.r)}</div>`).join("")}</div>`); };

P["club-palmares"] = () => club("club-palmares", `<h2>Palmarés y títulos</h2><p class="sample">Títulos de ejemplo</p>
  <div class="grid">${window.PALMARES.map(t => `<a class="card" href="#titulo-${esc(t.id)}"><div class="pic" style="aspect-ratio:3/2"><span style="position:relative;z-index:1;font:700 72px var(--head);color:#fff">${t.anio}</span></div><div class="pad"><span class="tag">${esc(t.torneo)}</span><h3>${esc(t.titulo)}</h3><span class="muted">${esc(t.resumen)}</span><span style="color:var(--rojo);font-weight:600">Leer la historia →</span></div></a>`).join("")}</div>`);

P["club-sede"] = () => { const S = window.SEDE; const box = (x, extra) => `<div class="card"><div class="pic" style="aspect-ratio:2/1">${CREST}</div><div class="pad"><h3>${esc(x.nombre)}</h3><p style="margin:0">${esc(x.texto)}</p><p class="muted" style="margin:6px 0 0">${esc(x.direccion)}<br>${esc(extra)}</p></div></div>`;
  return club("club-sede", `<h2>Sede y Estadio</h2><p class="sample">Datos de ejemplo</p><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))">${box(S.sede, S.sede.horario)}${box(S.estadio, S.estadio.capacidad)}</div>
  <p style="margin-top:24px"><a class="btn" href="${esc(S.mapa)}" target="_blank" rel="noopener">Cómo llegar (Google Maps)</a></p>`); };

P.titulo = id => { const t = window.PALMARES.find(x => x.id === id); if (!t) return null;
  return `<div class="hero"><div class="wrap pagehead" style="padding-block-end:40px"><a class="back" href="#club-palmares">← Palmarés</a><p class="tag" style="color:#ffb3bd;margin:16px 0 4px">${t.anio} · ${esc(t.torneo)}</p><h1>${esc(t.titulo)}</h1><p>${esc(t.resumen)}</p></div></div>
  <div class="wrap"><article>${t.cuerpo.map(p => `<p>${esc(p)}</p>`).join("")}</article></div>`; };

/* ----- FÚTBOL ----- */
const TABS_FUT = [["futbol-superiores", "Divisiones Superiores"], ["futbol-inferiores", "Divisiones Inferiores"], ["futbol-escuelita", "Escuelita / Infantiles"]];
const futbol = (act, cuerpo) => head("Fútbol", "", TABS_FUT, act) + `<section class="block"><div class="wrap">${cuerpo}</div></section>`;

/* Datos de la Liga Rafaelina (vienen de /api/liga, que los toma de la página de la Liga) */
const LIGA_NOMBRE = "ZENON PEREYRA";
let liga = null, ligaError = null, ligaPedido = null;
function cargarLiga() {
  if (!ligaPedido) ligaPedido = fetch("api/liga").then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))
    .then(d => { liga = d; }).catch(e => { ligaError = e; });
  return ligaPedido;
}
const MINUS = new Set(["de", "del", "y", "la", "las", "los"]);
const lindo = s => s === LIGA_NOMBRE ? "Zenón Pereyra F.B.C." : String(s).toLowerCase().split(" ").map((w, i) => /^([a-z]\.){2,}$/.test(w) ? w.toUpperCase() : (i && MINUS.has(w)) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
function etiqueta(t) {
  const n = t.nombre.toUpperCase();
  if (n.includes("CASTELLANOS")) return "Copa Castellanos";
  if (n.includes("SEMIFINAL") || n.includes("FINAL ASCENSO")) return "Playoffs Ascenso";
  if (n.includes("FINAL ABSOLUTA")) return "Final Absoluta";
  if (n.includes("COPA ORO")) return "Copa Oro";
  if (n.includes("APERTURA")) return "Apertura";
  if (n.includes("CLAUSURA")) return "Clausura";
  if (/REV[AÁ]LIDA/.test(n)) return "Reválida";
  return t.nombre;
}
function subtitulo(t) {
  const n = t.nombre.toUpperCase(), fase = n.match(/FASE \d/);
  if (fase) return fase[0].charAt(0) + fase[0].slice(1).toLowerCase();
  if (n.includes("COPA ORO")) return n.includes("FINAL") ? "Final" : n.includes("INTERZONAL") ? "Interzonales" : "Zona";
  if (n.includes("SEMIFINAL")) return "Semifinal";
  if (n.includes("FINAL")) return "Final";
  return "";
}
function grupo(t) {
  const c = (t.comp + " " + t.nombre).toUpperCase();
  if (c.includes("U12")) return "Sub 12";
  for (const d of ["NOVENA", "OCTAVA", "SEPTIMA", "SEXTA"]) if (c.includes(d)) return d;
  if (c.includes("RESERVA")) return "Reserva";
  return "Primera";
}
const torneosDe = g => liga ? liga.torneos.filter(t => grupo(t) === g) : [];
function pestanas(lista) { // agrupa torneos por etiqueta, en orden de aparición
  const m = new Map(); lista.forEach(t => { const k = etiqueta(t); if (!m.has(k)) m.set(k, []); m.get(k).push(t); });
  const orden = ["Apertura", "Clausura", "Reválida", "Copa Oro", "Playoffs Ascenso", "Final Absoluta", "Copa Castellanos"];
  const pos = k => { const i = orden.indexOf(k); return i < 0 ? 99 : i; };
  return [...m.entries()].sort((a, b) => pos(a[0]) - pos(b[0]));
}
const tablaLiga = filas => `<div class="scroll"><table><thead><tr><th class="n">#</th><th>Equipo</th><th class="n">PJ</th><th class="n hide-s">G</th><th class="n hide-s">E</th><th class="n hide-s">P</th><th class="n hide-s">GF</th><th class="n hide-s">GC</th><th class="n">DG</th><th class="n">Pts</th></tr></thead><tbody>
  ${filas.map(([pos, club, pj, g, e, p, gf, gc, pts]) => `<tr class="${club === LIGA_NOMBRE ? "nos" : ""}"><td class="n">${esc(pos)}</td><td>${esc(lindo(club))}</td><td class="n">${esc(pj)}</td><td class="n hide-s">${esc(g)}</td><td class="n hide-s">${esc(e)}</td><td class="n hide-s">${esc(p)}</td><td class="n hide-s">${esc(gf)}</td><td class="n hide-s">${esc(gc)}</td><td class="n">${gf - gc > 0 ? "+" : ""}${esc(gf - gc)}</td><td class="n"><b>${esc(pts)}</b></td></tr>`).join("")}</tbody></table></div>`;
const fixtureLiga = filas => filas.length ? `<div class="scroll"><table><thead><tr><th class="n">Fecha</th><th class="hide-s">Día</th><th>Partido</th><th class="n">Resultado</th></tr></thead><tbody>
  ${filas.map(([n, dia, local, rival, gf, gc, nota]) => `<tr><td class="n">${esc(n)}</td><td class="hide-s">${dia ? fecha(dia) : ""}</td><td>${local ? "<b>ZPFBC</b> vs " + esc(lindo(rival)) : esc(lindo(rival)) + " vs <b>ZPFBC</b>"}${nota ? `<br><small class="muted">${esc(nota)}</small>` : ""}<br class="only-s"><small class="muted only-s">${dia ? fecha(dia) : ""}</small></td><td class="n">${gf === null ? '<span class="res E" style="opacity:.6">vs</span>' : `<span class="res ${resClass(gf, gc)}">${esc(gf)}-${esc(gc)}</span>`}</td></tr>`).join("")}</tbody></table></div>` : '<p class="muted">Sin partidos cargados.</p>';
const ELIM = ["Playoffs Ascenso", "Copa Castellanos", "Final Absoluta"];
const esElim = t => ELIM.includes(etiqueta(t));
function llaves(t) {
  const porRival = new Map(); t.fixture.forEach(f => { if (!porRival.has(f[3])) porRival.set(f[3], []); porRival.get(f[3]).push(f); });
  return `<div class="grid">${[...porRival.entries()].map(([rival, ps]) => {
    const jug = ps.filter(f => f[4] !== null), gf = jug.reduce((a, f) => a + f[4], 0), gc = jug.reduce((a, f) => a + f[5], 0);
    return `<div class="card"><div class="pad"><h3 style="margin:2px 0 8px">vs ${esc(lindo(rival))}</h3>
      ${ps.map((f, i) => `<div class="llave"><span>${ps.length > 1 ? (i ? "Vuelta" : "Ida") : "Partido"} · ${f[2] ? "local" : "visitante"}<br><small class="date">${f[1] ? fecha(f[1]) : ""}</small></span>${f[4] === null ? '<span class="res E" style="opacity:.6">vs</span>' : `<span class="res ${resClass(f[4], f[5])}">${esc(f[4])}-${esc(f[5])}</span>`}</div>${f[6] ? `<small class="muted">${esc(f[6])}</small>` : ""}`).join("")}
      ${ps.length > 1 && jug.length === ps.length ? `<div class="llave tot"><span>Global</span><span class="res ${resClass(gf, gc)}">${gf}-${gc}</span></div>` : ""}
    </div></div>`; }).join("")}</div>`;
}
const bloqueTorneo = (t, varios) => esElim(t) ? (varios ? `<h3 class="posgroup">${esc(subtitulo(t) || t.nombre)}</h3>` : "") + llaves(t) : `${varios ? `<h3 class="posgroup">${esc(subtitulo(t) || t.nombre)}</h3>` : ""}
  <h3>Posiciones</h3>${tablaLiga(t.tabla)}<h3 style="margin-top:28px">Fixture y resultados</h3>${fixtureLiga(t.fixture)}`;
const estadoLiga = () => ligaError
  ? `<div class="stat alt"><b style="font-size:24px">No pudimos traer los datos de la Liga</b><p class="muted" style="margin:6px 0 0">Probá más tarde o miralos en <a href="https://ligarafaelinadefutbol.com/" target="_blank" rel="noopener">ligarafaelinadefutbol.com</a>.</p></div>`
  : `<p class="muted">Cargando datos de la Liga…</p>`;
const fuente = () => liga ? `<p class="muted" style="font-size:13px;margin-top:20px">Datos: <a href="https://ligarafaelinadefutbol.com/" target="_blank" rel="noopener">Liga Rafaelina de Fútbol</a> · actualizado ${esc(fecha(liga.actualizado.slice(0, 10)))}</p>` : "";
function seccionTorneos(lista, sel, attr) {
  if (!liga) return estadoLiga();
  const tabs = pestanas(lista); if (!tabs.length) return '<p class="muted">Todavía no hay torneos cargados en la Liga para esta división.</p>';
  const i = Math.min(sel, tabs.length - 1), [, ts] = tabs[i];
  return `<div class="chips" role="tablist">${tabs.map(([n], k) => `<button ${attr}="${k}" class="${k === i ? "on" : ""}">${esc(n)}</button>`).join("")}</div>
    ${ts.map(t => bloqueTorneo(t, ts.length > 1)).join('<div style="height:28px"></div>')}${fuente()}`;
}

let torSel = 0, catSup = "Primera";
P["futbol-superiores"] = () => { const D = window.PRIMERA;
  const pos = ["Arquero", "Defensor", "Mediocampista", "Delantero"];
  const plural = { Arquero: "Arqueros", Defensor: "Defensores", Mediocampista: "Mediocampistas", Delantero: "Delanteros" };
  const card = j => `<div class="player"><div class="ph"><span class="num">${j.n}</span>${SILUETA}</div><div class="pad"><h3>${esc(j.nombre)}</h3><dl><dt>Posición</dt><dd>${esc(j.pos)}</dd><dt>Edad</dt><dd>${j.edad} años</dd><dt>Altura</dt><dd>${j.altura.toFixed(2).replace(".", ",")} m</dd></dl></div></div>`;
  return futbol("futbol-superiores", `
  <div class="secthead"><h2>Primera división · Plantel 2026</h2></div><p class="sample">Plantel y cuerpo técnico de ejemplo</p>
  ${pos.map(p => `<h3 class="posgroup">${plural[p]}</h3><div class="players">${D.plantel.filter(j => j.pos === p).map(card).join("")}</div>`).join("")}
  <h2 style="margin-top:48px">Cuerpo técnico</h2><div class="people">${D.cuerpoTecnico.map(person).join("")}</div>
  <div id="temporada" class="secthead" style="margin-top:56px"><h2>Temporada 2026 · Primera B, Zona Sur</h2>
    <div class="chips" style="margin:0">${["Primera", "Reserva"].map(c => `<button data-cat="${c}" class="${c === catSup ? "on" : ""}">${c}</button>`).join("")}</div></div>
  ${seccionTorneos(torneosDe(catSup), torSel, "data-tor")}`); };
P["futbol-superiores"].after = () => {
  const ir = () => { render(); document.getElementById("temporada").scrollIntoView(); };
  document.querySelectorAll("[data-tor]").forEach(b => b.addEventListener("click", () => { torSel = +b.dataset.tor; ir(); }));
  document.querySelectorAll("[data-cat]").forEach(b => b.addEventListener("click", () => { catSup = b.dataset.cat; ir(); }));
  if (!liga && !ligaError) cargarLiga().then(() => { if (location.hash === "#futbol-superiores") { const y = scrollY; render(); scrollTo(0, y); } });
};

let divSel = 0, torInf = 0;
P["futbol-inferiores"] = () => { const L = window.INFERIORES, d = L[divSel] || L[0];
  const notas = noticias.filter(n => n.division === d.div);
  return futbol("futbol-inferiores", `<h2>Divisiones Inferiores</h2>
  <div class="chips" role="tablist">${L.map((x, i) => `<button data-div="${i}" class="${i === divSel ? "on" : ""}">${esc(x.div)} <small style="opacity:.7">${esc(x.cat.replace("Categorías ", ""))}</small></button>`).join("")}</div>
  <h3 class="posgroup">${esc(d.div)} división · ${esc(d.cat)}</h3>
  <p class="sample">Cuerpo técnico de ejemplo</p>
  <div class="people">${person({ nombre: d.dt, cargo: "Director técnico" })}${person({ nombre: d.ayudante, cargo: "Ayudante" })}</div>
  <h2 id="temporada" style="margin-top:40px">Temporada 2026</h2>
  ${seccionTorneos(torneosDe(d.liga), torInf, "data-ti")}
  <h3 style="margin-top:40px">Noticias de ${esc(d.div)}</h3><div class="grid">${(notas.length ? notas : noticias.filter(n => n.cat === "Inferiores")).map(newsCard).join("") || '<p class="muted">Todavía no hay noticias.</p>'}</div>`); };
P["futbol-inferiores"].after = () => {
  document.querySelectorAll("[data-div]").forEach(b => b.addEventListener("click", () => { divSel = +b.dataset.div; torInf = 0; render(); }));
  document.querySelectorAll("[data-ti]").forEach(b => b.addEventListener("click", () => { torInf = +b.dataset.ti; render(); document.getElementById("temporada").scrollIntoView(); }));
  if (!liga && !ligaError) cargarLiga().then(() => { if (location.hash === "#futbol-inferiores") { const y = scrollY; render(); scrollTo(0, y); } });
};

P["futbol-escuelita"] = () => { const E = window.ESCUELITA;
  return futbol("futbol-escuelita", `<div class="two"><div><h2>Escuelita de fútbol</h2><p style="font-size:18px">${esc(E.texto)}</p>
  <div class="chips">${E.grupos.map(g => `<button tabindex="-1" style="cursor:default">${esc(g)}</button>`).join("")}</div>
  ${C.whatsapp ? `<a class="btn" href="https://wa.me/${esc(C.whatsapp)}?text=${encodeURIComponent("Hola! Quiero inscribir a mi hijo/a en la Escuelita")}" target="_blank" rel="noopener">Inscribir por WhatsApp</a>` : `<a class="btn" href="#noticia-inscripcion-escuelita-2027">Cómo inscribirse</a>`}</div>
  <div><h2>Profes</h2><p class="sample">Nombres de ejemplo</p><div class="people" style="grid-template-columns:1fr">${E.cuerpoTecnico.map(person).join("")}</div></div></div>
  <h2 style="margin-top:48px">Noticias de la Escuelita</h2><div class="grid">${noticias.filter(n => n.cat === "Escuelita").map(newsCard).join("")}</div>`); };

/* ----- NOTICIAS ----- */
let pag = 0; const POR_PAG = 5;
P.noticias = () => { const total = Math.ceil(noticias.length / POR_PAG), lista = noticias.slice(pag * POR_PAG, pag * POR_PAG + POR_PAG);
  return head("Noticias", "Toda la actualidad deportiva e institucional del club.") + `<section class="block"><div class="wrap">
  <div class="grid">${lista.map(newsCard).join("")}</div>
  ${total > 1 ? `<div class="pager">${pag > 0 ? `<button data-p="${pag - 1}">← Más recientes</button>` : ""}${[...Array(total)].map((_, i) => `<button data-p="${i}" class="${i === pag ? "on" : ""}" aria-label="Página ${i + 1}">${i + 1}</button>`).join("")}${pag < total - 1 ? `<button data-p="${pag + 1}">Ver anteriores →</button>` : ""}</div>` : ""}
  </div></section>`; };
P.noticias.after = () => document.querySelectorAll("[data-p]").forEach(b => b.addEventListener("click", () => { pag = +b.dataset.p; render(); scrollTo(0, 0); }));

P.noticia = id => { const n = noticias.find(x => x.id === id); if (!n) return null;
  return `<div class="hero"><div class="wrap pagehead" style="padding-block-end:40px;max-width:900px"><a class="back" href="#noticias">← Noticias</a><p class="tag" style="color:#ffb3bd;margin:16px 0 4px">${esc(n.cat)} · ${fecha(n.fecha)}</p><h1>${esc(n.titulo)}</h1><p style="font-size:19px">${esc(n.resumen)}</p></div></div>
  <div class="wrap"><article>${pic(n, 'style="border-radius:14px;margin-bottom:24px"')}${n.cuerpo.map(p => `<p>${esc(p)}</p>`).join("")}
  <div class="comments"><h2>Comentarios</h2><p class="sample">Por ahora los comentarios se guardan solo en este navegador (prueba).</p>
  <form id="cform"><input id="cnom" placeholder="Tu nombre" maxlength="40" required><textarea id="ctxt" placeholder="Escribí tu comentario…" maxlength="600" required></textarea><button type="submit" style="justify-self:start">Publicar comentario</button></form>
  <div id="clist"></div></div></article></div>`; };
P.noticia.after = id => {
  const key = "zpfc-com-" + id;
  const pintar = () => { const l = store.get(key, []); $("#clist").innerHTML = l.length ? l.map(c => `<div class="comment"><b>${esc(c.n)}</b> <span class="date">· ${esc(c.f)}</span><p style="margin:4px 0 0">${esc(c.t)}</p></div>`).join("") : '<p class="muted">Sé el primero en comentar.</p>'; };
  $("#cform").addEventListener("submit", e => { e.preventDefault(); const l = store.get(key, []); const d = new Date();
    l.unshift({ n: $("#cnom").value.trim(), t: $("#ctxt").value.trim(), f: `${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}` }); store.set(key, l); $("#ctxt").value = ""; pintar(); });
  pintar();
};

/* ----- SOCIOS ----- */
let socio = store.get("zpfc-socio", null);
P.socios = () => `<div class="hero"><div class="wrap">
  <div class="pagehead" style="padding-bottom:0"><h1>Socios</h1><p>Ser socio es la forma de sostener al club y disfrutarlo más.</p></div>
  <div class="counter">
    <div><div class="big" id="cnt-soc">–</div><div class="lbl">socios activos</div>
      ${socio ? `<p style="margin:12px 0 0;font:600 20px var(--head)">${esc(socio.nombre)} · Socio N° ${socio.nro}</p>` : ""}</div>
    <div style="display:grid;gap:14px">
      <button id="asociate" style="font-size:20px;padding:16px 30px">Asociate</button>
      ${socio ? `<button id="cuotas" class="btn ghost">Consultá el estado de tu/s cuota/s</button><button id="salir" class="btn ghost" style="border-width:1px;font-size:14px;padding:8px 14px;min-height:36px">Salir</button>`
        : `<div class="login"><b>¿Ya sos socio?</b><form id="lform"><input id="dni" inputmode="numeric" placeholder="Tu DNI" aria-label="DNI" required><button type="submit">Ingresar</button></form><small style="opacity:.75">Prueba: DNI 30111222 o 40555666</small></div>`}
    </div>
  </div></div></div>
  <section class="block"><div class="wrap"><h2>Beneficios</h2><p class="sample">Beneficios de ejemplo</p>
  <div class="benef">${window.BENEFICIOS.map(b => `<div><b>${esc(b.t)}</b>${esc(b.d)}</div>`).join("")}</div>
  <h2 style="margin-top:48px">Novedades para socios</h2><div class="grid">${noticias.filter(n => n.socios).map(newsCard).join("")}</div></div></section>`;
P.socios.after = async () => {
  const modal = html => { const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div role="dialog" aria-modal="true">${html}<p style="margin:18px 0 0"><button class="cerrar">Cerrar</button></p></div>`; document.body.append(m);
    m.addEventListener("click", e => { if (e.target === m || e.target.closest(".cerrar")) m.remove(); }); m.querySelector(".cerrar").focus(); };
  $("#asociate").addEventListener("click", () => modal(`<h2>Asociate al club</h2><p>Completá tus datos en la secretaría o escribinos por WhatsApp y te enviamos el formulario.</p>${C.whatsapp ? `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${esc(C.whatsapp)}?text=${encodeURIComponent("Hola! Quiero asociarme al club")}">Escribir por WhatsApp</a>` : `<p class="sample">Falta cargar el WhatsApp del club en la configuración.</p>`}`));
  const f = $("#lform");
  if (f) f.addEventListener("submit", e => { e.preventDefault(); const s = window.SOCIOS_DEMO[$("#dni").value.replace(/\D/g, "")];
    if (!s) return modal(`<h2>No encontramos ese DNI</h2><p>Revisá el número o consultá en la secretaría.</p>`); socio = s; store.set("zpfc-socio", s); render(); });
  if (socio) {
    $("#cuotas").addEventListener("click", () => modal(`<h2>Tus cuotas</h2><p class="muted">Socio N° ${socio.nro} · ${esc(socio.nombre)}</p><table><tbody>${socio.cuotas.map(([m, e]) => `<tr><td>${esc(m)}</td><td class="${e === "Pagada" ? "ok" : "pend"}">${esc(e)}</td></tr>`).join("")}</tbody></table>`));
    $("#salir").addEventListener("click", () => { socio = null; store.set("zpfc-socio", null); render(); });
  }
  animarNumero($("#cnt-soc"), await cargarSocios());
};

/* ----- TIENDA ----- */
P.tienda = () => head("Tienda oficial", "Camisetas, buzos, camperas y accesorios del club.") + `<section class="block"><div class="wrap">
  <div class="feature" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><div class="pic" style="min-height:320px">${CREST}</div>
  <div class="pad"><h2>Próximamente</h2><p class="muted" style="margin:0">Estamos preparando la tienda online. Mientras tanto, consultá por los artículos disponibles.</p>
  <p>${C.tiendaUrl ? `<a class="btn" href="${esc(C.tiendaUrl)}" target="_blank" rel="noopener">Ir a la tienda</a>` : `<a class="btn" href="#socios">Ver descuentos para socios</a>`}</p></div></div></div></section>`;

/* ============ Ruteo por #hash ============ */
function render() {
  const h = (location.hash || "#inicio").slice(1) || "inicio";
  let html = null, after = null, arg = null;
  if (P[h]) { html = P[h](); after = P[h].after; }
  else if (h === "club") { location.hash = "club-historia"; return; }
  else if (h === "futbol") { location.hash = "futbol-superiores"; return; }
  else if (h.startsWith("noticia-")) { arg = h.slice(8); html = P.noticia(arg); after = P.noticia.after; }
  else if (h.startsWith("titulo-")) { html = P.titulo(h.slice(7)); }
  if (!html) { html = P.inicio(); after = P.inicio.after; }
  $("#app").innerHTML = html;
  const sec = h.split("-")[0];
  const s = h.startsWith("noticia") ? "noticias" : h.startsWith("titulo") ? "club" : sec;
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.s === s));
  if (after) after(arg);
}
addEventListener("hashchange", () => { render(); scrollTo(0, 0); });
render();
}
