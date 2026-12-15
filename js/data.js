/* =========================================================
   CONTENIDO DEL SITIO — Zenón Pereyra Football Club
   Todo lo que se ve en la web sale de este archivo.
   Para cambiar textos, jugadores, noticias, etc., editá acá.
   (Los datos actuales son DE EJEMPLO.)
   ========================================================= */

window.CLUB = {
  nombre: "Zenón Pereyra Football Club",
  corto: "Zenón Pereyra F.C.",
  sigla: "ZPFBC",
  localidad: "Zenón Pereyra, Santa Fe",

  // Socios: si publicás la planilla de Google Sheets como CSV
  // (Archivo → Compartir → Publicar en la web → CSV), pegá el link acá.
  // La web cuenta las filas con ESTADO = "Activo".
  sociosCsvUrl: "",
  sociosActivosRespaldo: 412, // número que se muestra si no hay planilla conectada

  whatsapp: "", // ej: "5493564000000" (sin + ni espacios)
  tiendaUrl: "",

  redes: [
    { red: "Instagram", usuario: "@zenonpereyrafc", url: "https://instagram.com/" },
    { red: "Facebook", usuario: "Zenón Pereyra F.C.", url: "https://facebook.com/" },
    { red: "YouTube", usuario: "ZPFC TV", url: "https://youtube.com/" },
    { red: "WhatsApp", usuario: "Secretaría", url: "https://wa.me/" }
  ]
};

/* ---------- NOTICIAS (la más nueva primero no hace falta: se ordenan por fecha) ---------- */
window.NOTICIAS = [
  { id: "cierre-temporada-2026", fecha: "2026-12-10", cat: "Institucional",
    titulo: "Cena de cierre de temporada: un año para celebrar",
    resumen: "Jugadores, cuerpo técnico, socios y familias compartieron la tradicional cena de fin de año en la sede.",
    cuerpo: ["La sede social se llenó para despedir la temporada 2026. Hubo reconocimientos para los planteles de todas las divisiones y un agradecimiento especial a los colaboradores que sostienen el día a día del club.",
             "La Comisión Directiva repasó las obras realizadas durante el año y adelantó los proyectos para 2027, entre ellos la mejora de la iluminación del estadio y la ampliación de los vestuarios."] },
  { id: "inscripcion-escuelita-2027", fecha: "2026-12-05", cat: "Escuelita",
    titulo: "Abrió la inscripción a la Escuelita 2027",
    resumen: "Chicos y chicas de 4 a 12 años pueden sumarse. Los entrenamientos arrancan en marzo.",
    cuerpo: ["La Escuelita de fútbol vuelve en marzo con grupos por edad. La inscripción se hace en la secretaría del club o por WhatsApp.",
             "Se pide apto físico y fotocopia del DNI. Los hijos de socios tienen bonificación en la cuota mensual."] },
  { id: "primera-semifinal", fecha: "2026-11-23", cat: "Primera",
    titulo: "La Primera cerró el año en semifinales",
    resumen: "El equipo cayó por penales tras un gran partido y terminó entre los cuatro mejores del torneo.",
    cuerpo: ["En un partido parejo, la Primera igualó 1 a 1 en los 90 minutos y la serie se definió desde el punto penal.",
             "Más allá del resultado, el cuerpo técnico destacó el crecimiento del plantel y la cantidad de juveniles que debutaron este año."] },
  { id: "socios-sorteo-camiseta", fecha: "2026-11-15", cat: "Socios",
    titulo: "Sorteo entre socios con la cuota al día",
    resumen: "Se sortearon camisetas oficiales y entradas para toda la temporada entre los socios activos.",
    cuerpo: ["El sorteo se realizó en vivo por las redes del club. Los ganadores pueden retirar sus premios en la sede de lunes a viernes.",
             "Recordamos que para participar de los beneficios hay que tener la cuota al día."], socios: true },
  { id: "quinta-campeon", fecha: "2026-11-08", cat: "Inferiores",
    titulo: "¡La Quinta es campeona!",
    resumen: "Los chicos de Quinta división ganaron la final y dieron la vuelta olímpica en casa.",
    cuerpo: ["Con un 2 a 0 en la final, la Quinta se consagró campeona del torneo de inferiores ante su gente.",
             "Felicitaciones a jugadores, cuerpo técnico y familias por el esfuerzo de todo el año."], division: "Quinta" },
  { id: "obra-vestuarios", fecha: "2026-10-28", cat: "Institucional",
    titulo: "Avanza la obra de los nuevos vestuarios",
    resumen: "Se terminó la estructura y ahora comienzan las instalaciones sanitarias.",
    cuerpo: ["La obra se financia con aportes de socios, eventos y colaboraciones de comercios del pueblo.",
             "Se estima habilitar los vestuarios para el inicio de la próxima temporada."] },
  { id: "escuelita-encuentro", fecha: "2026-10-18", cat: "Escuelita",
    titulo: "Encuentro regional de Escuelitas en nuestra cancha",
    resumen: "Más de 150 chicos de la zona jugaron una jornada a puro fútbol y amistad.",
    cuerpo: ["Recibimos a escuelitas de la región en una jornada sin tablas de posiciones, pensada para jugar y compartir.",
             "Gracias a las familias que colaboraron con la cantina y la organización."] },
  { id: "socios-nuevo-carnet", fecha: "2026-10-02", cat: "Socios",
    titulo: "Llega el nuevo carnet digital de socio",
    resumen: "Pronto vas a poder consultar tu número de socio y el estado de tus cuotas desde la web.",
    cuerpo: ["Estamos trabajando en un acceso para socios dentro de la página del club.",
             "Mientras tanto, podés consultar tu situación en la secretaría."], socios: true },
  { id: "septima-goleada", fecha: "2026-09-20", cat: "Inferiores",
    titulo: "Séptima: triunfo amplio y punta del grupo",
    resumen: "La Séptima ganó 4 a 1 y quedó primera en su zona.",
    cuerpo: ["Buen funcionamiento colectivo y goles repartidos para la Séptima división, que se afirma en lo más alto."], division: "Séptima" }
];

