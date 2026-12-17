// Formulario de solicitud de ServDigiMed (web y mini app del bot de Telegram).
// POST JSON -> manda la solicitud completa al chat del equipo (TELEGRAM_ADMIN_CHAT_ID)
// y, si vino desde el bot con initData válido, le confirma a la persona en su chat.
import crypto from "node:crypto";

const ORIGENES = new Set([
  "https://servdigimed.morpheus-md.com",
  "https://servdigimed-sitio.vercel.app",
]);

function cors(request) {
  const o = request.headers.get("origin") || "";
  const permitido = ORIGENES.has(o) || /^https:\/\/servdigimed-sitio-[a-z0-9-]+\.vercel\.app$/.test(o);
  return {
    "access-control-allow-origin": permitido ? o : "https://servdigimed.morpheus-md.com",
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-headers": "content-type",
    vary: "origin",
  };
}

const json = (obj, status, headers) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", ...headers } });

const escapar = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const corto = (s, n) => String(s ?? "").trim().slice(0, n);

// Valida el initData de una Mini App de Telegram (HMAC con el token del bot).
export function validarInitData(initData, token, maxEdadSeg = 86400) {
  if (!initData || !token) return null;
  const p = new URLSearchParams(initData);
  const hash = p.get("hash");
  if (!hash) return null;
  p.delete("hash");
  const datos = [...p.entries()].map(([k, v]) => `${k}=${v}`).sort().join("\n");
  const secreto = crypto.createHmac("sha256", "WebAppData").update(token).digest();
  const calc = crypto.createHmac("sha256", secreto).update(datos).digest("hex");
  if (calc.length !== hash.length || !crypto.timingSafeEqual(Buffer.from(calc), Buffer.from(hash))) return null;
  const fecha = Number(p.get("auth_date") || 0);
  if (!fecha || Date.now() / 1000 - fecha > maxEdadSeg) return null;
  try { return JSON.parse(p.get("user") || "null"); } catch { return null; }
}

export function armarMensaje(d, usuarioTg) {
  const linea = (et, v) => (v ? `<b>${et}:</b> ${escapar(v)}\n` : "");
  const servicios = Array.isArray(d.servicios) ? d.servicios.map((s) => corto(s, 40)).filter(Boolean).join(", ") : "";
  let tg = corto(d.telegram, 40);
  if (usuarioTg?.username) tg = `@${usuarioTg.username}`;
  return (
    "📝 <b>Nueva solicitud</b>" + (d.origen === "bot" ? " (desde el bot)" : d.origen === "fundadores" ? " (cliente fundador, desde la web)" : " (desde la web)") + "\n\n" +
    linea("Nombre", corto(d.nombre, 120)) +
    linea("Especialidad", corto(d.especialidad, 80)) +
    linea("Ciudad", corto(d.ciudad, 80)) +
    linea("Dirección", corto(d.direccion, 500)) +
    linea("Teléfono personal", corto(d.tel_personal, 30)) +
    linea("Teléfono consultorio", corto(d.tel_consultorio, 30)) +
    linea("Correo", corto(d.correo, 120)) +
    linea("Telegram", tg) +
    linea("Prefiere contacto por", corto(d.contacto, 20)) +
    linea("Servicios", servicios) +
    linea("Web o dominio actual", corto(d.web_actual, 120)) +
    linea("Logo", corto(d.logo, 40)) +
    linea("Instagram", corto(d.instagram, 60)) +
    linea("Comentarios", corto(d.comentarios, 1000)) +
    (usuarioTg?.id ? `\n<i>Responde a este mensaje para contestarle por el bot.</i> #u${usuarioTg.id}` : "")
  );
}

export function validar(d) {
  const faltan = [];
  for (const k of ["nombre", "especialidad", "ciudad", "tel_personal", "correo"]) if (!corto(d[k], 200)) faltan.push(k);
  if (d.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.correo).trim())) faltan.push("correo");
  if (!Array.isArray(d.servicios) || !d.servicios.length) faltan.push("servicios");
  return faltan;
}

async function tgApi(metodo, cuerpo) {
  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${metodo}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(cuerpo),
  });
  return r.json().catch(() => ({ ok: false }));
}

export function OPTIONS(request) {
  return new Response(null, { status: 204, headers: cors(request) });
}

export async function POST(request) {
  const h = cors(request);
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: "formato" }, 400, h); }
  if (!d || typeof d !== "object") return json({ ok: false, error: "formato" }, 400, h);
  if (corto(d.sitio_web, 10)) return json({ ok: true }, 200, h); // trampa para bots: se descarta en silencio
  const faltan = validar(d);
  if (faltan.length) return json({ ok: false, error: "faltan", campos: faltan }, 400, h);

  const admin = (process.env.TELEGRAM_ADMIN_CHAT_ID || "").trim();
  if (!process.env.TELEGRAM_BOT_TOKEN || !admin) return json({ ok: false, error: "config" }, 500, h);

  const usuarioTg = validarInitData(d.initData, process.env.TELEGRAM_BOT_TOKEN);
  const r = await tgApi("sendMessage", { chat_id: admin, parse_mode: "HTML", text: armarMensaje(d, usuarioTg) });
  if (!r.ok) {
    console.error("solicitud: no se pudo avisar", r.description);
    return json({ ok: false, error: "envio" }, 502, h);
  }
  if (usuarioTg?.id) {
    await tgApi("sendMessage", {
      chat_id: usuarioTg.id,
      text: "¡Gracias! Recibimos tu solicitud. Te escribimos pronto con tu propuesta. 🩺",
    });
  }
  return json({ ok: true }, 200, h);
}
