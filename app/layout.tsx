import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import localFont from "next/font/local";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { site } from "@/lib/site";

import "./globals.css";

const monaSans = localFont({
  src: "../public/fonts/MonaSans-Variable.woff2",
  weight: "200 900",
  variable: "--font-mona-sans",
  display: "swap",
  preload: true,
  fallback: ["-apple-system", "Segoe UI", "Noto Sans", "Helvetica", "Arial", "sans-serif"],
});

const monaspaceNeon = localFont({
  src: "../public/fonts/MonaspaceNeon-Variable.woff2",
  weight: "200 800",
  variable: "--font-monaspace-neon",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Software & AI Engineer`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_US",
    title: `${site.name} — Software & AI Engineer`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Software & AI Engineer`,
    description: site.description,
    creator: `@${site.username}`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${monaSans.variable} ${monaspaceNeon.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-bg-default font-sans text-sm text-fg-default antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-border-default focus:bg-bg-default focus:px-4 focus:py-2 focus:text-accent-fg focus:shadow-lg"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
