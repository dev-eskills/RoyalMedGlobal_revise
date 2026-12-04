import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import JsonLd from "@/components/JsonLd";
import { LeadModalProvider } from "@/components/LeadModal";
import CookieConsent from "@/components/CookieConsent";
import Toaster from "@/components/Toaster";
import { site } from "@/data/site";
import { organizationJsonLd } from "@/lib/seo";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | MBBS Abroad Admission Consultants in Indore`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "MBBS abroad",
    "MBBS in Uzbekistan",
    "study MBBS abroad from India",
    "MBBS abroad consultants Indore",
    "NMC recognised universities",
    "Bukhara medical university",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: "/",
    title: `${site.name} | MBBS Abroad Admission Consultants`,
    description: site.description,
    images: [{ url: site.ogImage, width: 1400, height: 1100, alt: "Medical university campus" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/", languages: { "en-IN": "/" } },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#001DA5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={dmSans.variable} suppressHydrationWarning>
      <head>
        {/* Without JavaScript, scroll-reveal content is shown immediately */}
        <noscript>
          <style>{"[data-reveal],.jt-node,.jt-pill{opacity:1!important;transform:none!important}.jt-progress{stroke-dashoffset:0!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-dvh font-sans" suppressHydrationWarning>
        <LeadModalProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <CookieConsent />
          <Toaster />
        </LeadModalProvider>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
