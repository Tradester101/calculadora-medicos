# DESIGN.md · Web médica: Limpio con foto (caso real, Dr. Martínez)

Especialidad: Anestesiología. Estilo: verde menta y blanco, con foto del médico. Código real en `Tradester101/consultorio-dr-martinez` (`index.html`). Vista previa: `sitio/img/web-anestesia.webp`.

## Color (valores reales)
- Texto `#0B2530`, secundario `#3C5560`, terciario `#5F7680`
- Fondo `#F5FAFA`, superficie `#FFFFFF`, tinte `#E6F4F3`, línea `#D6E7E6`
- Bloques oscuros `#0B3B4A` y `#0E4D5F`
- Primario teal `#0E7C86` (hover `#0A6870`), acento sobre oscuro menta `#5EEAD4`
- WhatsApp `#128C4A` (hover `#0E7340`), ambos AA con blanco
- `theme-color` `#0B3B4A`

## Tipografía
Títulos Figtree (400–800), `letter-spacing:-.015em`, `text-wrap:balance`, interlineado 1.15. Cuerpo Noto Sans 17 px, interlineado 1.65.

## Forma
Radios 28 / 20 / 14 px. Sombra `0 1px 2px rgba(11,37,48,.04), 0 12px 32px -12px rgba(11,37,48,.14)`. Easing `cubic-bezier(.22,1,.36,1)`.

## Reglas
- `prefers-reduced-motion` desactiva animaciones y scroll suave.
- `html,body{overflow-x:clip}`.
- Datos de contacto reales solo del médico; sin inventar.
