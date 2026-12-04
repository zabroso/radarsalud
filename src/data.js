// Datos inventados para el mockup. Nada de esto corresponde a licitaciones reales.

export const HOY = new Date("2026-12-04T12:00:00");

export const EMPRESA = {
  razonSocial: "Andes Digital SpA",
  rut: "77.654.321-K",
  giro: "Desarrollo de software y consultoría en tecnologías de la información",
  direccion: "Av. Brasil 2241, of. 504",
  comuna: "Valparaíso",
  region: "Valparaíso",
  telefono: "+56 32 245 8890",
  email: "licitaciones@andesdigital.cl",
  inscripcionChileProveedores: "Hábil — vigente hasta 31-08-2027",
  aniosExperiencia: 6,
  representante: {
    nombre: "Camila Andrea Rojas Fuentes",
    rut: "15.234.567-8",
    cargo: "Gerenta General",
    email: "crojas@andesdigital.cl",
    telefono: "+56 9 8123 4567",
  },
  experiencia: [
    { cliente: "Municipalidad de Quilpué", proyecto: "Plataforma de trámites en línea", anio: 2025, monto: 48_500_000 },
    { cliente: "Servicio de Salud Viña del Mar–Quillota", proyecto: "Sistema de agendamiento de horas", anio: 2024, monto: 72_000_000 },
    { cliente: "Gobierno Regional de Valparaíso", proyecto: "Portal de datos abiertos", anio: 2023, monto: 35_900_000 },
  ],
  equipo: [
    { nombre: "Camila Rojas F.", rol: "Jefa de proyecto", anios: 11 },
    { nombre: "Matías Contreras L.", rol: "Arquitecto de software", anios: 9 },
    { nombre: "Fernanda Soto P.", rol: "Desarrolladora full-stack", anios: 5 },
    { nombre: "Ignacio Vera M.", rol: "Analista QA", anios: 4 },
  ],
};

export const REGIONES = [
  "Metropolitana", "Valparaíso", "Biobío", "O'Higgins", "Maule", "Coquimbo", "Antofagasta", "Los Lagos", "Araucanía",
];

export const TIPOS = {
  L1: "L1 · Menor a 100 UTM",
  LE: "LE · 100 a 1.000 UTM",
  LP: "LP · 1.000 a 2.000 UTM",
  LQ: "LQ · 2.000 a 5.000 UTM",
  LR: "LR · Mayor a 5.000 UTM",
};

export const RUBROS = [
  "Software y desarrollo", "Soporte TI", "Infraestructura y redes", "Consultoría", "Capacitación", "Ciberseguridad",
];

export const TIPOS_ORG = ["Municipalidad", "Salud", "Ministerio / Servicio", "Educación", "Gobierno Regional", "FF.AA. y Orden"];

