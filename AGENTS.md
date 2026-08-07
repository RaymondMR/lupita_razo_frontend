# AGENTS.md — lupita_razo_frontend

> Guía para agentes de código IA. Asume que el lector no sabe nada del proyecto.

## 1. Descripción del proyecto

Frontend del sitio web de **Odontología Lupita & Pepe**, un consultorio dental de Uruapan, Michoacán, México, con especialidad certificada en endodoncia y servicios de odontología integral (limpieza, diagnóstico, extracciones, estética dental, etc.).

**El documento rector del producto es `docs/PROJECT_BRIEF.md`** — léelo antes de tomar decisiones de diseño, contenido o arquitectura. Define el objetivo del sitio (que el visitante agende cita por WhatsApp o formulario en <1 minuto), la paleta, la tipografía, las secciones, los claims permitidos y las restricciones regulatorias (COFEPRIS / LFPDPPP).

**Modalidad confirmada: A — sin backend** (sitio estático; agendamiento vía WhatsApp `wa.me/524434024856` + formulario con servicio externo). Ver §5.

**Estado actual: adopción del Frontend Master Plan en curso.** Gates 0 (git), 1 (brief) y 3 (scaffold) cerrados el 2026-08-06. El código de aplicación es todavía la plantilla `react-ts` de Vite generada por Visual Studio (`src/App.tsx`, `src/App.css`, `src/index.css` e `index.html` son el demo por defecto). El sitio real descrito en el brief aún no se ha implementado; el siguiente paso es la Fase 2 (dirección de diseño + `docs/DESIGN_SPEC.md` + tokens `@theme`).

## 2. Stack tecnológico

- **React 19** + **TypeScript ~6.0** + **Vite 8** (plugin `@vitejs/plugin-react`).
- **Tailwind CSS v4** — configuración *CSS-first* vía `@tailwindcss/vite` (importado en `vite.config.ts` y con `@import "tailwindcss"` en `src/index.css`). **No hay `tailwind.config.*`**: el tema se define en CSS.
- **ESLint 10** con flat config (`eslint.config.js`): `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`.
- `clsx` + `tailwind-merge` → utilidad `cn()` en `src/lib/utils.ts`.
- **Node 22** fijado en `.nvmrc` (el sistema puede tener otra versión; el build de Cloudflare Pages usa la del `.nvmrc`).
- Integración con **Visual Studio**: proyecto `.esproj` (`rmreactjs_ts_tailwindcss.esproj`) dentro de la solución `Lupita_Razo_Frontend.slnx`; el comando de inicio es `npm run dev`. Depuración en Edge/Chrome configurada en `.vscode/launch.json`.
- Este proyecto sigue el **Frontend Master Plan** (`__aaResources/Development and Deployment/Frontend Design/Frontend_Master-Plan/`); el avance por fases se registra en el `STATE.md` de ese directorio.

## 3. Comandos

```bash
npm run dev       # servidor de desarrollo Vite en el puerto 7914
npm run build     # tsc -b && vite build  → salida en dist/
npm run lint      # eslint .
npm run preview   # sirve el build de producción localmente
```

Puerta de calidad antes de cada push (reproduce CI en limpio):

```bash
rm -rf node_modules && npm ci && npm run build && npm run lint
```

No hay script de pruebas (ver §8).

## 4. Estructura del código

```
src/
├── main.tsx                  # entrada; monta <App /> en StrictMode
├── App.tsx                   # componente raíz (todavía el demo de la plantilla)
├── index.css / App.css       # estilos globales de la plantilla + @import "tailwindcss"
├── lib/
│   └── utils.ts              # cn() = clsx + tailwind-merge
└── assets/                   # imágenes estáticas (hero.png, logos SVG)

docs/
└── PROJECT_BRIEF.md          # ★ especificación completa del producto (diseño, copy, legal)

public/
├── favicon.svg, icons.svg
├── _redirects                # SPA fallback para Cloudflare Pages (/* → /index.html 200)
└── web.config                # rewrite SPA → /index.html para IIS (alternativa no usada en modalidad A)

Resources/
└── aviso-privacidad.html     # plantilla LFPDPPP a adaptar (viene de otro proyecto)

.skills/
└── React_Tailwind_Mastery/   # skill del proyecto con convenciones de diseño/ingeniería
```

