# AGENTS.md — lupita_razo_frontend

> Guía para agentes de código IA. Asume que el lector no sabe nada del proyecto.

## 1. Descripción del proyecto

Frontend del sitio web de **Odontología Lupita & Pepe**, un consultorio dental de Morelia, Michoacán, México, con especialidad certificada en endodoncia y servicios de odontología integral (limpieza, diagnóstico, extracciones, estética dental, etc.).

**El documento rector del producto es `Resources/PROJECT_BRIEF.md`** — léelo antes de tomar decisiones de diseño, contenido o arquitectura. Define el objetivo del sitio (que el visitante agende cita por WhatsApp o formulario en <1 minuto), la paleta, la tipografía, las secciones, los claims permitidos y las restricciones regulatorias (COFEPRIS / LFPDPPP).

**Estado actual: etapa temprana.** El código es todavía, en gran parte, la plantilla `react-ts` de Vite generada por Visual Studio (`src/App.tsx`, `src/App.css`, `src/index.css` e `index.html` son el demo por defecto). El sitio real descrito en el brief aún no se ha implementado.

## 2. Stack tecnológico

- **React 19** + **TypeScript ~6.0** + **Vite 8** (plugin `@vitejs/plugin-react`).
- **Tailwind CSS v4** — configuración *CSS-first* vía `@tailwindcss/vite` (importado en `vite.config.ts` y con `@import "tailwindcss"` en `src/index.css`). **No hay `tailwind.config.*`**: el tema se define en CSS.
- **ESLint 10** con flat config (`eslint.config.js`): `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`.
- `clsx` + `tailwind-merge` → utilidad `cn()` en `src/lib/utils.ts`.
- Integración con **Visual Studio**: proyecto `.esproj` (`rmreactjs_ts_tailwindcss.esproj`) dentro de la solución `Lupita_Razo_Frontend.slnx`; el comando de inicio es `npm run dev`. Depuración en Edge/Chrome configurada en `.vscode/launch.json`.
- **axios** se importa en `src/services/` pero **no está declarado en `package.json`** (ver §6, problemas conocidos).

## 3. Comandos

```bash
npm run dev       # servidor de desarrollo Vite en el puerto 7914
npm run build     # tsc -b && vite build  → salida en dist/
npm run lint      # eslint .
npm run preview   # sirve el build de producción localmente
```

No hay script de pruebas (ver §8).

## 4. Estructura del código

```
src/
├── main.tsx                  # entrada; monta <App /> en StrictMode
├── App.tsx                   # componente raíz (todavía el demo de la plantilla)
├── index.css / App.css       # estilos globales de la plantilla + @import "tailwindcss"
├── contexts/
│   └── AuthContext.tsx       # AuthProvider + hook useAuth(); estado JWT en localStorage
├── services/
│   ├── api.ts                # instancia axios: baseURL=VITE_API_URL, interceptor Bearer,
│   │                         # refresh-token con cola de peticiones fallidas, redirect a /login
│   └── auth.service.ts       # login/logout contra /api/auth/*
├── types/
│   └── dto.ts                # UserResponseDto, AuthResponseDto
├── lib/
│   └── utils.ts              # cn() = clsx + tailwind-merge
└── assets/                   # imágenes estáticas (hero.png, logos SVG)

public/
├── favicon.svg, icons.svg
└── web.config                # rewrite SPA → /index.html para IIS

Resources/
├── PROJECT_BRIEF.md          # ★ especificación completa del producto (diseño, copy, legal)
└── aviso-privacidad.html     # plantilla LFPDPPP a adaptar (viene de otro proyecto)

.skills/
└── React_Tailwind_Mastery/   # skill del proyecto con convenciones de diseño/ingeniería
```

Archivos de apoyo en raíz: `Initial_Prompt.txt` (encargo original del cliente), `Pendientes.txt` (tareas pendientes conocidas), `git_Initialize.txt` (comandos iniciales de git), `CHANGELOG.md` (cómo Visual Studio generó el proyecto).

## 5. Tensión de arquitectura a resolver (¡importante!)

El `PROJECT_BRIEF.md` define **Modalidad A — sin backend**: sitio de contenido estático con agendamiento vía WhatsApp (`wa.me/524434024856` con mensaje prellenado) y formulario con servicio externo (Web3Forms o Formspree).

Sin embargo, `src/contexts/`, `src/services/` y `src/types/` contienen **scaffolding de autenticación JWT** escrito contra un backend estilo ASP.NET (`/api/auth/login`, `/api/auth/refresh-token`, `/api/auth/logout`), coherente con que la carpeta padre es `Lupita_Razo_solution` bajo `ASP.NET Projects`. Este código no está conectado a `App.tsx` todavía.

Antes de extender cualquiera de las dos direcciones (sitio estático vs. app con backend), confirma con el usuario cuál aplica. No borres el scaffolding de auth sin preguntar; tampoco lo des por integrado.

