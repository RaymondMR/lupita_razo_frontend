import { team, type TeamMember } from '../../data/team'
import { site } from '../../data/site'
import { Reveal } from '../ui/Reveal'

function initials(member: TeamMember): string {
  return member.displayName
    .replace(/^Dra?\.\s*/, '')
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

/**
 * Conoce al equipo (DESIGN_SPEC §9.7): avatar de iniciales (sin fotos falsas,
 * brief §3), cédula visible; la certificación se menciona en texto (el sello
 * gráfico solo vive en el footer, por decisión del usuario 2026-08-06).
 */
export function Team() {
  return (
    <section id="equipo" aria-labelledby="equipo-title" className="scroll-mt-20">
      <div className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-24">
        <h2
          id="equipo-title"
          className="font-display text-h2 font-semibold text-text-primary"
        >
          Conoce al equipo
        </h2>
        <p className="mt-3 max-w-prose text-lead text-text-body">
          Dos profesionales, un mismo trato: sin prisa y sin juicio.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {team.map((member, i) => (
            <Reveal key={member.id} delay={i * 60}>
              <article className="flex h-full items-start gap-5 rounded-card border border-border bg-bg-card p-6 shadow-card">
                <span
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand font-display text-lead font-bold text-white"
                >
                  {initials(member)}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-lead font-semibold text-text-primary">
                    {member.displayName}
                  </h3>
                  <p className="text-body text-text-body">{member.role}</p>
                  {member.cedula && (
                    <p className="mt-1 text-caption text-text-secondary">
                      Céd. Prof. {member.cedula}
                    </p>
                  )}
                  {member.certified && site.certification && (
                    <p className="mt-1 text-caption text-text-secondary">
                      Certificación {site.certification.issuer} No.{' '}
                      {site.certification.number}
                    </p>
                  )}
                  {member.quote && (
                    <p className="mt-3 font-editorial italic text-brand">
                      «{member.quote}»
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