export const LICITACIONES = [
  { id: "2734-118-LQ26", nombre: "Desarrollo de plataforma web de gestión de solicitudes ciudadanas", organismo: "Ilustre Municipalidad de Viña del Mar", tipoOrg: "Municipalidad", region: "Valparaíso", tipo: "LQ", rubro: "Software y desarrollo", monto: 168_000_000, publicacion: "2026-11-21", cierre: "2026-12-16", descripcion: "Diseño, desarrollo e implementación de una plataforma web y app móvil para ingreso, derivación y seguimiento de solicitudes vecinales, con integración a sistemas municipales existentes." },
  { id: "1057-452-LE26", nombre: "Servicio de soporte y mesa de ayuda TI para dependencias municipales", organismo: "Ilustre Municipalidad de Quilpué", tipoOrg: "Municipalidad", region: "Valparaíso", tipo: "LE", rubro: "Soporte TI", monto: 38_400_000, publicacion: "2026-11-25", cierre: "2026-12-11", descripcion: "Mesa de ayuda nivel 1 y 2 para 14 dependencias, 320 usuarios, con SLA de respuesta y reportabilidad mensual." },
  { id: "5521-88-LR26", nombre: "Implementación de sistema de agendamiento y lista de espera", organismo: "Servicio de Salud Metropolitano Oriente", tipoOrg: "Salud", region: "Metropolitana", tipo: "LR", rubro: "Software y desarrollo", monto: 412_000_000, publicacion: "2026-11-12", cierre: "2026-12-22", descripcion: "Plataforma de agendamiento multicanal, gestión de lista de espera GES y no GES, integración HL7/FHIR con sistemas clínicos de 6 establecimientos." },
  { id: "3390-21-LP26", nombre: "Consultoría para diagnóstico de madurez digital y hoja de ruta", organismo: "Gobierno Regional del Biobío", tipoOrg: "Gobierno Regional", region: "Biobío", tipo: "LP", rubro: "Consultoría", monto: 92_000_000, publicacion: "2026-11-27", cierre: "2026-12-18", descripcion: "Levantamiento de procesos, diagnóstico de madurez digital de 9 divisiones y elaboración de hoja de ruta de transformación digital a 4 años." },
  { id: "4410-302-L126", nombre: "Capacitación en herramientas ofimáticas y alfabetización digital", organismo: "Ilustre Municipalidad de Rancagua", tipoOrg: "Municipalidad", region: "O'Higgins", tipo: "L1", rubro: "Capacitación", monto: 5_800_000, publicacion: "2026-11-30", cierre: "2026-12-09", descripcion: "Cursos de 20 horas para 60 funcionarios municipales en planillas, documentos colaborativos y seguridad básica." },
  { id: "2208-67-LQ26", nombre: "Renovación de infraestructura de red y wifi en liceos municipales", organismo: "Corporación Municipal de Educación de Talca", tipoOrg: "Educación", region: "Maule", tipo: "LQ", rubro: "Infraestructura y redes", monto: 215_000_000, publicacion: "2026-11-18", cierre: "2026-12-15", descripcion: "Suministro e instalación de equipamiento de red, cableado estructurado y puntos de acceso wifi en 11 establecimientos educacionales." },
  { id: "6123-14-LE26", nombre: "Auditoría de ciberseguridad y pruebas de penetración", organismo: "Superintendencia de Servicios Sanitarios", tipoOrg: "Ministerio / Servicio", region: "Metropolitana", tipo: "LE", rubro: "Ciberseguridad", monto: 44_000_000, publicacion: "2026-11-26", cierre: "2026-12-14", descripcion: "Evaluación de vulnerabilidades en aplicaciones web y red interna, informe ejecutivo y plan de remediación priorizado." },
  { id: "1890-233-LP26", nombre: "Desarrollo de app móvil de turismo regional", organismo: "Servicio Nacional de Turismo, Dirección Regional Coquimbo", tipoOrg: "Ministerio / Servicio", region: "Coquimbo", tipo: "LP", rubro: "Software y desarrollo", monto: 86_500_000, publicacion: "2026-11-20", cierre: "2026-12-17", descripcion: "App iOS/Android con rutas, panel de administración de contenidos y analítica de visitantes." },
  { id: "7745-9-LR26", nombre: "Sistema integrado de gestión documental y firma electrónica avanzada", organismo: "Ministerio de Obras Públicas", tipoOrg: "Ministerio / Servicio", region: "Metropolitana", tipo: "LR", rubro: "Software y desarrollo", monto: 590_000_000, publicacion: "2026-11-10", cierre: "2026-12-29", descripcion: "Gestión documental, expediente electrónico, firma electrónica avanzada e integración con DocDigital para todas las direcciones regionales." },
  { id: "3012-55-LE26", nombre: "Mantención evolutiva del portal de transparencia municipal", organismo: "Ilustre Municipalidad de Antofagasta", tipoOrg: "Municipalidad", region: "Antofagasta", tipo: "LE", rubro: "Software y desarrollo", monto: 52_000_000, publicacion: "2026-11-24", cierre: "2026-12-12", descripcion: "Bolsa de 900 horas de desarrollo evolutivo y correctivo para el portal web y módulo de transparencia activa." },
  { id: "8801-40-LQ26", nombre: "Plataforma de telemedicina para atención primaria rural", organismo: "Servicio de Salud Araucanía Sur", tipoOrg: "Salud", region: "Araucanía", tipo: "LQ", rubro: "Software y desarrollo", monto: 245_000_000, publicacion: "2026-11-19", cierre: "2026-12-19", descripcion: "Teleconsulta, interconsulta asincrónica y receta electrónica para 23 postas rurales, con operación en baja conectividad." },
  { id: "2560-17-LP26", nombre: "Consultoría en analítica de datos e indicadores de gestión", organismo: "Gobierno Regional de Valparaíso", tipoOrg: "Gobierno Regional", region: "Valparaíso", tipo: "LP", rubro: "Consultoría", monto: 74_000_000, publicacion: "2026-11-28", cierre: "2026-12-21", descripcion: "Modelo de datos, tableros de indicadores de inversión regional y capacitación a contrapartes técnicas." },
  { id: "9034-6-LE26", nombre: "Servicio de monitoreo SOC 24/7", organismo: "Armada de Chile, Dirección de Abastecimiento", tipoOrg: "FF.AA. y Orden", region: "Valparaíso", tipo: "LE", rubro: "Ciberseguridad", monto: 61_000_000, publicacion: "2026-11-22", cierre: "2026-12-10", descripcion: "Monitoreo continuo de eventos de seguridad, respuesta a incidentes y reportes mensuales por 12 meses." },
  { id: "4477-120-LE26", nombre: "Digitalización de archivo histórico de permisos de edificación", organismo: "Ilustre Municipalidad de Puerto Montt", tipoOrg: "Municipalidad", region: "Los Lagos", tipo: "LE", rubro: "Software y desarrollo", monto: 47_500_000, publicacion: "2026-11-23", cierre: "2026-12-13", descripcion: "Digitalización de 85.000 documentos, indexación con OCR y carga en repositorio web con buscador." },
];

