# DESIGN.md · Web médica: Clínico

Fuente de verdad: `design/web-medicos/site.html` (tema `#theme=clinico`). Si cambias uno, cambia el otro.

## Color
- Fondo `#F5FAFA` · superficie `#FFFFFF` · tinte `#E6F4F3` · línea `#D6E7E6`
- Texto `#0B2530` · secundario `#3C5560`
- Acento `#0E7C86` (texto sobre acento `#FFFFFF`) · bloques oscuros `#0B3B4A`
- WhatsApp `#128C4A` con texto blanco (AA)

## Tipografía
Títulos Figtree, cuerpo Noto Sans, 17 px, interlineado 1.65. Títulos `clamp(32px,6vw,54px)`, h2 `clamp(24px,4vw,36px)`.

## Forma
Radio de tarjetas 20px; botones en píldora. Etiqueta en mayúsculas 12 px con borde del color de acento.

## Reglas comunes
- Hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, `/privacidad`.
- Responsive a 390 px, `overflow-x:clip`, foco visible, contraste AA.
- Dato faltante = marcador visible (`.ph`, borde punteado). No inventar horarios, teléfonos ni direcciones.
