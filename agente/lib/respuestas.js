// Textos y lógica de respuestas del bot de Telegram @ServDigiMedBot.
// Sin precios. El asistente de WhatsApp NO se ofrece todavía (solo "próximamente").

export const SITIO = "https://servdigimed.morpheus-md.com";
export const CORREO = "servdigimed@morpheus-md.com";
export const CANAL = "https://t.me/servdigimed";

const url = (texto, ancla) => ({ text: texto, url: `${SITIO}/${ancla}` });
const btn = (texto, data) => ({ text: texto, callback_data: data });
export const FORMULARIO = `${SITIO}/solicitud.html?origen=bot`;
const app = (texto) => ({ text: texto, web_app: { url: FORMULARIO } });
const BOTON_SOLICITUD = app("📝 Enviar mi solicitud");

export const MENU = [
  [btn("🩺 Servicios", "servicios"), btn("📋 Historias médicas", "historias")],
  [url("🧩 Arma tu paquete", "#estilos"), btn("💬 Hablar con nosotros", "contacto")],
  [BOTON_SOLICITUD],
];

const LISTA =
  "🌐 Página web con tu propio dominio\n" +
  "📅 Panel médico con tu agenda y tus pendientes\n" +
  "📋 Historias médicas, informes, reposos y récipes\n" +
  "📱 Manejo de tus redes sociales (extra)";

const NECESITAMOS =
  "Tu nombre completo, tu logo si lo tienes (si no, podemos diseñarte uno con costo adicional), la ubicación del consultorio, un número de contacto del consultorio o personal, y un correo de contacto.";
const PAGOS =
  "Aceptamos varios métodos. Preferimos divisas (Zelle, USDT o efectivo), con descuento, porque los servicios en línea que usamos se pagan en divisas. En bolívares el monto es otro. Puedes pagar mensual o anual.";
const SOPORTE =
  `Escríbenos a ${CORREO}, así queda registro de tu solicitud. Respondemos de lunes a viernes, de 8 am a 7 pm.`;

function bienvenida(origen) {
  const saludo = origen === "ESTUDIO"
    ? "¡Hola! 👋 Qué bueno que llegaste desde Instagram. Soy el asistente de ServDigiMed."
    : "¡Hola! 👋 Soy el asistente de ServDigiMed.";
  return {
    text:
      `${saludo}\n\nAyudamos a médicos a tener su consultorio ordenado en lo digital:\n${LISTA}\n\n` +
      "Toca una opción o escríbeme lo que buscas, por ejemplo «web», «panel» o «precio».",
    botones: MENU,
  };
}

