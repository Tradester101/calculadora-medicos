# ServDigiMed

**Servicios digitales para médicos:** web con dominio propio, asistente de WhatsApp con IA, panel médico y presencia en redes. Este repositorio reúne las tres piezas que usamos para ofrecer, cotizar y administrar el servicio.

## Enlaces

| Pieza | Para quién | Enlace | Acceso |
|---|---|---|---|
| **Sitio de clientes** | Médicos interesados | https://servdigimed.morpheus-md.com | Público |
| **Panel interno** | Nosotros: clientes, agenda, tareas y avisos | https://panel.morpheus-md.com | Privado (login de Vercel) |
| **Calculadora de presupuestos** | Nosotros: cotizar y armar PDF | https://calc.morpheus-md.com | Privada (no indexada) |
| **Canal de Telegram** | Difusión de servicios | https://t.me/servdigimed | Público |
| **Correo** | Contacto profesional | servdigimed@morpheus-md.com | Zoho Mail |

La calculadora también vive dentro del panel (`panel.morpheus-md.com/calc`).

## Qué hacemos

Ofrecemos a médicos un paquete digital por módulos:

1. **Página web médica** con dominio propio, hecha a la identidad de la especialidad.
2. **Asistente de WhatsApp con IA** (Meta Cloud API): agenda citas, responde preguntas frecuentes, envía recordatorios y deriva al consultorio cuando hace falta.
3. **Panel médico** (basado en PulseDeck), instalable como app, conectado al asistente.
4. **Conexión asistente ↔ panel**, para que las citas y los avisos aparezcan en el panel.
5. **Secretaria + avisos** (en estudio): usuario de secretaria y bandeja de avisos al médico.
6. **Historias médicas digitales:** historia de cada paciente, informes médicos, reposos y récipes en la web o app del médico. Solo en el sitio de clientes por ahora; el panel y la calculadora todavía no lo listan.
7. **Redes** (extra opcional): contenido y manejo de redes. Por ahora, canal de Telegram.

## Cómo encajan las piezas

```mermaid
flowchart LR
  A[Sitio de clientes<br/>servdigimed.morpheus-md.com] -->|el médico elige estilo y servicios| B[Contacto<br/>WhatsApp / Telegram]
  B --> C[Calculadora<br/>cotización y PDF]
  C --> D[Panel interno<br/>cliente, agenda, tareas]
  D --> E[Entrega:<br/>web, asistente, panel]
  T[Canal de Telegram<br/>vía Zapier + bot] -.-> A
```

## Estructura del repositorio

| Ruta | Qué es |
|---|---|
| `sitio/` | Sitio de clientes. Servicios, ejemplos de estilos web y de panel, paletas, PDF, preguntas frecuentes y contacto. Sin precios. |
| `panel/` | Panel interno. App web instalable (PWA) con vista clara y oscura según el sistema. |
| `panel/calc/` | Copia de la calculadora dentro del panel. |
| `index.html` | Calculadora de presupuestos (un solo archivo, sin build). |
| `documentos.html` | Página con todos los PDF: descargar, ver o compartir por WhatsApp. |
| `pdf/` | Lista de precios interna, presupuesto de ejemplo, propuestas (web, panel, asistente + panel), catálogo y tutorial de la Etapa 1. |
| `analisis-mercado.md` | Análisis de mercado usado para ajustar precios. |
| `vercel.json` | Configuración de la calculadora (noindex). |

## Sitio de clientes (`sitio/`)

Página estática en HTML, CSS y JavaScript, sin dependencias. Incluye:

- Descripción de los servicios, con imágenes de ejemplo.
- Selector **"Elige tu estilo"**: 6 estilos de web, 3 de panel, 8 paletas y los servicios que le interesan. El resumen se envía por WhatsApp o se copia.
- Catálogo y propuestas en PDF **sin precios**.
- Botones de contacto. Se activan al completar el bloque `CONFIG` al final de `index.html`:

