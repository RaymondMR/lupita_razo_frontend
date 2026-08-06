---
name: frontend-design-system
description: Ingeniería del sistema de diseño para frontends React + Tailwind CSS v4 — convierte una dirección de arte en tokens semánticos verificables (color 60-30-10, escala tipográfica fluida, dark mode, contraste WCAG 2.2 AA) codificados en `@theme` y documentados en la DESIGN_SPEC del proyecto. Úsala al definir o derivar tokens, montar dark mode, auditar un design system o documentar la §7 de una spec. (Design tokens engineering: semantic tokens, @theme theming, dark mode, WCAG contrast verification, Tailwind v4 CSS-first theming.)
---

# Frontend Design System — ingeniería del sistema de diseño

Skill de la **capa intermedia** del ecosistema de diseño del Frontend Master Plan. Toma la dirección de arte (QUÉ se ve) y la convierte en un **sistema de diseño codificado y verificable** (CÓMO se codifica y se comprueba): tokens semánticos en `@theme` de Tailwind v4, dark mode, contraste medido, tipografía fluida y su documentación normativa en la spec del proyecto.

> **Rutas:** las rutas citadas en esta skill (`standards/…`, `templates/…`, `modalities/…`) son relativas a la raíz del Master Plan (`Frontend_Master-Plan/`).

## 1. Posición en el ecosistema de 3 capas

El diseño de un frontend del Master Plan pasa por tres skills, cada una con un territorio propio. **No solaparlas:**

| Capa | Skill | Decide | Pregunta que responde |
|---|---|---|---|
| **Dirección de arte** | `frontend-design` (instalada a nivel usuario) | **QUÉ se ve**: identidad distintiva anclada al sujeto, paleta con función, par tipográfico con carácter, concepto de layout, elemento firma, voz y copy | "¿Qué hace este diseño inconfundible para ESTE brief?" |
| **Ingeniería del sistema** | **`frontend-design-system` (esta skill)** | **CÓMO se codifica y verifica**: tokens semánticos, `@theme`, dark mode, contraste medido, escalas, documentación normativa | "¿Cómo se convierte la dirección en un sistema verificable?" |
| **Craft de implementación** | `react-tailwind-mastery` | **CÓMO se construye la UI**: CSS-first, `cn()`, mobile-first, extracción de componentes, quality gate de código | "¿Cómo se escribe el código de los componentes con calidad?" |

Regla de reparto: `frontend-design` decide QUÉ se ve; **esta skill decide CÓMO se codifica y se verifica**; `react-tailwind-mastery` decide cómo se implementan los componentes.

**Cuándo usar esta skill:**

- En la Fase 2 del Master Plan, inmediatamente después de la dirección de arte, para derivar y codificar los tokens.
- Al auditar o corregir un sistema de diseño existente (hex sueltos, dark mode incompleto, contraste sin medir).
- Al documentar la §7 de la `DESIGN_SPEC.md` del proyecto.
- Al resolver cualquier conflicto de tokens o de precedencia (§2).

**Cuándo NO usarla:** para inventar la identidad visual (eso es `frontend-design` — si no hay dirección, invocarla primero) ni para escribir componentes concretos (eso es `react-tailwind-mastery`).

## 2. Regla de precedencia (cítala en todo conflicto)

1. **Brief del usuario** (`docs/PROJECT_BRIEF.md`) — pisa todo.
2. **`DESIGN_SPEC.md` del proyecto** (Fase 2) — pisa al baseline.
3. **Baseline** (`standards/design-tokens-baseline.md`, TOKENS) — piso mínimo; pisa a los defaults de cualquier herramienta.

Excepción con rango de piso: los **pisos de accesibilidad no se bajan** ni por brief ni por spec (contraste AA, body 16px, touch targets 44px, focus visible — TOKENS §9). Si el brief pide algo por debajo del piso, se documenta la excepción y su riesgo en la spec; no se ejecuta en silencio.

