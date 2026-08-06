import { site } from '../../data/site'
import { whatsAppUrl } from '../../lib/whatsapp'
import { buttonClasses } from '../ui/button'
import { CertificationSeal } from '../ui/CertificationSeal'

/**
 * Hero (DESIGN_SPEC §9.1): propuesta anti-miedo + sello de certificación.
 * CTAs funcionales desde ya; en Fase 4.2/4.3 el primary apuntará a #contacto
 * cuando exista la sección de contacto con formulario.
 */
export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-content items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="text-caption font-medium uppercase tracking-widest text-brand">
            {site.tagline} — Morelia, Mich.
          </p>
          <h1
            id="hero-title"
            className="mt-3 font-display text-display font-bold text-text-primary"
          >
            Endodoncia sin dolor.{' '}
            <span className="font-editorial italic text-brand">
              Salva tu diente natural.
            </span>
          </h1>
          <p className="mt-4 max-w-prose text-lead text-text-body">
            Especialistas certificados en tratamiento de conducto y odontología
            integral. En tu primera valoración recibes diagnóstico y plan de
            tratamiento con costos claros, sin compromiso.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses('primary')}
            >
              Agenda tu valoración
            </a>
            <a href={site.phoneHref} className={buttonClasses('secondary')}>
              Llámanos: {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="justify-self-center text-brand">
          <CertificationSeal size="lg" />
        </div>
      </div>
    </section>
  )
}