export const R = {
  servicios: {
    text:
      `<b>Servicios para médicos</b>\n\n${LISTA}\n\n` +
      "Cada servicio funciona por separado y se puede ampliar después. " +
      "Escribe «web», «panel», «historias» o «redes» para ver más de cada uno.",
    botones: [[url("Ver los servicios", "#servicios")], [url("🧩 Arma tu paquete", "#estilos")]],
  },
  web: {
    text:
      "<b>🌐 Página web con dominio propio</b>\n\n" +
      "Una web a medida de tu especialidad, rápida en el teléfono, con tus servicios, tus sedes y un botón para que te escriban por WhatsApp.\n\n" +
      "• El dominio (tunombre.com) queda a tu nombre\n" +
      "• Tú escoges el estilo y los colores\n" +
      "• Lista para aparecer en Google",
    botones: [[url("Ver estilos de web", "#estilos")]],
  },
  panel: {
    text:
      "<b>📅 Panel médico</b>\n\n" +
      "Tu agenda, tus tareas y tus prioridades en un solo lugar, por día, semana o mes.\n\n" +
      "• Se instala como app en el teléfono y funciona en la computadora\n" +
      "• Modo claro u oscuro\n" +
      "• Tu secretaria o tu equipo también pueden usarlo",
    botones: [[url("Ver estilos de panel", "#estilos")]],
  },
  historias: {
    text:
      "<b>📋 Historias médicas digitales</b>\n\n" +
      "Guardamos en tu web o app la historia de cada paciente, tus informes médicos, reposos y récipes. " +
      "Los tienes a mano en el consultorio, en otra sede o desde el teléfono.\n\n" +
      "En la web está la propuesta completa en PDF, con pantallas de ejemplo.",
    botones: [[url("Ver la propuesta en PDF", "#documentos")]],
  },
  redes: {
    text:
      "<b>📱 Redes sociales (extra)</b>\n\n" +
      "Si quieres, también nos encargamos del contenido y el manejo de tus redes, con tus colores y tu estilo, para que todo se vea de una misma mano. Se contrata aparte, cuando lo necesites.",
    botones: [[url("Ver los servicios", "#servicios")]],
  },
  cotizar: {
    text:
      "<b>🧩 Arma tu paquete</b>\n\n" +
      "En la web eliges el estilo de tu página y de tu panel, la paleta de colores y los servicios que te interesan. " +
      "Al final nos envías tu selección y te respondemos con la propuesta. No es definitivo: lo ajustamos contigo.\n\n" +
      "Los primeros médicos, nuestros clientes fundadores, tienen condiciones especiales.",
    botones: [[url("🧩 Arma tu paquete", "#estilos")], [BOTON_SOLICITUD]],
  },
  precio: {
    text:
      "Cada propuesta se arma a tu medida, según los servicios y el estilo que elijas. " +
      "Arma tu paquete en la web, envíanos tu selección y te respondemos con la propuesta.\n\n" +
      "Los clientes fundadores tienen condiciones especiales: escribe «fundadores» para saber más.",
    botones: [[url("🧩 Arma tu paquete", "#estilos")]],
  },
  fundadores: {
    text:
      "<b>⭐ Clientes fundadores</b>\n\n" +
      "Estamos abriendo cupos para los primeros consultorios, con condiciones especiales. " +
      "Escríbenos tu nombre y tu especialidad, y te contamos las condiciones.",
    botones: [[BOTON_SOLICITUD], [btn("💬 Hablar con nosotros", "contacto")]],
  },
  whatsapp: {
    text:
      "El asistente de WhatsApp todavía no se ofrece: está en pruebas y llegará próximamente. " +
      "Si te interesa, escríbenos y te avisamos cuando abramos cupos.",
    botones: MENU,
  },
  como_funciona: {
    text:
      "<b>🛠️ Cómo trabajamos</b>\n\n" +
      "1. Conversamos: entendemos tu especialidad, tus sedes y cómo atiendes hoy.\n" +
      "2. Eliges tu estilo: web, panel y paleta, con las opciones de la página.\n" +
      "3. Dominio y diseño: te damos opciones de dominio basadas en tu nombre, eliges una y armamos tu web.\n" +
      "4. Configuramos tu web y tu panel: horarios, servicios y mensajes.\n" +
      "5. Probamos que todo funcione y lo revisas antes de que lo vea cualquier paciente.\n" +
      "6. Entrega y acompañamiento: la primera semana usas tus herramientas nuevas, nos cuentas errores o mejoras y las hacemos.\n\n" +
      "<b>Tiempo:</b> en promedio 1 semana, a veces menos, según el trabajo.\n\n" +
      `<b>Qué necesitamos de ti:</b> ${NECESITAMOS}`,
    botones: [[url("🧩 Empezar: arma tu paquete", "#estilos")]],
  },
  ejemplos: {
    text:
      "<b>🎨 Ejemplos y estilos</b>\n\n" +
      "En la web puedes ver los estilos de página y de panel, y probar las paletas de colores. " +
      "Toca los que más te gusten y envíanos tu selección.",
    botones: [[url("Ver estilos de web y panel", "#estilos")], [url("Catálogo con ejemplos (PDF)", "pdf/Catalogo-Servicios-Medicos.pdf")]],
  },
  propuestas: {
    text:
      "<b>📄 Propuestas en PDF</b>\n\n" +
      "Aquí tienes el detalle de cada servicio, con pantallas de ejemplo. Los datos de pacientes que aparecen son ficticios.",
    botones: [
      [url("Catálogo de servicios", "pdf/Catalogo-Servicios-Medicos.pdf")],
      [url("Página web médica", "pdf/Propuesta-Pagina-Web-Medica.pdf")],
      [url("Panel médico", "pdf/Propuesta-Panel-Medico.pdf")],
      [url("Historias médicas", "pdf/Propuesta-Historias-Medicas.pdf")],
    ],
  },
  privacidad: {
    text:
      "<b>🔒 Los datos de tus pacientes</b>\n\n" +
      "• Entras con tu usuario y tu clave: nadie más ve las historias sin tu permiso\n" +
      "• Tú decides quién más entra, por ejemplo tu secretaria, y qué puede ver\n" +
      "• La conexión va cifrada (https), en la web y en el teléfono\n" +
      "• Los datos son tuyos: puedes descargarlos cuando quieras\n" +
      "• Hay una copia de seguridad automática\n" +
      "• La parte pública de tu web nunca muestra historias\n\n" +
      "Los documentos se siguen firmando y sellando como siempre.",
    botones: [[url("Ver la propuesta de historias (PDF)", "pdf/Propuesta-Historias-Medicas.pdf")]],
  },
  preguntas: {
    text:
      "<b>❓ Preguntas frecuentes</b>\n\n" +
      "<b>¿Cuánto tarda?</b> En promedio 1 semana, a veces menos, según el trabajo. Antes de entregar hacemos pruebas para verificar que todo funcione.\n\n" +
      `<b>¿Qué necesitan de mí?</b> ${NECESITAMOS}\n\n` +
      "<b>¿Cómo se elige el dominio?</b> Te damos opciones basadas en tu nombre y tú eliges, o nos dices el que tienes en mente.\n\n" +
      "<b>¿Puedo pedir cambios después?</b> Sí. La primera semana te pedimos usar tus herramientas nuevas y anotar errores o mejoras, para corregir lo máximo en pocos intentos.\n\n" +
      `<b>¿Cómo se paga?</b> ${PAGOS}\n\n` +
      `<b>¿Y si algo falla?</b> ${SOPORTE}\n\n` +
      "<b>¿Puedo contratar solo la web o solo el panel?</b> Sí. Cada servicio funciona por separado y se puede ampliar después.\n\n" +
      "<b>¿Y las redes sociales?</b> Son un extra opcional, cuando lo necesites.\n\n" +
      "<b>¿Ya está el asistente de WhatsApp?</b> Todavía no. Llegará próximamente.",
    botones: [[btn("💬 Tengo otra pregunta", "contacto")]],
  },
  pagos: {
    text: `<b>💳 Formas de pago</b>\n\n${PAGOS}\n\nEl monto depende de lo que elijas: arma tu paquete en la web y te enviamos la propuesta.`,
    botones: [[url("🧩 Arma tu paquete", "#estilos")]],
  },
  soporte: {
    text: `<b>🛟 Soporte</b>\n\n${SOPORTE}`,
    botones: [],
  },
  solicitud: {
    text:
      "<b>📝 Solicita tu propuesta</b>\n\n" +
      "Toca el botón y llena el formulario con tus datos y lo que te interesa. Toma unos 3 minutos y te escribimos con tu propuesta.\n\n" +
      "Usamos tus datos solo para preparar tu propuesta y contactarte.",
    botones: [[BOTON_SOLICITUD]],
  },
  contacto: {
    text:
      "<b>💬 Hablemos</b>\n\n" +
      "Escríbeme aquí tu nombre, tu especialidad y qué te gustaría resolver primero, y te respondemos por este chat.\n\n" +
      `También puedes escribirnos a ${CORREO}. Las novedades las publicamos en nuestro canal: ${CANAL}`,
    botones: [[BOTON_SOLICITUD]],
  },
  contactoSinEquipo: {
    text:
      "<b>💬 Hablemos</b>\n\n" +
      `Escríbenos a ${CORREO} con tu nombre, tu especialidad y qué te gustaría resolver primero, y te respondemos.\n\n` +
      `Las novedades las publicamos en nuestro canal: ${CANAL}`,
    botones: [[BOTON_SOLICITUD]],
  },
  hola: {
    text: "¡Hola! 👋 ¿En qué te ayudo? Toca una opción o escríbeme lo que buscas.",
    botones: MENU,
  },
  gracias: { text: "¡Con gusto! Aquí estoy si necesitas algo más. 🩺", botones: [] },
  recibido: {
    text: "Gracias, recibimos tu mensaje. Te respondemos por aquí lo antes posible.",
    botones: MENU,
  },
  noEntendi: {
    text:
      "No estoy seguro de haber entendido. Toca una opción del menú o escribe, por ejemplo, «web», «panel», «historias» o «precio».",
    botones: MENU,
  },
};

