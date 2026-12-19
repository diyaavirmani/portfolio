import "@fontsource-variable/fraunces/full.css"
import "@fontsource-variable/fraunces/full-italic.css"
import "@fontsource-variable/dm-sans"
import "@fontsource-variable/caveat"
import "@fontsource-variable/oswald"
import "@fontsource-variable/pixelify-sans"
import "@fontsource-variable/eb-garamond"
import "@fontsource-variable/eb-garamond/wght-italic.css"
import "@fontsource/anton/400.css"
import "@fontsource-variable/jetbrains-mono"
import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  title: "Diya Virmani · Developer, agentic systems, RAG & ML",
  description: "Diya Virmani, developer in New Delhi working on agentic systems, RAG pipelines, and ML/DL architectures. B.Tech AI & DS at VIPS-TC, graduating 2027.",
  icons: {
    icon: '/favicon.svg',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        {process.env.VERCEL && <Analytics/>}
        {children}
      </body>
    </html>
  )
}
