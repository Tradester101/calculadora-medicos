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
