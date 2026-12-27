import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/react'
import './styles/globals.scss'
import BodyClassProvider from './providers/BodyClassProvider'

const poppins = Poppins({
  weight: '400',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Alain Moratalla',
  description:
    'Alain Moratalla is a full stack web developer and engineer from the Philippines who builds web apps, dashboards and tools with React, Next.js and Node.js.',
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${poppins.className} antialiased`}>
        <BodyClassProvider>{children}</BodyClassProvider>
        <Analytics />
      </body>
      <GoogleAnalytics gaId="G-7YB1VLV848" />
    </html>
  )
}
