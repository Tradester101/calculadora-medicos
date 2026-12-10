# DESIGN.md · PDF para médicos

Propuestas en **A4 horizontal**; tutoriales en **A4 vertical**. Renderizados con Playwright + Chrome.

## Color
- Azul marino `#0B1F3A` · negro `#0A0A0A` · blanco · dorado `#C9A227` / `#E5C96A`
- Fondos de portada: azul marino con detalles dorados. Páginas interiores: blanco, títulos navy, acento dorado.

## Tipografía
Figtree. Títulos 700–800, cuerpo 400–500. Lenguaje simple, sin jerga.

## Contenido y composición
- Capturas reales (móvil 390×844 a escala 2, escritorio 1440×900), recortadas y con direcciones, teléfonos e IDs difuminados.
- Todos los enlaces visibles y clicables.
- Propuesta: portada · qué incluye · por qué dominio propio · ejemplo real del piloto · mockups de la especialidad (escritorio y móvil) · los 6 estilos · fondos e imágenes · qué se necesita y próximos pasos · **extras sugeridos al final**.
- Sin precios en propuestas y catálogo. Los precios solo van en los PDF internos y la calculadora.

## Cuidados
- `base.css` define `.cmp` como grid: las tablas necesitan `display:table`.
- Revisar cada página renderizada: sin desbordes ni espacios vacíos.
- Íconos rotos en capturas de PulseDeck: cambiarlos por SVG en línea.
