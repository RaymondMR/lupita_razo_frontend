# AGENTS.md — lupita_razo_frontend

> Guía para agentes de código IA. Asume que el lector no sabe nada del proyecto.

## 1. Descripción del proyecto

Frontend del sitio web de **Odontología Lupita & Pepe**, un consultorio dental de Uruapan, Michoacán, México, con especialidad certificada en endodoncia y servicios de odontología integral (limpieza, diagnóstico, extracciones, estética dental, etc.).

**El documento rector del producto es `docs/PROJECT_BRIEF.md`** — léelo antes de tomar decisiones de diseño, contenido o arquitectura. Define el objetivo del sitio (que el visitante agende cita por WhatsApp o formulario en <1 minuto), la paleta, la tipografía, las secciones, los claims permitidos y las restricciones regulatorias (COFEPRIS / LFPDPPP).

**Modalidad confirmada: A — sin backend** (sitio estático; agendamiento vía WhatsApp `wa.me/524434024856` + formulario con servicio externo). Ver §5.

**Estado actual: sitio implementado.** El demo de Vite ya fue reemplazado. `src/App.tsx` monta el router (`/`, `/aviso-privacidad`, 404) con `Header`/`Footer`, y `src/pages/HomePage.tsx` compone las 11 secciones del brief en orden: Hero → TrustBar → Symptoms → Services → Endodontics → Technology → Team → Testimonials → Payment → Faq → Contact, más el botón flotante de WhatsApp. La dirección de diseño está formalizada en `docs/DESIGN_SPEC.md` y los tokens de tema viven en `@theme` dentro de `src/index.css`.

## 2. Stack tecnológico

- **React 19** + **TypeScript ~6.0** + **Vite 8** (plugin `@vitejs/plugin-react`).
- **Tailwind CSS v4** — configuración *CSS-first* vía `@tailwindcss/vite` (importado en `vite.config.ts` y con `@import "tailwindcss"` en `src/index.css`). **No hay `tailwind.config.*`**: el tema se define en CSS.
- **ESLint 10** con flat config (`eslint.config.js`): `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`.
- `clsx` + `tailwind-merge` → utilidad `cn()` en `src/lib/utils.ts`.
- **Node 22** fijado en `.nvmrc` (el sistema puede tener otra versión; el build de Cloudflare Pages usa la del `.nvmrc`).
- Integración con **Visual Studio**: proyecto `.esproj` (`Lupita_Razo_Frontend.esproj`) dentro de la solución `Lupita_Razo_Frontend.slnx`; el comando de inicio es `npm run dev`. Depuración en Edge/Chrome configurada en `.vscode/launch.json`. **Nota (2026-08-07):** el `.esproj` y el `.slnx` son **locales** — están en `.gitignore` y no se clonan; en una máquina nueva el repo se usa solo con CLI (`npm run dev`).
- Este proyecto sigue el **Frontend Master Plan** (`__aaResources/Development and Deployment/Frontend Design/Frontend_Master-Plan/`); el avance por fases se registra en el `STATE.md` de ese directorio.

## 3. Comandos

```bash
npm run dev       # servidor de desarrollo Vite en el puerto 7914
npm run build     # tsc -b && vite build  → salida en dist/
npm run lint      # eslint .
npm test          # vitest run
npm run preview   # sirve el build de producción localmente
```

Puerta de calidad antes de cada push (reproduce CI en limpio):

```bash
rm -rf node_modules && npm ci && npm run build && npm run lint && npm test
```

## 4. Estructura del código