## 6. Problemas conocidos del entorno (verificados)

`Pendientes.txt` documenta una reinstalación pendiente. Estado real al escribir este archivo:

1. **`node_modules` está incompleto**: el paquete `typescript` no tiene `bin/`, por lo que `tsc -b` (y con él `npm run build`) falla con `MODULE_NOT_FOUND`. Solución: reinstalar dependencias (`npm install`).
2. **axios no instalado ni declarado**: `src/services/api.ts` y `auth.service.ts` importan `axios`, pero no está en `package.json`. Tras reinstalar, el build seguirá fallando hasta ejecutar `npm install axios` (o eliminar los servicios si se confirma la Modalidad A).
3. `src/types/dto.ts` fue creado a mano para resolver un import roto previo (anotado en `Pendientes.txt`).

## 7. Convenciones de desarrollo

Las convenciones de diseño e ingeniería están formalizadas en `.skills/React_Tailwind_Mastery/SKILL.md`. Resumen:

- **Idioma**: contenido y UI en **español (es-MX)**. La documentación del proyecto está en español; los comentarios de código existentes mezclan español e inglés — sigue el idioma del archivo que edites.
- **Estilos**: Tailwind v4 con clases en el JSX; **prohibido `@apply`** salvo estilos base globales. Variables CSS de tema (`--accent`, `--bg`, `--text`, `--sans`, `--heading`, `--mono`) definidas en `src/index.css`.
- Usa siempre **`cn()`** (`src/lib/utils.ts`) para clases condicionales.
- **Mobile-first** (la audiencia llega mayoritariamente desde celular): breakpoints base → `md:` → `lg:`; espaciado en múltiplos de 4.
- **HTML semántico** (`<main>`, `<section>`, `<header>`, `<footer>`) y **accesibilidad no negociable**: contraste AA, estados de foco visibles, ARIA en elementos interactivos.
- **Sistema de diseño del brief** (§2 de `PROJECT_BRIEF.md`): azul petróleo `#345E7D` (primario), teal `#178596` (secundario), crema `#F7F5E7` (fondo), **ámbar `#E8A33D` solo en accionables** (CTAs), carbón `#1F232B` (texto). Tipografías self-hosted vía `@fontsource-variable/*`: Montserrat (titulares) + Inter (cuerpo).
- **TypeScript estricto**: `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly` (ver `tsconfig.app.json`). Usa `import type` para tipos.
- Reglas de contenido (del brief): sin claims absolutos no sustentables ("100% sin dolor", "el mejor" — regulación COFEPRIS); teléfonos siempre en formato internacional `+52` (click-to-call); claims verificables aprobados: 5 años de experiencia, Certificación Consejo Mexicano de Endodoncia No. 5514689, cédulas profesionales 1829759 y 1829765 (visibles en el footer).

## 8. Pruebas

**No hay pruebas configuradas.** El `.esproj` declara `Vitest` como framework de pruebas, pero no existe ningún archivo de test ni configuración. La única puerta de calidad actual es:

```bash
npm run lint && npm run build
```

Si agregas pruebas, Vitest es la opción ya predeclarada en el proyecto.

## 9. Despliegue

- **Build**: `npm run build` → `dist/` (carpeta ignorada por git; el `.esproj` la define como `BuildOutputFolder`).
- **Destino planeado** (según brief §5): Cloudflare Pages, empezando en `lupita-razo-dental.pages.dev` hasta conectar dominio propio. Repositorio GitHub privado (`git@github.com:RaymondMR/lupita_razo_frontend.git`, rama local actual `master`).
- `public/web.config` deja preparado además el hosting en **IIS** (rewrite SPA a `/index.html`), útil si el sitio se despliega junto al backend ASP.NET.

## 10. Variables de entorno y seguridad

- Variables usadas/esperadas: **`VITE_API_URL`** (la consume `src/services/api.ts`; sin ella el scaffolding de auth no funciona), `VITE_APP_NAME` y `VITE_APP_URL` (según brief). Los archivos `.env*` están en `.gitignore`.
- **Nunca pongas secretos en variables `VITE_*`**: todo lo `VITE_*` se incrusta en el bundle público del cliente.
- Los JWT se guardan en `localStorage` (`token`, `refreshToken`, `user`) — asume la exposición a XSS que eso implica si trabajas el flujo de auth.
- **Datos sensibles de salud (LFPDPPP)**: el sitio no debe recabar datos de salud; el aviso de privacidad adaptado (`Resources/aviso-privacidad.html`) debe declarar que los datos clínicos solo se recaban en consulta/expediente, nunca por el sitio web. Contacto ARCO: WhatsApp `+52 443 402 4856`.
- El footer legal debe incluir el aviso "la información de este sitio no sustituye una consulta médica" y las cédulas profesionales.
