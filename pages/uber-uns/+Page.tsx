export default Page

import { CDNImage } from '@/components/ui/CDNImage'
import { Heading } from '@/components/ui/Heading'
import { Prose } from '@/components/ui/Prose'
import { Grid, Col } from '@/components/ui/Layout'

function Page() {
  return (
    <Grid>
      <Col lg={12} md={12} sm={12}>
        <Heading as="h1" className="text-center">
          Über uns
        </Heading>
        <Prose>
          <p>
            Der gemeinnützige Verein für Botanische Kunst Deutschland (VBKD) wurde im September 2022
            von Botanischen Künstlern aus Deutschland gegründet.
          </p>
          <p>
            Wir sind alle Liebhaber der Botanischen Kunst, die uns an unterschiedlichen Punkten
            unseres Lebens verzaubert hat. Unser Ziel ist es, in der Tradition Georg Ehrets, Sibylla
            Merians und Ernst Häckels die Botanische Kunst in Deutschland wieder aufleben zu lassen,
            sie zu fördern und ihre moderne Entwicklung zu begleiten.
          </p>
          <p>
            Wir förderen das Bewusstsein und das Verständnis für Botanische Kunst im Verein durch
            Veranstaltungen und Ausstellungen. Wir schaffen für unsere Mitglieder Möglichkeiten,
            ihre Kunstwerke einem breiten Publikum zu präsentieren. Weiterhin wollen wir die
            Techniken und Fähigkeiten unserer Mitglieder durch Workshops und Austausch verbessern.
          </p>
          <p className="mt-8">
            <strong>Die Künstler, die an der Gründung des Vereins beteiligt waren:</strong>
            <br />
            <a href="/audrey-reilly">Audrey Reilly</a>, <a href="/dr-sabine-loos">Dr Sabine Loos</a>
            , <a href="/sue-henon">Sue Hénon</a>, <a href="/maxim-shirshin">Maxim Shirshin</a>,{' '}
            <a href="/sophie-crossart">Sophie Crossart</a>, <a href="/ines-kamper">Ines Kamper</a>,
            Daniel Rupić
          </p>
        </Prose>

        <figure className="mx-auto mt-10 max-w-3xl border border-accent/30 bg-surface p-4 sm:p-5">
          <a href="/ausstellung-marz-2023" className="block overflow-hidden bg-surface-muted">
            <CDNImage
              srcPath="ausstellung-marz-2023/banner.jpg"
              alt="Ausstellungsplakat Plantae Selectae – gestern und heute (Gründungs-Ausstellung 2023)"
              width={960}
              height={476}
              className="h-auto w-full object-contain"
            />
          </a>
          <figcaption className="mt-3 text-sm text-text-muted">
            Plakat zur Gründungs-Ausstellung des VBKD „Plantae Selectae – gestern und heute“ (2023)
            in Rudolstadt.{' '}
            <a href="/ausstellung-marz-2023" className="text-accent hover:text-accent-dark">
              Mehr zur Ausstellung →
            </a>
          </figcaption>
        </figure>
      </Col>
    </Grid>
  )
}
