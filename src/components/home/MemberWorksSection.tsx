import { ArtworkCard } from '@/components/home/ArtworkCard'
import { SectionHeader } from '@/components/home/SectionHeader'
import { getFeaturedArtworks } from '@/data/galleries'

const memberWorks = getFeaturedArtworks('works')

export function MemberWorksSection() {
  return (
    <section className="w-full bg-primary-dark text-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <SectionHeader
          title="Werke unserer Mitglieder"
          tone="dark"
          bordered
          action={{
            label: 'Alle Galerien entdecken →',
            href: '/mitglieder',
            variant: 'outline-light',
          }}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {memberWorks.map((work) => (
            <ArtworkCard key={work.srcPath} item={work} variant="showcase" />
          ))}
        </div>
      </div>
    </section>
  )
}
