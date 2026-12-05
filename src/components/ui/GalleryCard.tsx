import { CDNImage } from '@/components/ui/CDNImage'

interface GalleryCardProps {
  slug: string
  title: string
  description: string
  coverImage?: string
}

export function GalleryCard({ slug, title, description, coverImage }: GalleryCardProps) {
  return (
    <a
      href={`/${slug}`}
      className="group flex h-full flex-col border border-accent/30 bg-surface p-4 text-primary-dark no-underline shadow-xs transition-shadow hover:shadow-md sm:p-5"
    >
      {coverImage ? (
        <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-surface">
          <CDNImage
            srcPath={coverImage}
            alt={`${title} — cover`}
            className="h-full max-h-full w-full max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex aspect-[4/5] w-full items-center justify-center bg-surface-muted">
          <span className="text-sm text-text-light">Bild fehlt</span>
        </div>
      )}
      <div className="mt-4 border-t border-accent/25 pt-3">
        <h2 className="font-heading text-2xl font-medium text-primary-dark">{title}</h2>
        <p className="mt-1 text-sm text-text-muted">{description}</p>
      </div>
    </a>
  )
}
