# Odontología Lupita & Pepe — Especificación de Frontend (DESIGN_SPEC)

> **Versión 0.1 — 2026-08-06.** Generada en la Fase 2 del Master Plan desde `templates/DESIGN_SPEC.template.md`.
> Modalidad: **A — sin backend** (secciones "(Solo B)" eliminadas).
> Documento autocontenido: contiene todo lo necesario para diseñar y construir el frontend.
> Regla de precedencia: brief del usuario (`docs/PROJECT_BRIEF.md`) > esta spec > estándares del Master Plan.

---

## 0. Cómo usar este documento

1. Leerlo completo antes de escribir código.
2. La sección 7 define la dirección de diseño. Es una dirección concreta, no una sugerencia: seguirla salvo indicación explícita del usuario.
3. Requisitos no negociables: **diseño moderno, 100 % responsive (mobile-first, 320px sin scroll horizontal), dark mode, y los 4 estados de UI (loading / empty / error / success) en cada vista asíncrona** (en este proyecto: el formulario de contacto; el resto es contenido estático en el primer paint).
4. Paleta y tipografías **aprobadas por el usuario el 2026-08-06** como primera propuesta al cliente; si el cliente trae manual de marca, se ajustan los valores en `:root`/`.dark` de `src/index.css` y se actualiza §7 (los nombres de token no cambian).

---

## 1. El producto

**Odontología Lupita & Pepe** es el sitio web de un consultorio dental de Uruapan, Michoacán, con especialidad certificada en endodoncia dentro de una oferta de odontología integral (limpieza, diagnóstico, extracciones, estética dental, resinas, urgencias).

- **Audiencia:** pacientes adultos (25–65) de Uruapan, mayoritariamente móvil, muchas veces con dolor activo y prisa; segmentos secundarios: dentistas que refieren (B2B) y pacientes de estética. Solo español (es-MX).
- **El trabajo del sitio:** que el visitante agende una cita (WhatsApp o formulario) **en menos de 1 minuto** desde que entra. Toda decisión se mide contra esto.

---

## 2. Stack tecnológico (obligatorio)

| Capa | Decisión |
|---|---|
| Framework | React 19 + Vite 8 |
| Lenguaje | TypeScript estricto (`noUnusedLocals`/`noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`) |
| Estilos | Tailwind CSS v4 (CSS-first, tokens en `@theme` de `src/index.css`) |
| Fuentes | `@fontsource-variable/montserrat` + `/inter` + `/fraunces` (self-hosted, 3 familias) |
| Íconos | `lucide-react` · clases condicionales con `cn()` |
| Ruteo | `react-router` v7 — solo para páginas legales y 404 (la landing es single-page con anclas) |
| Del dominio | Ninguna librería extra: mapa = iframe embebido de Google Maps; formulario = servicio externo (§9.12) |

Estructura de carpetas: §6.2. Deploy: Cloudflare Pages (`_redirects`, `.nvmrc` Node 22 ya en repo).

---

## 6. Arquitectura

### 6.1 Rutas

| Ruta | Página/sección | Acceso |
|---|---|---|
| `/` | Landing single-page (12 secciones, §9) | Público |
| `/aviso-privacidad` | Aviso de privacidad LFPDPPP (adaptado de `Resources/aviso-privacidad.html`) | Público |
| `*` | NotFoundPage (con CTA a `/` y WhatsApp) | Público |

Mapa de anclas de la landing: `#inicio` (hero) · `#sintomas` · `#servicios` · `#endodoncia` · `#tecnologia` · `#equipo` · `#testimonios` · `#pagos` · `#faq` · `#contacto`.

### 6.2 Estructura de carpetas

