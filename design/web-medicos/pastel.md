# DESIGN.md · Web médica: Pastel

Fuente de verdad: `design/web-medicos/site.html` (tema `#theme=pastel`). Si cambias uno, cambia el otro.

## Color
- Fondo `#FBF6F8` · superficie `#FFFFFF` · tinte `#EFE9FB` · línea `#E7DFF3`
- Texto `#2A2433` · secundario `#6B6275`
- Acento `#7B5FD0` (texto sobre acento `#FFFFFF`) · bloques oscuros `#3B2F63`
- WhatsApp `#128C4A` con texto blanco (AA)

## Tipografía
Títulos Figtree, cuerpo Figtree, 17 px, interlineado 1.65. Títulos `clamp(32px,6vw,54px)`, h2 `clamp(24px,4vw,36px)`.

## Forma
Radio de tarjetas 24px; botones en píldora. Etiqueta en mayúsculas 12 px con borde del color de acento.

## Reglas comunes
- Hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, `/privacidad`.
- Responsive a 390 px, `overflow-x:clip`, foco visible, contraste AA.
- Dato faltante = marcador visible (`.ph`, borde punteado). No inventar horarios, teléfonos ni direcciones.
