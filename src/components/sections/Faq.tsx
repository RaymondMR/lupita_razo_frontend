import { faq } from '../../data/faq'
import { Accordion } from '../ui/Accordion'

/** FAQ (DESIGN_SPEC §9.10): acordeón con las preguntas reales del brief. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 bg-bg-subtle">
      <div className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-24">
        <h2
          id="faq-title"
          className="font-display text-h2 font-semibold text-text-primary"
        >
          Preguntas frecuentes
        </h2>
        <div className="mt-8 max-w-prose">
          <Accordion items={faq} />
        </div>
      </div>
    </section>
  )
}