// ---- Generador determinista del "scraping" y del análisis IA ----
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

export function scrapeDetalle(l) {
  const r = hash(l.id);
  const plazo = pick(r, [45, 60, 90, 120, 150, 180, 240]);
  const seriedad = l.tipo === "L1" ? 0 : pick(r, [1, 2, 3, 5, 6]);
  const fiel = l.tipo === "L1" ? 0 : pick(r, [5, 5, 10, 10, 15]);
  const multa = pick(r, [0.3, 0.5, 1, 1.5, 2]);
  const exp = pick(r, [2, 3, 3, 5, 7]);
  const visita = r() > 0.6;
  const pagoDias = pick(r, [30, 30, 30, 45, 60]);
  const precioPeso = pick(r, [30, 35, 40, 50, 60]);
  const tecPeso = 100 - precioPeso - 15;
  const fit = Math.round(
    55 + (l.rubro === "Software y desarrollo" ? 22 : l.rubro === "Consultoría" ? 14 : l.rubro === "Soporte TI" ? 8 : 0)
      + (l.region === "Valparaíso" ? 8 : l.region === "Metropolitana" ? 4 : -4)
      - (exp > 6 ? 18 : 0) - (seriedad > 5 ? 6 : 0) - (multa >= 1.5 ? 6 : 0) - (visita && l.region !== "Valparaíso" ? 5 : 0)
      + Math.round(r() * 8)
  );
  const cierre = new Date(l.cierre + "T15:00:00");
  const preguntas = new Date(cierre); preguntas.setDate(preguntas.getDate() - 7);
  const respuestas = new Date(cierre); respuestas.setDate(respuestas.getDate() - 4);
  const adjudicacion = new Date(cierre); adjudicacion.setDate(adjudicacion.getDate() + 20);

  const riesgos = [];
  if (exp > EMPRESA.aniosExperiencia) riesgos.push(`Exige ${exp} años de experiencia; la empresa acredita ${EMPRESA.aniosExperiencia}.`);
  if (seriedad >= 5) riesgos.push(`Garantía de seriedad alta (${seriedad}% del monto).`);
  if (multa >= 1.5) riesgos.push(`Multas diarias de ${multa}% del contrato, sobre el umbral interno (1%).`);
  if (visita) riesgos.push("Visita a terreno obligatoria; inasistencia deja fuera de bases.");
  if (plazo <= 60) riesgos.push(`Plazo de ejecución corto (${plazo} días) para el alcance descrito.`);
  if (pagoDias > 30) riesgos.push(`Pago a ${pagoDias} días; afecta flujo de caja.`);
  if (!riesgos.length) riesgos.push("Sin riesgos relevantes detectados en bases administrativas.");

  return {
    scrapedAt: new Date().toISOString(),
    documentos: [
      { nombre: "Bases administrativas.pdf", paginas: 30 + Math.floor(r() * 30), tipo: "Bases" },
      { nombre: "Bases técnicas.pdf", paginas: 12 + Math.floor(r() * 25), tipo: "Bases" },
      { nombre: "Anexos administrativos.docx", paginas: 8, tipo: "Anexo" },
      { nombre: "Anexo económico.xlsx", paginas: 1, tipo: "Anexo" },
      { nombre: "Resolución que aprueba bases.pdf", paginas: 4, tipo: "Resolución" },
      ...(r() > 0.5 ? [{ nombre: "Foro de preguntas y respuestas.html", paginas: 3, tipo: "Foro" }] : []),
    ],
    plazoEjecucion: plazo,
    garantiaSeriedad: seriedad,
    garantiaFiel: fiel,
    multaDiaria: multa,
    experienciaMin: exp,
    visitaTerreno: visita,
    pagoDias,
    criterios: [
      { nombre: "Oferta económica", peso: precioPeso },
      { nombre: "Propuesta técnica", peso: tecPeso },
      { nombre: "Experiencia del oferente", peso: 10 },
      { nombre: "Cumplimiento de requisitos formales", peso: 5 },
    ],
    fechas: {
      preguntas: preguntas.toISOString().slice(0, 10),
      respuestas: respuestas.toISOString().slice(0, 10),
      cierre: l.cierre,
      adjudicacion: adjudicacion.toISOString().slice(0, 10),
    },
    contacto: { nombre: pick(r, ["Rodrigo Muñoz", "Paula Henríquez", "Jorge Salinas", "Daniela Pizarro", "Cristián Tapia"]), email: "compras@" + l.organismo.toLowerCase().split(" ").slice(-1)[0].normalize("NFD").replace(/[^a-z]/g, "") + ".cl" },
    fit: Math.max(18, Math.min(97, fit)),
    resumen: `${l.organismo} busca ${l.nombre.charAt(0).toLowerCase() + l.nombre.slice(1)}. ${l.descripcion} Plazo de ejecución de ${plazo} días corridos, pago a ${pagoDias} días contra estado de pago aprobado.`,
    requisitos: [
      "Inscripción hábil en ChileProveedores al momento de la adjudicación",
      `Experiencia mínima de ${exp} años en proyectos similares, acreditada con certificados`,
      seriedad ? `Garantía de seriedad de la oferta por ${seriedad}% del monto estimado` : "No exige garantía de seriedad",
      fiel ? `Garantía de fiel cumplimiento por ${fiel}% del contrato` : "No exige garantía de fiel cumplimiento",
      "Equipo mínimo: jefe de proyecto + 2 profesionales del área",
      ...(visita ? ["Visita a terreno obligatoria (ver calendario)"] : []),
    ],
    riesgos,
  };
}

