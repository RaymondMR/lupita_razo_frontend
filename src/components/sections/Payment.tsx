import { whatsAppUrl } from '../../lib/whatsapp'
import { buttonClasses } from '../ui/button'

/**
 * Formas de pago / inversión (DESIGN_SPEC §9.9): la política confirmada
 * convertida en beneficio — costos claros en la primera valoración.
 */
export function Payment() {
  return (
    <section id="pagos" aria-labelledby="pagos-title" className="scroll-mt-20">
      <div className="mx-auto max-w-prose px-4 py-16 text-center md:px-6 md:py-24">
        <h2
          id="pagos-title"
          className="font-display text-h2 font-semibold text-text-primary"
        >
          Inversión clara desde el primer día
        </h2>
        <p className="mx-auto mt-4 text-lead text-text-body">
          En tu primera valoración recibes tu diagnóstico y tu plan de
          tratamiento con costos claros, sin compromiso. Las formas de pago se
          platican contigo en esa misma entrevista.
        </p>
        <a
          href={whatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses('primary', 'mt-8')}
        >
          Agenda tu valoración
        </a>
      </div>
    </section>
  )
}
