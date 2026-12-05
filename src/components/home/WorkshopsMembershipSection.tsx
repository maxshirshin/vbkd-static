import { ButtonLink } from '@/components/ui/ButtonLink'
import { membershipBenefits, membershipTypes } from '@/data/membership'
import { regionalWorkshops } from '@/data/workshops'

export function WorkshopsMembershipSection() {
  return (
    <section className="border-b border-accent/30 bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-20">
        <div className="flex flex-col justify-between border border-accent/30 bg-surface-muted p-6 sm:p-8">
          <div>
            <h2 className="font-heading text-3xl leading-tight font-semibold text-primary-dark sm:text-4xl">
              Workshops vor Ort und online
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              Workshops vor Ort und online von Künstlern im deutschsprachigen Raum. Hier findest du
              nach Bundesländern geordneten Präsenzunterricht in botanischer Kunst sowie
              Onlineunterricht.
            </p>

            <ul className="mt-6 divide-y divide-accent/25 border-y border-accent/25">
              {regionalWorkshops.map((ws) => (
                <li key={ws.href}>
                  <a
                    href={ws.href}
                    className="flex min-h-11 flex-col justify-between gap-1 py-3 text-primary-dark no-underline transition-colors hover:bg-surface/70 sm:flex-row sm:items-center sm:px-2"
                  >
                    <span className="text-base font-semibold text-primary-dark">{ws.region}</span>
                    <span className="text-sm text-text-muted">{ws.detail} →</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <ButtonLink href="/workshops-and-shows" variant="primary">
              Alle Workshops ansehen
            </ButtonLink>
          </div>
        </div>

        <article className="flex flex-col overflow-hidden border border-primary-dark/15 bg-surface-muted">
          <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-2xl font-semibold text-primary-dark">
                  Mitgliedschaft im VBKD
                </h3>
                <span className="bg-primary px-3 py-1 text-xs font-semibold text-on-dark">
                  60 €/Jahr
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-text">
                Du interessierst dich für botanische Kunst? Unser gemeinnütziger Verein setzt sich
                für die Förderung der botanischen Kunst und ihrer Künstler in Deutschland ein. Der
                Mitgliedsbeitrag beträgt derzeit 60 € pro Kalenderjahr und ist im ersten
                Mitgliedsjahr gestaffelt.
              </p>

              <p className="mt-4 text-xs font-semibold tracking-wider text-accent uppercase">
                5 Vorteile einer Mitgliedschaft
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-text">
                {membershipBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <span className="font-bold text-primary" aria-hidden="true">
                      ·
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {membershipTypes.map((type) => (
                  <div key={type.name} className="border border-primary-dark/15 bg-surface p-3">
                    <p className="text-xs font-semibold text-primary-dark">{type.name}</p>
                    <p className="mt-1 text-xs leading-snug text-text-muted">{type.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/mitgliedschaft" variant="primary" size="sm">
                Mitgliedschaft-Infos
              </ButtonLink>
              <ButtonLink href="/kontakt" variant="outline" size="sm">
                Kontakt aufnehmen
              </ButtonLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
