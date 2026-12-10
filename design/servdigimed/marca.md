# DESIGN.md · Marca ServDigiMed

## Identidad
Servicio digital para médicos. Tono serio, claro y cercano. Español latino, frases simples.
Avatar: círculo con pulso cardíaco y las letras SDM, con margen para que no se corte al recortar en círculo.

## Color de marca (definido en las instrucciones del proyecto)
- Azul noche `#0B1220` · fondo de marca y avatar
- Dorado `#D4A94A` · acento · claro `#F6DC9A`
- ⚠ POR CONFIRMAR: estos valores no aparecen aún en el código del repo.

## Sitio de clientes (`sitio/index.html`, valores reales)
- Navy `#0B1F3A`, navy 2 `#13305A`, dorado `#C9A227`, dorado claro `#E5C96A`
- Texto `#0A0A0A`, secundario `#5A6578`, fondo `#FAF8F3`, tarjeta `#FFFFFF`, línea `#E6E2D8`
- Etiqueta/kicker dorado oscuro `#9A7B12`; texto sobre navy `#C5D0E2`
- Fuente: Figtree 400–800. Títulos 800, `clamp(34px,6vw,56px)`; h2 `clamp(26px,4vw,38px)`; cuerpo 15–18 px, interlineado 1.55
- Radios: tarjetas 18 px, botones y píldoras 999 px, íconos 12 px
- Botón: píldora, Figtree 700 15 px, padding 13×22. Sin precios.
- Etiqueta: mayúsculas, 12 px, espaciado .12em, borde dorado translúcido
- Números de paso: círculo navy con texto dorado claro (30 px)

## Panel interno (`panel/style.css`, "Spatial UI")
- Claro: fondo degradado `#EEF0F3→#DADFE7`, texto `#0B0B0D`, secundario `#5B616B`
- Oscuro: `#050506→#0E0F12`, texto `#F2F3F5`, secundario `#9BA1AB`; sigue el tema del sistema
- Dorado: claro `#A9801A`/`#C9A227`, oscuro `#E5C96A`/`#D9B445`; texto sobre dorado `#1B1405`
- Alerta: `#C8434D` (claro), `#F0727C` (oscuro)
- Vidrio: fondo blanco translúcido (.58 claro, .055 oscuro), `backdrop-filter: blur(26px) saturate(1.5)`, radio 26 px
- Fondo con 3 orbes difuminados (blur 70 px) que se mueven despacio; la inclinación 3D de las tarjetas es leve
- Dock de navegación: lateral en escritorio, flotante abajo en móvil (≤820 px); ítem activo con degradado dorado
- Fuente: Inter / SF Pro / sistema

## Reglas
- Contraste AA mínimo. Foco visible (anillo dorado 2 px).
- Revisar siempre a 390 px y 1440 px, claro y oscuro, sin scroll horizontal.
- No usar Instagram como identidad ni como sitio web.

## No hacer
- Mezclar el dorado de marca con colores de otra marca.
- Poner precios en sitio, catálogo o propuestas.
