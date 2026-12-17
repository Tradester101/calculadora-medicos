# Agente WhatsApp (webhook)

Función serverless de Vercel (`api/webhook.js`) que recibe los eventos de la Cloud API de Meta.

Variables de entorno (se configuran en Vercel, nunca en el repo):

| Variable | Uso |
|---|---|
| `VERIFY_TOKEN` | Token que Meta usa para verificar el webhook |
| `WHATSAPP_TOKEN` | Token de acceso para enviar respuestas (temporal 24 h con el número de prueba) |
| `APP_SECRET` | Secreto de la app; si existe, se valida la firma `X-Hub-Signature-256` |
| `ANTHROPIC_API_KEY` | Opcional: respuestas con IA. Sin ella responde un texto fijo |
| `AI_MODEL` | Opcional: modelo (por defecto `claude-haiku-5-5`) |

Sin memoria de conversación todavía (cada mensaje se responde solo).

## Bot de Telegram @ServDigiMedBot (`api/telegram.js`)

Bienvenida (`/start`, también `/start ESTUDIO` desde Instagram), 13 comandos y respuestas por palabra clave. Los textos están en `lib/respuestas.js` (sin precios; el asistente de WhatsApp solo como "próximamente").

| Variable | Uso |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Token del bot. Lo pone el dueño en Vercel; nunca en el repo ni en el chat |
| `TELEGRAM_WEBHOOK_SECRET` | Secreto que Telegram envía en cada llamada; también protege `?setup=` |
| `TELEGRAM_ADMIN_CHAT_ID` | Opcional: chat que recibe los mensajes escritos al bot y puede responderlos (respondiendo al aviso) |

Activar: con las variables puestas y desplegado, abrir `/api/telegram?setup=<TELEGRAM_WEBHOOK_SECRET>`. Si el bot ya tiene otro webhook (por ejemplo de Zapier), avisa y no lo cambia salvo con `&force=1`. Las acciones de Zapier (enviar mensaje o foto al canal) siguen funcionando.

Menú para BotFather (`/setcommands`):

```
start - Bienvenida y menú
servicios - Ver los servicios para médicos
web - Página web con dominio propio
panel - Panel médico
historias - Historias médicas digitales
cotizar - Arma tu paquete en la web
fundadores - Oferta de clientes fundadores
como_funciona - Cómo trabajamos, paso a paso
ejemplos - Ver ejemplos de webs
propuestas - PDF de cada servicio
privacidad - Datos de tus pacientes
preguntas - Preguntas frecuentes
solicitud - Enviar mi solicitud
contacto - Hablar con nosotros
```

## Formulario de solicitud (`api/solicitud.js` + `sitio/solicitud.html`)

La página `servdigimed.morpheus-md.com/solicitud.html` se abre desde la web y, dentro de Telegram, como mini app desde el botón «Enviar mi solicitud» del bot. Envía los datos a `/api/solicitud`, que manda la solicitud completa al chat de `TELEGRAM_ADMIN_CHAT_ID`. Si vino del bot (initData válido), le confirma a la persona en su chat y el aviso trae `#u<id>` para responderle. Campo trampa `sitio_web` contra spam; CORS solo para el dominio del sitio y sus vistas previas.
