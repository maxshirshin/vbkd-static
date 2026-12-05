import { SectionHeader } from '@/components/home/SectionHeader'
import { CDNImage } from '@/components/ui/CDNImage'
import { homeNewsCards } from '@/data/news'

export function NewsSection() {
  return (
    <section className="border-b border-accent/30 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <SectionHeader
          title="Neuigkeiten & Ausstellungen"
          tone="light"
          action={{
            label: 'Alle Neuigkeiten →',
            href: '/news',
            variant: 'outline',
          }}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {homeNewsCards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col border border-accent/30 bg-surface p-5"
            >
              <a
                href={card.href}
                className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-surface-muted p-3 text-primary-dark no-underline"
              >
                <CDNImage
                  srcPath={card.image}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  className="h-full max-h-full w-full max-w-full object-contain"
                />
              </a>
              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-accent uppercase">
                    {card.category}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl leading-snug font-semibold text-primary-dark">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-text-muted">{card.summary}</p>
                </div>
                <a
                  href={card.href}
                  className="mt-5 inline-flex min-h-11 items-center border-t border-accent/25 pt-3 text-base font-medium text-primary-dark no-underline hover:opacity-80"
                >
                  {card.linkLabel} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
