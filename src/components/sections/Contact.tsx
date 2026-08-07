import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { site } from '../../data/site'
import { whatsAppUrl } from '../../lib/whatsapp'
import { buttonClasses } from '../ui/button'
import { ContactForm } from './ContactForm'

/**
 * Ubicación y contacto (DESIGN_SPEC §9.11): mapa interactivo de Google Maps
 * con el pin de la ubicación (se puede arrastrar/hacer zoom; la pastilla
 * "Abrir en Google Maps" abre Maps en pestaña nueva) + datos directos +
 * WhatsApp (canal primario) + ContactForm (canal secundario, primero en móvil).
 */
export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-20">
      <div className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-24">
        <h2
          id="contacto-title"
          className="font-display text-h2 font-semibold text-text-primary"
        >
          Ubicación y contacto
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            {site.mapsUrl && site.mapsEmbedUrl && (
              <div className="relative aspect-video w-full overflow-hidden rounded-card border border-border shadow-card">
                <iframe
                  title={`Mapa con la ubicación del consultorio: ${site.address}`}
                  src={site.mapsEmbedUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-pill bg-bg-card/95 px-3 py-1.5 text-caption font-medium text-link shadow-card transition-colors hover:text-link-hover"
                >
                  Abrir en Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
            <p className="flex items-start gap-3 text-body text-text-body">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <span>
                {site.address}
                {site.mapsUrl && (
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
                  >
                    Cómo llegar
                  </a>
                )}
              </span>
            </p>
            <p className="flex items-center gap-3 text-body text-text-body">
              <Phone className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <a
                href={site.phoneHref}
                className="font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
              >
                {site.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-3 text-body text-text-body">
              <MessageCircle className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <a
                href={whatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
              >
                WhatsApp {site.phoneDisplay}
              </a>
            </p>
            {/* TODO: horarios cuando el cliente los confirme (brief §8.2) */}

            <div className="rounded-card border border-border bg-bg-card p-6 shadow-card">
              <h3 className="font-display text-lead font-semibold text-text-primary">
                Agenda por WhatsApp
              </h3>
              <p className="mt-2 text-body text-text-body">
                Es la vía más rápida: te respondemos el mismo día hábil. Si tu
                caso es una urgencia, dilo en el mensaje y lo atendemos con
                prioridad.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses('primary')}
                >
                  Abrir WhatsApp
                </a>
                <a href={site.phoneHref} className={buttonClasses('secondary')}>
                  Llamar ahora
                </a>
              </div>
            </div>
          </div>

          {/* Canal secundario: formulario (spec §9.12). Primero en móvil. */}
          <div className="order-first lg:order-none">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
