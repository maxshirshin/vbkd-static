import type { ReactNode } from 'react'
import { Heading } from '@/components/ui/Heading'
import { Prose } from '@/components/ui/Prose'
import { Grid, Col } from '@/components/ui/Layout'

interface PageShellProps {
  title: string
  prose?: boolean
  proseClassName?: string
  headingClassName?: string
  children: ReactNode
}

export function PageShell({
  title,
  prose = false,
  proseClassName,
  headingClassName = 'text-center mb-8',
  children,
}: PageShellProps) {
  if (prose) {
    return (
      <Grid>
        <Col lg={12} md={12} sm={12}>
          <Heading as="h1" className={headingClassName}>
            {title}
          </Heading>
          <Prose className={proseClassName}>{children}</Prose>
        </Col>
      </Grid>
    )
  }

  return (
    <Grid>
      <Col lg={12} md={12} sm={12}>
        <Heading as="h1" className={headingClassName}>
          {title}
        </Heading>
      </Col>
      {children}
    </Grid>
  )
}
