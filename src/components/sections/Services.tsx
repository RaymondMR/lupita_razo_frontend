import { services } from '../../data/services'
import { photos } from '../../assets/images'
import { AnchorLink } from '../ui/AnchorLink'
import { Reveal } from '../ui/Reveal'
import { ServiceCard } from './ServiceCard'

/**
 * Grid de servicios (DESIGN_SPEC §9.4): tile de imagen de endodoncia (la
 * imagen enlaza a la sección de la especialidad) + 8 cards de servicio.
 * Desktop 3 columnas: 9 slots = 3 filas completas; en tablet (2 columnas)
 * el tile abarca todo el ancho y las cards hacen 4 filas de 2.
 */
export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-title"
      className="scroll-mt-20 bg-bg-subtle"
    >
      <div className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-24">
        <p className="text-caption font-medium uppercase tracking-widest text-brand">
          Servicios
        </p>
        <h2
          id="servicios-title"
          className="mt-2 font-display text-h2 font-semibold text-text-primary"
        >
          Todo tu cuidado.{' '}
          <span className="font-editorial italic text-brand">En un solo lugar.</span>
        </h2>
        <p className="mt-3 max-w-prose text-lead text-text-body">
          De la limpieza de rutina a la endodoncia de especialidad.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:col-span-1">
            <figure className="relative h-full overflow-hidden rounded-card border border-border shadow-card">
              <img
                src={photos.serviciosEndodoncia}
                alt="Limas endodóncicas codificadas por color e instrumental para tratamiento de conducto"
                loading="lazy"
                className="aspect-[16/9] h-full w-full object-cover md:aspect-auto"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-4 pt-10">
                <AnchorLink
                  id="endodoncia"
                  className="font-medium text-white underline-offset-4 hover:underline"
                >
                  Conocer la especialidad de endodoncia
                </AnchorLink>
              </figcaption>
            </figure>
          </Reveal>
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i + 1) * 60}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
