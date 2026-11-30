import { CDNImage } from '@/components/ui/CDNImage'

const navLinks = [
  { label: 'Galerie', href: '/mitglieder' },
  { label: 'News', href: '/news' },
  { label: 'Workshops', href: '/workshops-and-shows' },
  { label: 'Über uns', href: '/uber-uns' },
  { label: 'Mitgliedschaft', href: '/mitgliedschaft' },
  { label: 'Kontakt', href: '/kontakt' },
  { label: 'Für Mitglieder', href: 'https://mitgliederbereich.vereinbotanischekunst.de/' },
]

const heroTriptych = [
  {
    srcPath: 'gallery/bettina-buecker/rosa-rugosa-preview.webp',
    alt: 'Kartoffelrose (Rosa rugosa) von Bettina Bücker',
    title: 'Kartoffelrose',
    scientific: 'Rosa rugosa',
    artist: 'Bettina Bücker',
    href: '/bettina-buecker',
    width: 2039,
    height: 2621,
  },
  {
    srcPath: 'gallery/margitta-baum/cattleya-golden-boy-preview.jpg',
    alt: 'Cattleya-Hybride ‚Golden Boy‘ von Margitta Baum',
    title: 'Cattleya-Hybride ‚Golden Boy‘',
    scientific: 'Cattleya',
    artist: 'Margitta Baum',
    href: '/margitta-baum',
    width: 2008,
    height: 2600,
  },
  {
    srcPath: 'gallery/kailin-weitkamper/insular-woodiness-tenerife.jpg',
    alt: 'Insular Woodiness, Tenerife von Dr. Kailin Weitkämper',
    title: 'Insular Woodiness, Tenerife',
    scientific: 'Aquarell & Tinte',
    artist: 'Dr. Kailin Weitkämper',
    href: '/kailin-weitkamper',
    width: 4968,
    height: 7026,
  },
]

const memberWorks = [
  {
    srcPath: 'gallery/sue-henon/image-2.jpg',
    alt: 'Sonnenhut Gelb I (Echinacea), Buntstift auf Papier von Sue Hénon',
    title: 'Sonnenhut Gelb I',
    scientific: 'Echinacea · Buntstift auf Papier',
    artist: 'Sue Hénon',
    href: '/sue-henon',
    width: 577,
    height: 754,
  },
  {
    srcPath: 'gallery/dr-sabine-loos/image-1.jpg',
    alt: 'Orientalische Nieswurz (Helleborus orientalis), Aquarell auf Pergament von Dr. Sabine Loos',
    title: 'Orientalische Nieswurz',
    scientific: 'Helleborus orientalis · Aquarell auf Pergament',
    artist: 'Dr. Sabine Loos',
    href: '/dr-sabine-loos',
    width: 1370,
    height: 2000,
  },
  {
    srcPath: 'gallery/dr-sabine-loos/image-3.jpg',
    alt: 'Alpen-Mannstreu (Eryngium alpinum) von Dr. Sabine Loos',
    title: 'Alpen-Mannstreu',
    scientific: 'Eryngium alpinum',
    artist: 'Dr. Sabine Loos',
    href: '/dr-sabine-loos',
    width: 1153,
    height: 1537,
  },
  {
    srcPath: 'gallery/sophie-crossart/image-1.jpg',
    alt: 'Botanisches Aquarell auf Papier und Pergament von Sophie Crossart',
    title: 'Botanisches Aquarell',
    scientific: 'Aquarell auf Papier und Pergament',
    artist: 'Sophie Crossart',
    href: '/sophie-crossart',
    width: 708,
    height: 1000,
  },
]

