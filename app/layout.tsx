import type { Metadata } from "next"
import localFont from "next/font/local"
import { ThemeProvider } from "@/components/theme-provider"
import { asset } from "@/lib/portfolio"
import "./globals.css"

const display = localFont({ src: "./fonts/barlow-condensed.woff2", variable: "--display", weight: "700", display: "swap" })
const body = localFont({ src: "./fonts/dm-sans.woff2", variable: "--body", weight: "100 900", display: "swap" })
const url = "https://srishanbangera-sys.github.io/My-First-Portfolio/"
const title = "Srishan Bangera | Full-stack Development & AI"
const description = "Computer Science Engineering student at Srinivas University in Mangalore. Explore Srishan’s work in conversational AI, computer vision, and robotics."

export const metadata: Metadata = {
  title, description, metadataBase: new URL(url),
  alternates: { canonical: url },
  authors: [{ name: "Srishan Bangera" }],
  icons: { icon: asset("icon.svg"), apple: asset("apple-icon.png") },
  openGraph: { type: "website", title, description, url, images: [{ url: url + "images/social.jpg", width: 1200, height: 630, alt: "Srishan Bangera, Computer Science and Engineering" }] },
  twitter: { card: "summary_large_image", title, description, images: [url + "images/social.jpg"] },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={display.variable + " " + body.variable}>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
