import type { Metadata } from "next";
import { Inter, Crimson_Pro, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { CursorProvider } from "@/components/providers/CursorProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import { NoiseTexture } from "@/components/ui/NoiseTexture";
import { PageTransition } from "@/components/ui/PageTransition";
import { WebVitals } from "@/components/performance/WebVitals";
import { siteMetadata } from "@/MERINDOL_MANOR_DATA_STRUCTURES";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson-pro",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.url),
  title: {
    default: siteMetadata.title,
    template: "%s | Merindol Manor",
  },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  alternates: {
    canonical: siteMetadata.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url,
    siteName: "Merindol Manor",
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: "/images/og/merindol-manor-og.jpg",
        width: 1200,
        height: 630,
        alt: "Merindol Manor - Luxury Boutique Hotel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: ["/images/og/merindol-manor-og.jpg"],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏡</text></svg>",
    apple: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏡</text></svg>",
  },
  applicationName: "Merindol Manor",
  category: "travel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${crimsonPro.variable} ${cormorant.variable}`}>
      <body>
        <CursorProvider>
          <WebVitals />
          <CustomCursor />
          <Header />
          <PageTransition variant="fade" preserveScroll>
            <main className="min-h-screen">{children}</main>
          </PageTransition>
          <Footer />
          <NoiseTexture opacity={0.03} />

          {/* Structured data (JSON-LD) for rich results */}
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Hotel",
                name: "Merindol Manor",
                url: siteMetadata.url,
                description: siteMetadata.description,
                image: [`${siteMetadata.url}/images/og/merindol-manor-og.jpg`],
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "40 Church Street",
                  addressLocality: "Riebeek West",
                  addressRegion: "Western Cape",
                  postalCode: "7306",
                  addressCountry: "ZA",
                },
                telephone: "+27 81 763 0798",
                priceRange: "$$$",
              }),
            }}
          />
        </CursorProvider>
      </body>
    </html>
  );
}