/* ---------- CLUB ---------- */
window.HISTORIA = {
  intro: "Texto de ejemplo: acá va la historia del club. Contá cómo y cuándo se fundó, quiénes fueron los socios fundadores, de dónde vienen el nombre, los colores y el escudo.",
  hitos: [
    { anio: "Fundación", texto: "Un grupo de vecinos del pueblo se reúne para darle forma a un club de fútbol propio." },
    { anio: "Primeros años", texto: "Se consigue el terreno para la cancha y se juegan los primeros torneos de la zona." },
    { anio: "Primer título", texto: "La Primera división gana su primer campeonato de liga." },
    { anio: "La sede", texto: "Se inaugura la sede social, punto de encuentro de los socios." },
    { anio: "Hoy", texto: "El club tiene Primera, Reserva, divisiones inferiores y Escuelita, con cientos de socios." }
  ],
  menciones: [
    { nombre: "Socio fundador", texto: "Mención especial a una persona clave en la historia del club." },
    { nombre: "Goleador histórico", texto: "El jugador con más goles en la historia de la institución." },
    { nombre: "Utilero de toda la vida", texto: "Décadas acompañando a todos los planteles." }
  ]
};

window.COMISION = [
  { cargo: "Presidente", nombre: "Raúl Giménez" },
  { cargo: "Vicepresidente", nombre: "Marcela Ferreyra" },
  { cargo: "Secretario", nombre: "Diego Martínez" },
  { cargo: "Prosecretaria", nombre: "Lucía Bertolotti" },
  { cargo: "Tesorero", nombre: "Hernán Rossi" },
  { cargo: "Protesorero", nombre: "Pablo Acosta" },
  { cargo: "Vocal titular", nombre: "Sergio Peralta" },
  { cargo: "Vocal titular", nombre: "Carina Molina" },
  { cargo: "Vocal suplente", nombre: "Matías Ledesma" },
  { cargo: "Revisor de cuentas", nombre: "Jorge Castro" }
];