// ---- Anexos ----
export const ANEXOS_BASE = [
  { id: "a1", nombre: "Anexo N°1 — Identificación del oferente", campos: ["razonSocial", "rut", "giro", "direccion", "comuna", "telefono", "email"] },
  { id: "a2", nombre: "Anexo N°2 — Identificación del representante legal", campos: ["rep.nombre", "rep.rut", "rep.cargo", "rep.email", "rep.telefono"] },
  { id: "a3", nombre: "Anexo N°3 — Declaración jurada de inhabilidades", campos: ["razonSocial", "rut", "rep.nombre", "rep.rut"] },
  { id: "a4", nombre: "Anexo N°4 — Experiencia del oferente", campos: ["experiencia"] },
  { id: "a5", nombre: "Anexo N°5 — Equipo de trabajo", campos: ["equipo"] },
  { id: "a6", nombre: "Anexo N°6 — Oferta económica", campos: ["oferta"] },
];

export const CAMPO_LABEL = {
  razonSocial: "Razón social", rut: "RUT empresa", giro: "Giro", direccion: "Dirección", comuna: "Comuna", telefono: "Teléfono", email: "Correo",
  "rep.nombre": "Nombre representante legal", "rep.rut": "RUT representante legal", "rep.cargo": "Cargo", "rep.email": "Correo representante", "rep.telefono": "Teléfono representante",
  experiencia: "Proyectos similares", equipo: "Equipo de trabajo", oferta: "Monto ofertado (CLP, IVA incluido)",
};

