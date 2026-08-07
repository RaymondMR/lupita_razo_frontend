import { RotateCw, ScanLine } from 'lucide-react'
import { photos } from '../../assets/images'
import { Reveal } from '../ui/Reveal'

// TODO: reinstalar la card de Microscopio (icono Microscope de lucide) cuando
// el consultorio cuente con uno — retirada 2026-08-07 porque aún no lo tienen.
// Texto original: 'Vemos detalles que a simple vista no se ven: tratamos solo
// lo necesario.'
const TECH = [
  {
    icon: ScanLine,
    name: 'Radiografía digital',
    benefit: 'Diagnóstico en minutos, con menor radiación que la radiografía tradicional.',
  },
  {
    icon: RotateCw,
    name: 'Instrumentación rotatoria NiTi',
    benefit: 'Limpieza del conducto más rápida y precisa: citas más cortas y cómodas.',
  },
] as const

/**
 * Por qué elegirnos / tecnología (DESIGN_SPEC §9.6): término técnico con el
 * beneficio traducido a lenguaje paciente debajo (patrón del brief §7.3.4).
 */
export function Technology() {
  return (
    <section
      id="tecnologia"
      aria-labelledby="tecnologia-title"
      className="scroll-mt-20 bg-bg-subtle"
    >
      <div className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-24">
        <h2
          id="tecnologia-title"
          className="font-display text-h2 font-semibold text-text-primary"
        >
          Tecnología que se siente en el resultado
        </h2>
        <img
          src={photos.tecnologiaRadiografia}
          alt="Monitor de consultorio mostrando una radiografía panorámica dental"
          loading="lazy"
          className="mt-8 aspect-[16/7] w-full rounded-card object-cover shadow-card"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {TECH.map((item, i) => (
            <Reveal key={item.name} delay={i * 60}>
              <article className="h-full rounded-card border border-border bg-bg-card p-6 shadow-card">
                <item.icon className="h-8 w-8 text-teal" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lead font-semibold text-text-primary">
                  {item.name}
                </h3>
                <p className="mt-2 text-body text-text-body">{item.benefit}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