```
src/
├── main.tsx                  # entrada; monta <App /> en StrictMode
├── App.tsx                   # router (BrowserRouter) + layout Header/Footer + skip-link
├── index.css                 # @import "tailwindcss" + tokens de tema en @theme
├── pages/
│   ├── HomePage.tsx          # landing single-page; compone las 11 secciones
│   ├── PrivacyPage.tsx       # /aviso-privacidad
│   └── NotFoundPage.tsx      # 404
├── components/
│   ├── layout/               # Header, Footer, ThemeToggle, WhatsAppFloat
│   ├── sections/             # Hero, TrustBar, Symptoms, Services (+ServiceCard), Endodontics,
│   │                         # Technology, Team, Testimonials, Payment, Faq, Contact (+ContactForm)
│   └── ui/                   # AnchorLink, Accordion, Reveal, CertificationSeal, button.ts
├── data/                     # contenido editable: site, services, team, testimonials, faq, symptoms
├── lib/
│   ├── utils.ts              # cn() = clsx + tailwind-merge
│   ├── scroll.ts             # scrollToId() para anclas
│   ├── whatsapp.ts           # construcción del enlace wa.me con mensaje prellenado
│   ├── contact-form.ts       # validación del formulario (+ contact-form.test.ts)
│   ├── useCountUp.ts         # animación de contadores
│   └── useDocumentMeta.ts    # title/meta por ruta
└── assets/
    ├── images.ts             # índice tipado de imágenes
    └── img/                  # *.webp optimizadas

docs/
├── PROJECT_BRIEF.md          # ★ especificación del producto (diseño, copy, legal)
└── DESIGN_SPEC.md            # dirección de diseño y tokens

public/
├── favicon.ico, og-cover-v2.png # icono y portada Open Graph (1200×630; el -vN se incrementa al cambiarla para romper la caché de WhatsApp)
├── Logo.jpg                  # logo real del consultorio (Header y og-cover)
├── robots.txt, sitemap.xml   # SEO — contienen el dominio público (ver §9)
├── videos/hero-clinica.mp4   # vídeo de fondo del Hero
├── _redirects                # SPA fallback para Cloudflare Pages (/* → /index.html 200)
└── web.config                # rewrite SPA → /index.html para IIS (no usado en modalidad A)

Resources/
└── aviso-privacidad.html     # plantilla LFPDPPP a adaptar (viene de otro proyecto)

.skills/
└── React_Tailwind_Mastery/   # skill del proyecto con convenciones de diseño/ingeniería
```

Archivos de apoyo en raíz: `Initial_Prompt.txt` (encargo original del cliente), `Pendientes.txt`, `git_Initialize.txt` (comandos iniciales de git), `CHANGELOG.md` (cómo Visual Studio generó el proyecto), `.nvmrc` (Node 22), `.env.example` (plantilla de variables `VITE_*` públicas).

> **Nota para proyectos generados desde la plantilla `dotnet new rmr-clinica-dental-frontend`:** `.skills/`, `CHANGELOG.md`, `Initial_Prompt.txt`, `Pendientes.txt`, `git_Initialize.txt` y `Resources/aviso-privacidad.html` se excluyen del paquete, así que no existirán en un proyecto recién generado. El aviso de privacidad se excluye porque contenía el domicilio del autor de la plantilla, no el del cliente; la página real vive en `src/pages/PrivacyPage.tsx`, que sí se incluye y se alimenta de `src/data/site.ts`.

## 5. Modalidad A confirmada — sin backend

El `docs/PROJECT_BRIEF.md` define **Modalidad A**: sitio de contenido estático con agendamiento vía WhatsApp (`wa.me/524434024856` con mensaje prellenado de atribución) y formulario con servicio externo (Web3Forms o Formspree).

El antiguo scaffolding de autenticación JWT (`src/contexts/`, `src/services/`, `src/types/` contra un backend ASP.NET) fue **eliminado el 2026-08-06** (commit `eddcc20`) por decisión del usuario: este proyecto es frontend puro y no se conecta a ninguna API. No existe `VITE_API_URL` ni dependencia de axios.

**Disparador de migración A → B** (declarado en el brief §6): agendamiento en línea con calendario real, portal de pacientes o blog administrado. Si eso ocurre, se retoma la Fase 1.5 del Master Plan (contrato de API) antes de escribir código de datos.

## 6. Entorno y salud del repo (verificado 2026-08-06)

1. **El proyecto vive dentro de Dropbox.** La sincronización corruptió el índice de git una vez (`unknown index entry format`); se reparó reconstruyendo el índice (`rm .git/index && git reset`). `.git`, `node_modules` y `dist` tienen el stream NTFS `com.dropbox.ignored=1` para que Dropbox no los sincronice. **Regla:** ante cualquier `EPERM` o índice corrupto, pausar Dropbox primero; si se recrea `node_modules` o `dist` en otra máquina, reaplicar la exclusión.
2. **`npm ci` es la vía de instalación** (lockfile sincronizado el 2026-08-06). Verificado en limpio: `rm -rf node_modules && npm ci && npm run build` pasa.
3. `npm audit` reporta 4 vulnerabilidades (1 baja, 3 altas) en dependencias de desarrollo — revisar con `npm audit` antes del deploy; no bloquean el build.
4. Rama de trabajo: **`master`** (se mantiene por decisión del usuario aunque el estándar del Master Plan es `main`). Remoto: `<TU_REPO_GIT>` — consúltalo con `git remote -v`.

## 7. Convenciones de desarrollo

Las convenciones de diseño e ingeniería están formalizadas en `.skills/React_Tailwind_Mastery/SKILL.md`. Resumen:

- **Idioma**: contenido y UI en **español (es-MX)**. La documentación del proyecto está en español; los comentarios de código existentes mezclan español e inglés — sigue el idioma del archivo que edites.
- **Estilos**: Tailwind v4 con clases en el JSX; **prohibido `@apply`** salvo estilos base globales. Los tokens de tema se definirán en `@theme` dentro de `src/index.css` durante la Fase 2 (hoy solo existen variables de la plantilla, con una paleta púrpura ajena al brief — se reemplazarán).
- Usa siempre **`cn()`** (`src/lib/utils.ts`) para clases condicionales. Nunca hex hardcodeado en componentes — solo tokens.
- **Mobile-first** (la audiencia llega mayoritariamente desde celular): breakpoints base → `md:` → `lg:`; espaciado en múltiplos de 4; verificar 320px sin scroll horizontal.
- **HTML semántico** (`<main>`, `<section>`, `<header>`, `<footer>`) y **accesibilidad no negociable**: contraste AA, estados de foco visibles, ARIA en elementos interactivos; `prefers-reduced-motion` respetado.
- **Sistema de diseño del brief** (§2 de `docs/PROJECT_BRIEF.md`): azul petróleo `#345E7D` (primario), teal `#178596` (secundario), crema `#F7F5E7` (fondo), **ámbar `#E8A33D` solo en accionables** (CTAs), carbón `#1F232B` (texto). Tipografías self-hosted vía `@fontsource-variable/*`: Montserrat (titulares) + Inter (cuerpo).
- **TypeScript estricto**: `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly` (ver `tsconfig.app.json`). Usa `import type` para tipos.
- Reglas de contenido (del brief): sin claims absolutos no sustentables ("100% sin dolor", "el mejor" — regulación COFEPRIS); teléfonos siempre en formato internacional `+52` (click-to-call); claim verificable aprobado: 5 años de experiencia. **Certificación CME y cédulas profesionales: NO publicar hasta recibir las reales** (el No. 5514689 y las cédulas 1829759/1829765 eran inventados — se retiraron del sitio el 2026-08-06; para reinstalar: `site.certification` y `site.cedulas` en `src/data/site.ts`).

## 8. Pruebas

**Vitest configurado y en verde.** `package.json` declara `"test": "vitest run"` y el `.esproj` ya predeclaraba `Vitest` como framework (`JavaScriptTestRoot = src\`). Cobertura actual: `src/lib/contact-form.test.ts`, 13 casos sobre la validación del formulario de contacto. Puerta de calidad:

```bash
npm run lint && npm run build && npm test
```

Los componentes todavía no tienen pruebas de render. Si añades alguna, mantén el patrón de colocación actual: `*.test.ts` junto al módulo que prueba.

## 9. Despliegue

- **Build**: `npm run build` → `dist/` (carpeta ignorada por git; el `.esproj` la define como `BuildOutputFolder`).
- **Destino** (según brief §5): Cloudflare Pages, con dominio propio **`https://sr-odontologia.com`** (confirmado y aplicado 2026-08-07). Framework preset = `None`, build command `npm run build`, output `dist`, Node 22 (`.nvmrc` ya en el repo). `public/_redirects` ya provee el SPA fallback.
- **El dominio está incrustado** en `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD), `public/robots.txt`, `public/sitemap.xml` y `.env.example`. Al cambiar de dominio hay que actualizar los cuatro. En la plantilla `dotnet new` esto está parametrizado como `--siteDomain <dominio>`.
- Repositorio GitHub privado (`<TU_REPO_GIT>`, rama `master`).
- `public/web.config` queda como alternativa para **IIS** solo si algún día el sitio se despliega junto a un backend ASP.NET; en modalidad A/Cloudflare no se usa.

## 10. Variables de entorno y seguridad

- Variables previstas (modalidad A): **`VITE_APP_NAME`** y **`VITE_APP_URL`** (ver `.env.example`). Los archivos `.env*` están en `.gitignore`.
- **Nunca pongas secretos en variables `VITE_*`**: todo lo `VITE_*` se incrusta en el bundle público del cliente.
- **Datos sensibles de salud (LFPDPPP)**: el sitio no debe recabar datos de salud; el aviso de privacidad adaptado (`Resources/aviso-privacidad.html`) debe declarar que los datos clínicos solo se recaban en consulta/expediente, nunca por el sitio web. Contacto ARCO: WhatsApp `+52 443 402 4856`.
- El footer legal debe incluir el aviso "la información de este sitio no sustituye una consulta médica" y las cédulas profesionales (solo cuando se tengan las reales).
