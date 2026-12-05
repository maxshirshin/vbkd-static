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

function resolveHref(href: string, baseUrl?: string) {
  if (!baseUrl || href.startsWith('http://') || href.startsWith('https://')) {
    return href
  }
  const normalizedBase = baseUrl.replace(/\/$/, '')
  const normalizedPath = href.startsWith('/') ? href : `/${href}`
  return `${normalizedBase}${normalizedPath}`
}

export interface HeaderViewProps {
  activePathname?: string
  activeHref?: string
  baseUrl?: string
}

/**
 * Pure presentation Header component usable both in Vike pages and standalone HTML/CSS snapshot exports.
 */
export function HeaderView({ activePathname, activeHref, baseUrl }: HeaderViewProps) {
  const normalizedBase = baseUrl?.replace(/\/$/, '')
  const homeHref = resolveHref('/', baseUrl)

  return (
    <header className="border-b border-accent/35 bg-background font-body text-primary-dark">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-6 sm:px-8 lg:px-12">
        <a
          href={homeHref}
          className="flex flex-col items-center gap-3 text-center text-primary-dark no-underline hover:text-primary-dark sm:flex-row sm:text-left"
        >
          {normalizedBase ? (
            <img
              src={`${normalizedBase}/images/logo.png`}
              alt="VBKD Logo"
              loading="eager"
              className="h-12 w-12 shrink-0 object-contain"
            />
          ) : (
            <CDNImage
              srcPath="logo.png"
              alt="VBKD Logo"
              loading="eager"
              className="h-12 w-12 shrink-0 object-contain"
            />
          )}
          <span className="font-heading text-xl font-semibold tracking-wide text-primary-dark sm:text-2xl">
            VBKD — Verein Botanische Kunst Deutschland e.V.
          </span>
        </a>

        <nav
          aria-label="Hauptnavigation"
          className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-2 border-t border-accent/25 pt-4 sm:gap-x-4"
        >
          {navLinks.map((item) => {
            const isExternal = item.href.startsWith('http')
            const isActive = activeHref
              ? item.href === activeHref
              : !isExternal &&
                Boolean(
                  activePathname &&
                    (activePathname === item.href || activePathname.startsWith(`${item.href}/`)),
                )
            const openInNewTab = isExternal && !isActive
            const resolvedHref = resolveHref(item.href, baseUrl)

            return (
              <a
                key={item.href}
                href={resolvedHref}
                target={openInNewTab ? '_blank' : undefined}
                rel={openInNewTab ? 'noopener noreferrer' : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center justify-center rounded-sm px-3 py-2 text-base font-medium text-primary-dark no-underline transition-colors hover:bg-surface hover:text-primary-dark${isActive ? ' bg-surface' : ''}`}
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

export function Header() {
  const { urlPathname } = usePageContext()

  return <HeaderView activePathname={urlPathname} />
}
