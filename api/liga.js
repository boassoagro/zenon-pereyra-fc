// Función de Vercel: /api/liga
// Lee la página de la Liga Rafaelina de Fútbol, toma los datos de torneos que
// la propia página trae (LRF_DATA) y devuelve solo los torneos donde juega
// Zenón Pereyra. Vercel guarda la respuesta 1 hora para no cargar a la Liga.

const URL_LIGA = "https://ligarafaelinadefutbol.com/";
const CLUB = "ZENON PEREYRA";

// Recorta el objeto JSON que empieza en `desde`, respetando textos entre comillas.
function cortarJSON(txt, desde) {
  let nivel = 0, enTexto = false, escape = false;
  for (let i = desde; i < txt.length; i++) {
    const c = txt[i];
    if (enTexto) {
      if (escape) escape = false;
      else if (c === "\\") escape = true;
      else if (c === '"') enTexto = false;
    } else if (c === '"') enTexto = true;
    else if (c === "{") nivel++;
    else if (c === "}" && --nivel === 0) return txt.slice(desde, i + 1);
  }
  throw new Error("JSON incompleto");
}

function procesar(D) {
  const nuestro = p => p.local === CLUB || p.visitante === CLUB;
  return {
    actualizado: D.generadoFixture || D.generado,
    torneos: D.torneos
      .filter(t => JSON.stringify(t).includes(CLUB))
      .map(t => ({
        id: t.id,
        nombre: (t.nombre || "").trim(),
        comp: (t.competitionType || "").trim(),
        div: t.division || "",
        // [pos, club, PJ, G, E, P, GF, GC, Pts]
        tabla: (t.tabla || []).map(r => [r.posicion, r.club === CLUB ? CLUB : (r.clubCorto || r.club), r.jugados, r.ganados, r.empatados, r.perdidos, r.golesFavor, r.golesContra, r.puntos]),
        // [fecha nº, día, ¿local?, rival, goles nuestros, goles rival, nota]
        fixture: (t.fixture || []).flatMap(f => (f.partidos || []).filter(nuestro).map(p => {
          const loc = p.local === CLUB;
          return [f.fecha, p.fecha, loc, loc ? (p.visitanteCorto || p.visitante) : (p.localCorto || p.local),
            p.jugado ? (loc ? p.golesLocal : p.golesVisitante) : null,
            p.jugado ? (loc ? p.golesVisitante : p.golesLocal) : null,
            p.provisorio ? (p.motivoProvisorio || "Resultado provisorio") : ""];
        }))
      }))
  };
}

async function handler(req, res) {
  try {
    const r = await fetch(URL_LIGA, { headers: { "user-agent": "Mozilla/5.0 (sitio del Zenon Pereyra FBC)" } });
    if (!r.ok) throw new Error("La Liga respondió " + r.status);
    const html = await r.text();
    const i = html.indexOf("LRF_DATA");
    if (i < 0) throw new Error("No se encontraron datos en la página de la Liga");
    const datos = procesar(JSON.parse(cortarJSON(html, html.indexOf("{", i))));
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json(datos);
  } catch (e) {
    res.setHeader("Cache-Control", "s-maxage=300");
    res.status(502).json({ error: String(e.message || e) });
  }
}

module.exports = handler;
module.exports.cortarJSON = cortarJSON;
module.exports.procesar = procesar;
