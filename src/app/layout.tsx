import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ayostack.dev"),

  alternates: {
    canonical: "https://www.ayostack.dev",
  },

  verification: {
    google: "C4Rd0wWrj50wb5u9oHgFCx-yQA8VA9qyfoeSZ_nJ27U",
  },

  title: {
    default:
      "Software Engineer | Backend Engineering & Distributed Systems | Ayostack",
    template: "%s | Ayostack",
  },

  description:
    "Portfolio of a Software Engineer focused on backend engineering, distributed systems, scalable applications, and intelligent software products. Explore projects, technical interests, and engineering experience.",

  keywords: [
    "Software Engineer",
    "Backend Engineer",
    "Distributed Systems Engineer",
    "Scalable Systems",
    "Backend Architecture",
    "Asynchronous Processing",
    "Database Systems",
    "Cloud Infrastructure",
    "AI Engineering",
    "Python Developer",
    "FastAPI",
    "PostgreSQL",
    "Next.js",
    "TypeScript",
    "Ayostack",
    "Ayostack Technologies Limited",
  ],

  authors: [{ name: "Ayokunle Shittu" }],
  creator: "Ayokunle Shittu",

  openGraph: {
    title: "Software Engineer — Ayostack",
    description:
      "Building scalable backend systems, distributed applications, and intelligent software products.",
    url: "https://www.ayostack.dev",
    siteName: "Ayostack",
    images: [
      {
        url: "https://www.ayostack.dev/og-image.png?v=20260807",
        width: 1200,
        height: 630,
        alt: "Software Engineer — Ayostack",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Software Engineer | Ayostack",
    description:
      "Focused on backend engineering, distributed systems, and intelligent software products.",
    images: ["https://www.ayostack.dev/og-image.png?v=20260807"],
    creator: "@ayle_2",
    site: "@ayle_2",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/icons/icon-192x192.png",
  },

  applicationName: "Ayostack",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Ayostack",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#071026",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Analytics />
        <SpeedInsights />

        {/* CONSOLIDATED STRUCTURED DATA - Combined Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://www.ayostack.dev#person",
                  name: "Ayokunle Shittu",
                  url: "https://www.ayostack.dev",
                  image: "https://www.ayostack.dev/toffee-3514~2.jpg",
                  jobTitle: "Software Engineer",
                  worksFor: {
                    "@type": "Organization",
                    "@id": "https://www.ayostack.dev#organization",
                  },
                  sameAs: [
                    "https://github.com/Ayostack-web",
                    "https://www.linkedin.com/in/ayokunleshittu/",
                    "https://www.instagram.com/ayokunle_shittu/",
                    "https://x.com/ayle_2",
                  ],
                  knowsAbout: [
                    "Backend Engineering",
                    "Distributed Systems",
                    "Software Architecture",
                    "Asynchronous Processing",
                    "Database Systems",
                    "Cloud Infrastructure",
                    "AI Engineering",
                    "Python",
                    "FastAPI",
                    "PostgreSQL",
                    "Next.js",
                    "TypeScript",
                  ],
                },
                {
                  "@type": ["Organization", "ProfessionalService"],
                  "@id": "https://www.ayostack.dev#organization",
                  name: "Ayostack Technologies Limited",
                  url: "https://ayostack.dev",
                  logo: "https://www.ayostack.dev/og-image.png?v=20260807",
                  description: "Build Beyond Limits. Building scalable backend systems, distributed applications, and intelligent software products.",
                  foundingDate: "2024",
                  founder: {
                    "@type": "Person",
                    "@id": "https://www.ayostack.dev#person",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "Professional Services",
                    url: "https://www.ayostack.dev",
                  },
                  sameAs: [
                    "https://github.com/Ayostack-web",
                    "https://www.linkedin.com/in/ayokunleshittu/",
                    "https://www.instagram.com/ayokunle_shittu/",
                    "https://x.com/ayle_2",
                  ],
                  areaServed: "NG",
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    {
                      "@type": "ListItem",
                      position: 1,
                      name: "Home",
                      item: "https://www.ayostack.dev",
                    },
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: "Projects",
                      item: "https://www.ayostack.dev#projects",
                    },
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: "Skills",
                      item: "https://www.ayostack.dev#skills",
                    },
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://cssf-funaab.vercel.app#website",
                  name: "CSSF FUNAAB",
                  url: "https://cssf-funaab.vercel.app",
                  description:
                    "Official website of the Cherubim and Seraphim Unification Campus Fellowship (CSSF), FUNAAB Chapter, built by Ayokunle Shittu.",
                  inLanguage: "en-US",
                  author: {
                    "@id": "https://www.ayostack.dev#person",
                  },
                  publisher: {
                    "@id": "https://www.ayostack.dev#person",
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}