```
src/
├── main.tsx                 # entrada; imports de @fontsource-variable/* + index.css
├── App.tsx                  # router (/, /aviso-privacidad, *)
├── index.css                # @theme tokens + :root/.dark + @layer base (ver §7)
├── lib/
│   ├── utils.ts             # cn()
│   └── whatsapp.ts          # builder de URLs wa.me con mensaje prellenado de atribución
├── data/                    # contenido estático tipado (modalidad A §2)
│   ├── site.ts              # nombre, dirección, teléfono +52, WhatsApp, horarios, maps
│   ├── services.ts          # 7 servicios (icono, beneficio, copy)
│   ├── symptoms.ts          # navegación por síntoma → servicio
│   ├── faq.ts               # preguntas/respuestas reales
│   ├── testimonials.ts      # reseñas (provisionales marcadas hasta tener Google)
│   └── team.ts              # doctores, cédulas, certificación
├── components/
│   ├── layout/              # Header (sticky), Footer, WhatsAppFloat, ThemeToggle
│   ├── ui/                  # Button, Input, Accordion primitives (con cn())
│   └── sections/            # Hero, TrustBar, SymptomNavigator, Services, Endodoncia,
│                            # Technology, Team, Testimonials, Payment, Faq, Contact
├── pages/
│   ├── HomePage.tsx         # compone las 12 secciones
│   ├── PrivacyPage.tsx      # aviso de privacidad
│   └── NotFoundPage.tsx
└── assets/                  # imágenes (provisionales marcadas TODO; WebP/AVIF finales)
```

---

## 7. Dirección de diseño — "Precisión cálida"

### 7.1 Concepto

La identidad nace de la tensión que define al consultorio: **la precisión del microscopio endodóncico con la calma de un consultorio de barrio que no juzga**. Dos decisiones lo definen todo: (1) una base cálida (crema + carbón) con azul petróleo como autoridad clínica, rompiendo el "blanco de hospital" del sector; (2) el **ámbar reservado con escasez absoluta a los accionables** — en un mar de sitios dentales azules, el visitante aprende en segundos que "lo ámbar se toca para agendar". El único riesgo estético: una voz editorial en **Fraunces itálica** ( boutique, humana) para las frases emocionales, contra la disciplina geométrica de Montserrat/Inter en todo lo demás.

### 7.2 Tokens de color

Distribución 60-30-10: crema/blanco dominante (60 %), petróleo + neutros estructura (30 %), ámbar acento (10 %, exclusivo de accionables). Ratios **medidos** (script WCAG 2.2, 2026-08-06), no estimados:

| Token | Light | Dark | Contraste medido (light / dark) | Uso |
|---|---|---|---|---|
| `--color-bg-page` | `#F7F5E7` | `#151A21` | — | Fondo general (nunca negro puro en dark) |
| `--color-bg-card` | `#FFFFFF` | `#26313F` | — | Cards, inputs, navbar móvil (dark: 1.33:1 sobre page; texto body 7.5:1, secundario 4.9:1 sobre card) |
| `--color-bg-subtle` | `#E9EEF2` | `#1A212B` | — | Secciones alternas |
| `--color-text-primary` | `#1F232B` | `#EDE9DD` | 14.4:1 / 14.4:1 sobre page | Titulares, texto principal |
| `--color-text-body` | `#3B424B` | `#BEC4CC` | 9.3:1 / 10:1 sobre page | Body |
| `--color-text-secondary` | `#5D6B75` | `#93A0AB` | 5.0:1 / 6.5:1 sobre page | Secundario, captions |
| `--color-border` | `#D5DBE1` | `#333E4B` | decorativo | Divisores, bordes no interactivos |
| `--color-border-strong` | `#7C8B97` | `#647484` | 3.2:1 / 3.6:1 sobre page (UI ✓) | **Bordes de input** |
| `--color-surface-structural` | `#345E7D` | `#10151B` | textos blancos 6.9:1 / 15.1:1 | Navbar, footer |
| `--color-brand` | `#345E7D` | `#8FB3CC` | 6.3:1 / 7.9:1 sobre page | Marca, headings alternos, eyebrow |
| `--color-brand-strong` | `#26455C` | `#10151B` | blanco 10.1:1 | Footer, hover de brand |
| `--color-teal` | `#178596` | `#4FB9C9` | 4.0:1 / 7.6:1 (UI ✓) | **SOLO iconos/gráficos, nunca texto** |
| `--color-link` | `#127381` | `#4FB9C9` | 5.05:1 / 7.6:1 sobre page | Links de texto |
| `--color-link-hover` | `#0A5560` | `#7CD3DF` | 7.7:1 / 10.2:1 | Hover de links |
| `--color-accent` | `#E8A33D` | `#EAB157` | texto carbón 7.3:1 / 8.2:1 | **CTAs, exclusivo de accionables** |
| `--color-accent-hover` | `#D18F2B` | `#F0C27A` | texto carbón 5.8:1 / 9.5:1 | Hover CTA |
| `--color-accent-foreground` | `#1F232B` | `#1F232B` | ver filas de accent | Texto sobre ámbar |
| `--color-danger` | `#C0392B` | `#F87171` | 5.0:1 / 6.3:1 | Errores de formulario |
| `--color-success` | `#1E7E4D` | `#4ADE80` | 4.6:1 / 10:1 | Éxito de envío |
| `--color-warning` | `#8A5A00` | `#FBBF24` | 5.4:1 / 10.5:1 | Avisos |

