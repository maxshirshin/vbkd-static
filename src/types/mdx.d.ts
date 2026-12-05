declare module '*.mdx' {
  import type { ComponentType } from 'react'

  export const frontmatter: {
    title: string
    description: string
    lang?: string
  }

  const MDXComponent: ComponentType
  export default MDXComponent
}
