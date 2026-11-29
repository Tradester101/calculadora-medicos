# Calculadora de presupuestos · Servicio digital para médicos

Herramienta privada para cotizar el paquete digital para médicos:

- Web con dominio propio
- Agente de WhatsApp con IA
- Dashboard (panel médico)
- Conexión agente ↔ Dashboard
- Redes sociales

## Qué hace
- Arma servicios a la carta o paquetes rápidos.
- Calcula lo siguiente:
  - Precio al médico, mensual y anual.
  - Tu inversión mensual: dominio, número, mensajes de Meta, IA de redes y costos fijos repartidos entre clientes.
  - Tu ganancia y tu margen.
- Pone precio a la instalación como **costo + % de ganancia (mínimo 30%)** o con precios fijos.
- Permite un descuento de instalación para primeros clientes.
- Genera en PDF o PNG un **presupuesto** con las opciones mensual y anual, y una **lista de precios** de una hoja.

## Archivos
| Archivo | Uso |
|---|---|
| `index.html` | La calculadora completa, en un solo archivo, sin build |
| `documentos.html` | Página con todos los PDF: descargar, ver o compartir por WhatsApp (envía el archivo) |
| `pdf/` | Lista de precios, propuestas (web, Dashboard, agente↔Dashboard), tutorial Etapa 1 y presupuesto de ejemplo |
| `analisis-mercado.md` | Notas del análisis de mercado para ajustar precios |
| `vercel.json` | Configuración del despliegue (noindex) |

## Dónde se guardan tus precios
Los ajustes que cambias en la página se guardan **solo en tu navegador** (localStorage) y no se suben al repo.

Para cambiar los valores de ejemplo para todos, edita el objeto `DEF` en `index.html`:
- `p`: precios y costos por módulo
- `hrs`: horas de instalación
- `rate`: valor de tu hora
- `fijos`: costos fijos
- `met`: métodos de pago
- `per`: periodos y descuentos

> Si el repo o la URL son públicos, cualquiera puede ver los valores de `DEF`. Mantén el repo privado.

## Fuentes de costos de ejemplo (verificar antes de usar)
- WhatsApp Cloud API, tarifas por mensaje para «Resto de Latinoamérica» (oct. 2026): utilidad ≈ $0,013 y marketing ≈ $0,085. Las respuestas dentro de la ventana de 24 h no pagan plantilla.
- Vercel Pro: $20/mes por miembro (el plan Hobby no permite uso comercial).
- Números de WhatsApp: los venden proveedores como Twilio o Zernio (desde ~$3/mes). Meta solo da números +1 555 para pruebas.
