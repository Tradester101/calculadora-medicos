# DESIGN.md · Web médica: Clásico elegante

Especialidad de ejemplo: Cardiología. Estilo: marfil, azul marino y dorado. Vista previa: `sitio/img/web-cardio.webp`.

## Color
- Oscuro principal (muestreado de la vista previa): `#0A1E39`
- Fondo claro (muestreado): `#F8F7F3`
- ⚠ POR CONFIRMAR: acento exacto y gris de texto. La plantilla `site.html` no está en este repo; al subirla, reemplaza estos valores por los reales.

## Base común (todas las webs médicas)
- Control por hash: `#doc=<especialidad>&theme=<estilo>`
- Secciones: hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, política en `/privacidad`
- Responsive, revisada a 390 px; `overflow-x:clip`; foco visible; contraste AA
- Fondos de línea por especialidad; imágenes en webp
- No inventar horarios, teléfonos ni direcciones: marcadores visibles
