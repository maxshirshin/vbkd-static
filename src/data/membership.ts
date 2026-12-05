export interface MembershipType {
  name: string
  detail: string
}

export const membershipTypes: MembershipType[] = [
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

export const membershipBenefits: string[] = [
  'Journal – vierteljährlich mit Informationen und Neuigkeiten rund um botanische Kunst',
  'Botanical Art Talks – Online-Vorträge auf Deutsch und Englisch',
  'Workshops – geleitet von Mitgliedern und renommierten internationalen Künstlern',
  'Ausstellungen – Präsentationen gemeinsam mit anderen Mitgliedern, online und vor Ort',
  'Austausch – Kontakte und Gespräche im Mitgliederbereich',
]
