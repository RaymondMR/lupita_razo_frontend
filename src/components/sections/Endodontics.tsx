import { Check } from 'lucide-react'
import { whatsAppUrl } from '../../lib/whatsapp'
import { photos } from '../../assets/images'
import { buttonClasses } from '../ui/button'

const B2B_MESSAGE =
  'Hola, soy dentista y quiero referir un paciente para tratamiento de endodoncia.'

const HIGHLIGHTS = [
  // TODO: reinstalar 'Trabajamos con microscopio: vemos lo que a simple vista
  // no se ve.' cuando el consultorio cuente con microscopio (retirado
  // 2026-08-07 porque aún no lo tienen).
  'Tratamiento sin dolor, con anestesia y técnica especializada.',
  'El objetivo siempre es conservar tu pieza natural.',
] as const

/**
 * Especialidad: Endodoncia (DESIGN_SPEC §9.5) — sección dedicada con sello
 * grande, certificación y sub-bloque B2B para dentistas que refieren.
 */
export function Endodontics() {
  return (
    <section
      id="endodoncia"
      aria-labelledby="endodoncia-title"
      className="scroll-mt-20"
    >
      <div className="mx-auto grid max-w-content items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
        <div className="max-w-prose">
          <p className="text-caption font-medium uppercase tracking-widest text-brand">
            Nuestra especialidad
          </p>
          <h2
            id="endodoncia-title"
            className="mt-2 font-display text-h2 font-semibold text-text-primary"
          >
            Endodoncia: salva tu diente natural
          </h2>
          <p className="mt-4 max-w-prose text-lead text-text-body">
            Un tratamiento de conducto a tiempo evita la extracción. Como
            especialistas en endodoncia, tratamos tu diente con la precisión
            que un caso delicado necesita.
          </p>
          {/* TODO: reinstalar la mención de la certificación CME cuando se
              tenga el número REAL (la anterior era provisional, retirada
              2026-08-06) */}
          <ul className="mt-6 space-y-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-body text-text-body">
                <Check className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          {/* Sub-bloque B2B: dentista que refiere (brief §3.5) */}
          <div className="mt-10 rounded-card border border-border bg-bg-card p-6 shadow-card">
            <h3 className="font-display text-lead font-semibold text-text-primary">
              ¿Eres dentista? Refiere a tu paciente
            </h3>
            <p className="mt-2 text-body text-text-body">
              Recibimos pacientes referidos para endodoncia y los devolvemos a
              tu consultorio para su restauración final, con reporte del caso.
            </p>
            <a
              href={whatsAppUrl(B2B_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses('secondary', 'mt-4')}
            >
              Referir un paciente
            </a>
          </div>
        </div>

        <img
          src={photos.endodonciaTratamiento}
          alt="Endodoncista realizando un tratamiento de conducto a una paciente"
          loading="lazy"
          className="aspect-[3/4] max-h-[560px] w-full rounded-card object-cover shadow-card"
        />
      </div>
    </section>
  )
}
