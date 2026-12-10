# DESIGN.md · Web médica: Prestige

Fuente de verdad: `design/web-medicos/site.html` (tema `#theme=prestige`). Si cambias uno, cambia el otro.

## Color
- Fondo `#0A1426` · superficie `#101E36` · tinte `#16284A` · línea `#1F3050`
- Texto `#F4F1E8` · secundario `#A9B3C4`
- Acento `#E5C96A` (texto sobre acento `#0A0A0A`) · bloques oscuros `#060D1A`
- WhatsApp `#128C4A` con texto blanco (AA)

## Tipografía
Títulos Playfair Display, cuerpo Figtree, 17 px, interlineado 1.65. Títulos `clamp(32px,6vw,54px)`, h2 `clamp(24px,4vw,36px)`.

## Forma
Radio de tarjetas 10px; botones en píldora. Etiqueta en mayúsculas 12 px con borde del color de acento.

## Reglas comunes
- Hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, `/privacidad`.
- Responsive a 390 px, `overflow-x:clip`, foco visible, contraste AA.
- Dato faltante = marcador visible (`.ph`, borde punteado). No inventar horarios, teléfonos ni direcciones.