Reglas específicas (normativas):

1. **El ámbar solo existe como fondo de accionable** (botón primario, WhatsApp flotante, highlight de CTA) con texto carbón `--color-accent-foreground`. Medido: 1.97:1 contra crema → **prohibido** como texto, icono o borde suelto sobre crema/blanco; su rol lo cumple por forma (pill 48px) + etiqueta, no por contraste de borde.
2. **El teal `#178596` nunca es texto** (3.97:1 < 4.5); para texto se usa `--color-link` (`#127381`, teal oscurecido hasta AA). En dark ambos convergen en `#4FB9C9`.
3. Blanco sobre petróleo (`#345E7D`) y sobre petróleo fuerte (`#26455C`): 6.9:1 y 10.1:1 ✓ — navbar y footer llevan texto blanco/crema.
4. Excepciones al piso: **ninguna** (todos los pares texto/UI en AA o mejor).

### 7.3 Tipografía

| Rol | Fuente | Uso |
|---|---|---|
| Display (`--font-display`) | Montserrat Variable | H1–H3, navbar, cifras de la barra de confianza, botones. Pesos 600–700, tracking −0.01em |
| Cuerpo/UI (`--font-sans`) | Inter Variable | Todo lo demás. Body 16px, line-height 1.55; en dark 500 (halación) |
| Editorial (`--font-editorial`) | Fraunces Variable **itálica** | **Firma tipográfica**: solo la frase emocional del hero y las citas de testimonios. En ningún otro lugar |

Escala modular 1.250, base 16px (TOKENS §3): caption 13 / body 16 / lead 20 / h3 32 / h2 40 / h1 `clamp(2rem,4vw,3rem)` / display `clamp(2.5rem,6vw,3.75rem)`. Medida de lectura ≤ 65ch. Imports en `main.tsx` (`@fontsource-variable/montserrat`, `/inter`, `/fraunces/wght-italic.css`).

### 7.4 Firma visual

**Doble firma: la palabra editorial y la fotografía cálida.** (1) La frase emocional en **Fraunces itálica petróleo** («Salva tu diente natural.») — solo en el hero y en las citas de testimonios. (2) **Fotografía de tonos cálidos** (provisionales de banco libre, centralizadas y documentadas en `src/assets/images.ts` hasta que el cliente entregue las reales, brief §3): fondo del hero, microscopio en Endodoncia, equipo en Tecnología, consulta en Contacto. Nunca stock de "sonrisa con fondo blanco" genérico; las fotos de personas solo en contexto de consulta, nunca como retratos falsos de los doctores.

**El sello de certificación (`CertificationSeal`)** —firma original de esta spec— primero fue degradado al footer y desde el **2026-08-06 está oculto por completo**: el número de certificación que lleva grabado era provisional. Se reinstala (footer discreto, o sección de Endodoncia si el cliente lo aprueba) solo cuando se reciba el número REAL; basta alimentar `site.certification` en `src/data/site.ts`.

### 7.5 Otros elementos del sistema

