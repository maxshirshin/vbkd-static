import { useSyncExternalStore } from 'react'
import { ArtworkCard } from '@/components/home/ArtworkCard'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { getFeaturedArtworks, type FeaturedArtwork } from '@/data/galleries'

const heroArtworks = getFeaturedArtworks('hero')
const HERO_DISPLAY_COUNT = 3
const initialHeroArtworks = heroArtworks.slice(0, HERO_DISPLAY_COUNT)

function pickRandomHeroArtworks(pool: FeaturedArtwork[], count: number): FeaturedArtwork[] {
  const shuffled = [...pool]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  const picked: FeaturedArtwork[] = []
  const seenArtists = new Set<string>()

  for (const item of shuffled) {
    if (picked.length >= count) break
    if (!seenArtists.has(item.artist)) {
      seenArtists.add(item.artist)
      picked.push(item)
    }
  }

  for (const item of shuffled) {
    if (picked.length >= count) break
    if (!picked.includes(item)) {
      picked.push(item)
    }
  }

  return picked
}

const clientHeroArtworks =
  typeof window !== 'undefined'
    ? pickRandomHeroArtworks(heroArtworks, HERO_DISPLAY_COUNT)
    : initialHeroArtworks

const noopSubscribe = () => () => {}

export function HeroSection() {
  const displayedArtworks = useSyncExternalStore(
    noopSubscribe,
    () => clientHeroArtworks,
    () => initialHeroArtworks,
  )

  return (
    <section className="border-b border-accent/30 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium tracking-[0.14em] text-text-muted uppercase">
            Gemeinnütziger Verein · Gegründet im September 2022
          </p>
          <h1 className="mt-4 font-heading text-4xl leading-tight font-semibold text-primary-dark sm:text-5xl lg:text-6xl">
            Verein Botanische Kunst Deutschland e.V.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-text-muted sm:text-lg">
            Der gemeinnützige Verein für Botanische Kunst Deutschland (VBKD) wurde im September 2022
            von Botanischen Künstlern aus Deutschland gegründet. Unser Ziel ist es, die Botanische
            Kunst in Deutschland in der Tradition Georg Ehrets, Sibylla Merians und Ernst Häckels
            wieder aufleben zu lassen, zu fördern und ihre moderne Entwicklung zu begleiten.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href="/mitglieder" variant="primary">
              Zur Galerie
            </ButtonLink>
            <ButtonLink href="/uber-uns" variant="outline">
              Über den Verein
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {displayedArtworks.map((item) => (
            <ArtworkCard key={item.srcPath} item={item} variant="hero" loading="eager" />
          ))}
        </div>
      </div>
    </section>
  )
}