window.ESTATUTO = {
  estado: "El estatuto está en proceso de digitalización. Mientras tanto, se puede consultar una copia en la secretaría del club.",
  capitulos: [
    { t: "Capítulo I — Denominación, domicilio y objeto", r: "Nombre de la institución, domicilio legal y fines sociales y deportivos." },
    { t: "Capítulo II — De los socios", r: "Categorías de socios, requisitos de admisión, derechos y obligaciones." },
    { t: "Capítulo III — Patrimonio", r: "Bienes del club, recursos y cuotas sociales." },
    { t: "Capítulo IV — Comisión Directiva", r: "Composición, elección, duración de mandatos y atribuciones." },
    { t: "Capítulo V — Asambleas", r: "Asambleas ordinarias y extraordinarias, convocatoria y quórum." },
    { t: "Capítulo VI — Disolución", r: "Procedimiento y destino de los bienes." }
  ],
  pdf: "" // cuando esté digitalizado, poné acá la ruta, ej: "docs/estatuto.pdf"
};

window.PALMARES = [
  { id: "liga-2026-quinta", anio: 2026, titulo: "Campeón Quinta división", torneo: "Torneo de Inferiores",
    resumen: "Final ganada 2 a 0 en casa.", cuerpo: ["Texto de ejemplo: el camino al título, los partidos clave, el plantel y el cuerpo técnico.", "Podés sumar fotos y testimonios de los protagonistas."] },
  { id: "liga-2019", anio: 2019, titulo: "Campeón de Liga", torneo: "Primera división",
    resumen: "Un torneo regular de punta a punta.", cuerpo: ["Texto de ejemplo: resumen de la campaña, la final y la formación campeona."] },
  { id: "copa-2014", anio: 2014, titulo: "Copa de Campeones", torneo: "Primera división",
    resumen: "La copa que reunió a los mejores de la región.", cuerpo: ["Texto de ejemplo: cómo se ganó la copa."] },
  { id: "liga-2008", anio: 2008, titulo: "Campeón de Liga", torneo: "Primera división",
    resumen: "El título que cortó una larga espera.", cuerpo: ["Texto de ejemplo: la historia de ese campeonato."] },
  { id: "liga-1996", anio: 1996, titulo: "Campeón de Liga", torneo: "Primera división",
    resumen: "Un equipo que quedó en la memoria del pueblo.", cuerpo: ["Texto de ejemplo: la formación y los goleadores."] }
];

window.SEDE = {
  sede: { nombre: "Sede social", direccion: "Dirección de la sede, Zenón Pereyra", horario: "Lunes a viernes de 18 a 21 h",
          texto: "Secretaría, salón de eventos, cantina y espacio para los socios." },
  estadio: { nombre: "Estadio", direccion: "Dirección de la cancha, Zenón Pereyra", capacidad: "Capacidad aproximada",
             texto: "Cancha principal con iluminación, cancha auxiliar para inferiores y vestuarios." },
  mapa: "https://www.google.com/maps/search/Zen%C3%B3n+Pereyra+Santa+Fe"
};

