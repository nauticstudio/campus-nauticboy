# Agent Skills — nautic-campus

Skills de UI/UX para agentes de código (Cline, Claude Code, Codex, Cursor…), en formato `SKILL.md`. Se instalaron el 2026-08-10 para apoyar el sistema de diseño **Nautic v4 — Dark macOS Pro** (grafito nocturno, acento coral único `#ff6213`, materiales translúcidos solo en chrome flotante, sin glow/pixel-grids/anti-slop).

## Skills instaladas

| Skill | Origen | Propósito | Licencia |
|---|---|---|---|
| `ui-craft/` | [educlopez/ui-craft](https://github.com/educlopez/ui-craft) | Design engineering: reglas anti-slop, fase de discovery antes de codar, guías de layout/tipografía/color/motion/a11y, recetas (dashboard, landing, auth) | MIT |
| `apple-design/` | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | Auditoría UI/UX contra Apple HIG generalizada (53 documentos de guía: color, tipografía, layout, a11y, motion, dark mode…) | Derivada de Apple HIG (sin licencia formal) |
| `tasteful-ui/` | [DonkeyKing01/tasteful-ui-skill](https://github.com/DonkeyKing01/tasteful-ui-skill) | Flujo "taste-first": explorar dirección visual → brief de diseño → implementar → verificar; reglas anti-genérico | MIT |
| `ux-audit-skill/` | [sergekostenchuk/ui-ux-agent-skill-system](https://github.com/sergekostenchuk/ui-ux-agent-skill-system) | Auditoría UX respaldada por evidencia: matriz de severidad, rutas WCAG, briefs de refactor, regression checks | Apache-2.0 |
| `design-critic-skill/` | idem | Crítica visual: jerarquía, spacing, tipografía, contraste, anti-slop, briefs de pulido | Apache-2.0 |
| `shared/` | idem | Recursos compartidos de las dos skills anteriores (`privacy-policy.md`, `tool_inventory.json`, contratos de reporting). **No es una skill.** | Apache-2.0 |
| `.dsh/skills/impeccable/` — **fuera de esta carpeta** | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Voz de diseño del agente: 24 comandos (`polish`, `critique`, `audit`, `bolder`, `quieter`, `typeset`, `layout`, `live`…), detector determinista de AI-slop (62 reglas), `PRODUCT.md` + `DESIGN.md` | Apache-2.0 |

## Uso

Cada skill es un directorio con un `SKILL.md` (frontmatter con `name` + `description`) más referencias. Cópiala a la carpeta de skills de tu agente:

```bash
# Claude Code
cp -R skills/ui-craft ~/.claude/skills/ui-craft

# Codex
cp -R skills/tasteful-ui ~/.codex/skills/tasteful-ui

# Cursor / kx: añadir el SKILL.md como regla de proyecto
```

Las skills `ux-audit-skill` y `design-critic-skill` dependen de `../shared/` (rutas relativas ajustadas al extraerlas del repo original); si las mueves, conserva `shared/` al mismo nivel.

## Impeccable (DeepSeek Harness)

Impeccable v4.8.0 se instaló el 2026-11-03 en **`.dsh/skills/impeccable/`**, no en `skills/`: DeepSeek Harness solo auto-descubre `.dsh/skills/` (proyecto), `~/.dsh/skills/` (global, `$DSH_HOME/skills`) y `.agents/skills/`. Por eso esta skill es la única de la lista que aparece en el catálogo del agente sin copiarla a mano.

- **Engine del detector:** el binario Rust (~18 MB, específico de plataforma) no se versiona. Cada máquina lo baja una vez con `./scripts/fetch-impeccable-engine.sh` (verifica sha256 contra `engine-checksums.txt` y lo deja en `scripts/bin/<os>-<arch>/`, gitignored). Sin ese paso la skill sigue funcionando leyendo el contexto del proyecto, pero el detector no corre.
- **Sin hook automático:** DSH no expone hooks en disco (son plugins in-process vía `cordis.yml`), así que el detector se invoca a mano: `.dsh/skills/impeccable/scripts/impeccable detect src/`.
- **Telemetría apagada** en `.impeccable/config.json` (`"telemetry": false`); la skill sigue consultando el catálogo de direcciones visuales, pero no registra cuál se eligió.
- **Contexto compartido:** `PRODUCT.md` (brief) y `DESIGN.md` (sistema visual) quedan versionados en la raíz. Los artefactos efímeros de `.impeccable/` están en `.gitignore`.

## Precedencia con Nautic v4

Estas skills son genéricas. Cuando entren en conflicto con el sistema Nautic v4 (grafito nocturno, coral único, tokens en `src/app/globals.css` y reglas en `DESIGN.md`), **Nautic v4 gana**. En particular, ignorar las guías de glassmorphism masivo y glow (`apple-design/references/hig/liquid-glass.md` queda como referencia solo si el producto lo pide explícitamente); el único material translúcido legítimo es el chrome flotante (toolbar, dock, menús, hojas, paleta).

Impeccable empuja activamente hacia "out of distribution craft" (`bolder`, `overdrive`, `delight`). Ese empuje también queda subordinado al brief Nautic v4: coral único, sin glow/pixel-grids, materiales solo en chrome flotante, y los tokens de `src/app/globals.css` son la fuente de verdad de color y tipografía.
