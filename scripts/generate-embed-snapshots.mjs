#!/usr/bin/env node

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { compile, optimize } from '@tailwindcss/node'
import postcss from 'postcss'
import prettier from 'prettier'

const BASE_URL = 'https://verein-botanischekunst.de'
const MEMBERS_AREA_URL = 'https://mitgliederbereich.vereinbotanischekunst.de/'
const SNAPSHOTS_DIR = resolve('snapshots')
const SCOPE_CLASS = 'vbkd-embed'

const LATIN_UNICODE_RANGE =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'

const FONTS = [
  {
    family: 'Inter',
    weight: 400,
    file: resolve('node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2'),
  },
  {
    family: 'Inter',
    weight: 500,
    file: resolve('node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2'),
  },
  {
    family: 'Inter',
    weight: 600,
    file: resolve('node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2'),
  },
  {
    family: 'Cormorant Garamond',
    weight: 600,
    file: resolve(
      'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2',
    ),
  },
]

const TAILWIND_ENTRY_CSS = `
@import 'tailwindcss/theme.css';
@import './src/styles/theme.css';
@import 'tailwindcss/utilities.css';
`

function extractClassCandidates(...htmlFragments) {
  const candidates = new Set()
  const classAttrRegex = /\bclass="([^"]*)"/g

  for (const html of htmlFragments) {
    for (const match of html.matchAll(classAttrRegex)) {
      const classList = match[1].trim()
      if (!classList) continue
      for (const token of classList.split(/\s+/)) {
        if (token) candidates.add(token)
      }
    }
  }

  return Array.from(candidates)
}

function splitSelectors(selectorList) {
  const parts = []
  let current = ''
  let parenDepth = 0
  let bracketDepth = 0
  let quote = null

  for (let i = 0; i < selectorList.length; i += 1) {
    const ch = selectorList[i]
    const prev = i > 0 ? selectorList[i - 1] : ''

    if (quote) {
      current += ch
      if (ch === quote && prev !== '\\') {
        quote = null
      }
      continue
    }

    if (ch === '"' || ch === "'") {
      quote = ch
      current += ch
      continue
    }

    if (ch === '(') parenDepth += 1
    else if (ch === ')' && parenDepth > 0) parenDepth -= 1
    else if (ch === '[') bracketDepth += 1
    else if (ch === ']' && bracketDepth > 0) bracketDepth -= 1
    else if (ch === ',' && parenDepth === 0 && bracketDepth === 0) {
      const trimmed = current.trim()
      if (trimmed) parts.push(trimmed)
      current = ''
      continue
    }

    current += ch
  }

  const trimmed = current.trim()
  if (trimmed) parts.push(trimmed)
  return parts
}

function rewriteSelectorList(selectorList, scopeClass) {
  const scope = `.${scopeClass}`
  const rewritten = []
  const seen = new Set()

  const pushUnique = (sel) => {
    if (!seen.has(sel)) {
      seen.add(sel)
      rewritten.push(sel)
    }
  }

  for (const rawPart of splitSelectors(selectorList)) {
    const part = rawPart.trim()
    if (!part) continue

    if (part === ':root' || part === ':host') {
      pushUnique(scope)
    } else if (part === '*') {
      pushUnique(scope)
      pushUnique(`${scope} *`)
    } else if (/^::(before|after|backdrop|file-selector-button)$/.test(part)) {
      pushUnique(`${scope}${part}`)
      pushUnique(`${scope} *${part}`)
    } else {
      pushUnique(`${scope} ${part}`)
    }
  }

  return rewritten.join(', ')
}

function hasUntouchedAncestor(rule) {
  let parent = rule.parent
  while (parent) {
    if (parent.type === 'rule') return true
    if (
      parent.type === 'atrule' &&
      (parent.name === 'property' ||
        parent.name === 'font-face' ||
        parent.name === 'keyframes' ||
        parent.name === '-webkit-keyframes')
    ) {
      return true
    }
    parent = parent.parent
  }
  return false
}

function scopeAndUnlayerCss(compiledCss, scopeClass) {
  const root = postcss.parse(compiledCss)

  let unwrapped
  do {
    unwrapped = false
    root.walkAtRules('layer', (atRule) => {
      unwrapped = true
      if (atRule.nodes && atRule.nodes.length > 0) {
        atRule.replaceWith(atRule.nodes)
      } else {
        atRule.remove()
      }
    })
  } while (unwrapped)

  root.walkRules((rule) => {
    if (hasUntouchedAncestor(rule)) return
    rule.selector = rewriteSelectorList(rule.selector, scopeClass)
  })

  return optimize(root.toString(), { minify: false }).code
}

async function buildFontFacesCss(fontSpecs) {
  const blocks = await Promise.all(
    fontSpecs.map(async ({ family, weight, file }) => {
      const buffer = await readFile(file)
      const base64 = buffer.toString('base64')
      return [
        '@font-face {',
        `  font-family: '${family}';`,
        '  font-style: normal;',
        '  font-display: swap;',
        `  font-weight: ${weight};`,
        `  src: url(data:font/woff2;base64,${base64}) format('woff2');`,
        `  unicode-range: ${LATIN_UNICODE_RANGE};`,
        '}',
      ].join('\n')
    }),
  )

  return blocks.join('\n\n')
}

