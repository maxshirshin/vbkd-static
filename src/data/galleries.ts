export interface FeaturedSlot {
  slot: 'hero' | 'works'
  order: number
}

export interface GalleryArtwork {
  preview: string
  full?: string
  alt: string
  title?: string
  captions?: string[]
  width: number
  height: number
  featuredOnHome?: FeaturedSlot
  homeTitle?: string
  scientific?: string
}

export interface GalleryBioBlock {
  type: 'lead' | 'paragraph' | 'quote'
  text: string
}

export interface GalleryMemberLink {
  label: string
  text: string
  href?: string
  external?: boolean
}

export interface GalleryPortrait {
  srcPath: string
  alt: string
  width: number
  height: number
}

export interface GalleryMember {
  slug: string
  title: string
  description: string
  coverImage?: string // Path relative to CDN /images/ root
  artworks: GalleryArtwork[]
  bioBlocks: GalleryBioBlock[]
  address?: string
  workshopsLink?: { label: string; href: string }
  links?: GalleryMemberLink[]
  portrait?: GalleryPortrait
}

export type Gallery = GalleryMember

export interface FeaturedArtwork {
  srcPath: string
  alt: string
  title: string
  scientific: string
  artist: string
  href: string
  width: number
  height: number
}

export const galleries: GalleryMember[] = [
  {
    slug: 'audrey-reilly',
    title: 'Audrey Reilly',
    description: 'Vorstandsvorsitzende des VBKD. Natur und Botanische Kunst.',
    coverImage: 'gallery/audrey-reilly/image-1.jpg',
    artworks: [
      {
        preview: 'gallery/audrey-reilly/image-1.jpg',
        full: 'gallery/audrey-reilly/image-1-full.jpg',
        alt: 'Asiatische Apfelbirne (Pyrus pyrifolia) von Audrey Reilly',
        title: 'Asiatische Apfelbirne (Pyrus pyrifolia)',
        captions: ['Asiatische Apfelbirne (Pyrus pyrifolia)'],
        width: 1414,
        height: 2000,
      },
      {
        preview: 'gallery/audrey-reilly/image-2.jpg',
        full: 'gallery/audrey-reilly/image-2-full.jpg',
        alt: 'Beef tomato (Solanum lycopersicum) von Audrey Reilly',
        title: 'Beef tomato (Solanum lycopersicum)',
        captions: ['Beef tomato (Solanum lycopersicum)'],
        width: 2000,
        height: 1475,
      },
      {
        preview: 'gallery/audrey-reilly/image-3.jpg',
        full: 'gallery/audrey-reilly/image-3-full.jpg',
        alt: 'Kohlrabi (Brassica oleracea) von Audrey Reilly',
        title: 'Kohlrabi (Brassica oleracea) | Audrey Reilly',
        captions: ['Kohlrabi (Brassica oleracea)'],
        width: 2000,
        height: 1424,
        featuredOnHome: { slot: 'hero', order: 10 },
        homeTitle: 'Kohlrabi',
        scientific: 'Brassica oleracea',
      },
    ],
    bioBlocks: [
      {
        type: 'quote',
        text: 'Ich bin in der Seenlandschaft der irischen Midlands aufgewachsen und fühlte mich schon früh zur Natur und Tierwelt hingezogen. Nach meinem Kunststudium an der Nordwestküste Irlands arbeitete ich einige Jahre in Dublin, bevor ich nach Deutschland zog. 2006 schloss ich mich der Künstlergruppe Atelier Block 16 an, die ihre Ateliers in einem umgebauten Fabrikgebäude in Hannovers Nordstadt eingerichtet hatte. Damals war meine Arbeit vorwiegend figurativ und expressionistisch geprägt.',
      },
      {
        type: 'quote',
        text: 'Mit meinem Umzug aufs Land im Jahr 2011 rückte die Natur zunehmend in den Mittelpunkt meiner Malerei. Dabei wurde mir bewusst, wie sehr die Botanische Kunst in Deutschland in Vergessenheit geraten war – so sehr, dass ich sie zunächst gar nicht als eigenständige zeitgenössische Kunstform wahrgenommen hatte. Erst die Begegnung mit einer botanischen Künstlerin in Irland im Jahr 2018 weckte mein Interesse. Die Botanische Kunst vereint vieles, was mir am Herzen liegt: Kunst, Geschichte, Natur, wissenschaftliche Neugier, Biodiversität und Umweltbewusstsein. Diese Verbindung macht sie für mich zu einer besonders bereichernden und inspirierenden künstlerischen Praxis.',
      },
      {
        type: 'quote',
        text: '2021 wurde ich in einen anspruchsvollen, dreijährigen Online-Diplomkurs aufgenommen, den ich im März 2024 mit Auszeichnung abschloss. 2022 gründete ich gemeinsam mit anderen Begeisterten der Botanischen Kunst den Verein für Botanische Kunst Deutschland e.V., um diese wertvolle Kunstform zu fördern.',
      },
    ],
    workshopsLink: {
      label: 'Workshops von Audrey Reilly',
      href: '/workshops-in-niedersachsen/',
    },
    links: [
      {
        label: 'Webseite',
        text: 'audreyreillyart.com',
        href: 'https://audreyreillyart.com/',
        external: true,
      },
      {
        label: 'Instagram',
        text: '@audrey.reilly',
        href: 'https://instagram.com/audrey.reilly',
        external: true,
      },
    ],
    portrait: {
      srcPath: 'gallery/audrey-reilly/image-4.jpg',
      alt: 'Porträt von Audrey Reilly',
      width: 768,
      height: 727,
    },
  },
  {
    slug: 'sue-henon',
    title: 'Sue Hénon',
    description: 'Botanische Malerei und Illustration. Farbstifte, Graphit, Aquarelle, Öl.',
    coverImage: 'gallery/sue-henon/ficus-carica.jpg',
    artworks: [
      {
        preview: 'gallery/sue-henon/ficus-carica.jpg',
        full: 'gallery/sue-henon/ficus-carica.jpg',
        alt: 'Feige (Ficus carica) von Sue Hénon',
        title: 'Feige (Ficus carica)',
        captions: ['Feige (Ficus carica)'],
        width: 455,
        height: 640,
        featuredOnHome: { slot: 'hero', order: 7 },
        homeTitle: 'Feige',
        scientific: 'Ficus carica',
      },
      {
        preview: 'gallery/sue-henon/acer-platanoides.jpg',
        full: 'gallery/sue-henon/acer-platanoides.jpg',
        alt: 'Spitzahorn (Acer platanoides) von Sue Hénon',
        title: 'Spitzahorn (Acer platanoides)',
        captions: ['Spitzahorn (Acer platanoides)'],
        width: 462,
        height: 640,
      },
      {
        preview: 'gallery/sue-henon/image-2.jpg',
        full: 'gallery/sue-henon/image-2-full.jpg',
        alt: 'Sonnenhut Gelb I (Echinacea), Buntstift auf Papier von Sue Hénon',
        title: 'Sonnenhut Gelb I (Echinacea), Buntstift auf Papier',
        captions: ['Sonnenhut Gelb I (Echinacea), Buntstift auf Papier'],
        width: 577,
        height: 754,
        featuredOnHome: { slot: 'works', order: 1 },
        homeTitle: 'Sonnenhut Gelb I',
        scientific: 'Echinacea · Buntstift auf Papier',
      },
      {
        preview: 'gallery/sue-henon/image-3.jpg',
        full: 'gallery/sue-henon/image-3-full.jpg',
        alt: 'Lupinen II (Lupinus), Buntstift auf Papier von Sue Hénon',
        title: 'Lupinen II (Lupinus), Buntstift auf Papier',
        captions: ['Lupinen II (Lupinus), Buntstift auf Papier'],
        width: 575,
        height: 858,
      },
    ],
    bioBlocks: [
      {
        type: 'lead',
        text: 'Sue Hénon wurde am 8. Januar 1961 in Hayes, Middlesex, England geboren. Sie lebt seit 1987 in Deutschland und ist mit dem französischen Künstler Sylvain Hénon verheiratet. \u00a0Gemeinsam betreiben sie das Atelier Hénon in Dieburg, Hessen.',
      },
      {
        type: 'quote',
        text: 'Meine Schwerpunkte liegen in der botanischen Malerei und Illustration. Am liebsten verwende ich Farbstifte, Graphit, Aquarelle, Öl und Drucktechniken. Ich unterrichte Botanische Kunst in meinem Atelier und gebe Workshops in Botanischen Gärten, Schulen und Museen. Neben dem Unterrichten habe ich regelmäßig in Einzel- und Gruppenausstellungen in Großbritannien, Spanien und Deutschland ausgestellt. Auch an Kunstprojekten für Kataloge und Broschüren habe ich gearbeitet. Presseartikel sind in mehreren Zeitungen im In- und Ausland erschienen. \u00a0Ich war sowohl Preisträger und Jurymitglied von Kunstpreisen Großbritannien und Deutschland. Derzeit bin ich die zweite stellvertretende Vorsitzende des Vereins Botanische Kunst Deutschland e.V., Mitglied der Society of Botanical Artists in Großbritannien, Mitglied des Kunstarchivs Darmstadt und Vorstandsmitglied der Freunde und Förderer Museum Schloss Fechenbach.',
      },
      {
        type: 'quote',
        text: 'Warum fasziniert mich Botanische Malerei?',
      },
      {
        type: 'quote',
        text: 'Schon als Kind war ich fasziniert von den Blumen und Pflanzen im Garten meiner Mutter. Ich fand Frieden mit mir selbst, wenn ich durch die Wälder ging und die Natur mit all ihren kleinen Überraschungen beobachtete. Jede Blüte, jedes Blatt und jeder Stängel waren mir wichtig. Der Lebenszyklus, der Charakter und die Persönlichkeit, die jede Pflanze hat, ist ein Wunder. Ich wollte die Eindrücke festhalten und mit anderen teilen. Botanische Malerei hat mir diese Möglichkeit gegeben.',
      },
      {
        type: 'quote',
        text: 'Abgesehen von meiner eigenen Liebe zu dieser präzisen Kunstform glaube ich, dass es hilft, andere Menschen über unsere Welt aufzuklären und hoffentlich das Bewusstsein für gefährdete Arten und Pflanzen zu stärken. In den letzten Jahren hat es in Bezug auf die Botanische Malerei eine Art Renaissance gegeben. Ich habe glücklich beobachtet, wie sie sich entwickelt hat, und es hat mir große Freude bereitet, mit Gleichgesinnten zusammenzuarbeiten und Kontakt mit ihnen zu pflegen. Ich hoffe, dass wir mit der Gründung des VBKD zusammen mit meinen Kollegen andere botanische Kunstinteressierte hier in Deutschland erreichen und zusammenbringen können.',
      },
    ],
    address: 'Atelier Hénon, Steinstraße 23, 64807 Dieburg',
    links: [
      {
        label: '',
        text: 'www.atelierhenon.de',
        href: 'https://www.atelierhenon.de/',
        external: true,
      },
      {
        label: 'Tel',
        text: '06071-21613',
        href: 'tel:06071-21613',
      },
      {
        label: 'Instagram',
        text: '@henonsue',
      },
    ],
    portrait: {
      srcPath: 'gallery/sue-henon/image-4.jpg',
      alt: 'Porträt von Sue Hénon',
      width: 768,
      height: 892,
    },
  },
  {
    slug: 'maxim-shirshin',
    title: 'Maxim Shirshin',
    description: 'Softwareentwickler und Künstler. Arbeitet mit Aquarellfarben und Farbstiften.',
    coverImage: 'gallery/maxim-shirshin/image-1.jpg',
    artworks: [
      {
        preview: 'gallery/maxim-shirshin/image-1.jpg',
        full: 'gallery/maxim-shirshin/image-1-full.jpg',
        alt: "Rote Papageitulpe, Tulipa x gesneriana ('Meine Zärtlichkeit') von Maxim Shirshin",
        title: "Rote Papageitulpe, Tulipa x gesneriana | 'Meine Zärtlichkeit'",
        captions: ['Rote Papageitulpe, Tulipa x gesneriana', '"Meine Zärtlichkeit"'],
        width: 1080,
        height: 1350,
        featuredOnHome: { slot: 'hero', order: 4 },
        homeTitle: 'Rote Papageitulpe',
        scientific: 'Tulipa × gesneriana',
      },
      {
        preview: 'gallery/maxim-shirshin/tannenzapfen-aus-schwarzwald.png',
        full: 'gallery/maxim-shirshin/tannenzapfen-aus-schwarzwald.png',
        alt: 'Tannenzapfen aus Schwarzwald',
        title: 'Tannenzapfen aus Schwarzwald',
        captions: ['Tannenzapfen aus Schwarzwald'],
        width: 1080,
        height: 1440,
      },
      {
        preview: 'gallery/maxim-shirshin/image-3.jpg',
        full: 'gallery/maxim-shirshin/image-3-full.jpg',
        alt: 'Sieben Oliven aus Malta (Olea europaea) von Maxim Shirshin',
        title: 'Olea europaea | Sieben Oliven aus Malta',
        captions: ['Sieben Oliven aus Malta'],
        width: 2000,
        height: 1428,
      },
    ],
    bioBlocks: [
      {
        type: 'lead',
        text: 'Maxim Shirshin ist Softwareentwickler und Künstler. Er versucht, die Natur in verschiedenen Formen und Gestalten mit künstlerischen Mitteln zu erfassen und ihre Pracht sowie ihre Unvollkommenheiten gleichermaßen darzustellen.',
      },
      {
        type: 'quote',
        text: 'Ich komme ursprünglich aus Moskau. An der Universität studierte ich Mathematik und Informatik und bin seit 2001 als Softwareentwickler tätig. Ich bin ein großer Fan meines IT-Berufs und habe an großen und spannenden Projekten für Unternehmen wie Yandex, Zalando, Shopify, Miro, Meta (Facebook) und JPMorgan Chase gearbeitet. 2013 zog ich nach Berlin, Deutschland und begann 2016 meine ersten Hobby-Experimente mit naturwissenschaftlicher Malerei. Seit 2024 wohne und arbeite ich in London, Großbritannien. Jetzt suche ich die perfekte Balance zwischen meiner Karriere im IT-Bereich und den Herausforderungen der botanischen Kunst.',
      },
      {
        type: 'paragraph',
        text: 'Maxim arbeitet mit Aquarellfarben und Farbstiften. Er interessiert sich auch für Pigmente, Herstellung der Farben und Archivierungseigenschaften von Kunstmaterialen. In seinen Werken stellt er nicht den Mensch, sondern die Lebewesen rund um uns Menschen in den Fokus.',
      },
      {
        type: 'quote',
        text: 'Unsere Gesellschaft engagiert sich in der Natur hauptsächlich durch Gewalt und Zerstörung. Die Kunst ist doch in der Lage, die Grausamkeit dieser Beziehung zu lindern, indem sie der Gesellschaft zeigt, dass die Dinge, die wir zerstören, immens schön und einzigartig sind.',
      },
    ],
    links: [
      {
        label: 'Instagram',
        text: '@max.shirshin',
        href: 'https://instagram.com/max.shirshin',
        external: true,
      },
      {
        label: 'Free E-Book “An Engineer Who Paints”',
        text: 'https://bit.ly/shirshin-ebook',
        href: 'https://bit.ly/shirshin-ebook',
        external: true,
      },
    ],
    portrait: {
      srcPath: 'gallery/maxim-shirshin/image-4.jpg',
      alt: 'Porträt von Maxim Shirshin',
      width: 768,
      height: 768,
    },
  },
  {
    slug: 'dr-sabine-loos',
    title: 'Dr. Sabine Loos',
    description: 'Botanische Kunst von Dr. Sabine Loos',
    coverImage: 'gallery/dr-sabine-loos/image-1.jpg',
    artworks: [
      {
        preview: 'gallery/dr-sabine-loos/image-1.jpg',
        full: 'gallery/dr-sabine-loos/image-1-full.jpg',
        alt: 'Orientalische Nieswurz (Helleborus orientalis), Aquarell auf Pergament von Dr. Sabine Loos',
        title: 'Aquarell auf Pergament | Orientalische Nieswurz (Helleborus orientalis)',
        captions: ['Aquarell auf Pergament', 'Orientalische Nieswurz (Helleborus orientalis)'],
        width: 1370,
        height: 2000,
        featuredOnHome: { slot: 'works', order: 2 },
        homeTitle: 'Orientalische Nieswurz',
        scientific: 'Helleborus orientalis · Aquarell auf Pergament',
      },
      {
        preview: 'gallery/dr-sabine-loos/image-2.jpg',
        full: 'gallery/dr-sabine-loos/image-2-full.jpg',
        alt: 'Efeu (Hedera helix) von Dr. Sabine Loos',
        title: 'Efeu (Hedera helix)',
        captions: ['Efeu (Hedera helix)'],
        width: 2000,
        height: 1946,
      },
      {
        preview: 'gallery/dr-sabine-loos/image-3.jpg',
        full: 'gallery/dr-sabine-loos/image-3-full.jpg',
        alt: 'Alpen-Mannstreu (Eryngium alpinum) von Dr. Sabine Loos',
        title: 'Alpen-Mannstreu (Eryngium alpinum)',
        captions: ['Alpen-Mannstreu (Eryngium alpinum)'],
        width: 1153,
        height: 1537,
        featuredOnHome: { slot: 'hero', order: 6 },
        homeTitle: 'Alpen-Mannstreu',
        scientific: 'Eryngium alpinum',
      },
    ],
    bioBlocks: [
      {
        type: 'lead',
        text: 'Sabine Loos lebt seit 1995 mit ihrer Familie im idyllischen Rudolstadt an der Saale, einem der Lieblingsorte Friedrich Schillers. Hier fertigt sie in ihrem idyllisch gelegenen Atelier unterhalb der Heidecksburg Botanische Illustrationen und Botanische Kunst.',
      },
      {
        type: 'quote',
        text: 'Ich studierte Biologie an der altehrwürdigen Friedrich-Schiller-Universität in Jena und an der ETH Zürich und promovierte in meinem Hauptfach Mikrobiologie über Sekundärmetaboliten in filamentösen Pilzen.',
      },
      {
        type: 'quote',
        text: 'Mein Nebenfach Botanik faszinierte mich ebenfalls. Besonders die Pharmakologie natürlicher pflanzlicher Sekundärmetabolite zog mich in ihren Bann. Als ich einen Anfängerkurs für Botanische Illustration bei Katja Katholing-Bloss belegte, fühlte es sich an, wie nach Hause zu kommen. Etwas Magisches passierte in mir an diesem Tag und ich wusste, dass Botanische Illustrationen mit meiner Zukunft verbunden sein würden. Botanische Kunst und Illustrationen verbinden meinen Kopf mit meinem Herzen. Es gibt nichts Schöneres für mich, als mit den Beinen zu baumeln und über den Blütenbau eines Doldenblütlers nachzudenken. Mit dem Pinsel in der Hand bin ich glücklich. Ich bin davon überzeugt, dass in jedem Menschen ein Künstler schlummert, den man einfach aufwecken muss.',
      },
      {
        type: 'quote',
        text: 'Nach vielen Stunden des Selbststudiums und Online-Kursen, die mir viel Freude bereiteten, beschloss ich, meine künstlerischen Fähigkeiten weiter zu vertiefen. \u00a0Seitdem studiere ich Botanische Illustration im Diplomstudiengang am Royal Botanical Garden Edinburgh. Den werde ich 2024 abschließen. Mein Herzensanliegen ist es, die historischen Wurzeln der Botanischen Illustration in Deutschland wieder zu beleben und die Botanische Kunst in Deutschland wieder aufblühen zu lassen.',
      },
      {
        type: 'quote',
        text: 'Herzliche Grüße',
      },
      {
        type: 'quote',
        text: 'Aus dem Botanischen Atelier unter dem Schlosshain',
      },
      {
        type: 'quote',
        text: 'Eure Sabine',
      },
    ],
    links: [
      {
        label: 'Website',
        text: 'www.sabine-loos.de',
        href: 'https://www.sabine-loos.de/',
        external: true,
      },
      {
        label: 'Instagram',
        text: '@losbine',
        href: 'https://instagram.com/losbine',
        external: true,
      },
      {
        label: 'Facebook',
        text: 'https://www.facebook.com/drsabineloos',
        href: 'https://www.facebook.com/drsabineloos',
        external: true,
      },
      {
        label: 'TikTok',
        text: '@sabineloosartist',
        href: 'https://www.tiktok.com/@sabineloosartist',
        external: true,
      },
    ],
    portrait: {
      srcPath: 'gallery/dr-sabine-loos/image-4.jpg',
      alt: 'Porträt von Dr. Sabine Loos',
      width: 768,
      height: 512,
    },
  },
  {
    slug: 'katja-katholing-bloss',
    title: 'Katja Katholing-Bloss',
    description: 'Botanische Kunst von Katja Katholing-Bloss',
    coverImage: 'gallery/katja-katholing-bloss/too-good-to-go-preview.jpg',
    artworks: [
      {
        preview: 'gallery/katja-katholing-bloss/too-good-to-go-preview.jpg',
        full: 'gallery/katja-katholing-bloss/too-good-to-go-full.jpg',
        alt: 'Too good to go von Katja Katholing-Bloss',
        title: 'Too good to go',
        captions: ['Too good to go'],
        width: 2000,
        height: 1387,
      },
      {
        preview: 'gallery/katja-katholing-bloss/image-2.jpg',
        full: 'gallery/katja-katholing-bloss/image-2-full.jpg',
        alt: 'Anemone von Katja Katholing-Bloss',
        title: 'Anemone',
        captions: ['Anemone'],
        width: 1765,
        height: 1926,
        featuredOnHome: { slot: 'hero', order: 5 },
        homeTitle: 'Anemone',
      },
      {
        preview: 'gallery/katja-katholing-bloss/image-3.jpg',
        full: 'gallery/katja-katholing-bloss/image-3-full.jpg',
        alt: 'Nuts all around von Katja Katholing-Bloss',
        title: 'Nuts all around',
        captions: ['Nuts all around'],
        width: 1936,
        height: 2000,
      },
    ],
    bioBlocks: [
      {
        type: 'lead',
        text: 'Alles begann im Jahr 2008 mit dem spontanem Besuch der Ausstellung “Botanica” im Botanischen Garten in Sydney. Dort begegnete Katja schier unglaublich realistisch und detailliert gezeichneten Pflanzen von botanischen Illustratoren und Künstlern.',
      },
      {
        type: 'paragraph',
        text: 'In Hof an der Saale, ganz im Norden Bayerns geboren und aufgewachsen, war Katja stehts von Blumen umgeben; das Blumengeschäft ihrer Mutter war wohl eine Inspiration, die sie bis heute nicht loslässt. Als gelernte Industriefachwirtin arbeitete Katja sowohl in Deutschland als auch mehr als ein Jahrzehnt in England und Australien. Im Jahr 2015 hat es sie dann in die Heimat zurückgezogen. Erst nach Bayreuth und seit 2019 wohnt sie wieder in ihrer Heimatstadt Hof.',
      },
      {
        type: 'paragraph',
        text: 'Ihre Ausbildung in der Botanischen Illustration hat Katja in mehreren Kursen in England, unter anderem bei dem leider bereits verstorbenen Stuart Lafford erhalten. Nach mehreren Fortbildungen wurde sie zur Kunstlehrerin für den Bereich Botanische Illustration - auf Englisch „Botanical Art“ - am Hereford College of Technology berufen.',
      },
      {
        type: 'paragraph',
        text: 'Mittlerweile ist Katja unter anderem Vorstandsmitglied in der Society of Botanical Artists (SBA, England), Mitglied der American Society of Botanical Artists (ASBA) sowie im Kunstverein Hof/Saale. Ihre Arbeiten hat sie bereits in mehreren Einzel- und Gemeinschafts-Ausstellungen in England und Deutschland gezeigt. Werke von ihr befinden sich in vielen Ländern in Privatbesitz, unter anderem in England, Australien, Italien und Dubai.',
      },
      {
        type: 'paragraph',
        text: 'Katja arbeitet als freischaffende Künstlerin und Dozentin für Botanische Illustration in Deutschland und Österreich. In ihrem Studio in Hof/Oberfranken bietet sie verschiedene Workshops sowie individuelle Intensiv-Einzel-Coachings an. Ihr vorrangiges Ziel ist es, diese einzigartige Art von Kunst in Deutschland wieder publik zu machen und dem Betrachter die wunderbare Welt der Pflanzen mit einem ganz speziellen Blick fürs Detail zu öffnen. Das ist Katjas Ziel, dafür “brennt” sie und hofft, dass sie auch dich begeistern kann.',
      },
    ],
    links: [
      {
        label: 'Website',
        text: 'https://katjakatholing-bloss.com',
        href: 'https://katjakatholing-bloss.com',
        external: true,
      },
      {
        label: 'Instagram',
        text: '@katjakatholingbloss',
        href: 'https://www.instagram.com/katjakatholingbloss',
        external: true,
      },
    ],
    portrait: {
      srcPath: 'gallery/katja-katholing-bloss/image-4.jpg',
      alt: 'Porträt von Katja Katholing-Bloss',
      width: 768,
      height: 512,
    },
  },
  {
    slug: 'sophie-crossart',
    title: 'Sophie Crossart',
    description: 'Botanische Kunst von Sophie Crossart',
    coverImage: 'gallery/sophie-crossart/image-1.jpg',
    artworks: [
      {
        preview: 'gallery/sophie-crossart/image-1.jpg',
        full: 'gallery/sophie-crossart/image-1-full.jpg',
        alt: 'Corylus colurna (Haselnuss), Aquarell auf Pergament',
        title: 'Corylus colurna (Haselnuss), Aquarell auf Pergament',
        captions: ['Corylus colurna (Haselnuss), Aquarell auf Pergament'],
        width: 708,
        height: 1000,
        featuredOnHome: { slot: 'works', order: 4 },
        homeTitle: 'Corylus colurna (Haselnuss)',
        scientific: 'Aquarell auf Pergament',
      },
      {
        preview: 'gallery/sophie-crossart/zea-mays-preview.jpg',
        full: 'gallery/sophie-crossart/zea-mays-full.jpg',
        alt: 'Zea mays var. indurata (Mais), Aquarell auf Papier',
        title: 'Zea mays var. indurata (Mais), Aquarell auf Papier',
        captions: ['Zea mays var. indurata (Mais), Aquarell auf Papier'],
        width: 1387,
        height: 2000,
        featuredOnHome: { slot: 'hero', order: 9 },
        homeTitle: 'Zea mays var. indurata (Mais)',
        scientific: 'Aquarell auf Papier',
      },
      {
        preview: 'gallery/sophie-crossart/paphiopedilum-gratrixianum-preview.jpg',
        full: 'gallery/sophie-crossart/paphiopedilum-gratrixianum-full.jpg',
        alt: 'Paphiopedilum gratrixianum (Frauenschuh), Aquarell auf Papier',
        title: 'Paphiopedilum gratrixianum (Frauenschuh), Aquarell auf Papier',
        captions: ['Paphiopedilum gratrixianum (Frauenschuh), Aquarell auf Papier'],
        width: 2000,
        height: 1982,
      },
    ],
    bioBlocks: [
      {
        type: 'lead',
        text: 'Sophie Crossart (geb. 1989) ist eine botanische Künstlerin und Illustratorin, deren Aquarelle die Schönheit der Natur feiern.',
      },
      {
        type: 'paragraph',
        text: 'In ihren Aquarellen auf Papier und Pergament widmet sie sich einzelnen Blüten, Samenständen und saisonalen Pflanzen, die sie in einem ausgesprochen realistischen Stil darstellt. Das Malen ist für sie eine Art, die Naturschätze, die sie in ihrem Garten kultiviert oder in der ländlichen Umgebung ihres Ateliers entdeckt, zu sammeln, zu erforschen und besser zu verstehen.',
      },
      {
        type: 'paragraph',
        text: 'Anstatt ihre Motive einfach nur zu dokumentieren, versucht sie, das Wesen ihrer Begegnungen mit ihnen einzufangen und in bleibende Erinnerungen zu verwandeln. Es entstehen Bilder, die zugleich gegenwärtig und erinnert, wirklich und imaginär wirken.',
      },
      {
        type: 'paragraph',
        text: 'Sophie wurde in den Niederlanden geboren und hat lange Zeit in München und Heidelberg gelebt. Sie studierte Kunstgeschichte in den Niederlanden und Deutschland und promovierte in München. Ihre Werke sind geprägt von ihrer akademischen Forschung nach der historischen Abbildung des Alltags und der Natur. Als Mitglied der Society of Botanical Artists in Großbritannien, der Vereniging voor Botanisch Kunstenaars in den Niederlanden und Gründungsmitglied des Deutschen Vereins für Botanische Kunst ist sie fest in der botanischen Kunstszene etabliert und international anerkannt. Sie arbeitet für private und geschäftliche Kunden weltweit und hat auf Instagram unter @sophiecrossart eine große Anhängerschaft.',
      },
      {
        type: 'paragraph',
        text: 'Als begeisterte Lehrerin teilt sie gerne ihr Wissen und legt einen Schwerpunkt auf die Freude des Beobachtens und das Entdecken der Natur. Ihr Buch „Botanicals, Naturmotive in Aquarell malen“ wurde 2024 vom EMF Verlag veröffentlicht.',
      },
    ],
    links: [
      {
        label: 'Homepage',
        text: 'www.sophiecrossart.com',
        href: 'https://www.sophiecrossart.com',
        external: true,
      },
      {
        label: 'Instagram',
        text: 'www.instagram.com/sophiecrossart',
        href: 'https://www.instagram.com/sophiecrossart',
        external: true,
      },
      {
        label: 'E-mail',
        text: 'contact@sophiecrossart.com',
        href: 'mailto:contact@sophiecrossart.com',
      },
    ],
    portrait: {
      srcPath: 'gallery/sophie-crossart/portrait.jpg',
      alt: 'Porträt von Sophie Crossart',
      width: 800,
      height: 533,
    },
  },
  {
    slug: 'ines-kamper',
    title: 'Ines Kamper',
    description: 'Botanische Kunst von Ines Kamper',
    coverImage: 'gallery/ines-kamper/image-1.jpg',
    artworks: [
      {
        preview: 'gallery/ines-kamper/image-1.jpg',
        full: 'gallery/ines-kamper/image-1-full.jpg',
        alt: 'Botanische Illustration von Ines Kamper (Werk 1)',
        width: 1500,
        height: 2000,
      },
      {
        preview: 'gallery/ines-kamper/image-2.jpg',
        full: 'gallery/ines-kamper/image-2-full.jpg',
        alt: 'Botanische Illustration von Ines Kamper (Werk 2)',
        width: 1382,
        height: 2000,
        featuredOnHome: { slot: 'works', order: 3 },
        homeTitle: 'Orchidee',
        scientific: 'Botanische Illustration',
      },
      {
        preview: 'gallery/ines-kamper/image-3.jpg',
        full: 'gallery/ines-kamper/image-3-full.jpg',
        alt: 'Botanische Illustration von Ines Kamper (Werk 3)',
        width: 2000,
        height: 1324,
      },
    ],
    bioBlocks: [
      {
        type: 'lead',
        text: 'Ines Kamper ist eine Malerin und Illustratorin aus Norddeutschland. Sie\nlebt mit ihrer Familie in der Nähe von Hamburg.',
      },
      {
        type: 'paragraph',
        text: 'In ihrer Kindheit ist sie viel in der Natur herumgestromert und interessierte sich schon früh für Blumen, Käfer und andere Insekten. In der Grundschule ist ihr künstlerisches Talent zum ersten mal aufgefallen. Eines ihrer Bilder gewann einen landesweiten Wettbewerb. Ihr Interesse erlosch aber abrupt als sie einer Begabtenklasse für Kunst zugeteilt wurde,\ndie von einer herrischen und kaltherzigen Lehrerin geleitet wurde.',
      },
      {
        type: 'paragraph',
        text: '\nNach ihrer Ausbildung und ihrem Studium zum Ingenieur für Keramik, verbrachte sie einige Zeit im Ausland, in Großbritannien. Zurück in Norddeutschland arbeitete sie dann in der Werbung. Auf ihren vielen Reisen rund um die Welt, entdeckte sie ihre Liebe zur Natur und zur Kunst wieder. Sie nahm Zeichenunterricht und an Workshops für Botanical\nIllustration teil, unter anderem bei Jessica Sheperd in London und Elaine Searle in Italien. Nach 2 jähriger Ausbildung (Distance Diploma Course) bei der Society of Botanical Artists (SBA) erhielt Ines Kamper ihr Diplom für Botanical Illustration.',
      },
    ],
    links: [
      {
        label: 'Instagram',
        text: '@ines_kamper2020',
        href: 'https://www.instagram.com/ines_kamper2020',
        external: true,
      },
      {
        label: 'E-Mail',
        text: 'ines_witt@yahoo.de',
        href: 'mailto:ines_witt@yahoo.de',
      },
    ],
    portrait: {
      srcPath: 'gallery/ines-kamper/image-4.jpg',
      alt: 'Porträt von Ines Kamper',
      width: 446,
      height: 446,
    },
  },
  {
    slug: 'margitta-baum',
    title: 'Margitta Baum',
    description: 'Botanische Kunst von Margitta Baum, VBKD Premium Mitglied',
    coverImage: 'gallery/margitta-baum/cattleya-golden-boy-preview.jpg',
    artworks: [
      {
        preview: 'gallery/margitta-baum/cattleya-golden-boy-preview.jpg',
        full: 'gallery/margitta-baum/cattleya-golden-boy-full.jpg',
        alt: 'Botanische Darstellung einer Cattleya-Orchidee mit violetten und gelben Blüten',
        title: 'Cattleya-Hybride ‘Golden Boy’',
        captions: ['Cattleya-Hybride ‘Golden Boy’'],
        width: 2008,
        height: 2600,
        featuredOnHome: { slot: 'hero', order: 2 },
        homeTitle: 'Cattleya-Hybride ‚Golden Boy‘',
        scientific: 'Cattleya',
      },
      {
        preview: 'gallery/margitta-baum/fruehlingsblumen-preview.jpg',
        full: 'gallery/margitta-baum/fruehlingsblumen-full.jpg',
        alt: 'Komposition verschiedener Frühlingsblumen',
        title: 'Komposition Frühlingsblumen',
        captions: ['Komposition Frühlingsblumen'],
        width: 1917,
        height: 2600,
      },
      {
        preview: 'gallery/margitta-baum/rosen-eddy-mitchell-preview.jpg',
        full: 'gallery/margitta-baum/rosen-eddy-mitchell-full.jpg',
        alt: 'Botanische Darstellung dunkelroter Rosen der Sorte Eddy Mitchell',
        title: 'Rosen ‘Eddy Mitchell’',
        captions: ['Rosen ‘Eddy Mitchell’'],
        width: 2103,
        height: 2600,
        featuredOnHome: { slot: 'hero', order: 11 },
        homeTitle: 'Rosen ‚Eddy Mitchell‘',
        scientific: 'Rosa',
      },
    ],
    bioBlocks: [
      {
        type: 'paragraph',
        text: 'geb.11.11.1953 in Dresden, wohnhaft in Dresden',
      },
      {
        type: 'paragraph',
        text: 'Meine künstlerische Arbeit verbindet eine langjährige Auseinandersetzung mit textilen Techniken und Materialien mit meiner heutigen Leidenschaft für die botanische Illustration. Nach einer frühen Förderung im Malen und Zeichnen durch den Maler und Bildweber Richard Sander sowie Ausbildungen im gestalterischen und textilen Bereich widme ich mich seit etwa 2016 wieder intensiv der Malerei und dem Zeichnen.',
      },
      {
        type: 'paragraph',
        text: 'Im Mittelpunkt meiner Arbeit stehen Pflanzenporträts, Einzelblüten und Blätter sowie botanisch inspirierte Kompositionen. Mit Aquarell, Graphit und Farbstiften versuche ich, die charakteristischen Merkmale meiner Motive möglichst präzise und naturgetreu wiederzugeben. Dabei interessieren mich besonders das Zusammenspiel von Farbe, Form und Größe sowie die feinen Strukturen und individuellen Besonderheiten jeder Pflanze.',
      },
      {
        type: 'paragraph',
        text: 'Durch autodidaktisches Studium, Kurse und den Austausch mit anderen Künstlerinnen vertiefe ich kontinuierlich meine Kenntnisse und entwickle meine künstlerische Ausdrucksweise weiter. 2026 schloss ich erfolgreich den zweieinhalbjährigen Distance Learning Diploma Course der SBA ab.',
      },
      {
        type: 'paragraph',
        text: 'Seit 2023 bin ich Mitglied im Verein Botanische Kunst Deutschland. Meine Arbeit ist geprägt von genauer Beobachtung, der Freude am Detail und dem Wunsch, die Schönheit und Einzigartigkeit der Pflanzenwelt sichtbar zu machen.',
      },
    ],
    links: [
      {
        label: 'E-mail',
        text: 'margittabaum@web.de',
        href: 'mailto:margittabaum@web.de',
      },
    ],
  },
  {
    slug: 'bettina-buecker',
    title: 'Bettina Bücker',
    description: 'Botanische Kunst von Bettina Bücker, VBKD Premium Mitglied',
    coverImage: 'gallery/bettina-buecker/daucus-carota-preview.webp',
    artworks: [
      {
        preview: 'gallery/bettina-buecker/daucus-carota-preview.webp',
        full: 'gallery/bettina-buecker/daucus-carota-full.webp',
        alt: 'Botanische Illustration der Wilden Möhre (Daucus carota)',
        title: 'Daucus carota',
        captions: ['Daucus carota'],
        width: 1804,
        height: 1528,
      },
      {
        preview: 'gallery/bettina-buecker/rosa-rugosa-preview.webp',
        full: 'gallery/bettina-buecker/rosa-rugosa-full.webp',
        alt: 'Botanische Illustration der Kartoffelrose (Rosa rugosa)',
        title: 'Rosa rugosa',
        captions: ['Rosa rugosa'],
        width: 2039,
        height: 2621,
        featuredOnHome: { slot: 'hero', order: 1 },
        homeTitle: 'Kartoffelrose',
        scientific: 'Rosa rugosa',
      },
      {
        preview: 'gallery/bettina-buecker/bettina-buecker-cimicifuga-racemosa-preview.jpg',
        full: 'gallery/bettina-buecker/bettina-buecker-cimicifuga-racemosa-full.jpg',
        alt: 'Botanische Illustration von Cimicifuga racemosa von Bettina Bücker',
        title: 'Cimicifuga racemosa',
        captions: ['Cimicifuga racemosa'],
        width: 3153,
        height: 4134,
        featuredOnHome: { slot: 'hero', order: 12 },
        homeTitle: 'Cimicifuga racemosa',
        scientific: 'Farbstift & Graphit',
      },
    ],
    bioBlocks: [
      {
        type: 'lead',
        text: 'Bettina Bücker lebt und arbeitet in Hamburg.',
      },
      {
        type: 'paragraph',
        text: 'Die Leidenschaft für Botanische Kunst hat sie erst in den letzten Jahren entdeckt.',
      },
      {
        type: 'paragraph',
        text: "Ganz norddeutsch, mit viel Weite in der Landschaft und viel Liebe zur Natur, bin ich in der Nähe von Bremen aufgewachsen.\nNach einem Grafik-Design Studium führte mein Weg mich nach Hamburg. Eine langjährige Tätigkeit in Design-Agenturen förderte und vertiefte die Auseinandersetzung mit der gestalterischen Arbeit im Detail.\nErst im Jahre 2020 entdeckte ich die Botanische Kunst für mich.\nEine 2 1/2 jährige Ausbildung der 'Society of Botanical Artists‘ SBA, GB, dem ‚Distance Learning Diploma Course‘ folgte und wurde erfolgreich mit Auszeichnung und ‚Award for Excellence‘ abgeschlossen.",
      },
      {
        type: 'paragraph',
        text: 'Seitdem steht die Arbeit als Botanische Künstlerin im Vordergrund.\nIch arbeite überwiegend mit Farbstift und Graphit auf Papier.\nBotanisch-wissenschaftliche Präzision in der Pflanzendarstellung ist mir genauso wichtig wie Komposition im Format und Schönheit im Detail.',
      },
      {
        type: 'paragraph',
        text: 'In meinem Studio in Hamburg arbeite ich frei für Ausstellungen aber auch im Auftrag für z.B. Naturschutzverbände und für privat.\nTeilnahme an div. Ausstellungen im In- und Ausland.',
      },
      {
        type: 'paragraph',
        text: 'Wir, als Botanische Künstler, knüpfen an, an die Tradition der botanisch- wissenschaftlichen Arbeiten früherer Jahrhunderte. Es ist wichtig wieder Wahrnehmung und Begeisterung für die Schönheit und Vielfalt der Natur zu wecken, in der Hoffnung, mit unserer Arbeit einen Beitrag zu deren Erhaltung zu leisten.',
      },
    ],
    links: [
      {
        label: 'Instagram',
        text: 'studio_b_hh',
        href: 'https://www.instagram.com/studio_b_hh/',
        external: true,
      },
      {
        label: 'Homepage',
        text: 'www.bettinabueckerbotanicalart.de',
        href: 'https://www.bettinabueckerbotanicalart.de',
        external: true,
      },
    ],
    portrait: {
      srcPath: 'gallery/bettina-buecker/portrait.jpg',
      alt: 'Porträt von Bettina Bücker',
      width: 898,
      height: 1137,
    },
  },
  {
    slug: 'kailin-weitkamper',
    title: 'Dr. Kailin Weitkämper',
    description: 'Botanische Kunst von Dr. Kailin Weitkämper, VBKD Premium Mitglied',
    coverImage: 'gallery/kailin-weitkamper/insular-woodiness-tenerife.jpg',
    artworks: [
      {
        preview: 'gallery/kailin-weitkamper/insular-woodiness-tenerife.jpg',
        full: 'gallery/kailin-weitkamper/insular-woodiness-tenerife-full.jpg',
        alt: 'Insular Woodiness, Tenerife',
        title: 'Insular Woodiness, Tenerife',
        captions: ['Insular Woodiness, Tenerife'],
        width: 4968,
        height: 7026,
        featuredOnHome: { slot: 'hero', order: 3 },
        homeTitle: 'Insular Woodiness, Tenerife',
        scientific: 'Aquarell & Tinte',
      },
      {
        preview: 'gallery/kailin-weitkamper/compositae.jpg',
        full: 'gallery/kailin-weitkamper/compositae-full.jpg',
        alt: 'Compositae',
        title: 'Compositae',
        captions: ['Compositae'],
        width: 9921,
        height: 14031,
        featuredOnHome: { slot: 'hero', order: 8 },
        homeTitle: 'Compositae',
        scientific: 'Aquarell & Tinte',
      },
      {
        preview: 'gallery/kailin-weitkamper/coniferae.jpg',
        full: 'gallery/kailin-weitkamper/coniferae-full.jpg',
        alt: 'Coniferae',
        title: 'Coniferae',
        captions: ['Coniferae'],
        width: 6314,
        height: 4464,
      },
    ],
    bioBlocks: [
      {
        type: 'paragraph',
        text: 'Dr. Kailin Weitkämper wurde in West Yorkshire in Nordengland geboren und besitzt die britische und deutsche Staatsbürgerschaft. Sie lebt in Herrsching, Bayern.',
      },
      {
        type: 'paragraph',
        text: 'Ursprünglich aus Großbritannien, erwarb sie von 2015 bis 2018 an der Universität Oxford, Merton College, einen Bachelorabschluss in Biologie. 2019 zog sie nach Deutschland, wo sie von 2019 bis 2021 einen Master in Evolution, Ecology, and Systematics und von 2021 bis 2026 eine Promotion in Systematischer Botanik an der Ludwig-Maximilians-Universität München absolvierte.',
      },
      {
        type: 'paragraph',
        text: 'Im Rahmen ihres Bachelorstudiums nahm sie 2017 an einer botanischen Exkursion nach Teneriffa teil. Dort öffnete ihr ein leidenschaftlicher Dozent die Augen für die wunderschöne Vielfalt der Pflanzenformen. Seitdem beschäftigt sie sich parallel zu ihrer wissenschaftlichen Arbeit mit botanischer Kunst und arbeitet vornehmlich mit Aquarell und Tinte.',
      },
      {
        type: 'paragraph',
        text: '2023 wurde sie mit ihrem Aquarell „Coniferae“ als nominierte und ausgestellte Künstlerin der Young Botanical Artist Competition der Shirley Sherwood Collection in Kew, London, ausgewählt. Dort lernte sie Carolina M. Correia kennen. Gemeinsam zeigten sie im Sommer 2025 im Botanischen Garten München-Nymphenburg die Ausstellung „Divergenz und Konvergenz: ein illustrierter Führer durch die Evolution der Pflanzen“.',
      },
      {
        type: 'paragraph',
        text: 'Ihr wissenschaftlicher Hintergrund liegt in der evolutionären Biologie sowie in der Phylogenie und Systematik der Pflanzen. Deshalb ist es ihr besonders wichtig, dass ihre botanische Kunst auf Prinzipien der Pflanzenevolution gründet. Sie zeigt etwa Phänomene wie konvergente Evolution oder die Vielfalt der Formen innerhalb einer taxonomischen Gruppe, beispielsweise einer Gattung oder Familie.',
      },
      {
        type: 'paragraph',
        text: 'Im VBKD engagiert sie sich im Beirat und nahm an Vereinsausstellungen teil, darunter „Ein Klostergarten“ im Kloster Seligenstadt sowie „Orchids Orchids Orchids“ im Rahmen der World Orchid Conference 2026 in Dresden.',
      },
    ],
    links: [
      {
        label: 'Website',
        text: 'www.kailin.de',
        href: 'https://www.kailin.de/',
        external: true,
      },
      {
        label: 'Instagram',
        text: '@kailin_sun_botanical_artist',
        href: 'https://www.instagram.com/kailin_sun_botanical_artist/',
        external: true,
      },
    ],
  },
]

export function getFeaturedArtworks(slot: 'hero' | 'works'): FeaturedArtwork[] {
  const matched: Array<{ order: number; item: FeaturedArtwork }> = []

  for (const member of galleries) {
    for (const artwork of member.artworks) {
      if (artwork.featuredOnHome?.slot === slot) {
        matched.push({
          order: artwork.featuredOnHome.order,
          item: {
            srcPath: artwork.preview,
            alt: artwork.alt,
            title: artwork.homeTitle ?? artwork.title ?? '',
            scientific: artwork.scientific ?? '',
            artist: member.title,
            href: `/${member.slug}`,
            width: artwork.width,
            height: artwork.height,
          },
        })
      }
    }
  }

  matched.sort((a, b) => a.order - b.order)
  return matched.map((entry) => entry.item)
}
