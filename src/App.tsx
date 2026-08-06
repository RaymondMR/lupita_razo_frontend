import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

/**
 * Brand board temporal de la Fase 2 — muestra paleta, tipografía y accionables
 * sobre los tokens de `src/index.css` para la primera propuesta al cliente.
 * Se reemplaza por la landing real en la Fase 4 (ver docs/DESIGN_SPEC.md §15).
 */

const SWATCHES: { name: string; className: string; note: string }[] = [
  { name: 'Fondo página (crema)', className: 'bg-bg-page', note: '60 % dominante' },
  { name: 'Card', className: 'bg-bg-card', note: 'superficie elevada' },
  { name: 'Sutil', className: 'bg-bg-subtle', note: 'secciones alternas' },
  { name: 'Marca (petróleo)', className: 'bg-brand', note: 'navbar · headings' },
  { name: 'Marca fuerte', className: 'bg-brand-strong', note: 'footer' },
  { name: 'Teal', className: 'bg-teal', note: 'solo iconos/gráficos' },
  { name: 'Acento (ámbar)', className: 'bg-accent', note: 'SOLO accionables' },
  { name: 'Texto (carbón)', className: 'bg-text-primary', note: 'titulares' },
]

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark')
  localStorage.setItem('theme', isDark ? 'dark' : 'light')
  return isDark
}

export default function App() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  return (
    <div className="min-h-svh bg-bg-page">
      <header className="bg-brand text-white">
        <div className="mx-auto flex max-w-content items-center justify-between px-4 py-4 md:px-6">
          <p className="font-display text-lead font-semibold tracking-tight">
            Odontología Lupita &amp; Pepe
          </p>
          <button
            type="button"
            onClick={() => setDark(toggleTheme())}
            aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-white/40 transition-colors hover:bg-white/10"
          >
            {dark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-16">
        <p className="text-caption font-medium uppercase tracking-widest text-text-secondary">
          Fase 2 — propuesta de identidad (temporal)
        </p>
        <h1 className="mt-2 font-display text-h1 font-bold">
          Sistema de diseño
        </h1>
        <p className="mt-3 font-editorial text-lead italic text-brand">
          «Endodoncia sin dolor. Salva tu diente natural.»
        </p>

        <section aria-labelledby="paleta" className="mt-12">
          <h2 id="paleta" className="font-display text-h3 font-semibold">
            Paleta
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {SWATCHES.map((s) => (
              <li
                key={s.name}
                className="overflow-hidden rounded-card border border-border bg-bg-card shadow-card"
              >
                <div className={`h-20 ${s.className}`} aria-hidden="true" />
                <div className="p-3">
                  <p className="text-body font-medium text-text-primary">{s.name}</p>
                  <p className="text-caption text-text-secondary">{s.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="tipografia" className="mt-12">
          <h2 id="tipografia" className="font-display text-h3 font-semibold">
            Tipografía
          </h2>
          <div className="mt-6 space-y-6 rounded-card border border-border bg-bg-card p-6 shadow-card">
            <div>
              <p className="text-caption uppercase tracking-widest text-text-secondary">
                Titulares — Montserrat
              </p>
              <p className="mt-1 font-display text-h2 font-semibold text-text-primary">
                Precisión de especialista
              </p>
            </div>
            <div>
              <p className="text-caption uppercase tracking-widest text-text-secondary">
                Acento editorial — Fraunces itálica (firma)
              </p>
              <p className="mt-1 font-editorial text-h3 italic text-brand">
                «Me devolvieron la sonrisa sin dolor.»
              </p>
            </div>
            <div>
              <p className="text-caption uppercase tracking-widest text-text-secondary">
                Cuerpo — Inter 16px
              </p>
              <p className="mt-1 text-body">
                En tu primera valoración recibes tu diagnóstico y tu plan de
                tratamiento con costos claros, sin compromiso. Atendemos
                urgencias dentales y pacientes remitidos por otros dentistas.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="accionables" className="mt-12">
          <h2 id="accionables" className="font-display text-h3 font-semibold">
            Accionables
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-card border border-border bg-bg-card p-6 shadow-card">
            <button
              type="button"
              className="inline-flex h-12 items-center rounded-pill bg-accent px-6 text-body font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Agenda tu valoración
            </button>
            <button
              type="button"
              className="inline-flex h-12 items-center rounded-pill border border-brand px-6 text-body font-semibold text-brand transition-colors hover:bg-brand/10"
            >
              Conoce la endodoncia
            </button>
            <a
              href="#accionables"
              className="text-body font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
            >
              Link en teal oscuro (AA)
            </a>
            <input
              type="text"
              placeholder="Input con borde fuerte (3:1)"
              aria-label="Ejemplo de input"
              className="h-12 rounded-input border border-border-strong bg-bg-card px-4 text-body text-text-primary placeholder:text-text-secondary"
            />
          </div>
        </section>
      </main>

      <footer className="mt-16 bg-brand-strong text-white">
        <div className="mx-auto max-w-content px-4 py-6 text-caption md:px-6">
          Céd. Prof. 1829759 · 1829765 — La información de este sitio no
          sustituye una consulta médica.
        </div>
      </footer>
    </div>
  )
}
