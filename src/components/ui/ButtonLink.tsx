import type { AnchorHTMLAttributes } from 'react'

export type ButtonLinkVariant = 'primary' | 'secondary' | 'outline' | 'outline-light'
export type ButtonLinkSize = 'md' | 'sm'

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonLinkVariant
  size?: ButtonLinkSize
}

const variantClasses: Record<ButtonLinkVariant, string> = {
  primary: 'border-primary bg-primary text-on-dark hover:bg-primary-dark hover:text-on-dark',
  secondary:
    'border-primary-dark bg-surface-muted text-primary-dark hover:bg-primary hover:text-on-dark',
  outline:
    'border-primary-dark bg-surface text-primary-dark hover:bg-surface-muted hover:text-primary-dark',
  'outline-light':
    'border-on-dark bg-transparent text-on-dark hover:bg-on-dark hover:text-primary-dark',
}

const sizeClasses: Record<ButtonLinkSize, string> = {
  md: 'px-6 py-3 text-base',
  sm: 'px-5 py-2.5 text-sm',
}

/**
 * Shared sharp-cornered editorial CTA anchor aligned with the unified VBKD palette.
 */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center border font-medium no-underline transition-colors ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim()}
      {...props}
    >
      {children}
    </a>
  )
}
