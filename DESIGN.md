---
name: Nautic Campus
description: Campus virtual de producción musical de Nautic Boy Academy — una app de sistema, no una web.
colors:
  coral-firma: "#ff6213"
  coral-hover: "#ff8a4c"
  coral-soft: "#fdba74"
  graphite-nocturno: "#08090c"
  window: "#101116"
  surface: "#15161c"
  surface-elevated: "#1d1f26"
  surface-input: "#0e0f14"
  text-primary: "#f5f5f7"
  text-secondary: "#a8a8b3"
  text-tertiary: "#8e8e99"
  hairline: "rgba(255, 255, 255, 0.10)"
  hairline-strong: "rgba(255, 255, 255, 0.18)"
  material: "rgba(26, 28, 35, 0.72)"
  material-strong: "rgba(18, 20, 26, 0.86)"
  destructive: "#ff6b6b"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Segoe UI Variable Display, system-ui, sans-serif"
    fontWeight: 600
    letterSpacing: "-0.03em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Segoe UI Variable Text, system-ui, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, sans-serif"
    fontWeight: 600
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontWeight: 500
rounded:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "18px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  "2xl": "32px"
components:
  button-primary:
    backgroundColor: "{colors.coral-firma}"
    textColor: "{colors.graphite-nocturno}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.coral-hover}"
    textColor: "{colors.graphite-nocturno}"
  button-secondary:
    backgroundColor: "rgba(255, 255, 255, 0.08)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: "36px"
  input:
    backgroundColor: "{colors.surface-input}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "6px 12px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
  dock-item:
    backgroundColor: "transparent"
    textColor: "{colors.text-tertiary}"
    rounded: "{rounded.md}"
    height: "40px"
  badge:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
---

# Design System: Nautic Campus

## Overview

**Creative North Star: "Nautic Studio Precision"**

Nautic Campus se comporta como una aplicación del sistema, no como un sitio. La escena es concreta: un productor en su estudio, con el DAW abierto, poca luz ambiente y el campus en una ventana al lado. Ese contexto decide el material: grafito casi neutro con un sesgo azul mínimo, superficies sólidas apiladas, separadores de un píxel y una sola fuente de color propio, el coral de la marca.

La interfaz toma de macOS lo que es comportamiento y no decorado: la jerarquía tipográfica de SF Pro, los controles de 36 px con radios de 8–10 px, los materiales translúcidos que solo existen en lo que flota, la toolbar que agrupa marca y ruta, y el dock inferior como destino. No imita el escritorio: no hay botones de semáforo falsos, ni ventanas arrastrables, ni sonidos. Nada en la pantalla finge ser algo que no es.

La densidad es operativa y silenciosa. El contenido del alumno —portada, título, formato, tamaño y acción— manda; el fondo solo separa capas. El coral aparece poco y siempre con un trabajo: foco, acción primaria, destino activo. Cuando todo es importante, nada lo es.

**Key Characteristics:**
- Tema oscuro único de grafito; el acento es un solo coral de marca.
- Cuatro capas de superficie sólida; el cristal es privilegio de toolbar, dock, menús y hojas.
- SF Pro del sistema para interfaz y display; JetBrains Mono solo para datos.
- Sombras de oclusión con highlight interior, nunca halos de color.
- Movimiento de 120–220 ms como respuesta, jamás como espectáculo.

## Colors

Dos familias y una excepción semántica: grafito frío para todo, coral para la marca, y colores de estado que nunca se vuelven marca.

### Primary