## 3. Proceso (5 pasos)

### Paso 1 — Tomar la dirección de arte y el brief

Inputs antes de derivar nada:

- El **brief consolidado** (`docs/PROJECT_BRIEF.md`, Fase 1): qué ejes fija el usuario (paleta, tipografía, identidad existente) y cuáles dejó `libre`. Lo fijado por el brief se respeta literalmente; lo libre lo decide la dirección de arte.
- La **dirección de arte** producida con `frontend-design`: paleta con función (base neutra + acento reservado a accionables), par tipográfico con carácter, concepto de layout, **un elemento firma**, voz y copy. Si esta dirección no existe, detenerse: esta skill no la inventa.
- (Solo B) El **contrato de API verificado** de la Fase 1.5: colores funcionales que vienen de datos, limitaciones del API, tabla de errores (§6 de esta skill).

Salida del paso: una lista de las decisiones de la dirección que deben convertirse en tokens, marcando cuáles vienen del brief (intocables) y cuáles son proponibles.

### Paso 2 — Definir/derivar los tokens semánticos

Convertir cada decisión de la dirección en un token **con rol**, nunca con valor:

- **Color 60-30-10** (TOKENS §1): dominante neutro 60 % (fondos), secundario 30 % (estructura, navbars, cards), acento 10 % **exclusivo de accionables** (CTAs, links, estados activos). Máximo 3 colores principales sin contar neutros. Si la dirección propone un acento secundario del dominio, declarar su uso exclusivo (p. ej. "una vez por vista").
- **Escala tipográfica** (TOKENS §3): modular 1.250, **base 16px**, redondeo a grid 4px; `clamp()` fluido en display/H1; roles tipográficos completos (display → caption/eyebrow). Body nunca < 16px; medida de lectura 45–75 caracteres (`max-width: 65ch`).
- **Espaciado** (TOKENS §4): unidad base 8px, múltiplos de 4 (la escala de Tailwind ya lo es — usarla tal cual); el mismo espaciado para el mismo tipo de relación en todo el sitio.
- **Radius** (TOKENS §4): por tipo de elemento (badge, input, card, pill), nombrados por rol (`--radius-card`, no `--radius-12`).
- **Nombrado semántico, NUNCA por valor:** `--color-text-body`, `--color-accent`, `--color-bg-page`; prohibido `--color-blue-600`, `--color-16px`, `--color-gris-claro`. El nombre describe la función; el valor puede cambiar (y cambia: light/dark) sin tocar el nombre.

### Paso 3 — Codificar en `@theme` de Tailwind v4

Seguir el **bloque de referencia de `standards/design-tokens-baseline.md` §8** como punto de partida (no copiarlo aquí: es la fuente). Las piezas obligatorias:

- **CSS-first:** no existe `tailwind.config.js`; los tokens viven en `src/index.css` bajo `@theme` y generan utilities (`bg-bg-page`, `text-accent`, `rounded-card`).
- **`@theme inline` + custom properties:** los valores viven en `:root` (light) y se **sobrescriben en `.dark`**; `@theme inline` hace que las utilities referencien las variables en vez de congelar el valor — el mismo utility cambia de color al alternar el tema.
- **Dark mode por clase `.dark`** (persistida en `localStorage`, default `prefers-color-scheme`): se activa con `@custom-variant dark (&:where(.dark, .dark *));`.
- **Bootstrap anti-flash** en `index.html`, antes del CSS visible (script inline de TOKENS §8): lee `localStorage`/media query y aplica la clase `.dark` al `<html>` antes del primer paint. Sin esto hay flash de tema claro en usuarios dark.
- **`@layer base`** es el único lugar donde `@apply` está permitido (body, `color-scheme`, focus visible global, medida de lectura).
- **Fuentes self-hosted** vía `@fontsource-variable/*` importadas en `main.tsx` (STACK §8), declaradas como `--font-*` con fallback de sistema.

