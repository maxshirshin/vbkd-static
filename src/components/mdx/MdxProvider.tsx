import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { MDXProvider } from '@mdx-js/react'
import type { MDXComponents } from 'mdx/types'
import { Heading } from '@/components/ui/Heading'
import { Prose } from '@/components/ui/Prose'
import { Grid, Col } from '@/components/ui/Layout'
import { CDNImage } from '@/components/ui/CDNImage'
import { GalleryLightboxWrapper, GalleryLightboxItem } from '@/components/ui/GalleryLightbox'
import { Quote } from '@/components/ui/Quote'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageShell } from '@/components/ui/PageShell'

const mdxComponents: MDXComponents = {
  h1: (props: ComponentPropsWithoutRef<'h1'>) => <Heading as="h1" {...props} />,
  h2: (props: ComponentPropsWithoutRef<'h2'>) => <Heading as="h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<'h3'>) => <Heading as="h3" {...props} />,
  h4: (props: ComponentPropsWithoutRef<'h4'>) => <Heading as="h4" {...props} />,
  hr: (props: ComponentPropsWithoutRef<'hr'>) => <hr className="my-8 border-accent/25" {...props} />,
  a: ({ href, target, rel, ...props }: ComponentPropsWithoutRef<'a'>) => {
    const isExternal = href?.startsWith('http://') || href?.startsWith('https://')
    return (
      <a
        href={href}
        target={target ?? (isExternal ? '_blank' : undefined)}
        rel={rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
        {...props}
      />
    )
  },
  Heading,
  Prose,
  Grid,
  Col,
  CDNImage,
  GalleryLightboxWrapper,
  GalleryLightboxItem,
  Quote,
  ButtonLink,
  PageShell,
}

export function MdxProvider({ children }: { children: ReactNode }) {
  return <MDXProvider components={mdxComponents}>{children}</MDXProvider>
}