- **Coral Firma** (#ff6213): acento único. Acción primaria, foco, destino activo del dock, iconos de énfasis y la palabra "Campus" del logotipo.
- **Coral Hover** (#ff8a4c): estado hover del botón primario y del enlace activo. No se usa como fondo de superficies grandes.
- **Coral Soft** (#fdba74): coral legible sobre grafito cuando el tono puro no alcanza contraste; adornos de marca y datos destacados.

### Neutral

- **Graphite Nocturno** (#08090c): escritorio detrás de la ventana y texto sobre coral.
- **Window** (#101116): la ventana de la aplicación; el borde entre escritorio y app.
- **Surface** (#15161c): capa 1 — tarjetas, paneles, filas.
- **Surface Elevated** (#1d1f26): capa 2 — popovers, elementos elevados.
- **Surface Input** (#0e0f14): capa 3 — campos hundidos.
- **Text Primary** (#f5f5f7), **Text Secondary** (#a8a8b3) y **Text Tertiary** (#8e8e99): jerarquía de texto; secundario sostiene 4.5:1 sobre Surface.
- **Hairline** (rgba(255,255,255,0.10)) y **Hairline Strong** (rgba(255,255,255,0.18)): bordes y separadores de todas las superficies.

### Materials

- **Material** (rgba(26,28,35,0.72)) con `saturate(180%) blur(24px)`: toolbar, dock, menús, popovers, hojas.
- **Material Strong** (rgba(18,20,26,0.86)): paleta de comandos y paneles que necesitan más cuerpo.
- **Destructive Red** (#ff6b6b): errores, suspensión de cuentas y acciones de riesgo.

### Named Rules

**The One Coral Rule.** El coral es firma, no categoría: una acción primaria por contexto y menos del 10 % de la superficie visible. Si dos elementos compiten por coral, uno deja de serlo.

**The Dark On Coral Rule.** Sobre coral, el texto es Graphite Nocturno (#08090c), nunca blanco. El blanco sobre coral es un fallo de contraste, no una variante.

**The Light-Only Materials Rule.** Un elemento translúcido solo existe si flota sobre otro contenido. Una tarjeta de material, un formulario o una fila de tabla son sólidos: aplicar `backdrop-filter` a contenido es un error de sistema, no una elección.

**The Hairline Before Shadow Rule.** Primero se separa con un hairline; la sombra aparece solo cuando la superficie realmente se eleva o gana foco.

**The No Second Accent Rule.** Éxito, aviso y error tienen color propio, pero ninguno se convierte en color de marca ni en decoración. No entra un segundo acento, ni degradados púrpura/cian.

## Typography

**Display Font:** SF Pro Display del sistema (`-apple-system`, `BlinkMacSystemFont`), con fallback a Segoe UI Variable Display y a la sans del sistema.
**Body Font:** SF Pro Text del sistema, misma cascada.
**Label/Mono Font:** JetBrains Mono para datos y atajos.

**Character:** la voz tipográfica es la del sistema operativo que el alumno ya habita: neutra, precisa y sin firma propia. El carácter no viene de una fuente exótica sino de la escala, el tracking cerrado y la disciplina de pesos.

### Hierarchy

- **Display** (600, 32–40 px, tracking -0.03em): el título de la superficie, una vez por pantalla.
- **Headline** (600, 24–28 px): encabezados de sección y cifras de inspector.
- **Title** (600, 15–17 px): títulos de tarjeta, filas y grupos de menú.
- **Body** (400, 13–15 px): interfaz y lectura; 65–75 ch en textos largos.
- **Label** (600, 11–13 px, mayúsculas con tracking 0.08–0.12em solo en metadatos): botones, estados y encabezados de datos.
- **Mono** (400–500, 10–11 px): versiones, tamaños, correos, rutas y atajos.

### Named Rules

**The Fixed Role Rule.** Un titular nunca se compone en JetBrains Mono y un dato nunca se compone en la display. Si es jerarquía, va en SF Pro Display; si es medición, va en mono.

**The Metadata Floor Rule.** Por debajo de 12 px solo se permite mono de metadatos (10–11 px). La jerarquía se construye con tamaño, peso y color, no bajando la interfaz a 9 px.

**The Single Tracking Rule.** El tracking del sistema es uno: -0.03em para display, 0 para texto corrido. No hay variantes editoriales.

## Layout

La aplicación vive dentro de una ventana: un contenedor centrado de hasta 1680 px sobre el escritorio de grafito, con bordes hairline en escritorio y a sangre en móvil. La toolbar superior mide 48 px y agrupa marca, ruta y buscador; en móvil se comprime a 44 px con marca, búsqueda y cuenta.

La navegación principal es un dock flotante inferior, centrado, con cinco destinos; en móvil se reduce a iconos sin etiqueta para no desbordar, y las etiquetas aparecen desde 640 px. El contenido reserva 112–128 px inferiores para que el dock nunca tape la última fila.

Ritmo espacial en múltiplos de 4: 4 / 8 / 12 / 16 / 24 / 32 px. Grillas fluidas de 1 columna en móvil, 2 en tablet y 3 en escritorio; los datos de inspector se presentan como una franja continua dividida por hairlines, no como tarjetas independientes. La administración usa tablas densas que colapsan a filas apiladas en móvil.

## Elevation & Depth

Sistema **plano con luz**: la profundidad se construye apilando superficies y separándolas con hairlines; la sombra aparece como oclusión y la elevation se apoya en un highlight interior de 1 px. No hay sombras de color, ni halos, ni glow.

### Shadow Vocabulary

- **Lift** (`0 1px 2px rgba(0,0,0,0.5), 0 8px 24px -14px rgba(0,0,0,0.9)`): reposo de tarjetas y controles elevados.
- **Pop** (`0 2px 4px rgba(0,0,0,0.45), 0 18px 48px -18px rgba(0,0,0,0.95)`): hover de tarjeta, menús y dock.
- **Hero** (`0 32px 96px -32px rgba(0,0,0,0.9)`): el bloque de apertura de una superficie.
- **Window** (`0 0 0 1px rgba(255,255,255,0.06), 0 40px 120px -40px rgba(0,0,0,0.95)`): la ventana de la aplicación.
- **Highlight** (`inset 0 1px 0 rgba(255,255,255,0.06)`): el filo de luz de toda superficie elevada.

### Named Rules

**The Occupied Shadow Rule.** Toda sombra lleva offset vertical y apertura. Una sombra sin desplazamiento o un halo de color es decoración: se elimina.

**The Hover Lift Rule.** El hover mueve como máximo 1 px y cambia borde y sombra. No hay tarjetas que escalan ni rebotes.

## Shapes

Esquinas pequeñas y coherentes con el control: 6 px en segmentos y controles internos, 8 px en botones secundarios y campos compactos, 10 px en botones e inputs, 14 px en tarjetas, 18 px en la superficie de apertura, paleta y hojas.

Los bordes son siempre de 1 px; no existe el borde lateral de acento ni el marco grueso. Las formas circulares se reservan a avatares, badges y al indicador de destino del dock. La silueta recurrente es la tarjeta rectangular de esquina suave con portada a sangre y pie de metadatos.

## Components

### Buttons

- **Shape:** 36 px de alto, radio 10 px, texto 13 px semibold; 32 px en `sm`, 40 px en `lg`.
- **Primary:** fondo Coral Firma, texto Graphite Nocturno, highlight interior; hover Coral Hover.
- **Hover / Focus:** transición de 150 ms en color y sombra; foco con anillo de 3 px al 50 % de coral más borde coral; `active` desplaza 1 px.
- **Secondary:** fondo blanco al 8 %, borde blanco al 10 %, texto primario.
- **Outline:** transparente con hairline; hover al 6 % de blanco.
- **Ghost:** sin fondo en reposo; el fondo aparece solo en hover.
- **Destructive:** fondo rojo al 15 % con texto destructivo; nunca coral.

### Inputs / Fields

- **Style:** 36 px de alto, radio 10 px, fondo Surface Input, borde blanco al 10 %, texto 13 px.
- **Focus:** borde coral y anillo de 3 px al 25–30 %; sin glow.
- **Error / Disabled:** borde destructivo con anillo al 20 %; deshabilitado al 50 % de opacidad.

### Cards / Containers

- **Corner Style:** 14 px.
- **Background:** Surface sólido; Surface Elevated solo para lo que se eleva de verdad.
- **Shadow Strategy:** highlight interior + Lift en reposo; Pop en hover.
- **Border:** hairline de 1 px, Hairline Strong en hover.
- **Internal Padding:** 16–24 px; portada a sangre, pie con hairlines.

### Navigation

- **Toolbar:** 48 px, material translúcido, borde inferior hairline, marca con marca coral de 24 px, ruta en texto secundario y buscador de 32 px con atajo ⌘K en mono.
- **Dock:** píldora flotante con material, borde blanco al 12 % y sombra Pop; destino activo en blanco al 10 % con icono coral; etiquetas solo desde 640 px.
- **Menús:** material, radio 14 px, filas de 8 px de radio a 13 px; el icono de la fila puede ir en coral, el fondo activo es blanco al 8 %.

### Command Palette

- **Shape:** panel de 640 px, radio 18 px, anclado al 16 % superior; material fuerte.
- **Field:** 56 px de alto con icono de búsqueda a la izquierda y texto 15 px; borde inferior hairline.
- **Results:** grupos con etiqueta de 11 px en mayúsculas; filas con icono coral de 16 px.

### Badges

- **Style:** píldora de 20 px con texto 11 px semibold; Surface Elevated por defecto.
- **Variants:** primario coral solo para estado crítico; outline para categorías; destructivo para suspendido.
- **Metadatos:** los contadores y tamaños usan mono de 10 px dentro de una píldora con borde blanco al 10 % y fondo negro al 40 %.

## Do's and Don'ts

### Do:

- **Do** usar el coral para una acción primaria y el foco, y nada más.
- **Do** apilar `#08090c → #101116 → #15161c → #1d1f26` para dar profundidad.
- **Do** separar con hairlines de 1 px antes de recurrir a una sombra.
- **Do** reservar el material translúcido a toolbar, dock, menús, hojas y paleta.
- **Do** poner texto oscuro (#08090c) sobre cualquier superficie coral.
- **Do** usar mono solo para versiones, tamaños, rutas, correos y atajos.
- **Do** mantener las transiciones entre 120 y 220 ms y respetar `prefers-reduced-motion`.

### Don't:

- **Don't** aplicar glassmorphism a tarjetas de contenido, formularios ni filas de tabla.
- **Don't** añadir glow, neón, halos de color, pixel-grids ni sombras sin offset.
- **Don't** introducir un segundo acento ni degradados púrpura/cian.
- **Don't** usar blanco sobre coral ni texto de interfaz por debajo de 12 px.
- **Don't** fingir controles del sistema que no hacen nada (semáforos, ventanas arrastrables, sonidos).
- **Don't** escalar tarjetas al hover ni animar rotaciones o pulsos permanentes.
- **Don't** usar la familia `sand-*` fuera de las pantallas legacy ya migradas.