// Palabras clave (sin acentos, en minúsculas). El orden importa: gana la primera que coincide.
const CLAVES = [
  ["solicitud", /\b(solicitud|formulario|contratar|contrato|inscribir|inscribirme|registrarme|empezar)\b/],
  ["whatsapp", /\b(whatsapp|whats app|wasap|asistente virtual|chatbot)\b/],
  ["fundadores", /\bfundador/],
  ["como_funciona", /\b(como funciona|como trabajan|pasos|proceso|entrega|cuanto tarda|tiempo|requisitos|que necesitan|logo)\b/],
  ["pagos", /\b(pago|pagos|pagar|zelle|usdt|efectivo|divisas|dolares|bolivares|transferencia|mensual|anual)\b/],
  ["soporte", /\b(soporte|falla|fallas|error|errores|problema|problemas)\b/],
  ["precio", /\b(precio|precios|costo|costos|cuesta|cuanto|tarifa|tarifas)\b/],
  ["cotizar", /\b(cotiz|presupuesto|paquete)/],
  ["privacidad", /\b(privacidad|seguridad|seguro|segura|datos|confidencial)/],
  ["propuestas", /\b(pdf|propuesta|propuestas|catalogo|folleto)\b/],
  ["ejemplos", /\b(ejemplo|ejemplos|muestra|muestras|estilo|estilos|diseno|disenos|portafolio)\b/],
  ["preguntas", /\b(pregunta|preguntas|dudas|faq)\b/],
  ["historias", /\b(historia|historias|informe|informes|reposo|reposos|recipe|recipes|receta|recetas|expediente)/],
  ["panel", /\b(panel|dashboard|agenda|tareas|pendientes)\b/],
  ["web", /\b(web|pagina|sitio|dominio|google)\b/],
  ["redes", /\b(redes|instagram|tiktok|facebook|contenido|publicaciones)\b/],
  ["contacto", /\b(contacto|contactar|hablar|persona|humano|asesor|llamar|correo)\b/],
  ["servicios", /\b(servicio|servicios|ofrecen|hacen|informacion|info)\b/],
  ["gracias", /\b(gracias|grax|thanks)\b/],
  ["hola", /\b(hola|buenas|buenos dias|buenas tardes|buenas noches|saludos|hey)\b/],
];