// ---- Reglas de análisis de documentos ----
export const REGLAS_INICIALES = [
  { id: "r1", texto: "La garantía de seriedad no supera el 5% del monto estimado", severidad: "alta", activa: true, campo: "garantiaSeriedad", op: "<=", valor: 5 },
  { id: "r2", texto: "Las multas diarias no superan el 1% del valor del contrato", severidad: "alta", activa: true, campo: "multaDiaria", op: "<=", valor: 1 },
  { id: "r3", texto: "La experiencia exigida es igual o menor a la que acreditamos (6 años)", severidad: "alta", activa: true, campo: "experienciaMin", op: "<=", valor: 6 },
  { id: "r4", texto: "El plazo de ejecución es de al menos 90 días", severidad: "media", activa: true, campo: "plazoEjecucion", op: ">=", valor: 90 },
  { id: "r5", texto: "El pago se realiza a 30 días o menos", severidad: "media", activa: true, campo: "pagoDias", op: "<=", valor: 30 },
  { id: "r6", texto: "No exige visita a terreno obligatoria", severidad: "baja", activa: true, campo: "visitaTerreno", op: "==", valor: false },
  { id: "r7", texto: "La oferta económica pondera 40% o menos", severidad: "baja", activa: true, campo: "pesoPrecio", op: "<=", valor: 40 },
];

const EVIDENCIA = {
  garantiaSeriedad: (d) => [`Bases administrativas, punto 8.1`, `"El oferente deberá entregar una garantía de seriedad de la oferta equivalente al ${d.garantiaSeriedad}% del presupuesto estimado..."`],
  multaDiaria: (d) => [`Bases administrativas, punto 14.3`, `"Por cada día de atraso se aplicará una multa equivalente al ${d.multaDiaria}% del valor total del contrato..."`],
  experienciaMin: (d) => [`Bases técnicas, punto 5.2`, `"Se exige una experiencia mínima de ${d.experienciaMin} años en proyectos de similar naturaleza..."`],
  plazoEjecucion: (d) => [`Bases técnicas, punto 3.1`, `"El plazo de ejecución de los servicios será de ${d.plazoEjecucion} días corridos desde la firma del contrato..."`],
  pagoDias: (d) => [`Bases administrativas, punto 16`, `"El pago se efectuará dentro de los ${d.pagoDias} días siguientes a la recepción conforme de la factura..."`],
  visitaTerreno: (d) => [`Bases administrativas, punto 6.4`, d.visitaTerreno ? `"La visita a terreno tendrá carácter obligatorio y su inasistencia será causal de inadmisibilidad..."` : `"No se contempla visita a terreno."`],
  pesoPrecio: (d) => [`Bases administrativas, punto 10 (criterios)`, `"Oferta económica: ${d.criterios[0].peso}%. Propuesta técnica: ${d.criterios[1].peso}%..."`],
};

