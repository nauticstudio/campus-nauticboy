---
version: 1
slug: "academy"
primary_target: "academy"
related_targets: ["dashboard","software"]
---

# Surface brief — Campus (shell + Academia)

**Scope:** todas las rutas autenticadas del campus más `/login`, con el shell compartido como pieza principal. Reutiliza los componentes y flujos existentes; no reescribe lógica, rutas, RBAC ni copy.

**Visitor mode:** Operate. El alumno viene a encontrar y descargar su material; el admin, a publicar y gestionar.

**Audience / job:** alumnos activos de Nautic Boy Academy en sesión de estudio; admin de la academia como staff interno. Éxito: encontrar el archivo correcto en segundos y reconocer de inmediato el estado del campus.

**Constraints:** conservar marca Nautic Campus y acento coral `#ff6213`, terminología y textos existentes, y el comportamiento de auth/RBAC. Dark macOS Pro. Sin imágenes generadas: build code-led.

**Memorable moment:** el dock flotante inferior y la paleta ⌘K con materialidad de macOS, no una imitación de escritorio.

## Direction contract

**THESIS:** El campus se comporta como una app nativa de macOS para productores: cristal oscuro, controles precisos, cero ornamento. Refusa el dashboard de tarjetas iguales apiladas y el hero con badge-kicker.

**OWN-WORLD:** Grafito azul-noche muy desaturado —fondo `#08090d`, ventana `#12141a`, capas `#181b22`/`#1f232c`—, materiales translúcidos con `backdrop-filter: saturate(180%) blur(24px)`, hairlines de 1px con highlight interior. Coral `#ff6213` como única firma. Tipografía SF Pro del sistema con tracking cerrado y JetBrains Mono para datos. Componentes: toolbar de 48px, dock flotante, paneles tipo menú con vibrancia, radios de 10–16px.

**STORY:** En el primer viewport el alumno entiende dónde está, qué material tiene disponible y cómo buscarlo; el admin ve el pulso del campus y actúa sin fricción. La interfaz se retira frente al contenido.

**FIRST VIEWPORT:** Toolbar superior translúcida de 48 px con marca y ruta a la izquierda, y buscador Spotlight de 32 px a la derecha junto al selector de modo y la cuenta. Debajo, una superficie tipo ventana a sangre con el título de la sección, chips de categoría y una grilla de tarjetas de material con portada y metadatos mono. El dock flotante inferior cierra el viewport con cinco destinos y un punto coral en el activo. Acción primaria: el buscador (⌘K) y la descarga en cada tarjeta.

**FORM:** Forma fijada por el usuario: futurista minimalista, lenguaje de material de Apple macOS aplicado como interfaz (tipo, paleta, densidad y un gesto de firma), nunca como disfraz de escritorio. Sin sorteo: dirección pinned por el brief. seed: none (unavailable)

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