```js
var CONFIG={
  whatsapp:"",            // número con código de país, solo dígitos. Ej: "584121234567"
  telegram:"servdigimed"  // canal sin @
};
```

## Panel interno (`panel/`)

Aplicación en JavaScript puro, estilo **Spatial UI** (vidrio, profundidad y movimiento sutil), en negro, plata y dorado.

- **Inicio:** clientes activos, ingreso mensual, tareas de hoy y próximos días.
- **Clientes:** cada cliente es un proyecto con servicios, avance, pago acordado, dominio y notas.
- **Agenda:** calendario con reuniones, entregas y cobros.
- **Tareas:** con fecha, hora, prioridad y repetición (diaria, semanal, mensual).
- **Avisos:** atrasos, cobros y reuniones. Notificaciones del navegador con el panel abierto.
- **Calculadora:** integrada en el panel.
- **Ajustes:** tema (sistema, claro u oscuro), anticipación de recordatorios y respaldo en JSON.

**Datos:** se guardan en el navegador de cada dispositivo (`localStorage`, clave `sdm-panel-v1`). Para pasarlos a otro equipo se usa Exportar e Importar. Las notificaciones con la app cerrada requieren un servidor (propuesta: Supabase).

## Calculadora de presupuestos (`index.html`)

- Arma servicios a la carta o paquetes rápidos.
- Calcula el precio al médico (mensual y anual), la inversión mensual (dominio, número, mensajes de Meta, IA de redes y costos fijos repartidos), la ganancia y el margen.
- Fija el precio de instalación como costo + % de ganancia (mínimo 30%) o con precios fijos, y permite un descuento a primeros clientes.
- Genera en PDF o PNG un **presupuesto** con opciones mensual y anual, y una **lista de precios** de una hoja.

Los ajustes se guardan solo en tu navegador (`localStorage`). Para cambiar los valores base, edita el objeto `DEF` en `index.html` (`p`, `hrs`, `rate`, `fijos`, `met`, `per`).

## Canal de Telegram

El canal público `t.me/servdigimed` se alimenta con el bot **@ServDigiMedBot**, conectado a **Zapier** (acciones: enviar mensaje, foto y encuesta). El token del bot vive solo en Zapier; nunca va en el repositorio ni en el chat.

## Despliegue

Cada pieza es un proyecto de Vercel distinto, creado desde este mismo repositorio con una carpeta raíz propia:

| Proyecto de Vercel | Carpeta raíz | Dominio |
|---|---|---|
| `servdigimed-sitio` | `sitio` | `servdigimed.morpheus-md.com` |
| `servdigimed-panel` | `panel` | `panel.morpheus-md.com` |
| `calculadora-medicos` | `/` (raíz) | `calc.morpheus-md.com` (alterno: `calculadora-medicos-pearl.vercel.app`) |

- Los proyectos no están conectados a Git: cada actualización se publica con un nuevo despliegue apuntando al último commit.
- El DNS de `morpheus-md.com` está en Cloudflare, con registros CNAME en modo "solo DNS".

## Reglas del proyecto

- **Sin precios en lo que ve el médico:** sitio, catálogo y propuestas no los muestran. Los precios viven solo en la calculadora y en los PDF internos.
- **Datos personales:** sin teléfonos, direcciones ni documentos en capturas o ejemplos.
- **Secretos:** claves, tokens y códigos nunca se guardan en el repositorio.
- **Dominio propio** recomendado para cada médico.

## Pendiente

- [ ] Completar `whatsapp` en el sitio de clientes.
- [ ] Publicar los primeros 5 posts del canal de Telegram.
- [ ] Revisión de Meta de la cuenta de WhatsApp Business y puesta en marcha del asistente de prueba.
- [ ] Decidir si se agrega el módulo **Secretaria + avisos** a la calculadora, al catálogo y a los PDF.
- [ ] Sincronizar el panel entre dispositivos y enviar avisos con la app cerrada (Supabase).
- [ ] Validar precios con 3 a 5 médicos y definir la promoción para clientes fundadores.