### Paso 4 — Verificar (con medición, no a ojo)

- **Contraste WCAG 2.2 AA** (TOKENS §2): **4.5:1** texto normal, **3:1** texto grande (≥24px o ≥18.67px bold) y componentes UI/bordes de input. Verificar **cada combinación texto-fondo y acento-fondo, en light Y en dark**, con WebAIM Contrast Checker o DevTools (Rendering → emulate vision deficiencies para casos límite). Los valores `≈` del baseline son estimados: **confirmar siempre** y anotar los ratios reales en la spec.
- **Dark mode completo** (TOKENS §2): fondo **nunca negro puro** (slate muy oscuro); acento con **saturación −20 %** respecto a light (compensa halación); **+1 peso de fuente** en texto corrido (400 → 500); estados danger/success/warning con variantes claras verificadas por combinación; texto off-white, no blanco puro. Dark mode incluye también skeletons, empties y dialogs.
- **Tipografía fluida:** `clamp()` verificado en los extremos (320px y 1536px); jerarquía de headings sin saltos; un H1 por página.
- **Fuentes:** máximo **2–3 familias** self-hosted, `font-display: swap` (incluido en `@fontsource-variable/*`), solo los pesos/estilos usados.
- **Layout:** **320px sin scroll horizontal** (verificación obligatoria); grids 1→2→3 columnas; nada de contenido oculto en móvil que exista en desktop.

### Paso 5 — Documentar en la §7 de la DESIGN_SPEC

Volcar el sistema en `docs/DESIGN_SPEC.md` §7, generada desde `templates/DESIGN_SPEC.template.md`:

- **§7.1 Concepto** (viene de la dirección de arte) · **§7.2 Tokens de color** (tabla light/dark con ratios de contraste medidos y reglas de uso exclusivo) · **§7.3 Tipografía** (familias, roles, escala) · **§7.4 Firma visual** (detalle suficiente para implementarla) · **§7.5 Otros elementos** (botones/inputs, dark mode, motion, accesibilidad, voz y copy).
- La spec es normativa para abajo: una vez escrita, pisa al baseline (regla de precedencia, §2). Registrar ahí toda excepción a los pisos y su riesgo.
- Lo que se codificó en `index.css` y lo que dice §7 deben coincidir exactamente — si divergen, la spec gana y se corrige el CSS.

## 4. No-negociables que esta skill impone en todo diseño

1. **Mobile-first**: se diseña a 320px primero; **sin scroll horizontal a 320px** (verificado, no supuesto).
2. **Dark mode obligatorio**: clase `.dark` persistida con bootstrap anti-flash; no es un "extra" de la Fase 4.
3. **4 estados de UI** (loading / empty / error / success) definidos para toda vista asíncrona, con **skeletons de silueta real** del contenido (nunca spinner full-screen salvo bootstrap de sesión).
4. **Focus visible**: anillo de **2px con offset de 2px** en todo interactivo; prohibido `outline: none` sin alternativa.
5. **Touch targets ≥ 44×44px** (botones 44–48px de alto, inputs 48px en móvil, font de input ≥ 16px por el zoom de iOS).
6. **`prefers-reduced-motion` respetado**: motion solo 150–200ms y desactivable; la animación orquestada (si existe) tiene alternativa estática.
7. **Cero hex hardcodeado fuera de tokens**: el hex vive únicamente en `:root`/`.dark`; los componentes usan utilities semánticas (`bg-bg-page`, `text-text-body`, `border-border`, `bg-accent`).

## 5. Modalidad B — el contrato de API condiciona el diseño

En modalidad B el sistema de diseño no se define en el vacío: el contrato verificado en la Fase 1.5 (spec §3) impone hechos que el diseño convierte en identidad o en reglas:

- **Color funcional desde los datos.** Si el API expone colores por entidad (p. ej. `colorHex` por categoría), el sistema define **slots de color-de-dato** con reglas estrictas: se usan como acento gráfico (bordes, chips, fondos al 12–15 % de opacidad), **nunca como texto** (el contraste no se puede garantizar con valores arbitrarios) y nunca compitiendo con el acento de acción. La regla exacta se documenta en §7.2 de la spec.
- **Limitaciones del API → soluciones identitarias.** Toda limitación de §3.6 de la spec es una decisión de diseño, no un parche: si el listado no trae imágenes, la firma visual (§7.4) puede ser la card tipográfica o el monograma derivado de datos. **No diseñar UI que dependa de capacidades ausentes.**
- **Estados derivados de la tabla de errores.** El mapa error→mensaje (forma del cuerpo por código HTTP, spec §3.2) define el copy de los estados error/empty de cada vista (spec §12): qué dice el 404 en GET, qué dice un 409, cuándo hay "Reintentar". Los 4 estados no se redactan en abstracto: se derivan del contrato.
- **Permisos en UI.** La matriz de permisos (spec §13) decide qué se muestra, qué lleva a login con retorno y qué se oculta por completo — es parte del sistema (estados visibles por rol), no solo lógica.

## 6. Checklist final — quality gate de diseño-sistema

Todo ítem en verde antes de dar por cerrada la §7 de la spec (alimenta el Gate 2 del Master Plan):

- [ ] Todo color/espaciado/radius/tipografía vive en `@theme` + `:root`/`.dark` con **nombre semántico por rol**; cero tokens nombrados por valor y cero hex en componentes.
- [ ] **60-30-10** declarado en la spec; acento exclusivo de accionables; ≤ 3 colores principales + neutros.
- [ ] Contraste **medido** (WebAIM/DevTools) por combinación en light Y dark: ≥ 4.5:1 texto, ≥ 3:1 texto grande y UI; ratios anotados en §7.2.
- [ ] Dark mode: fondo no negro puro, acento −20 % saturación, +1 peso en body, estados de color verificados; bootstrap anti-flash en `index.html`; toggle persistido.
- [ ] Tipografía: ≤ 2–3 familias `@fontsource-variable/*` con fallback de sistema; escala modular con base 16px; `clamp()` en display/H1; medida ≤ 65–75ch.
- [ ] Espaciado en múltiplos de 4/8px consistente por tipo de relación; radius semánticos por elemento.
- [ ] Los 7 no-negociables (§4) verificados: 320px sin scroll horizontal, dark mode, 4 estados definidos, focus 2px/2px, touch 44px, reduced-motion, cero hex suelto.
- [ ] `docs/DESIGN_SPEC.md` §7 completa, consistente con `index.css`, citando la precedencia aplicada (qué vino del brief, qué del baseline, qué excepción se documentó).
- [ ] (B) Reglas de color-de-dato, firma que resuelve limitaciones del API y copy de estados derivados de la tabla de errores — todo citando la §3 de la spec como fuente normativa.

## 7. Referencias del Master Plan (leer, no duplicar)

- `standards/design-tokens-baseline.md` (TOKENS) — baseline completo: 60-30-10, tablas light/dark, escala tipográfica, espaciado, radius, focus, breakpoints, **bloque `@theme` de referencia (§8)** y bootstrap anti-flash.
- `standards/quality-gates.md` (QG) — §4 A11y-13, §5 CWV, §6 los 4 estados, §7 Reglas de Oro.
- `standards/stack-and-versions.md` (STACK) — §8 fuentes self-hosted, §2 scaffold y `index.css` de entrada.
- `templates/DESIGN_SPEC.template.md` — §7 (dirección de diseño) y §12 (estados de UI) que esta skill documenta.
- `modalities/B-con-backend.md` — §2 (contrato), §6 (mapa error→mensaje), §8 (programación defensiva).
- `MASTER_PLAN.md` — Fase 2 y Gate 2.
