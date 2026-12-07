export interface HomeNewsCard {
  category: string
  title: string
  summary: string
  image: string
  alt: string
  width: number
  height: number
  href: string
  linkLabel: string
}

export const homeNewsCards: HomeNewsCard[] = [
  {
    category: 'Vereinsjournal',
    title: 'VBKD Journal Nr. 14, November 2026',
    summary: 'Die 14. Ausgabe des Journals ist jetzt für alle VBKD-Mitglieder erschienen.',
    image: 'news/journal-14.png',
    alt: 'VBKD Journal Nr. 14, November 2026',
    width: 1192,
    height: 1690,
    href: '/news',
    linkLabel: 'Zu den Neuigkeiten',
  },
  {
    category: 'Ausstellung 2026',
    title: 'Orchids, Orchids, Orchids...',
    summary:
      'Der Verein Botanische Kunst Deutschland lädt Sie herzlich zur Ausstellung „Orchideen, Orchideen, Orchideen…“ in der Messe Dresden ein.',
    image: 'orchids-orchids-orchids/poster.jpg',
    alt: 'Ausstellungsplakat Orchids, Orchids, Orchids bei der WOC 2026 in Dresden',
    width: 1488,
    height: 2104,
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
    width: 480,
    height: 679,
    href: '/vbkd-ausstellung-2024-in-seligenstadt',
    linkLabel: 'Ausstellung ansehen',
  },
]
