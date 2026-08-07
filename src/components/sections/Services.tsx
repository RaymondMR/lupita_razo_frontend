import { services } from '../../data/services'
import { photos } from '../../assets/images'
import { AnchorLink } from '../ui/AnchorLink'
import { Reveal } from '../ui/Reveal'
import { ServiceCard } from './ServiceCard'

/**
 * Grid de servicios (DESIGN_SPEC §9.4): las 7 cards + tile de imagen de
 * endodoncia a doble ancho (la imagen enlaza a la sección de la especialidad).
 * Desktop 3 columnas: tile (2 slots) + 7 cards = 3 filas completas.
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
          <Reveal className="md:col-span-2">
            <figure className="relative h-full overflow-hidden rounded-card border border-border shadow-card">
              <img
                src={photos.serviciosEndodoncia}
                alt="Endodoncista preparando el microscopio quirúrgico para un tratamiento de conducto"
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