- **Botones (3 niveles, piso TOKENS §5):** primary = pill ámbar 48px, texto carbón 600; secondary = pill borde petróleo, texto petróleo; tertiary = link teal oscuro. Un primary por sección, máximo. Estados: hover oscurece, focus anillo 2px/2px, disabled 40 %, loading con spinner inline mismo ancho (formulario).
- **Inputs:** 48px alto, radius 6px, borde `--color-border-strong` (≥3:1), font 16px (zoom iOS), error = borde danger 2px + icono + mensaje con solución.
- **Dark mode:** clase `.dark` persistida (`localStorage.theme`), bootstrap anti-flash en `index.html`, toggle en header. Valores dark ya verificados en §7.2.
- **Motion:** micro-transiciones 150–200ms (hover, acordeón FAQ, aparición suave de secciones al hacer scroll — la única animación orquestada: fade+rise 200ms escalonado en cards de servicios). `prefers-reduced-motion` desactiva todo lo no esencial.
- **Accesibilidad (piso, no se baja):** contraste AA medido (§7.2), focus visible 2px/2px, touch ≥ 44px, un H1 por página, jerarquía sin saltos, labels reales, `aria-expanded` en acordeón, `aria-label` en botones de solo icono.
- **Voz y copy:** español MX, segunda persona ("tú"), frases cortas, tono anti-culpa ("sin juicio"); beneficio en el titular y técnica como prueba debajo. Errores con solución ("No pudimos enviar tu mensaje. Escríbenos directo al WhatsApp +52 443 402 4856"). Claims prohibidos: absolutos no sustentables ("100% sin dolor", "el mejor") — COFEPRIS.

---

## 8. Layout global

```
┌──────────────────────────────────────────────┐
│ Header sticky — bg-brand (petróleo), h-16    │
│ [Wordmark L&P]  anclas…   [☀/☾] [Agenda tu   │
│                              valoración — ámbar]│
├──────────────────────────────────────────────┤
│ <Outlet />  max-w-content mx-auto px-4 md:px-6│
│                                              │
│                                   ┌────┐     │
│                                   │ WA │ ← flotante fijo abajo-derecha
│                                   └────┘     │
├──────────────────────────────────────────────┤
│ Footer — bg-brand-strong, texto blanco:      │
│ contacto +52 · anclas · legales (aviso       │
│ privacidad, "no sustituye consulta", cédulas)│
└──────────────────────────────────────────────┘
```

- **Header:** sticky, fondo petróleo texto blanco. Desktop: wordmark + anclas (Servicios, Endodoncia, Equipo, FAQ, Contacto) + toggle tema + CTA ámbar pill. Mobile: wordmark + CTA + hamburguesa → drawer con anclas.
- **WhatsAppFloat:** botón circular fijo `bottom-4 right-4`, 56px, icono WhatsApp (lucide `MessageCircle`), fondo ámbar, `aria-label="Agendar por WhatsApp"`, enlace `wa.me/524434024856?text=…` con mensaje de atribución (§9.12). Presente en toda la landing.
- **Footer:** petróleo fuerte; columnas: contacto (dirección, tel `+52 443 402 4856` click-to-call, WhatsApp), enlaces rápidos (anclas), legal (aviso de privacidad, leyenda COFEPRIS "la información de este sitio no sustituye una consulta médica", cédulas — solo cuando lleguen las reales). Sin redes hasta tener URLs (brief §8).

---

## 9. Especificación por página / sección

Contenido fuente: módulos de `src/data/` (modalidad A §2). Los 4 estados de UI solo aplican al formulario (§12); el resto es estático en primer paint. Orden según brief §3.

### 9.1 HomePage — Hero (`#inicio`)

- **Datos:** `site.ts` (claims), foto de fondo del consultorio.
- **Estructura:** H1 anti-miedo «Endodoncia sin dolor. Salva tu diente natural.» (frase "Salva tu diente natural" en Fraunces itálica) + lead + **CTA dual**: primary ámbar "Agenda tu valoración" (→ `#contacto`) + secondary "WhatsApp" (wa.me) + **fotografía de fondo** (consultorio cálido) con velo del color de página para legibilidad.
- **Interacciones:** CTAs; scroll suave a anclas.
- **Responsive:** 1 columna; la foto de fondo cubre toda la sección (`object-cover`) con velo ~85 %.

