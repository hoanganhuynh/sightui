import type { Metadata } from "next"
import { Google_Sans, Google_Sans_Code } from "next/font/google"
import "./globals.css"
import "./motion.css"
import { siteConfig } from "@/content/site"
import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"

const googleSans = Google_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
})

const googleSansCode = Google_Sans_Code({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
}

const THEME_INIT_SCRIPT = `
try {
  var saved = localStorage.getItem("sightui-theme");
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="color-scheme"]');
  if (saved === "light") {
    root.classList.remove("dark");
    if (meta) meta.content = "light";
  } else {
    root.classList.add("dark");
    if (meta) meta.content = "dark";
  }
} catch (e) {}
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${googleSansCode.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