export function evaluarRegla(regla, d) {
  if (!regla.campo) {
    // Regla libre escrita por el usuario: el mockup simula una respuesta del analizador.
    const r = hash(regla.texto + d.plazoEjecucion);
    const v = r();
    return {
      estado: v > 0.55 ? "cumple" : v > 0.25 ? "revisar" : "no_cumple",
      fuente: pick(r, ["Bases administrativas, punto 9", "Bases técnicas, punto 4.3", "Anexos administrativos, Anexo N°2"]),
      cita: "Texto localizado por el analizador. Revisar manualmente: la regla fue escrita en lenguaje natural y no tiene un campo estructurado asociado.",
    };
  }
  const valor = regla.campo === "pesoPrecio" ? d.criterios[0].peso : d[regla.campo];
  let ok;
  if (regla.op === "<=") ok = valor <= regla.valor;
  else if (regla.op === ">=") ok = valor >= regla.valor;
  else ok = valor === regla.valor;
  const [fuente, cita] = EVIDENCIA[regla.campo](d);
  return { estado: ok ? "cumple" : regla.severidad === "baja" ? "revisar" : "no_cumple", fuente, cita, valor };
}

// ---- Contratos en seguimiento ----
export const CONTRATOS_INICIALES = [
  {
    id: "1057-301-LE25", nombre: "Plataforma de trámites municipales en línea", organismo: "Ilustre Municipalidad de Quilpué",
    monto: 48_500_000, inicio: "2026-03-02", termino: "2027-02-26", contraparte: "Ricardo Fuenzalida — Jefe Depto. Informática",
    hitos: [
      { nombre: "Firma de contrato y kick-off", fecha: "2026-03-02", estado: "completado" },
      { nombre: "Entrega informe de levantamiento", fecha: "2026-04-15", estado: "completado" },
      { nombre: "Puesta en marcha módulo patentes", fecha: "2026-07-30", estado: "completado" },
      { nombre: "Puesta en marcha módulo permisos de circulación", fecha: "2026-11-28", estado: "atrasado" },
      { nombre: "Capacitación a funcionarios", fecha: "2026-12-18", estado: "pendiente" },
      { nombre: "Cierre y recepción definitiva", fecha: "2027-02-26", estado: "pendiente" },
    ],
    garantias: [
      { tipo: "Fiel cumplimiento", monto: 4_850_000, emisor: "Banco Estado", vence: "2027-05-28", estado: "vigente" },
    ],
    pagos: [
      { ep: "EP 1", monto: 9_700_000, fecha: "2026-04-30", estado: "pagado" },
      { ep: "EP 2", monto: 14_550_000, fecha: "2026-08-14", estado: "pagado" },
      { ep: "EP 3", monto: 14_550_000, fecha: "2026-12-05", estado: "en revisión" },
      { ep: "EP 4", monto: 9_700_000, fecha: "2027-03-15", estado: "por emitir" },
    ],
    obligaciones: [
      { texto: "Informe mensual de avance a contraparte técnica", frecuencia: "Mensual", proxima: "2026-12-05" },
      { texto: "Disponibilidad de plataforma ≥ 99,5% (medición mensual)", frecuencia: "Mensual", proxima: "2026-12-31" },
      { texto: "Reunión de coordinación presencial", frecuencia: "Quincenal", proxima: "2026-12-10" },
    ],
    multas: [{ motivo: "Atraso en hito 'permisos de circulación' (6 días)", monto: 1_455_000, estado: "riesgo" }],
  },
  {
    id: "5521-14-LP25", nombre: "Sistema de agendamiento de horas — CESFAM", organismo: "Servicio de Salud Viña del Mar–Quillota",
    monto: 72_000_000, inicio: "2025-10-01", termino: "2026-12-31", contraparte: "María José Ortúzar — Subdepto. TIC",
    hitos: [
      { nombre: "Kick-off", fecha: "2025-10-01", estado: "completado" },
      { nombre: "Piloto CESFAM Gómez Carreño", fecha: "2026-02-15", estado: "completado" },
      { nombre: "Despliegue 8 CESFAM", fecha: "2026-07-31", estado: "completado" },
      { nombre: "Integración con ficha clínica", fecha: "2026-10-30", estado: "completado" },
      { nombre: "Informe final y transferencia", fecha: "2026-12-22", estado: "pendiente" },
    ],
    garantias: [
      { tipo: "Fiel cumplimiento", monto: 7_200_000, emisor: "Póliza — Aseguradora Austral", vence: "2026-12-20", estado: "por vencer" },
    ],
    pagos: [
      { ep: "EP 1", monto: 21_600_000, fecha: "2026-02-28", estado: "pagado" },
      { ep: "EP 2", monto: 21_600_000, fecha: "2026-08-20", estado: "pagado" },
      { ep: "EP 3", monto: 14_400_000, fecha: "2026-11-15", estado: "pagado" },
      { ep: "EP 4", monto: 14_400_000, fecha: "2027-01-15", estado: "por emitir" },
    ],
    obligaciones: [
      { texto: "Soporte nivel 2 con respuesta < 4 horas hábiles", frecuencia: "Continua", proxima: "—" },
      { texto: "Respaldo de base de datos y reporte de verificación", frecuencia: "Semanal", proxima: "2026-12-07" },
    ],
    multas: [],
  },
  {
    id: "3390-8-L126", nombre: "Taller de datos abiertos para funcionarios", organismo: "Gobierno Regional de Valparaíso",
    monto: 4_200_000, inicio: "2026-09-01", termino: "2026-11-30", contraparte: "Tomás Leiva — División de Planificación",
    hitos: [
      { nombre: "Diseño del programa", fecha: "2026-09-15", estado: "completado" },
      { nombre: "Ejecución de talleres (4 sesiones)", fecha: "2026-10-31", estado: "completado" },
      { nombre: "Informe de cierre", fecha: "2026-11-30", estado: "completado" },
    ],
    garantias: [],
    pagos: [{ ep: "Pago único", monto: 4_200_000, fecha: "2026-12-15", estado: "en revisión" }],
    obligaciones: [{ texto: "Entrega de material y grabaciones", frecuencia: "Única", proxima: "Entregado" }],
    multas: [],
  },
];

