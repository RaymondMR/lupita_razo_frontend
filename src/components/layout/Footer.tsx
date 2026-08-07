import { Link } from 'react-router'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { site } from '../../data/site'
import { whatsAppUrl } from '../../lib/whatsapp'
import { AnchorLink } from '../ui/AnchorLink'

const QUICK_LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'endodoncia', label: 'Endodoncia' },
  { id: 'equipo', label: 'Conoce al equipo' },
  { id: 'faq', label: 'Preguntas frecuentes' },
  { id: 'contacto', label: 'Contacto' },
] as const

/** Footer estructural petróleo fuerte con legales y cédulas (DESIGN_SPEC §8). */
export function Footer() {
  return (
    <footer className="bg-brand-strong text-white">
      <div className="mx-auto grid max-w-content gap-10 px-4 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <p className="font-display text-lead font-semibold">{site.name}</p>
          <p className="mt-1 text-caption uppercase tracking-widest text-white/70">
            {site.tagline}
          </p>
          <p className="mt-4 text-caption text-white/80">{site.legalNotice}</p>
        </div>

        <div>
          <h2 className="text-body font-semibold text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-body text-white/90">
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              {site.mapsUrl ? (
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  {site.address} — Cómo llegar
                </a>
              ) : (
                <span>{site.address}</span>
              )}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a
                href={whatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Enlaces rápidos">
          <h2 className="text-body font-semibold text-white">Enlaces</h2>
          <ul className="mt-4 space-y-3 text-body text-white/90">
            {QUICK_LINKS.map((item) => (
              <li key={item.id}>
                <AnchorLink id={item.id} className="underline-offset-4 hover:underline">
                  {item.label}
                </AnchorLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-body font-semibold text-white">Legal</h2>
          <ul className="mt-4 space-y-3 text-body text-white/90">
            <li>
              <Link to="/aviso-privacidad" className="underline-offset-4 hover:underline">
                Aviso de privacidad
              </Link>
            </li>
            {site.cedulas.length > 0 && (
              <li className="text-caption text-white/80">
                Céd. Prof. {site.cedulas.join(' · ')}
              </li>
            )}
            {site.certification && (
              <li className="text-caption text-white/80">
                Certificación {site.certification.issuer} No.{' '}
                {site.certification.number}
              </li>
            )}
            {/* TODO: reinstalar <CertificationSeal> discreto aquí cuando se
                tenga la certificación REAL (el sello lleva el número grabado;
                se ocultó el 2026-08-06 por ser provisional) */}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-content flex-col gap-1 px-4 py-5 text-caption text-white/70 md:flex-row md:items-center md:justify-between md:px-6">
          <p>© 2026 {site.name}. Todos los derechos reservados.</p>
          <p>{site.address}</p>
        </div>
      </div>
    </footer>
  )
}
