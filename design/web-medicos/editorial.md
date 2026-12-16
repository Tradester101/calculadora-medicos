# DESIGN.md · Web médica: Editorial

Fuente de verdad: `design/web-medicos/site.html` (tema `#theme=editorial`). Si cambias uno, cambia el otro.

## Color
- Fondo `#FFFFFF` · superficie `#FFFFFF` · tinte `#F3F3F3` · línea `#E5E5E5`
- Texto `#0A0A0A` · secundario `#5A5A5A`
- Acento `#7A1F3D` (texto sobre acento `#FFFFFF`) · bloques oscuros `#0A0A0A`
- WhatsApp `#128C4A` con texto blanco (AA)

## Tipografía
Títulos Playfair Display, cuerpo Figtree, 17 px, interlineado 1.65. Títulos `clamp(32px,6vw,54px)`, h2 `clamp(24px,4vw,36px)`.

## Forma
Radio de tarjetas 2px; botones en píldora. Etiqueta en mayúsculas 12 px con borde del color de acento.

## Reglas comunes
- Hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, `/privacidad`.
- Responsive a 390 px, `overflow-x:clip`, foco visible, contraste AA.
- Dato faltante = marcador visible (`.ph`, borde punteado). No inventar horarios, teléfonos ni direcciones.