/* ---------- FÚTBOL ---------- */
window.PRIMERA = {
  plantel: [
    { n: 1, nombre: "Franco Bustos", edad: 27, altura: 1.86, pos: "Arquero" },
    { n: 12, nombre: "Tomás Rinaldi", edad: 20, altura: 1.83, pos: "Arquero" },
    { n: 2, nombre: "Nicolás Ferrero", edad: 25, altura: 1.82, pos: "Defensor" },
    { n: 4, nombre: "Gonzalo Paredes", edad: 23, altura: 1.75, pos: "Defensor" },
    { n: 6, nombre: "Emiliano Sosa", edad: 30, altura: 1.84, pos: "Defensor" },
    { n: 3, nombre: "Agustín Vera", edad: 22, altura: 1.76, pos: "Defensor" },
    { n: 13, nombre: "Bruno Cattáneo", edad: 19, altura: 1.80, pos: "Defensor" },
    { n: 5, nombre: "Lautaro Ghione", edad: 26, altura: 1.78, pos: "Mediocampista" },
    { n: 8, nombre: "Facundo Ibarra", edad: 24, altura: 1.72, pos: "Mediocampista" },
    { n: 10, nombre: "Santiago Pereyra", edad: 28, altura: 1.70, pos: "Mediocampista" },
    { n: 11, nombre: "Joaquín Mansilla", edad: 21, altura: 1.74, pos: "Mediocampista" },
    { n: 15, nombre: "Ramiro Bianchi", edad: 18, altura: 1.77, pos: "Mediocampista" },
    { n: 7, nombre: "Maximiliano Ruiz", edad: 25, altura: 1.73, pos: "Delantero" },
    { n: 9, nombre: "Ezequiel Ponce", edad: 29, altura: 1.85, pos: "Delantero" },
    { n: 17, nombre: "Valentín Ortiz", edad: 20, altura: 1.79, pos: "Delantero" }
  ],
  cuerpoTecnico: [
    { cargo: "Director técnico", nombre: "Carlos Benítez" },
    { cargo: "Ayudante de campo", nombre: "Martín Quiroga" },
    { cargo: "Preparador físico", nombre: "Andrés Luna" },
    { cargo: "Entrenador de arqueros", nombre: "Pedro Domínguez" },
    { cargo: "Kinesióloga", nombre: "Florencia Medina" }
  ],
  fixture: [
    { fecha: 1, dia: "2026-04-05", local: true, rival: "Deportivo Norte", gf: 2, gc: 1 },
    { fecha: 2, dia: "2026-04-12", local: false, rival: "Atlético Unión", gf: 0, gc: 0 },
    { fecha: 3, dia: "2026-04-19", local: true, rival: "Sportivo Central", gf: 3, gc: 1 },
    { fecha: 4, dia: "2026-04-26", local: false, rival: "Club Independiente", gf: 1, gc: 2 },
    { fecha: 5, dia: "2026-05-03", local: true, rival: "Juventud Rural", gf: 2, gc: 0 },
    { fecha: 6, dia: "2026-05-10", local: false, rival: "Social y Deportivo Sur", gf: 1, gc: 1 },
    { fecha: 7, dia: "2026-05-17", local: true, rival: "Atlético Progreso", gf: 4, gc: 2 },
    { fecha: 8, dia: "2026-05-24", local: false, rival: "Deportivo Norte", gf: 1, gc: 0 },
    { fecha: 9, dia: "2026-05-31", local: true, rival: "Atlético Unión", gf: 2, gc: 2 },
    { fecha: 10, dia: "2026-06-07", local: false, rival: "Sportivo Central", gf: 0, gc: 1 },
    { fecha: "Cuartos", dia: "2026-11-09", local: true, rival: "Club Independiente", gf: 2, gc: 1 },
    { fecha: "Semi", dia: "2026-11-22", local: false, rival: "Juventud Rural", gf: 1, gc: 1, nota: "Perdió 3-4 por penales" }
  ],
  tabla: [
    { equipo: "Juventud Rural", pj: 10, g: 7, e: 2, p: 1, gf: 19, gc: 8 },
    { equipo: "Zenón Pereyra F.C.", pj: 10, g: 5, e: 3, p: 2, gf: 16, gc: 10, nos: true },
    { equipo: "Club Independiente", pj: 10, g: 5, e: 2, p: 3, gf: 14, gc: 11 },
    { equipo: "Sportivo Central", pj: 10, g: 4, e: 3, p: 3, gf: 13, gc: 12 },
    { equipo: "Atlético Unión", pj: 10, g: 3, e: 4, p: 3, gf: 12, gc: 12 },
    { equipo: "Deportivo Norte", pj: 10, g: 3, e: 2, p: 5, gf: 10, gc: 14 },
    { equipo: "Atlético Progreso", pj: 10, g: 2, e: 2, p: 6, gf: 9, gc: 17 },
    { equipo: "Social y Deportivo Sur", pj: 10, g: 1, e: 2, p: 7, gf: 7, gc: 16 }
  ]
};

