import { ButtonLink } from '@/components/ui/ButtonLink'
import { CDNImage } from '@/components/ui/CDNImage'

export function AboutBotanicalArtSection() {
  return (
    <section className="border-b border-accent/30 bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-20">
        <div>
          <h2 className="font-heading text-3xl leading-tight font-semibold text-primary-dark sm:text-4xl">
            Was ist botanische Kunst?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-muted">
            Botanische Kunst ist der Schnittpunkt von Wissenschaft und Kunst. Sie ist die
            sorgfältige und kunstvolle Darstellung von Pflanzen, Pilzen und Flechten auf der
            Grundlage direkter Beobachtung und eines gründlichen Verständnisses ihrer Struktur.
          </p>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            Jedes botanische Kunstwerk muss botanisch korrekt sein und Form, Farbe, Proportionen
            sowie charakteristische Merkmale originalgetreu wiedergeben. Gleichzeitig schafft der
            Künstler eine ästhetisch ansprechende Komposition.
          </p>
          <div className="mt-7">
            <ButtonLink href="/was-ist-botanische-kunst" variant="secondary">
              Mehr über botanische Kunst →
            </ButtonLink>
          </div>
        </div>

        <figure className="border border-accent/30 bg-surface-muted p-4 sm:p-5">
          <div className="overflow-hidden bg-surface">
            <CDNImage
              srcPath="gallery/audrey-reilly/image-1.jpg"
              alt="Asiatische Apfelbirne (Pyrus pyrifolia) von Audrey Reilly"
              width={1414}
              height={2000}
              className="h-auto max-h-[420px] w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 text-sm text-text-muted">
            Asiatische Apfelbirne (<span className="italic">Pyrus pyrifolia</span>) ·{' '}
            <a
              href="/audrey-reilly"
              className="text-primary-dark underline decoration-accent/50 underline-offset-2 hover:opacity-80"
            >
              Audrey Reilly
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