const newsCards = [
  {
    category: 'Vereinsjournal',
    title: 'VBKD Journal Nr. 14, November 2026',
    summary: 'Die 14. Ausgabe des Journals ist jetzt für alle VBKD-Mitglieder erschienen.',
    image: 'news/journal-14.png',
    alt: 'VBKD Journal Nr. 14, November 2026',
    href: '/news',
    linkLabel: 'Zu den Neuigkeiten',
  },
  {
    category: 'Ausstellung 2026',
    title: 'Orchids, Orchids, Orchids...',
    summary:
      'Der Verein Botanische Kunst Deutschland lädt Sie herzlich zur Ausstellung „Orchideen, Orchideen, Orchideen…“ in der Messe Dresden ein.',
    image: 'orchids-orchids-orchids/kalender.png',
    alt: 'Programm zur Ausstellung Orchids, Orchids, Orchids in Dresden',
    href: '/orchids-orchids-orchids',
    linkLabel: 'Mehr zur Ausstellung',
  },
  {
    category: 'Jahresausstellung 2024',
    title: '»Ein Klostergarten« in Seligenstadt',
    summary:
      'Mitglieder des VBKD präsentierten in der VBKD Jahresausstellung 2024 Kunstwerke zu Pflanzen, die man in den Klostergärten früherer Zeiten finden konnte.',
    image: 'vbkd-ausstellung-2024-in-seligenstadt/poster.jpg',
    alt: 'Ausstellungsplakat Ein Klostergarten in Seligenstadt 2024',
    href: '/vbkd-ausstellung-2024-in-seligenstadt',
    linkLabel: 'Ausstellung ansehen',
  },
]

const regionalWorkshops = [
  { region: 'Hessen', href: '/workshops-in-hessen', detail: 'Präsenzunterricht in Hessen' },
  { region: 'Bayern', href: '/workshops-in-bayern', detail: 'Präsenzunterricht in Bayern' },
  {
    region: 'Niedersachsen',
    href: '/workshops-in-niedersachsen',
    detail: 'Präsenzunterricht in Niedersachsen',
  },
  {
    region: 'Thüringen',
    href: '/workshops-in-thueringen',
    detail: 'Präsenzunterricht in Thüringen',
  },
  {
    region: 'Onlineunterricht',
    href: '/botanische-aquarellmalerei',
    detail: 'Botanische Aquarellmalerei',
  },
]

const membershipTypes = [
  {
    name: 'Fördermitglieder (Associate Members)',
    detail: 'Sie lieben botanische Kunst, praktizieren sie aber nicht selbst.',
  },
  {
    name: 'Vollmitglieder (Full Members)',
    detail: 'Sie sind aktive Künstler in unserem Verein.',
  },
  {
    name: 'Premium-Mitglieder (Featured Members)',
    detail:
      'Ihre Arbeiten werden nach einem Bewerbungsverfahren vom Beirat bewertet. Sie dürfen ihre Werke in unserer Online-Galerie präsentieren.',
  },
  {
    name: 'Ehrenmitglieder (Honorary Members)',
    detail:
      'Sie werden für besondere Verdienste um botanische Kunst, Botanik, biologische Vielfalt oder verwandte Bereiche geehrt.',
  },
]

