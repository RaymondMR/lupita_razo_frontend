import { useState } from 'react'
import { Link } from 'react-router'
import { Menu, X } from 'lucide-react'
import { site } from '../../data/site'
import { whatsAppUrl } from '../../lib/whatsapp'
import { buttonClasses } from '../ui/button'
import { AnchorLink } from '../ui/AnchorLink'
import { ThemeToggle } from './ThemeToggle'

const NAV = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'endodoncia', label: 'Endodoncia' },
  { id: 'equipo', label: 'Equipo' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contacto', label: 'Contacto' },
] as const

/** Header sticky petróleo con CTA ámbar (DESIGN_SPEC §8). */
export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-brand text-white shadow-card">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label={site.name}>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 font-display text-caption font-bold"
          >
            {site.shortName}
          </span>
          <span className="font-display text-body font-semibold tracking-tight">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Secciones" className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <AnchorLink
              key={item.id}
              id={item.id}
              className="text-body text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {item.label}
            </AnchorLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={whatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses('primary', 'hidden sm:inline-flex')}
          >
            Agenda tu valoración
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-white/40 transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Secciones (móvil)"
          className="border-t border-white/15 bg-brand px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.id}>
                <AnchorLink
                  id={item.id}
                  onNavigate={() => setOpen(false)}
                  className="block py-3 text-lead text-white/90 transition-colors hover:text-white"
                >
                  {item.label}
                </AnchorLink>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={whatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('primary', 'w-full')}
              >
                Agenda tu valoración
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
