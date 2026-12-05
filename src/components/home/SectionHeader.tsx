import { ButtonLink, type ButtonLinkVariant } from '@/components/ui/ButtonLink'

export interface SectionHeaderProps {
  title: string
  action?: {
    label: string
    href: string
    variant?: ButtonLinkVariant
  }
  tone?: 'light' | 'dark'
  bordered?: boolean
}

export function SectionHeader({
  title,
  action,
  tone = 'light',
  bordered = false,
}: SectionHeaderProps) {
  const headingColor = tone === 'dark' ? 'text-on-dark' : 'text-primary-dark'
  const borderClasses = bordered
    ? tone === 'dark'
      ? 'border-b border-on-dark/20 pb-8'
      : 'border-b border-accent/25 pb-8'
    : ''
  const defaultVariant: ButtonLinkVariant = tone === 'dark' ? 'outline-light' : 'outline'

  return (
    <div
      className={`flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between ${borderClasses}`.trim()}
    >
      <div>
        <h2
          className={`font-heading text-3xl leading-tight font-semibold sm:text-4xl ${headingColor}`}
        >
          {title}
        </h2>
      </div>
      {action && (
        <ButtonLink href={action.href} variant={action.variant ?? defaultVariant}>
          {action.label}
        </ButtonLink>
      )}
    </div>
  )
}