### 9.2 Barra de confianza

- **Datos:** `site.ts` — claims confirmados: `5 años de experiencia comprobada`. La certificación CME solo se muestra cuando `site.certification` tenga el número REAL (hoy `null` — el provisional se retiró el 2026-08-06). (Reseñas Google: PENDIENTE — no se publica sin dato, brief §3.2.)
- **Estructura:** franja `bg-bg-subtle` con 2 cifras grandes Montserrat + descriptor. **Regla:** cero claims vacíos sin dato.
- **Responsive:** apilado → 2 columnas `md:`.

### 9.3 "¿Te duele un diente?" (`#sintomas`) — SymptomNavigator

- **Datos:** `symptoms.ts` (síntoma en primera persona → servicio destino).
- **Estructura:** H2 + chips/cards en primera persona ("Me duele al morder", "Me dijeron que hay que extraerlo", "Tengo sensibilidad al frío/calor", …) que llevan a la card de servicio correcta o a WhatsApp con mensaje prellenado del síntoma.
- **Interacciones:** cada chip es enlace (ancla o wa.me); teclado completo.
- **Responsive:** chips apilados full-width → grid 2 → 3 columnas.

### 9.4 Servicios (`#servicios`)

- **Datos:** `services.ts` — 7 cards: **Endodoncia (destacada, card doble)** · Limpieza y prevención · Diagnóstico y radiografías · Extracciones · Estética dental · Resinas y restauraciones · Urgencias dentales.
- **Estructura:** grid de cards (icono Lucide teal + nombre + frase de **beneficio**, no de procedimiento + link "Ver más" → `#endodoncia` o WhatsApp) + **tile de imagen a doble ancho** en primer lugar (foto de endodoncia con enlace a la sección de la especialidad). Desktop 3×3: tile (2 slots) + 7 cards.
- **Responsive:** 1 → 2 → 3 columnas; la destacada ocupa 2 en `lg:`.

### 9.5 Especialidad: Endodoncia (`#endodoncia`)

- **Datos:** copy del brief + claims.
- **Estructura:** qué es (lenguaje paciente), tecnología (microscopio, "sin dolor", "conserva tu pieza natural"), fotografía del microscopio/trabajo clínico + certificación CME en texto SOLO cuando se tenga el número real (hoy no se menciona) + **sub-bloque B2B "¿Eres dentista? Refiere a tu paciente"** con CTA WhatsApp (mensaje prellenado B2B).
- **Responsive:** 1 columna → 2 `lg:` (texto / foto).

### 9.6 Por qué elegirnos / tecnología (`#tecnologia`)

- **Datos:** `site.ts` — microscopio, radiografía digital, instrumentación rotatoria NiTi.
- **Estructura:** 3 bloques icono + término técnico + **beneficio traducido** debajo ("microscopio → vemos lo que otros no ven; tratamos solo lo necesario").
- **Responsive:** apilado → 3 columnas `md:`.

### 9.7 Conoce al equipo (`#equipo`)

- **Datos:** `team.ts` — Lupita & Pepe: certificación endodoncia, 5 años de experiencia; cédulas `PENDIENTE` (las provisionales se retiraron el 2026-08-06 — no publicar hasta recibir las reales). `PENDIENTE` (brief §8.1): nombres completos, rol de cada uno y frase personal → mientras: roles provisionales marcados `TODO` y avatar con iniciales (sin fotos falsas).
- **Estructura:** 2 cards con avatar de iniciales, rol, cédula, y la certificación en texto en la card del especialista.
- **Responsive:** apilado → 2 columnas `md:`.

### 9.8 Testimonios (`#testimonios`)

- **Datos:** `testimonials.ts` — **provisionales marcados** (`TODO: reseñas reales de Google`, brief §3.8) hasta tener perfil de Google Business.
- **Estructura:** citas en Fraunces itálica (firma tipográfica) + avatar de iniciales + nombre. Carrusel simple o grid; si carrusel: flechas + teclado + sin autoplay agresivo.
- **Responsive:** 1 → 3 columnas.

### 9.9 Formas de pago / inversión (`#pagos`)

