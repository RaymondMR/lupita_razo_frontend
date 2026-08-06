import type { Service } from '../../data/services'
import { whatsAppUrl } from '../../lib/whatsapp'
import { cn } from '../../lib/utils'
import { AnchorLink } from '../ui/AnchorLink'
import { CertificationSeal } from '../ui/CertificationSeal'

const ATTR = 'Hola, vengo de la página web de Odontología Lupita & Pepe.'

/**
 * Card de servicio (DESIGN_SPEC §10): icono teal + nombre + beneficio en
 * lenguaje paciente + acción. La de endodoncia es doble y lleva mini-sello.
 */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon

  return (
    <article
      className={cn(
        'flex flex-col rounded-card border border-border bg-bg-card p-6 shadow-card transition-shadow hover:shadow-card-hover',
        service.featured && 'lg:col-span-2 lg:flex-row lg:items-center lg:gap-8',
      )}
    >
      <div className="flex-1">
        <Icon className="h-8 w-8 text-teal" aria-hidden="true" />
        <h3 className="mt-4 font-display text-h3 text-[1.5rem] font-semibold text-text-primary">
          {service.name}
        </h3>
        <p className="mt-2 text-body text-text-body">{service.benefit}</p>
        {service.featured ? (
          <AnchorLink
            id="endodoncia"
            className="mt-4 inline-block text-body font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
          >
            Conocer la especialidad
          </AnchorLink>
        ) : (
          <a
            href={whatsAppUrl(`${ATTR} Me interesa: ${service.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-body font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
          >
            Consultar por WhatsApp
          </a>
        )}
      </div>
      {service.featured && (
        <div className="mt-6 shrink-0 self-center text-brand lg:mt-0">
          <CertificationSeal size="sm" />
        </div>
      )}
    </article>
  )
}
