import { whatsAppUrl } from '../../lib/whatsapp'
import { symptoms } from '../../data/symptoms'
import { AnchorLink } from '../ui/AnchorLink'

/**
 * "¿Te duele un diente?" (DESIGN_SPEC §9.3): navegación por síntoma en
 * primera persona. Cada chip abre WhatsApp con el síntoma prellenado —
 * el camino más corto a agendar para alguien con dolor activo.
 */
export function Symptoms() {
  return (
    <section id="sintomas" aria-labelledby="sintomas-title" className="scroll-mt-20">
      <div className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-24">
        <h2
          id="sintomas-title"
          className="font-display text-h2 font-semibold text-text-primary"
        >
          ¿Te duele un diente?
        </h2>
        <p className="mt-3 max-w-prose text-lead text-text-body">
          Cuéntanos qué sientes, sin tecnicismos. Te orientamos de inmediato.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {symptoms.map((symptom) => (
            <li key={symptom.label}>
              <a
                href={whatsAppUrl(symptom.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center rounded-card border border-border bg-bg-card px-4 py-3 text-body font-medium text-text-primary shadow-card transition-colors hover:border-teal hover:shadow-card-hover"
              >
                “{symptom.label}”
              </a>
            </li>
          ))}
        </ul>
        <AnchorLink
          id="servicios"
          className="mt-6 inline-block text-body font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
        >
          Ver todos los servicios
        </AnchorLink>
      </div>
    </section>
  )
}
