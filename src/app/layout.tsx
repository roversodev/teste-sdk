import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import './page.module.scss'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Goldener Pfau - Luxury Concierge & Investment Services",
  description: "We specialize in curating luxury experiences: private jets, yachts, exclusive accommodations, VIP events, investment opportunities, and philanthropic initiatives. Established 2015 - Precision. Integrity. Expansion.",
  keywords: "luxury concierge, private jets, yachts, exclusive accommodations, VIP events, investment opportunities, luxury lifestyle, premium services, wealth management, philanthropic institution, Goldener Pfau, luxury travel, high-end experiences",
  authors: [{ name: "Alexandre A. A." }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "Goldener Pfau - Luxury Concierge & Investment Services",
    description: "We specialize in curating luxury experiences: private jets, yachts, exclusive accommodations, VIP events, investment opportunities, and philanthropic initiatives. Established 2015.",
    type: "website",
    locale: "en_US",
    url: "https://goldmenu-ale.netlify.app/",
    siteName: "Goldener Pfau",
    images: [{
      url: "https://goldmenu-ale.netlify.app/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Goldener Pfau - Luxury Concierge & Investment Services"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Goldener Pfau - Luxury Concierge & Investment Services",
    description: "We specialize in curating luxury experiences: private jets, yachts, exclusive accommodations, VIP events, investment opportunities, and philanthropic initiatives.",
    images: [{
      url: "https://goldmenu-ale.netlify.app/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Goldener Pfau - Luxury Concierge & Investment Services"
    }]
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://goldmenu-ale.netlify.app/"
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Goldener Pfau"
  },
  applicationName: "Goldener Pfau",
  formatDetection: {
    telephone: false
  },
  category: "luxury services, concierge, investments, philanthropy",
  creator: "Alexandre A. A.",
  publisher: "Goldener Pfau",
  metadataBase: new URL('https://goldmenu-ale.netlify.app'),
  other: {
    "revisit-after": "7 days",
    "rating": "general",
    "og:site_name": "Goldener Pfau",
    "og:type": "website",
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} background-site`}>
        <main className="no-spacing">{children}</main>
      </body>
    </html>
  )
}
