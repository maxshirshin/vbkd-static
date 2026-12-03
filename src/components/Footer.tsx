export function Footer() {
  return (
    <footer className="border-t border-[#7E5134]/40 bg-[#1C2B24] font-['Inter'] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#FFFFFF]">
              VBKD e.V.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#D5E0D9]">
              Verein Botanische Kunst Deutschland e.V.
            </p>
          </div>

          <div>
            <h2 className="!font-['Inter'] !text-sm !leading-normal !font-semibold tracking-[0.12em] !text-[#D5E0D9] uppercase">
              Kontakt
            </h2>
            <div className="mt-3 space-y-2 text-sm text-[#D5E0D9]">
              <p>
                <a
                  href="mailto:info@verein-botanischekunst.de"
                  className="inline-block py-1 !text-[#FFFFFF] !no-underline hover:opacity-80"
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
            <h2 className="!font-['Inter'] !text-sm !leading-normal !font-semibold tracking-[0.12em] !text-[#D5E0D9] uppercase">
              Verein
            </h2>
            <ul className="mt-3 space-y-1 text-base">
              <li>
                <a
                  href="/uber-uns"
                  className="inline-flex min-h-10 items-center !text-[#FFFFFF] !no-underline hover:opacity-80"
                >
                  Über uns
                </a>
              </li>
              <li>
                <a
                  href="/mitgliedschaft"
                  className="inline-flex min-h-10 items-center !text-[#FFFFFF] !no-underline hover:opacity-80"
                >
                  Mitgliedschaft
                </a>
              </li>
              <li>
                <a
                  href="/Satzung-VBKD.pdf"
                  className="inline-flex min-h-10 items-center !text-[#FFFFFF] !no-underline hover:opacity-80"
                >
                  Satzung (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="!font-['Inter'] !text-sm !leading-normal !font-semibold tracking-[0.12em] !text-[#D5E0D9] uppercase">
              Rechtliches
            </h2>
            <ul className="mt-3 space-y-1 text-base">
              <li>
                <a
                  href="/impressum"
                  className="inline-flex min-h-10 items-center !text-[#FFFFFF] !no-underline hover:opacity-80"
                >
                  Impressum
                </a>
              </li>
              <li>
                <a
                  href="/datenschutz"
                  className="inline-flex min-h-10 items-center !text-[#FFFFFF] !no-underline hover:opacity-80"
                >
                  Datenschutz
                </a>
              </li>
              <li>
                <a
                  href="/kontakt"
                  className="inline-flex min-h-10 items-center !text-[#FFFFFF] !no-underline hover:opacity-80"
                >
                  Kontaktseite
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#FFFFFF]/20 pt-6 text-sm text-[#D5E0D9]">
          Urheberrecht © {new Date().getFullYear()} Verein Botanische Kunst Deutschland e.V. Alle
          Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}