function buildScopedResetCss(scopeClass) {
  return `.${scopeClass},
.${scopeClass} *,
.${scopeClass} *::before,
.${scopeClass} *::after {
  box-sizing: border-box;
  border: 0 solid;
}
.${scopeClass} {
  font-family: var(--font-body);
  line-height: 1.5;
  -webkit-text-size-adjust: 100%;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.${scopeClass} h1,
.${scopeClass} h2,
.${scopeClass} h3,
.${scopeClass} p,
.${scopeClass} ul,
.${scopeClass} li {
  margin: 0;
  padding: 0;
}
.${scopeClass} ul {
  list-style: none;
}
.${scopeClass} a {
  color: inherit;
  text-decoration: none;
}
.${scopeClass} img {
  display: block;
  max-width: 100%;
  height: auto;
}`
}

async function formatHtml(html) {
  const formatted = await prettier.format(html, {
    parser: 'html',
    printWidth: 100,
    tabWidth: 2,
  })
  return formatted.endsWith('\n') ? formatted : `${formatted}\n`
}

function buildPreviewHtml(headerHtml, footerHtml) {
  const indent = (block, spaces) =>
    block
      .trimEnd()
      .split('\n')
      .map((line) => (line ? `${' '.repeat(spaces)}${line}` : ''))
      .join('\n')

  return `<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>VBKD Embed Snapshots Preview</title>
    <link rel="stylesheet" href="./vbkd-embed.css" />
    <style>
      /* Intentionally aggressive host-page styles to verify snapshot isolation */
      * {
        box-sizing: content-box;
      }
      body {
        margin: 0;
        padding: 0;
        font-family: 'Comic Sans MS', cursive, sans-serif;
        background: #f2e8ff;
        color: #8b0000;
        line-height: 2.2;
      }
      a {
        color: #ff1493;
        text-decoration: wavy underline;
        font-weight: 900;
      }
      h2 {
        font-size: 3rem;
        color: #ff4500;
        margin: 2rem 0;
        text-transform: lowercase;
      }
      ul {
        list-style: square inside;
        padding-left: 3rem;
        margin: 2rem 0;
      }
      p {
        margin: 1.5rem 0;
        padding: 0.75rem;
        line-height: 2.4;
      }
      main.host-demo p {
        background: #fff3cd;
      }
      main.host-demo {
        max-width: 56rem;
        margin: 2rem auto;
        padding: 2rem;
        background: #ffffff;
        border: 4px dashed #ff4500;
      }
    </style>
  </head>
  <body>
${indent(headerHtml, 4)}

    <main class="host-demo">
      <h2>Host-Page Isolation Test</h2>
      <p>
        This main section has intentionally aggressive global CSS on <code>body</code>,
        <code>a</code>, <code>h2</code>, <code>ul</code>, and <code>p</code>.
      </p>
      <ul>
        <li><a href="#test-1">Host link with wavy pink underline</a></li>
        <li><a href="#test-2">Host list with square markers and extra padding</a></li>
      </ul>
    </main>

${indent(footerHtml, 4)}
  </body>
</html>
`
}

async function generate() {
  const server = await createServer({
    configFile: false,
    plugins: [react()],
    resolve: { alias: { '@': resolve('src') } },
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })

  try {
    const [{ HeaderView }, { Footer }] = await Promise.all([
      server.ssrLoadModule('/src/components/Header.tsx'),
      server.ssrLoadModule('/src/components/Footer.tsx'),
    ])

    const rawHeaderInner = renderToStaticMarkup(
      createElement(HeaderView, {
        baseUrl: BASE_URL,
        activeHref: MEMBERS_AREA_URL,
      }),
    )
    const rawFooterInner = renderToStaticMarkup(
      createElement(Footer, {
        baseUrl: BASE_URL,
      }),
    )

    const headerHtml = await formatHtml(
      `<div class="${SCOPE_CLASS} vbkd-header-embed">${rawHeaderInner}</div>`,
    )
    const footerHtml = await formatHtml(
      `<div class="${SCOPE_CLASS} vbkd-footer-embed">${rawFooterInner}</div>`,
    )

    const allCandidates = extractClassCandidates(headerHtml, footerHtml)

    const compiler = await compile(TAILWIND_ENTRY_CSS, {
      base: process.cwd(),
      onDependency() {},
    })

    const scopedCss = scopeAndUnlayerCss(compiler.build(allCandidates), SCOPE_CLASS)
    const fontsCss = await buildFontFacesCss(FONTS)
    const combinedCss = `${fontsCss}\n\n${buildScopedResetCss(SCOPE_CLASS)}\n\n${scopedCss}`

    const previewHtml = buildPreviewHtml(headerHtml, footerHtml)

    await mkdir(SNAPSHOTS_DIR, { recursive: true })
    await Promise.all([
      rm(resolve(SNAPSHOTS_DIR, 'header.css'), { force: true }),
      rm(resolve(SNAPSHOTS_DIR, 'footer.css'), { force: true }),
      writeFile(resolve(SNAPSHOTS_DIR, 'header.html'), headerHtml, 'utf8'),
      writeFile(resolve(SNAPSHOTS_DIR, 'footer.html'), footerHtml, 'utf8'),
      writeFile(resolve(SNAPSHOTS_DIR, 'vbkd-embed.css'), combinedCss, 'utf8'),
      writeFile(resolve(SNAPSHOTS_DIR, 'preview.html'), previewHtml, 'utf8'),
    ])

    console.log(
      `Generated snapshots (${allCandidates.length} unique classes -> snapshots/vbkd-embed.css).`,
    )
  } finally {
    await server.close()
  }
}

await generate()