Archivos de apoyo en raíz: `Initial_Prompt.txt` (encargo original del cliente), `Pendientes.txt`, `git_Initialize.txt` (comandos iniciales de git), `CHANGELOG.md` (cómo Visual Studio generó el proyecto), `.nvmrc` (Node 22), `.env.example` (plantilla de variables `VITE_*` públicas).

## 5. Modalidad A confirmada — sin backend

El `docs/PROJECT_BRIEF.md` define **Modalidad A**: sitio de contenido estático con agendamiento vía WhatsApp (`wa.me/524434024856` con mensaje prellenado de atribución) y formulario con servicio externo (Web3Forms o Formspree).

El antiguo scaffolding de autenticación JWT (`src/contexts/`, `src/services/`, `src/types/` contra un backend ASP.NET) fue **eliminado el 2026-08-06** (commit `eddcc20`) por decisión del usuario: este proyecto es frontend puro y no se conecta a ninguna API. No existe `VITE_API_URL` ni dependencia de axios.

**Disparador de migración A → B** (declarado en el brief §6): agendamiento en línea con calendario real, portal de pacientes o blog administrado. Si eso ocurre, se retoma la Fase 1.5 del Master Plan (contrato de API) antes de escribir código de datos.

## 6. Entorno y salud del repo (verificado 2026-08-06)

1. **El proyecto vive dentro de Dropbox.** La sincronización corruptió el índice de git una vez (`unknown index entry format`); se reparó reconstruyendo el índice (`rm .git/index && git reset`). `.git`, `node_modules` y `dist` tienen el stream NTFS `com.dropbox.ignored=1` para que Dropbox no los sincronice. **Regla:** ante cualquier `EPERM` o índice corrupto, pausar Dropbox primero; si se recrea `node_modules` o `dist` en otra máquina, reaplicar la exclusión.
2. **`npm ci` es la vía de instalación** (lockfile sincronizado el 2026-08-06). Verificado en limpio: `rm -rf node_modules && npm ci && npm run build` pasa.
3. `npm audit` reporta 4 vulnerabilidades (1 baja, 3 altas) en dependencias de desarrollo — revisar con `npm audit` antes del deploy; no bloquean el build.
4. Rama de trabajo: **`master`** (se mantiene por decisión del usuario aunque el estándar del Master Plan es `main`). Remoto: `https://github.com/RaymondMR/Lupita_Razo_Frontend.git`.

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

**No hay pruebas configuradas.** El `.esproj` declara `Vitest` como framework de pruebas, pero no existe ningún archivo de test ni configuración. Política del Master Plan para modalidad A: **Vitest opcional**. La única puerta de calidad actual es:

```bash
npm run lint && npm run build
```

Si agregas pruebas, Vitest es la opción ya predeclarada en el proyecto.

## 9. Despliegue

- **Build**: `npm run build` → `dist/` (carpeta ignorada por git; el `.esproj` la define como `BuildOutputFolder`).
- **Destino planeado** (según brief §5): Cloudflare Pages, empezando en `lupita-razo-dental.pages.dev` hasta conectar dominio propio. Framework preset = `None`, build command `npm run build`, output `dist`, Node 22 (`.nvmrc` ya en el repo). `public/_redirects` ya provee el SPA fallback.
- Repositorio GitHub privado (`https://github.com/RaymondMR/Lupita_Razo_Frontend.git`, rama `master`).
- `public/web.config` queda como alternativa para **IIS** solo si algún día el sitio se despliega junto a un backend ASP.NET; en modalidad A/Cloudflare no se usa.

## 10. Variables de entorno y seguridad

- Variables previstas (modalidad A): **`VITE_APP_NAME`** y **`VITE_APP_URL`** (ver `.env.example`). Los archivos `.env*` están en `.gitignore`.
- **Nunca pongas secretos en variables `VITE_*`**: todo lo `VITE_*` se incrusta en el bundle público del cliente.
- **Datos sensibles de salud (LFPDPPP)**: el sitio no debe recabar datos de salud; el aviso de privacidad adaptado (`Resources/aviso-privacidad.html`) debe declarar que los datos clínicos solo se recaban en consulta/expediente, nunca por el sitio web. Contacto ARCO: WhatsApp `+52 443 402 4856`.
- El footer legal debe incluir el aviso "la información de este sitio no sustituye una consulta médica" y las cédulas profesionales (solo cuando se tengan las reales).