- **Datos:** política confirmada: costos y formas de pago se aclaran en la primera entrevista.
- **Estructura:** copy-beneficio «En tu primera valoración recibes tu diagnóstico y tu plan de tratamiento con costos claros, sin compromiso» + CTA. La FAQ responde "¿cuánto cuesta?" con la misma política.
- **Responsive:** texto centrado, medida 65ch.

### 9.10 FAQ (`#faq`)

- **Datos:** `faq.ts` — ¿duele un tratamiento de conducto? · ¿cuánto cuesta? · ¿cuántas citas? · ¿qué pasa si mejor extraen el diente? · ¿aceptan mi seguro?
- **Estructura:** acordeón, un item abierto a la vez, `aria-expanded`, teclado completo, transición 150–200ms.
- **Responsive:** ancho completo, medida 65ch.

### 9.11 Ubicación y contacto (`#contacto`)

- **Datos:** `site.ts` — ciudad Uruapan (domicilio exacto PENDIENTE), teléfono `+52 443 402 4856` (`tel:`), WhatsApp. Horarios y link de Maps: PENDIENTE (brief §8.2) — el iframe de Maps y el enlace "Cómo llegar" se integran al tener el domicilio exacto.
- **Estructura:** 2 columnas `lg:`: datos de contacto + **formulario** (§9.12); CTA final.
- **Responsive:** 1 columna, formulario primero en móvil (es el trabajo del sitio).

### 9.12 Formulario de contacto (componente dentro de `#contacto`)

- **Destino (brief §3, confirmado):** híbrido — WhatsApp primario (botón flotante + enlaces con atribución) + **servicio externo de formularios** como canal secundario. Decisión abierta: **Web3Forms (default propuesto) o Formspree** — la access key de Web3Forms es pública por diseño; va en `VITE_*` solo si el servicio la marca como pública, si no, en el dashboard de Cloudflare sin prefijo solo si hubiera serverless (no aplica) → confirmar con el servicio elegido en Fase 4.3.
- **Campos:** nombre (requerido), teléfono (requerido, formato MX), correo (opcional, validado), servicio de interés (select, opcional), mensaje/padecimiento (textarea, opcional — copy LFPDPPP: "no compartas datos clínicos detallados"). Checkbox de aviso de privacidad con link a `/aviso-privacidad` (requerido).
- **Estados (§12):** idle / enviando / éxito / error.
- **Responsive:** 1 columna, inputs 48px.

### 9.13 PrivacyPage (`/aviso-privacidad`)

- **Datos:** adaptación de `Resources/aviso-privacidad.html` con los 5 cambios del brief §3 (responsable, contacto ARCO por WhatsApp, **cláusula de datos sensibles de salud** — nunca recabados por el sitio, finalidades, datos recabados).
- **Estructura:** prosa legal `max-w-prose`, H1 único, link de regreso.
- **Responsive:** texto 65ch.

### 9.14 NotFoundPage (`*`)

- **Estructura:** mensaje + CTA a `/` + link WhatsApp. Un H1.

---

## 10. Componentes clave

| Componente | Comportamiento |
|---|---|
| `CertificationSeal` (footer discreto, §7.4) | SVG circular con texto en arco; solo en la columna legal del footer, atenuado (~56px); `role="img"` + `aria-label`; trazo `currentColor` |
| `WhatsAppFloat` | Fijo, 56px, ámbar; URL de `lib/whatsapp.ts` con mensaje de atribución; `aria-label`; visible en toda la landing |
| `SymptomNavigator` | Chips-enlace (ancla o wa.me con síntoma prellenado); teclado; 44px mín |
| `ServiceCard` | Icono Lucide teal + título + beneficio + link; endodoncia = variante doble con enlace a la especialidad |
| `FaqAccordion` | `aria-expanded`, un item abierto, teclado, transición 150–200ms |
| `ContactForm` | Validación en cliente + 4 estados (§12); POST a servicio externo; nunca doble submit; éxito con siguiente paso ("Te contactamos el mismo día") |
| `ThemeToggle` | Alterna `.dark` en `<html>`, persiste `localStorage.theme`; iconos Sun/Moon |