const membershipBenefits = [
  'Journal – vierteljährlich mit Informationen und Neuigkeiten rund um botanische Kunst',
  'Botanical Art Talks – Online-Vorträge auf Deutsch und Englisch',
  'Workshops – geleitet von Mitgliedern und renommierten internationalen Künstlern',
  'Ausstellungen – Präsentationen gemeinsam mit anderen Mitgliedern, online und vor Ort',
  'Austausch – Kontakte und Gespräche im Mitgliederbereich',
]

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden bg-[#F7F6F2] font-['Inter'] text-[#1C2B24]">
      <header className="border-b border-[#7E5134]/35 bg-[#F7F6F2]">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-6 sm:px-8 lg:px-12">
          <a
            href="/"
            className="flex flex-col items-center gap-3 text-center !text-[#1C2B24] !no-underline sm:flex-row sm:text-left"
          >
            <CDNImage
              srcPath="logo.png"
              alt="VBKD Logo"
              className="h-12 w-12 shrink-0 object-contain"
            />
            <span className="font-['Cormorant_Garamond'] text-xl font-semibold tracking-wide text-[#1C2B24] sm:text-2xl">
              VBKD — Verein Botanische Kunst Deutschland e.V.
            </span>
          </a>

          <nav
            aria-label="Hauptnavigation"
            className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-2 border-t border-[#7E5134]/25 pt-4 sm:gap-x-4"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center justify-center rounded-sm px-3 py-2 text-base font-medium !text-[#1C2B24] !no-underline transition-colors hover:bg-[#FFFFFF] hover:!text-[#1C2B24]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="border-b border-[#7E5134]/30 bg-[#F7F6F2]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium tracking-[0.14em] text-[#4E5B54] uppercase">
                Gemeinnütziger Verein · Gegründet im September 2022
              </p>
              <h1 className="mt-4 !font-['Cormorant_Garamond'] !text-4xl !leading-tight !font-semibold !text-[#1C2B24] sm:!text-5xl lg:!text-6xl">
                Verein Botanische Kunst Deutschland e.V.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#4E5B54] sm:text-lg">
                Der gemeinnützige Verein für Botanische Kunst Deutschland (VBKD) wurde im September
                2022 von Botanischen Künstlern aus Deutschland gegründet. Unser Ziel ist es, die
                Botanische Kunst in Deutschland in der Tradition Georg Ehrets, Sibylla Merians und
                Ernst Häckels wieder aufleben zu lassen, zu fördern und ihre moderne Entwicklung zu
                begleiten.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="/mitglieder"
                  className="inline-flex min-h-11 items-center justify-center border border-[#295641] bg-[#295641] px-6 py-3 text-base font-medium !text-[#FFFFFF] !no-underline transition-colors hover:bg-[#1C2B24]"
                >
                  Zur Mitglieder-Galerie
                </a>
                <a
                  href="/uber-uns"
                  className="inline-flex min-h-11 items-center justify-center border border-[#1C2B24] bg-[#FFFFFF] px-6 py-3 text-base font-medium !text-[#1C2B24] !no-underline transition-colors hover:bg-[#E9EFEA]"
                >
                  Über den Verein
                </a>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {heroTriptych.map((item) => (
                <figure
                  key={item.srcPath}
                  className="flex flex-col border border-[#7E5134]/30 bg-[#FFFFFF] p-4 shadow-xs sm:p-5"
                >
                  <a
                    href={item.href}
                    className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#FFFFFF] !text-[#1C2B24] !no-underline"
                  >
                    <CDNImage
                      srcPath={item.srcPath}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="eager"
                      className="h-full max-h-full w-full max-w-full object-contain"
                    />
                  </a>
                  <figcaption className="mt-4 border-t border-[#7E5134]/25 pt-3">
                    <p className="font-['Cormorant_Garamond'] text-2xl font-medium text-[#1C2B24]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-[#4E5B54]">
                      <span className="italic">{item.scientific}</span> · {item.artist}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[#7E5134]/30 bg-[#FFFFFF]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-20">
            <div>
              <h2 className="!font-['Cormorant_Garamond'] !text-3xl !leading-tight !font-semibold !text-[#1C2B24] sm:!text-4xl">
                Was ist botanische Kunst?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4E5B54]">
                Botanische Kunst ist der Schnittpunkt von Wissenschaft und Kunst. Sie ist die
                sorgfältige und kunstvolle Darstellung von Pflanzen, Pilzen und Flechten auf der
                Grundlage direkter Beobachtung und eines gründlichen Verständnisses ihrer Struktur.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4E5B54]">
                Jedes botanische Kunstwerk muss botanisch korrekt sein und Form, Farbe, Proportionen
                sowie charakteristische Merkmale originalgetreu wiedergeben. Gleichzeitig schafft
                der Künstler eine ästhetisch ansprechende Komposition.
              </p>
              <div className="mt-7">
                <a
                  href="/was-ist-botanische-kunst"
                  className="inline-flex min-h-11 items-center justify-center border border-[#1C2B24] bg-[#E9EFEA] px-5 py-2.5 text-base font-medium !text-[#1C2B24] !no-underline transition-colors hover:bg-[#295641] hover:!text-[#FFFFFF]"
                >
                  Mehr über botanische Kunst →
                </a>
              </div>
            </div>

            <figure className="border border-[#7E5134]/30 bg-[#E9EFEA] p-4 sm:p-5">
              <div className="overflow-hidden bg-[#FFFFFF]">
                <CDNImage
                  srcPath="ausstellung-marz-2023/banner.jpg"
                  alt="Gründungs-Ausstellung des VBKD in Rudolstadt neben historischen botanischen Illustrationen"
                  className="h-auto max-h-[420px] w-full object-contain"
                />
              </div>
              <figcaption className="mt-3 text-sm text-[#4E5B54]">
                Gründungs-Ausstellung des VBKD (2023) neben historischen Pflanzenporträts der
                Historischen Bibliothek Rudolstadt.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="w-full bg-[#1C2B24] text-[#FFFFFF]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="flex flex-col gap-5 border-b border-[#FFFFFF]/20 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="!font-['Cormorant_Garamond'] !text-3xl !leading-tight !font-semibold !text-[#FFFFFF] sm:!text-4xl">
                  Werke unserer Mitglieder
                </h2>
              </div>
              <a
                href="/mitglieder"
                className="inline-flex min-h-11 items-center justify-center border border-[#FFFFFF] bg-transparent px-5 py-2.5 text-base font-medium !text-[#FFFFFF] !no-underline transition-colors hover:bg-[#FFFFFF] hover:!text-[#1C2B24]"
              >
                Alle Galerien entdecken →
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {memberWorks.map((work) => (
                <article
                  key={work.srcPath}
                  className="flex flex-col border border-[#7E5134]/50 bg-[#F7F6F2] p-4 text-[#1C2B24]"
                >
                  <a
                    href={work.href}
                    className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-[#FFFFFF] p-4 !text-[#1C2B24] !no-underline"
                  >
                    <CDNImage
                      srcPath={work.srcPath}
                      alt={work.alt}
                      width={work.width}
                      height={work.height}
                      className="h-full max-h-full w-full max-w-full object-contain"
                    />
                  </a>
                  <div className="mt-4 flex flex-1 flex-col justify-between border-t border-[#7E5134]/30 pt-3">
                    <div>
                      <p className="text-sm font-semibold text-[#4E5B54]">{work.artist}</p>
                      <h3 className="mt-1 !font-['Cormorant_Garamond'] !text-2xl !leading-snug !font-medium !text-[#1C2B24]">
                        {work.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4E5B54] italic">{work.scientific}</p>
                    </div>
                    <a
                      href={work.href}
                      className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold !text-[#1C2B24] !no-underline hover:opacity-80"
                    >
                      Zur Künstler-Galerie →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[#7E5134]/30 bg-[#F7F6F2]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="!font-['Cormorant_Garamond'] !text-3xl !leading-tight !font-semibold !text-[#1C2B24] sm:!text-4xl">
                  Neuigkeiten & Ausstellungen
                </h2>
              </div>
              <a
                href="/news"
                className="inline-flex min-h-11 items-center border border-[#1C2B24] bg-[#FFFFFF] px-5 py-2.5 text-base font-medium !text-[#1C2B24] !no-underline transition-colors hover:bg-[#295641] hover:!text-[#FFFFFF]"
              >
                Alle Neuigkeiten →
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {newsCards.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col border border-[#7E5134]/30 bg-[#FFFFFF] p-5"
                >
                  <a
                    href={card.href}
                    className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#E9EFEA] p-3 !text-[#1C2B24] !no-underline"
                  >
                    <CDNImage
                      srcPath={card.image}
                      alt={card.alt}
                      className="h-full max-h-full w-full max-w-full object-contain"
                    />
                  </a>
                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.12em] text-[#7E5134] uppercase">
                        {card.category}
                      </p>
                      <h3 className="mt-2 !font-['Cormorant_Garamond'] !text-2xl !leading-snug !font-semibold !text-[#1C2B24]">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#4E5B54]">
                        {card.summary}
                      </p>
                    </div>
                    <a
                      href={card.href}
                      className="mt-5 inline-flex min-h-11 items-center border-t border-[#7E5134]/25 pt-3 text-base font-medium !text-[#1C2B24] !no-underline hover:opacity-80"
                    >
                      {card.linkLabel} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-[#7E5134]/30 bg-[#FFFFFF]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-20">
            <div className="flex flex-col justify-between border border-[#7E5134]/30 bg-[#E9EFEA] p-6 sm:p-8">
              <div>
                <h2 className="!font-['Cormorant_Garamond'] !text-3xl !leading-tight !font-semibold !text-[#1C2B24] sm:!text-4xl">
                  Workshops vor Ort und online
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4E5B54]">
                  Workshops vor Ort und online von Künstlern im deutschsprachigen Raum. Hier findest
                  du nach Bundesländern geordneten Präsenzunterricht in botanischer Kunst sowie
                  Onlineunterricht.
                </p>

                <ul className="mt-6 divide-y divide-[#7E5134]/25 border-y border-[#7E5134]/25">
                  {regionalWorkshops.map((ws) => (
                    <li key={ws.href}>
                      <a
                        href={ws.href}
                        className="flex min-h-11 flex-col justify-between gap-1 py-3 !text-[#1C2B24] !no-underline transition-colors hover:bg-[#FFFFFF]/70 sm:flex-row sm:items-center sm:px-2"
                      >
                        <span className="text-base font-semibold text-[#1C2B24]">{ws.region}</span>
                        <span className="text-sm text-[#4E5B54]">{ws.detail} →</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <a
                  href="/workshops-and-shows"
                  className="inline-flex min-h-11 items-center justify-center border border-[#295641] bg-[#295641] px-6 py-3 text-base font-medium !text-[#FFFFFF] !no-underline transition-colors hover:bg-[#1C2B24]"
                >
                  Alle Workshops ansehen
                </a>
              </div>
            </div>

            <article className="flex flex-col overflow-hidden rounded border border-[#1C2B24]/15 bg-[#E9EFEA]">
              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#1C2B24]">
                      Mitgliedschaft im VBKD
                    </h3>
                    <span className="rounded bg-[#295641] px-3 py-1 text-xs font-semibold text-[#FFFFFF]">
                      60 €/Jahr
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#26302B]">
                    Du interessierst dich für botanische Kunst? Unser gemeinnütziger Verein setzt
                    sich für die Förderung der botanischen Kunst und ihrer Künstler in Deutschland
                    ein. Der Mitgliedsbeitrag beträgt derzeit 60 € pro Kalenderjahr und ist im
                    ersten Mitgliedsjahr gestaffelt.
                  </p>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {membershipTypes.map((type) => (
                      <div
                        key={type.name}
                        className="rounded border border-[#1C2B24]/15 bg-[#FFFFFF] p-3"
                      >
                        <p className="text-xs font-semibold text-[#1C2B24]">{type.name}</p>
                        <p className="mt-1 text-xs leading-snug text-[#4E5B54]">{type.detail}</p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-xs font-semibold tracking-wider text-[#7E5134] uppercase">
                    5 Vorteile einer Mitgliedschaft
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#26302B]">
                    {membershipBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <span className="font-bold text-[#295641]" aria-hidden="true">
                          ·
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/mitgliedschaft"
                    className="inline-flex min-h-11 items-center rounded bg-[#295641] px-5 py-2.5 text-sm font-medium !text-[#FFFFFF] !no-underline transition-colors hover:bg-[#1C2B24] hover:!text-[#FFFFFF]"
                  >
                    Mitgliedschaft-Infos
                  </a>
                  <a
                    href="/kontakt"
                    className="inline-flex min-h-11 items-center rounded border border-[#1C2B24]/40 bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium !text-[#1C2B24] !no-underline transition-colors hover:bg-[#F7F6F2] hover:!text-[#1C2B24]"
                  >
                    Kontakt aufnehmen
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#7E5134]/40 bg-[#1C2B24] text-[#FFFFFF]">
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
    </div>
  )
}
