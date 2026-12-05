function resolveHref(href: string, baseUrl?: string) {
  if (
    !baseUrl ||
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:')
  ) {
    return href
  }
  const normalizedBase = baseUrl.replace(/\/$/, '')
  const normalizedPath = href.startsWith('/') ? href : `/${href}`
  return `${normalizedBase}${normalizedPath}`
}

export interface FooterProps {
  baseUrl?: string
}

export function Footer({ baseUrl }: FooterProps = {}) {
  return (
    <footer className="border-t border-accent/40 bg-primary-dark font-body text-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-heading text-2xl font-semibold text-on-dark">VBKD e.V.</p>
            <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
              Verein Botanische Kunst Deutschland e.V.
            </p>
          </div>

          <div>
            <h2 className="font-body text-sm leading-normal font-semibold tracking-[0.12em] text-on-dark-muted uppercase">
              Kontakt
            </h2>
            <div className="mt-3 space-y-2 text-sm text-on-dark-muted">
              <p>
                <a
                  href="mailto:info@verein-botanischekunst.de"
                  className="inline-block py-1 text-on-dark no-underline hover:text-on-dark hover:opacity-80"
                >
                  info@verein-botanischekunst.de
                </a>
              </p>
              <p className="leading-relaxed">
                Verein Botanische Kunst e.V.
                <br />
                Zu Hd. Audrey Reilly
                <br />
                Im Hagen 11, 30900 Wedemark
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-body text-sm leading-normal font-semibold tracking-[0.12em] text-on-dark-muted uppercase">
              Verein
            </h2>
            <ul className="mt-3 space-y-1 text-base">
              <li>
                <a
                  href={resolveHref('/uber-uns', baseUrl)}
                  className="inline-flex min-h-10 items-center text-on-dark no-underline hover:text-on-dark hover:opacity-80"
                >
                  Über uns
                </a>
              </li>
              <li>
                <a
                  href={resolveHref('/mitgliedschaft', baseUrl)}
                  className="inline-flex min-h-10 items-center text-on-dark no-underline hover:text-on-dark hover:opacity-80"
                >
                  Mitgliedschaft
                </a>
              </li>
              <li>
                <a
                  href={resolveHref('/Satzung-VBKD.pdf', baseUrl)}
                  className="inline-flex min-h-10 items-center text-on-dark no-underline hover:text-on-dark hover:opacity-80"
                >
                  Satzung (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-body text-sm leading-normal font-semibold tracking-[0.12em] text-on-dark-muted uppercase">
              Rechtliches
            </h2>
            <ul className="mt-3 space-y-1 text-base">
              <li>
                <a
                  href={resolveHref('/impressum', baseUrl)}
                  className="inline-flex min-h-10 items-center text-on-dark no-underline hover:text-on-dark hover:opacity-80"
                >
                  Impressum
                </a>
              </li>
              <li>
                <a
                  href={resolveHref('/datenschutz', baseUrl)}
                  className="inline-flex min-h-10 items-center text-on-dark no-underline hover:text-on-dark hover:opacity-80"
                >
                  Datenschutz
                </a>
              </li>
              <li>
                <a
                  href={resolveHref('/kontakt', baseUrl)}
                  className="inline-flex min-h-10 items-center text-on-dark no-underline hover:text-on-dark hover:opacity-80"
                >
                  Kontaktseite
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-on-dark/20 pt-6 text-sm text-on-dark-muted">
          Urheberrecht © {new Date().getFullYear()} Verein Botanische Kunst Deutschland e.V. Alle
          Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}
