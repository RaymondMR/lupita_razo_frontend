import { services } from '../../data/services'
import { Reveal } from '../ui/Reveal'
import { ServiceCard } from './ServiceCard'

/**
 * Grid de servicios (DESIGN_SPEC §9.4): 7 cards, endodoncia destacada doble.
 * Responsive 1 → 2 → 3 columnas.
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
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              delay={i * 60}
              className={service.featured ? 'lg:col-span-2' : undefined}
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
