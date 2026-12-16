/* =========================================================
   CONTENIDO DEL SITIO — Zenón Pereyra Football Club
   Todo lo que se ve en la web sale de este archivo.
   Para cambiar textos, jugadores, noticias, etc., editá acá.
   (Los datos actuales son DE EJEMPLO.)
   ========================================================= */

window.CLUB = {
  nombre: "Zenón Pereyra Football Club",
  corto: "Zenón Pereyra F.B.C.",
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
    { red: "Instagram", usuario: "@zenonpereyrafbc", url: "https://instagram.com/" },
    { red: "Facebook", usuario: "Zenón Pereyra F.B.C.", url: "https://facebook.com/" },
    { red: "YouTube", usuario: "ZPFBC TV", url: "https://youtube.com/" },
    { red: "WhatsApp", usuario: "Secretaría", url: "https://wa.me/" }
  ]
};

/* ---------- SPONSORS (barra debajo del menú) ----------
   logo: ruta a la imagen en blanco, ej: "img/sponsors/agro.png". Si no hay logo, se muestra el nombre. */
window.SPONSORS = [
  { nombre: "Tu marca acá", logo: "", url: "" },
  { nombre: "Sponsor", logo: "", url: "" },
  { nombre: "Tu marca acá", logo: "", url: "" },
  { nombre: "Sponsor", logo: "", url: "" },
  { nombre: "Tu marca acá", logo: "", url: "" },
  { nombre: "Sponsor", logo: "", url: "" }
];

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
  { id: "primera-final-ascenso", fecha: "2026-11-23", cat: "Primera",
    titulo: "La Primera cerró el año en los playoffs del ascenso",
    resumen: "Campeón del Apertura de la Zona Sur, el equipo peleó el ascenso hasta el final.",
    cuerpo: ["Texto de ejemplo: resumen de la campaña de la Primera, del título en el Apertura a los playoffs por el ascenso.",
             "Más allá del resultado, el cuerpo técnico destacó el crecimiento del plantel y la cantidad de juveniles que debutaron este año."] },
  { id: "socios-sorteo-camiseta", fecha: "2026-11-15", cat: "Socios",
    titulo: "Sorteo entre socios con la cuota al día",
    resumen: "Se sortearon camisetas oficiales y entradas para toda la temporada entre los socios activos.",
    cuerpo: ["El sorteo se realizó en vivo por las redes del club. Los ganadores pueden retirar sus premios en la sede de lunes a viernes.",
             "Recordamos que para participar de los beneficios hay que tener la cuota al día."], socios: true },
  { id: "septima-campeon", fecha: "2026-11-08", cat: "Inferiores",
    titulo: "¡La Séptima es campeona!",
    resumen: "Los chicos de Séptima división ganaron la final y dieron la vuelta olímpica en casa.",
    cuerpo: ["Con un 2 a 0 en la final, la Séptima se consagró campeona del torneo de inferiores ante su gente.",
             "Felicitaciones a jugadores, cuerpo técnico y familias por el esfuerzo de todo el año."], division: "Séptima" },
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
  { id: "novena-goleada", fecha: "2026-09-20", cat: "Inferiores",
    titulo: "Novena: triunfo amplio y punta del grupo",
    resumen: "La Novena ganó 4 a 1 y quedó primera en su zona.",
    cuerpo: ["Buen funcionamiento colectivo y goles repartidos para la Novena división, que se afirma en lo más alto."], division: "Novena" }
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

window.COMISION = {
  // socio: número de socio (FICTICIO por ahora, corregir con la base real)
  periodo: "2027–2028",
  cargos: [
    { cargo: "Presidente", nombres: [{ nombre: "Emanuel Hein", socio: 137 }] },
    { cargo: "Vicepresidente", nombres: [{ nombre: "Gonzalo Caro", socio: 174 }] },
    { cargo: "Secretaria", nombres: [{ nombre: "Ivana Astudillo", socio: 211 }] },
    { cargo: "Prosecretaria", nombres: [{ nombre: "Maribel Benitez", socio: 248 }] },
    { cargo: "Tesorero", nombres: [{ nombre: "Daniel Ballarino", socio: 285 }] },
    { cargo: "Protesorera", nombres: [{ nombre: "M. Florencia Mendoza", socio: 322 }] },
    { cargo: "Vocales titulares", nombres: [{ nombre: "Cristian Areco", socio: 359 }, { nombre: "Luciano Cabrera Mogni", socio: 396 }, { nombre: "Milagros Turina", socio: 433 }] },
    { cargo: "Vocales suplentes", nombres: [{ nombre: "Alejandra Mendoza", socio: 470 }, { nombre: "Mercedes Pansa", socio: 507 }] },
    { cargo: "Síndicos", nombres: [{ nombre: "Adriana Ferreyra", socio: 544 }, { nombre: "Rafael Gomez", socio: 581 }], cada: ["Síndica", "Síndico"] },
    { cargo: "Revisor de cuentas", nombres: [{ nombre: "Andrés Giordano", socio: 618 }] },
    { cargo: "Revisor suplente", nombres: [{ nombre: "Jorge Arias", socio: 655 }] }
  ],
  colaboradores: ["Yanina Gentinetti", "Laura Godoy", "Ignacio Mendoza", "Atahualpa Kohner", "Sergio Bassi"]
};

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
  { id: "liga-2026-septima", anio: 2026, titulo: "Campeón Séptima división", torneo: "Torneo de Inferiores",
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
  ]
};

window.INFERIORES = [
  { div: "Novena", liga: "NOVENA", cat: "Categorías 2016-2017", dt: "Federico Aguirre", ayudante: "Natalia Gómez" },
  { div: "Octava", liga: "OCTAVA", cat: "Categorías 2014-2015", dt: "Mariano Torres", ayudante: "Claudio Rey" },
  { div: "Séptima", liga: "SEPTIMA", cat: "Categorías 2012-2013", dt: "Daniel Correa", ayudante: "Iván Suárez" },
  { div: "Sexta", liga: "SEXTA", cat: "Categorías 2010-2011", dt: "Gustavo Ramírez", ayudante: "Leandro Pérez" }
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

// (Los fixtures y tablas de la Liga se cargan solos desde /api/liga)

// Socios de DEMOSTRACIÓN para probar el acceso (DNI → datos).
// En la versión real esto vendría de la planilla, nunca escrito en la web.
window.SOCIOS_DEMO = {
  "30111222": { nombre: "Juan Pérez", nro: 1043, cuotas: [["Octubre 2026", "Pagada"], ["Noviembre 2026", "Pagada"], ["Diciembre 2026", "Pendiente"]] },
  "40555666": { nombre: "María López", nro: 1187, cuotas: [["Octubre 2026", "Pagada"], ["Noviembre 2026", "Pagada"], ["Diciembre 2026", "Pagada"]] }
};
