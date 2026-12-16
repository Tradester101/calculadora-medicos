# DESIGN.md · Web médica: Grafito

Fuente de verdad: `design/web-medicos/site.html` (tema `#theme=grafito`). Si cambias uno, cambia el otro.

## Color
- Fondo `#F3F1EC` · superficie `#FFFFFF` · tinte `#EAE7DE` · línea `#E2DED3`
- Texto `#1E2126` · secundario `#5C626B`
- Acento `#C9A227` (texto sobre acento `#1B1405`) · bloques oscuros `#2B2F36`
- WhatsApp `#128C4A` con texto blanco (AA)

## Tipografía
Títulos Figtree, cuerpo Figtree, 17 px, interlineado 1.65. Títulos `clamp(32px,6vw,54px)`, h2 `clamp(24px,4vw,36px)`.

## Forma
Radio de tarjetas 14px; botones en píldora. Etiqueta en mayúsculas 12 px con borde del color de acento.

## Reglas comunes
- Hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, `/privacidad`.
- Responsive a 390 px, `overflow-x:clip`, foco visible, contraste AA.
- Dato faltante = marcador visible (`.ph`, borde punteado). No inventar horarios, teléfonos ni direcciones.