---

## 11. Reglas responsive globales

Breakpoints estándar Tailwind (no redefinirlos); mobile-first:

| Elemento | < 640 | 640–1024 | > 1024 |
|---|---|---|---|
| Grid de servicios | 1 col | 2 cols | 3 cols (endo doble) |
| Header | hamburguesa + CTA | compacta | completa con anclas |
| Hero | CTAs full-width | — | CTAs inline, foto de fondo |
| Formulario/contacto | 1 col (form primero) | 1 col | 2 cols (datos + form) |
| Equipo / testimonios | 1 col | 2 cols | 2–3 cols |

Además: sin scroll horizontal en ningún ancho (**verificar 320px**); imágenes con `aspect-ratio` reservado; nada oculto en móvil que exista en desktop; touch targets ≥ 44px; las fotos escalan con clases fluidas.

---

## 12. Estados de UI y manejo de errores

Única vista asíncrona del proyecto: **envío del formulario de contacto**. Sus 4 estados (QG §6):

| Estado | UI |
|---|---|
| Idle | Formulario con validación inline (requeridos, email, teléfono); errores bajo el campo con solución, no solo color |
| Enviando | Botón con spinner inline, mismo ancho, texto oculto, submit deshabilitado — nunca doble submit |
| Éxito | Mensaje con siguiente paso: «Recibimos tu mensaje. Te contactamos el mismo día hábil. Si es urgencia, escríbenos al WhatsApp +52 443 402 4856» |
| Error | «No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos directo al WhatsApp +52 443 402 4856» + botón Reintentar |

Sin toasts de librería (no aplica en A); el feedback vive inline junto al formulario. Optimistic updates: ninguno. El resto del sitio es contenido estático servido en el primer paint (sin estados async).

---

## 15. Orden de implementación (fases con entregable verificable)

Modalidad A (modalities/A-sin-backend.md §Fase 4). Cada sub-fase se prueba en `npm run dev` y `npm run build` y se commitea por separado:

| Fase | Entregable verificable |
|---|---|
| 1. Layout + tokens | Router + Header sticky + Footer + WhatsAppFloat + ThemeToggle; brand board actual reemplazado por AppShell; dark mode persistido; `data/` poblado con contenido real del brief |
| 2. Secciones | Landing completa en el orden de §9.1–§9.11 (con CertificationSeal, SymptomNavigator, ServiceCard) |
| 3. Interactivos | FaqAccordion + ContactForm con destino real y 4 estados + PrivacyPage + NotFoundPage |
| 4. Pulido | Motion + reduced-motion, SEO/metas/OG/JSON-LD `Dentist`, sitemap/robots, imágenes WebP, verificación 320px, A11y-13 y CWV (Fase 5) |

---

## 16. Criterios de aceptación (checklist final)

- [ ] Todas las páginas usables y sin scroll horizontal en 320, 375, 768, 1024, 1280 y 1536 px.
- [ ] Dark y light mode completos; toggle persistido; bootstrap anti-flash sin flash de tema.
- [ ] Los 4 estados del formulario implementados y probados; envío real a su destino registrado.
- [ ] Navegación completa por teclado con focus visible; `prefers-reduced-motion` respetado; contraste AA (13 ítems de QG §4).
- [ ] Metas: title/description únicos, OG, `lang="es"`, un H1 por página; JSON-LD `Dentist`/`LocalBusiness`.
- [ ] Claims medibles presentes (5 años; certificación CME y cédulas SOLO con datos reales — los provisionales se retiraron 2026-08-06); cero claims absolutos prohibidos; cero placeholders sin marcar `TODO` con su PENDIENTE del brief §8.
- [ ] Teléfonos con formato `+52` y click-to-call; un solo número + WhatsApp en todo el sitio.
- [ ] Aviso de privacidad LFPDPPP con cláusula de datos sensibles; leyenda "no sustituye una consulta médica" en footer.
- [ ] Firma (Fraunces editorial + fotografía cálida) presente y usada solo donde §7.4 lo permite; sello solo en footer; ámbar solo en accionables.
