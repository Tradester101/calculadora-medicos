# DESIGN.md · Web médica: Cálido y cercano

Especialidad de ejemplo: Ginecología. Estilo: verde profundo y crema. Vista previa: `sitio/img/web-gineco.webp`.

## Color
- Oscuro principal (muestreado de la vista previa): `#2E4B38`
- Fondo claro (muestreado): `#F4F7F2`
- ⚠ POR CONFIRMAR: acento exacto y gris de texto. La plantilla `site.html` no está en este repo; al subirla, reemplaza estos valores por los reales.

## Base común (todas las webs médicas)
- Control por hash: `#doc=<especialidad>&theme=<estilo>`
- Secciones: hero, servicios, consultorios con mapa y "Cómo llegar", botón del asistente de WhatsApp, política en `/privacidad`
- Responsive, revisada a 390 px; `overflow-x:clip`; foco visible; contraste AA
- Fondos de línea por especialidad; imágenes en webp
- No inventar horarios, teléfonos ni direcciones: marcadores visibles