export function contratoDesdeLicitacion(l, d, oferta) {
  const inicio = new Date(d.fechas.adjudicacion + "T12:00:00"); inicio.setDate(inicio.getDate() + 15);
  const termino = new Date(inicio); termino.setDate(termino.getDate() + d.plazoEjecucion);
  const iso = (x) => x.toISOString().slice(0, 10);
  const at = (f) => { const x = new Date(inicio); x.setDate(x.getDate() + Math.round(d.plazoEjecucion * f)); return iso(x); };
  const monto = oferta || Math.round(l.monto * 0.94);
  const venceG = new Date(termino); venceG.setDate(venceG.getDate() + 90);
  return {
    id: l.id, nombre: l.nombre, organismo: l.organismo, monto, inicio: iso(inicio), termino: iso(termino), contraparte: d.contacto.nombre + " — Contraparte técnica",
    hitos: [
      { nombre: "Firma de contrato y kick-off", fecha: iso(inicio), estado: "pendiente" },
      { nombre: "Informe de levantamiento", fecha: at(0.2), estado: "pendiente" },
      { nombre: "Entrega intermedia", fecha: at(0.55), estado: "pendiente" },
      { nombre: "Recepción definitiva", fecha: iso(termino), estado: "pendiente" },
    ],
    garantias: d.garantiaFiel ? [{ tipo: "Fiel cumplimiento", monto: Math.round(monto * d.garantiaFiel / 100), emisor: "Por emitir", vence: iso(venceG), estado: "por emitir" }] : [],
    pagos: [
      { ep: "EP 1", monto: Math.round(monto * 0.3), fecha: at(0.25), estado: "por emitir" },
      { ep: "EP 2", monto: Math.round(monto * 0.4), fecha: at(0.6), estado: "por emitir" },
      { ep: "EP 3", monto: monto - Math.round(monto * 0.3) - Math.round(monto * 0.4), fecha: iso(termino), estado: "por emitir" },
    ],
    obligaciones: [
      { texto: "Informe mensual de avance", frecuencia: "Mensual", proxima: at(0.1) },
      { texto: `Cumplir plazo total de ${d.plazoEjecucion} días (multa ${d.multaDiaria}% diario)`, frecuencia: "Contractual", proxima: iso(termino) },
    ],
    multas: [],
    nuevo: true,
  };
}
