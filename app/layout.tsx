import type React from "react"
import type { Metadata } from "next"
import { Roboto_Mono, Roboto } from "next/font/google"
import "./globals.css"
import { TranslationProvider } from "@/hooks/use-translation"
import { LanguageProvider } from "@/hooks/use-language"

const geistSans = Roboto({
  weight:"400",
  subsets:["cyrillic"]
  // variable: "",
  // subsets: ["cyrillic"],
})

const geistMono = Roboto_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Moroccan Tourism - Discover the Magic of Morocco",
  description:
    "Experience authentic desert adventures, cultural tours, and unforgettable journeys through the heart of Morocco",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans} ${geistMono.variable} antialiased`}>
      <body>
        <TranslationProvider>
          <LanguageProvider>

          {children}
          </LanguageProvider>
          </TranslationProvider>
      </body>
    </html>
  )
}
