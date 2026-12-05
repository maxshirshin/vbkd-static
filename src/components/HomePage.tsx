import { AboutBotanicalArtSection } from '@/components/home/AboutBotanicalArtSection'
import { HeroSection } from '@/components/home/HeroSection'
import { MemberWorksSection } from '@/components/home/MemberWorksSection'
import { NewsSection } from '@/components/home/NewsSection'
import { WorkshopsMembershipSection } from '@/components/home/WorkshopsMembershipSection'

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden bg-background font-body text-primary-dark">
      <HeroSection />
      <AboutBotanicalArtSection />
      <MemberWorksSection />
      <NewsSection />
      <WorkshopsMembershipSection />
    </div>
  )
}