window.INFERIORES = [
  { div: "Cuarta", cat: "Sub-20", dt: "Gustavo Ramírez", ayudante: "Leandro Pérez",
    fixture: [["Deportivo Norte", true, 3, 1], ["Atlético Unión", false, 1, 1], ["Sportivo Central", true, 2, 0], ["Juventud Rural", false, 0, 2]],
    tabla: [["Zenón Pereyra F.C.", 4, 7], ["Juventud Rural", 4, 7], ["Sportivo Central", 4, 6], ["Atlético Unión", 4, 4], ["Deportivo Norte", 4, 1]] },
  { div: "Quinta", cat: "Sub-17", dt: "Daniel Correa", ayudante: "Iván Suárez",
    fixture: [["Atlético Progreso", true, 2, 0], ["Club Independiente", false, 3, 2], ["Juventud Rural", true, 1, 0], ["Final: Sportivo Central", true, 2, 0]],
    tabla: [["Zenón Pereyra F.C.", 4, 12], ["Sportivo Central", 4, 9], ["Club Independiente", 4, 6], ["Juventud Rural", 4, 3], ["Atlético Progreso", 4, 0]] },
  { div: "Sexta", cat: "Sub-15", dt: "Mariano Torres", ayudante: "Claudio Rey",
    fixture: [["Atlético Unión", true, 1, 1], ["Deportivo Norte", false, 0, 1], ["Social y Deportivo Sur", true, 2, 1]],
    tabla: [["Deportivo Norte", 3, 7], ["Atlético Unión", 3, 5], ["Zenón Pereyra F.C.", 3, 4], ["Social y Deportivo Sur", 3, 0]] },
  { div: "Séptima", cat: "Sub-13", dt: "Federico Aguirre", ayudante: "Natalia Gómez",
    fixture: [["Club Independiente", true, 4, 1], ["Atlético Progreso", false, 2, 2], ["Juventud Rural", true, 3, 0]],
    tabla: [["Zenón Pereyra F.C.", 3, 7], ["Atlético Progreso", 3, 5], ["Club Independiente", 3, 3], ["Juventud Rural", 3, 1]] }
];

window.ESCUELITA = {
  texto: "Fútbol para chicos y chicas de 4 a 12 años. Entrenamientos martes y jueves de 17:30 a 19 h. Lo importante es jugar, aprender y divertirse.",
  grupos: ["4 a 6 años", "7 a 9 años", "10 a 12 años"],
  cuerpoTecnico: [
    { cargo: "Coordinador", nombre: "Ariel Navarro" },
    { cargo: "Profe 4 a 6 años", nombre: "Romina Díaz" },
    { cargo: "Profe 7 a 9 años", nombre: "Cristian Morales" },
    { cargo: "Profe 10 a 12 años", nombre: "Julián Herrera" }
  ]
};

/* ---------- SOCIOS ---------- */
window.BENEFICIOS = [
  { t: "Entrada libre", d: "A todos los partidos de local de Primera e Inferiores." },
  { t: "Descuentos en la Tienda", d: "Precio especial en indumentaria oficial del club." },
  { t: "Escuelita bonificada", d: "Descuento en la cuota de la Escuelita para hijos de socios." },
  { t: "Comercios adheridos", d: "Descuentos en comercios del pueblo que acompañan al club." },
  { t: "Sorteos exclusivos", d: "Participás de sorteos para socios con la cuota al día." },
  { t: "Voz y voto", d: "Participás de las asambleas y elecciones del club." }
];

// Socios de DEMOSTRACIÓN para probar el acceso (DNI → datos).
// En la versión real esto vendría de la planilla, nunca escrito en la web.
window.SOCIOS_DEMO = {
  "30111222": { nombre: "Juan Pérez", nro: 1043, cuotas: [["Octubre 2026", "Pagada"], ["Noviembre 2026", "Pagada"], ["Diciembre 2026", "Pendiente"]] },
  "40555666": { nombre: "María López", nro: 1187, cuotas: [["Octubre 2026", "Pagada"], ["Noviembre 2026", "Pagada"], ["Diciembre 2026", "Pagada"]] }
};
