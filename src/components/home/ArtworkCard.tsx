import { CDNImage } from '@/components/ui/CDNImage'
import type { FeaturedArtwork } from '@/data/galleries'

export interface ArtworkCardProps {
  item: FeaturedArtwork
  variant: 'hero' | 'showcase'
  loading?: 'eager' | 'lazy'
}

export function ArtworkCard({ item, variant, loading }: ArtworkCardProps) {
  if (variant === 'hero') {
    return (
      <figure className="flex flex-col border border-accent/30 bg-surface p-4 shadow-xs sm:p-5">
        <a
          href={item.href}
          className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-surface text-primary-dark no-underline"
        >
          <CDNImage
            srcPath={item.srcPath}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading={loading ?? 'eager'}
            className="h-full max-h-full w-full max-w-full object-contain"
          />
        </a>
        <figcaption className="mt-4 border-t border-accent/25 pt-3">
          <p className="font-heading text-2xl font-medium text-primary-dark">{item.title}</p>
          <p className="mt-1 text-sm text-text-muted">
            {item.scientific ? (
              <>
                <span className="italic">{item.scientific}</span> ·{' '}
              </>
            ) : null}
            {item.artist}
          </p>
        </figcaption>
      </figure>
    )
  }

  return (
    <article className="flex flex-col border border-accent/50 bg-background p-4 text-primary-dark">
      <a
        href={item.href}
        className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-surface p-4 text-primary-dark no-underline"
      >
        <CDNImage
          srcPath={item.srcPath}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading={loading ?? 'lazy'}
          className="h-full max-h-full w-full max-w-full object-contain"
        />
      </a>
      <div className="mt-4 flex flex-1 flex-col justify-between border-t border-accent/30 pt-3">
        <div>
          <p className="text-sm font-semibold text-text-muted">{item.artist}</p>
          <h3 className="mt-1 font-heading text-2xl leading-snug font-medium text-primary-dark">
            {item.title}
          </h3>
          <p className="mt-1 text-sm text-text-muted italic">{item.scientific}</p>
        </div>
        <a
          href={item.href}
          className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark no-underline hover:opacity-80"
        >
          Zur Galerie →
        </a>
      </div>
    </article>
  )
}
