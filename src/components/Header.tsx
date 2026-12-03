import { usePageContext } from 'vike-react/usePageContext'
import { CDNImage } from '@/components/ui/CDNImage'

const navLinks = [
  { label: 'Galerie', href: '/mitglieder' },
  { label: 'News', href: '/news' },
  { label: 'Workshops', href: '/workshops-and-shows' },
  { label: 'Über uns', href: '/uber-uns' },
  { label: 'Mitgliedschaft', href: '/mitgliedschaft' },
  { label: 'Kontakt', href: '/kontakt' },
  { label: 'Für Mitglieder', href: 'https://mitgliederbereich.vereinbotanischekunst.de/' },
]

export function Header() {
  const { urlPathname } = usePageContext()

  return (
    <header className="border-b border-[#7E5134]/35 bg-[#F7F6F2] font-['Inter'] text-[#1C2B24]">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-6 sm:px-8 lg:px-12">
        <a
          href="/"
          className="flex flex-col items-center gap-3 text-center !text-[#1C2B24] !no-underline sm:flex-row sm:text-left"
        >
          <CDNImage
            srcPath="logo.png"
            alt="VBKD Logo"
            loading="eager"
            className="h-12 w-12 shrink-0 object-contain"
          />
          <span className="font-['Cormorant_Garamond'] text-xl font-semibold tracking-wide text-[#1C2B24] sm:text-2xl">
            VBKD — Verein Botanische Kunst Deutschland e.V.
          </span>
        </a>

        <nav
          aria-label="Hauptnavigation"
          className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-2 border-t border-[#7E5134]/25 pt-4 sm:gap-x-4"
        >
          {navLinks.map((item) => {
            const isExternal = item.href.startsWith('http')
            const isActive =
              !isExternal && (urlPathname === item.href || urlPathname.startsWith(`${item.href}/`))

            return (
              <a
                key={item.href}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center justify-center rounded-sm px-3 py-2 text-base font-medium !text-[#1C2B24] !no-underline transition-colors hover:bg-[#FFFFFF] hover:!text-[#1C2B24]${isActive ? ' bg-[#FFFFFF]' : ''}`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
