import type { Service } from '../../data/services'
import { whatsAppUrl } from '../../lib/whatsapp'
import { cn } from '../../lib/utils'
import { AnchorLink } from '../ui/AnchorLink'

const ATTR = 'Hola, vengo de la página web de Odontología Lupita & Pepe.'

/**
 * Card de servicio (DESIGN_SPEC §10): icono teal + nombre + beneficio en
 * lenguaje paciente + acción. La de endodoncia es doble y enlaza a la
 * sección de la especialidad.
 */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon

  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-card border border-border bg-bg-card p-6 shadow-card transition-all duration-200 hover:scale-105 hover:shadow-card-hover motion-reduce:transition-none motion-reduce:hover:scale-100',
        service.featured && 'lg:flex-row lg:items-center lg:gap-8',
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
    </article>
  )
}
