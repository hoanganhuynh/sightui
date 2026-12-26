import type { Metadata, Viewport } from "next"
import { Google_Sans, Google_Sans_Code } from "next/font/google"
import "./globals.css"
import "./motion.css"
import { siteConfig } from "@/content/site"
import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"
import { SkipLink } from "@/components/site/lang-toggle"
import { MotionProvider } from "@/components/site/motion-provider"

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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: "/sightui-iris.png", width: 1200, height: 630, alt: "SightUI — UI components for apps that see" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: "/sightui-iris.png", width: 1200, height: 630, alt: "SightUI — UI components for apps that see" }],
  },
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
  var qLang = new URLSearchParams(window.location.search).get("lang");
  var savedLang = (qLang === "vi" || qLang === "en") ? qLang : localStorage.getItem("sightui-lang");
  if (savedLang === "vi") {
    localStorage.setItem("sightui-lang", "vi");
    root.lang = "vi";
    root.dataset.sightLang = "vi";
  } else {
    if (qLang === "en") localStorage.setItem("sightui-lang", "en");
    root.lang = "en";
    root.dataset.sightLang = "en";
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
        <MotionProvider>
          <SkipLink />
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="w-full flex-1 focus:outline-none">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  )
}
