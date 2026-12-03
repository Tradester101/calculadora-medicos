// Agente de WhatsApp de ServDigiMed: webhook de la Cloud API de Meta.
// GET  -> verificación del webhook (hub.challenge)
// POST -> mensajes entrantes; responde con IA (si hay ANTHROPIC_API_KEY) o con un texto fijo.
import crypto from "node:crypto";

const GRAPH = "https://graph.facebook.com/v23.0";

const SYSTEM = `Eres el asistente virtual de un consultorio médico en Venezuela. Respondes por WhatsApp en español latinoamericano, con tono cálido, claro y breve (máximo 4 frases).
Puedes: informar horarios y servicios en general, ayudar a pedir una cita (pide nombre, motivo y fecha preferida) y responder dudas administrativas.
Reglas: no des diagnósticos ni indiques tratamientos ni dosis. Si el mensaje sugiere una urgencia (dolor de pecho, dificultad para respirar, sangrado, pérdida de conciencia), indica acudir de inmediato a emergencias o llamar al 171. No inventes precios, horarios ni datos que no tengas: di que el consultorio los confirmará. Si piden hablar con una persona, responde que la secretaria les escribirá pronto.`;

const FALLBACK =
  "Hola, soy el asistente del consultorio. Recibí tu mensaje y la secretaria te responderá pronto. Si es una urgencia, acude a emergencias o llama al 171.";

function validSignature(raw, header) {
  const secret = process.env.APP_SECRET;
  if (!secret) return true; // sin secreto configurado no se valida (solo en pruebas)
  if (!header || !header.startsWith("sha256=")) return false;
  const expected = crypto.createHmac("sha256", secret).update(raw).digest("hex");
  const got = header.slice(7);
  return got.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(got), Buffer.from(expected));
}

async function aiReply(text) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return FALLBACK;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "claude-haiku-5-5",
        max_tokens: 300,
        system: SYSTEM,
        messages: [{ role: "user", content: text.slice(0, 1500) }],
      }),
    });
    const j = await r.json();
    const out = j?.content?.find((b) => b.type === "text")?.text?.trim();
    return out || FALLBACK;
  } catch (e) {
    console.error("ai error", e);
    return FALLBACK;
  }
}

async function sendText(phoneNumberId, to, body) {
  const token = process.env.WHATSAPP_TOKEN;
  if (!token) {
    console.log("WHATSAPP_TOKEN no configurado; no se envía respuesta a", to);
    return { skipped: true };
  }
  const r = await fetch(`${GRAPH}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body },
    }),
  });
  const j = await r.json();
  if (!r.ok) console.error("send error", JSON.stringify(j));
  return j;
}

export async function GET(request) {
  const u = new URL(request.url);
  const mode = u.searchParams.get("hub.mode");
  const token = u.searchParams.get("hub.verify_token");
  const challenge = u.searchParams.get("hub.challenge");
  if (mode === "subscribe" && token && token === process.env.VERIFY_TOKEN) {
    return new Response(challenge, { status: 200, headers: { "content-type": "text/plain" } });
  }
  return new Response("Forbidden", { status: 403 });
}

export async function POST(request) {
  const raw = await request.text();
  if (!validSignature(raw, request.headers.get("x-hub-signature-256"))) {
    return new Response("Invalid signature", { status: 401 });
  }
  let body;
  try { body = JSON.parse(raw); } catch { return new Response("Bad request", { status: 400 }); }

  for (const entry of body.entry || []) {
    for (const change of entry.changes || []) {
      const v = change.value || {};
      const phoneNumberId = v.metadata?.phone_number_id;
      for (const m of v.messages || []) {
        if (m.type !== "text") {
          await sendText(phoneNumberId, m.from,
            "Por ahora solo puedo leer mensajes de texto. Escríbeme tu consulta y con gusto te ayudo.");
          continue;
        }
        console.log("mensaje de", m.from, "len", m.text?.body?.length);
        const reply = await aiReply(m.text.body);
        await sendText(phoneNumberId, m.from, reply);
      }
    }
  }
  return new Response("ok", { status: 200 });
}