const COMANDOS = ["servicios", "cotizar", "historias", "contacto", "web", "panel", "fundadores",
  "como_funciona", "ejemplos", "propuestas", "privacidad", "preguntas", "solicitud"];

export const normalizar = (s) =>
  (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

// Devuelve { clave, text, botones } para un texto entrante.
// conEquipo: true si hay un chat del equipo configurado para recibir mensajes.
export function responder(texto, { conEquipo = false } = {}) {
  const t = (texto || "").trim();
  const resolver = (clave) => {
    if (clave === "contacto" && !conEquipo) return { clave, ...R.contactoSinEquipo };
    return { clave, ...R[clave] };
  };

  if (t.startsWith("/")) {
    const [cmd, ...resto] = t.slice(1).split(/\s+/);
    const nombre = cmd.split("@")[0].toLowerCase();
    if (nombre === "start") {
      const origen = (resto[0] || "").toUpperCase();
      return { clave: "start", ...bienvenida(origen) };
    }
    if (nombre === "menu" || nombre === "help" || nombre === "ayuda") return { clave: "start", ...bienvenida("") };
    if (COMANDOS.includes(nombre)) return resolver(nombre);
    return { clave: "noEntendi", ...R.noEntendi };
  }

  const n = normalizar(t);
  for (const [clave, re] of CLAVES) if (re.test(n)) return resolver(clave);
  return conEquipo ? { clave: "recibido", ...R.recibido } : { clave: "noEntendi", ...R.noEntendi };
}

export const DATOS_BOTON = new Set(["servicios", "historias", "contacto", "menu"]);
