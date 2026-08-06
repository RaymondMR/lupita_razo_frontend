import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { Reveal } from '../ui/Reveal'

/**
 * Testimonios (DESIGN_SPEC §9.8): citas en Fraunces itálica (firma
 * tipográfica) + avatar de iniciales. Los provisionales van marcados como
 * ejemplo hasta tener las reseñas reales de Google (brief §8.5).
 */
export function Testimonials() {
  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-title"
      className="scroll-mt-20 bg-bg-subtle"
    >
      <div className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-24">
        <h2
          id="testimonios-title"
          className="font-display text-h2 font-semibold text-text-primary"
        >
          Lo que dicen nuestros pacientes
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 60}>
              <figure className="flex h-full flex-col rounded-card border border-border bg-bg-card p-6 shadow-card">
              <Quote className="h-6 w-6 text-teal" aria-hidden="true" />
              <blockquote className="mt-3 flex-1 font-editorial text-lead italic text-brand">
                «{t.quote}»
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-subtle font-display text-caption font-bold text-text-primary"
                >
                  {t.initials}
                </span>
                <span className="text-body font-medium text-text-primary">{t.name}</span>
                {t.provisional && (
                  <span className="rounded-pill border border-border px-2 py-0.5 text-caption text-text-secondary">
                    Ejemplo
                  </span>
                )}
              </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
