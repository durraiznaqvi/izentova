import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource-variable/inter-tight";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const siteUrl = "https://izentova.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Izentova Solutions | Engineering the Intelligent Future",
    template: "%s | Izentova Solutions",
  },
  description:
    "Izentova Solutions engineers intelligent, secure and connected technology systems across telecommunications, artificial intelligence, IT infrastructure and cybersecurity.",
  keywords: [
    "Izentova Solutions",
    "Telecommunications Solutions",
    "AI Solutions",
    "Enterprise AI",
    "IT Solutions",
    "Cybersecurity Solutions",
    "Technology Consulting",
    "Digital Transformation",
    "Enterprise Technology",
    "Telecom Consulting",
  ],
  openGraph: {
    title: "Izentova Solutions | Engineering the Intelligent Future",
    description:
      "Intelligent, secure and connected technology systems across telecommunications, AI, IT infrastructure and cybersecurity.",
    url: siteUrl,
    siteName: "Izentova Solutions",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Izentova Solutions | Engineering the Intelligent Future",
    description:
      "Intelligent, secure and connected technology systems across telecommunications, AI, IT infrastructure and cybersecurity.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-bg-base text-text-primary font-sans">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Izentova Solutions",
              url: siteUrl,
              description:
                "Izentova Solutions engineers intelligent, secure and connected technology systems across telecommunications, artificial intelligence, IT infrastructure and cybersecurity.",
              sameAs: [],
            }),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-bg-elevated focus:px-4 focus:py-2 focus:text-sm focus:text-text-primary focus-ring"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
