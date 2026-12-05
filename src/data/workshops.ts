export interface RegionalWorkshop {
  region: string
  href: string
  detail: string
}

export const regionalWorkshops: RegionalWorkshop[] = [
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
