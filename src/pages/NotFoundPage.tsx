import { Link } from 'react-router'
import { site } from '../data/site'
import { buttonClasses } from '../components/ui/button'
import { whatsAppUrl } from '../lib/whatsapp'
import { useDocumentMeta } from '../lib/useDocumentMeta'

/** Página 404 (DESIGN_SPEC §9.14). */
export default function NotFoundPage() {
  useDocumentMeta(`Página no encontrada — ${site.name}`)
  return (
    <section className="mx-auto max-w-prose px-4 py-20 text-center md:px-6">
      <h1 className="font-display text-h1 font-bold text-text-primary">
        No encontramos esta página
      </h1>
      <p className="mt-4 text-lead text-text-body">
        La dirección que buscas no existe o cambió de lugar. Si tienes una
        urgencia dental, escríbenos directo:
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to="/" className={buttonClasses('primary')}>
          Volver al inicio
        </Link>
        <a
          href={whatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses('secondary')}
        >
          WhatsApp {site.phoneDisplay}
        </a>
      </div>
    </section>
  )
}
