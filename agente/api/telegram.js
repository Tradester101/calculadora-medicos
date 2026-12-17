// Bot de Telegram @ServDigiMedBot: bienvenida, comandos y respuestas por palabra clave.
//
// Variables de entorno (en Vercel, nunca en el repo ni en el chat):
//   TELEGRAM_BOT_TOKEN        token del bot (lo pone el dueño en Vercel)
//   TELEGRAM_WEBHOOK_SECRET   secreto que Telegram manda en cada llamada (cabecera) y clave de /api/telegram?setup=
//   TELEGRAM_ADMIN_CHAT_ID    opcional: chat del equipo que recibe los mensajes y puede responderlos
//
// GET  /api/telegram?setup=SECRETO[&force=1] -> registra este webhook en Telegram (si ya hay otro, avisa y no lo pisa sin force=1)
// POST /api/telegram                           -> actualizaciones de Telegram
import { responder, R, MENU, DATOS_BOTON } from "../lib/respuestas.js";

const api = (metodo, cuerpo) =>
  fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${metodo}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(cuerpo || {}),
  }).then((r) => r.json()).catch((e) => ({ ok: false, description: String(e) }));

const escapar = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const admin = () => (process.env.TELEGRAM_ADMIN_CHAT_ID || "").trim();

async function enviar(chatId, { text, botones }) {
  const r = await api("sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    ...(botones && botones.length ? { reply_markup: { inline_keyboard: botones } } : {}),
  });
  if (!r.ok) console.error("sendMessage", r.description);
  return r;
}

async function avisarEquipo(msg) {
  const id = admin();
  if (!id) return;
  const de = msg.from || {};
  const nombre = [de.first_name, de.last_name].filter(Boolean).join(" ") || "Sin nombre";
  const usuario = de.username ? ` (@${escapar(de.username)})` : "";
  await api("sendMessage", {
    chat_id: id,
    parse_mode: "HTML",
    text:
      `📩 <b>${escapar(nombre)}</b>${usuario} escribió al bot:\n\n${escapar(msg.text).slice(0, 3500)}\n\n` +
      `<i>Responde a este mensaje para contestarle.</i> #u${msg.chat.id}`,
  });
}

async function manejarMensaje(msg) {
  const chatId = msg.chat?.id;
  if (!chatId || msg.chat.type !== "private") return;

  // Respuesta del equipo a un mensaje reenviado: se la mandamos a la persona.
  if (admin() && String(chatId) === admin() && msg.reply_to_message) {
    const m = /#u(-?\d+)/.exec(msg.reply_to_message.text || "");
    if (m && msg.text) {
      const r = await api("sendMessage", { chat_id: m[1], text: msg.text });
      await api("sendMessage", { chat_id: chatId, text: r.ok ? "Enviado ✓" : `No se pudo enviar: ${r.description}` });
      return;
    }
  }

  if (!msg.text) {
    await enviar(chatId, { text: "Por ahora solo leo mensajes de texto. Escríbeme lo que buscas y con gusto te ayudo.", botones: MENU });
    return;
  }

  const conEquipo = Boolean(admin());
  const res = responder(msg.text, { conEquipo });
  await enviar(chatId, res);
  const esComando = msg.text.trim().startsWith("/");
  if (conEquipo && !esComando && String(chatId) !== admin()) await avisarEquipo(msg);
}

async function manejarBoton(cb) {
  await api("answerCallbackQuery", { callback_query_id: cb.id });
  const chatId = cb.message?.chat?.id;
  if (!chatId || !DATOS_BOTON.has(cb.data)) return;
  const res = cb.data === "menu" ? responder("/start") : responder(`/${cb.data}`, { conEquipo: Boolean(admin()) });
  await enviar(chatId, res);
}

export async function POST(request) {
  const secreto = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!secreto || request.headers.get("x-telegram-bot-api-secret-token") !== secreto) {
    return new Response("Forbidden", { status: 403 });
  }
  if (!process.env.TELEGRAM_BOT_TOKEN) return new Response("ok", { status: 200 });
  let upd;
  try { upd = await request.json(); } catch { return new Response("ok", { status: 200 }); }
  try {
    if (upd.message) await manejarMensaje(upd.message);
    else if (upd.callback_query) await manejarBoton(upd.callback_query);
  } catch (e) {
    console.error("telegram error", e);
  }
  return new Response("ok", { status: 200 }); // siempre 200 para que Telegram no reintente en bucle
}

export async function GET(request) {
  const u = new URL(request.url);
  const secreto = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!secreto || u.searchParams.get("setup") !== secreto) return new Response("Forbidden", { status: 403 });
  if (!process.env.TELEGRAM_BOT_TOKEN) return Response.json({ ok: false, falta: "TELEGRAM_BOT_TOKEN" });

  const destino = `${u.origin}/api/telegram`;
  const info = await api("getWebhookInfo");
  const actual = info?.result?.url || "";
  const yo = await api("getMe");
  if (actual && actual !== destino && u.searchParams.get("force") !== "1") {
    return Response.json({ ok: false, bot: yo?.result?.username, aviso: "El bot ya tiene otro webhook; no lo cambié.", webhook_actual: actual });
  }
  const r = await api("setWebhook", {
    url: destino,
    secret_token: secreto,
    allowed_updates: ["message", "callback_query"],
    drop_pending_updates: true,
  });
  return Response.json({ ok: r.ok, bot: yo?.result?.username, webhook: destino, webhook_anterior: actual || null, detalle: r.description });
}
