import '@/styles/global.css'

export { RootLayout as Layout }

import { type ReactNode } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { MdxProvider } from '@/components/mdx/MdxProvider'

function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-col items-center justify-items-start flex-1 w-full">
        <MdxProvider>{children}</MdxProvider>
      </main>
      <Footer />
    </div>
  )
}
