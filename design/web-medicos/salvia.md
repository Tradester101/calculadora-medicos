# DESIGN.md · Web médica: Salvia

Fuente de verdad: `design/web-medicos/site.html` (tema `#theme=salvia`). Si cambias uno, cambia el otro.

## Color
- Fondo `#F4F7F2` · superficie `#FFFFFF` · tinte `#E3EDE3` · línea `#D5E0D4`
- Texto `#1F2D25` · secundario `#54665B`
- Acento `#4F7F5C` (texto sobre acento `#FFFFFF`) · bloques oscuros `#2E4B38`
- WhatsApp `#128C4A` con texto blanco (AA)

## Tipografía
Títulos Figtree, cuerpo Noto Sans, 17 px, interlineado 1.65. Títulos `clamp(32px,6vw,54px)`, h2 `clamp(24px,4vw,36px)`.

## Forma
Radio de tarjetas 20px; botones en píldora. Etiqueta en mayúsculas 12 px con borde del color de acento.

## Reglas comunes
- Hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, `/privacidad`.
- Responsive a 390 px, `overflow-x:clip`, foco visible, contraste AA.
- Dato faltante = marcador visible (`.ph`, borde punteado). No inventar horarios, teléfonos ni direcciones.
