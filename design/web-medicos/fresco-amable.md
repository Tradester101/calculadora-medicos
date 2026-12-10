# DESIGN.md · Web médica: Fresco y amable

Especialidad de ejemplo: Pediatría. Estilo: azul vivo y crema. Vista previa: `sitio/img/web-pediatrico.webp`.

## Color
- Oscuro principal (muestreado de la vista previa): `#203B60`
- Fondo claro (muestreado): `#FFF8EF`
- ⚠ POR CONFIRMAR: acento exacto y gris de texto. La plantilla `site.html` no está en este repo; al subirla, reemplaza estos valores por los reales.

## Base común (todas las webs médicas)
- Control por hash: `#doc=<especialidad>&theme=<estilo>`
- Secciones: hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, política en `/privacidad`
- Responsive, revisada a 390 px; `overflow-x:clip`; foco visible; contraste AA
- Fondos de línea por especialidad; imágenes en webp
- No inventar horarios, teléfonos ni direcciones: marcadores visibles
