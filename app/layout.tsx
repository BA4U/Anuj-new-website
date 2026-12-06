import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import MotionProvider from "@/components/MotionProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://anuj4u.in"),
  title: {
    default: "Anuj Mishra | Social Media & Video Growth Specialist",
    template: "%s | Anuj Mishra",
  },
  description: "I build your presence and authority on YouTube, Instagram, LinkedIn, and Podcasts—combining high-retention video editing, AI-assisted workflows (Claude & Descript), thumbnails, and channel growth.",
  keywords: [
    "Anuj Mishra",
    "YouTube Video Editor",
    "AI Video Editing",
    "Claude AI Content Workflow",
    "Social Media Management",
    "YouTube Channel Management",
    "Podcast Video Editor",
    "LinkedIn Content Strategist",
    "DaVinci Resolve Editor",
    "Descript Editor",
    "Thumbnail Designer",
  ],
  authors: [{ name: "Anuj Mishra" }],
  creator: "Anuj Mishra",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Anuj Mishra",
    locale: "en_US",
    title: "Anuj Mishra | Video Editing, AI Workflows & Social Growth",
    description: "I build your presence and authority on YouTube, Instagram, LinkedIn, and Podcasts. 540+ videos edited, 100M+ views generated, 45+ creators & brands served.",
    url: "https://anuj4u.in",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Anuj Mishra - Video Producer & Social Growth Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Mishra | Video Editing, AI Workflows & Social Growth",
    description: "I build your presence and authority on YouTube, Instagram, LinkedIn, and Podcasts.",
    images: ["/api/og"],
  },
  icons: {
    icon: [
      { url: "/anuj-logo.jpg", type: "image/jpeg" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/anuj-logo.jpg" }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "ProfessionalService",
                  "@id": "https://anuj4u.in/#business",
                  name: "Anuj Mishra, Video Editing & Growth Marketing",
                  url: "https://anuj4u.in",
                  image: "https://anuj4u.in/api/og",
                  email: "contact@anuj4u.in",
                  priceRange: "$$",
                  areaServed: "Worldwide",
                  serviceType: [
                    "Video Editing",
                    "YouTube Channel Management",
                    "Podcast Production",
                    "Short-Form Reels & Shorts",
                    "Thumbnail Design",
                    "LinkedIn Content Strategy",
                    "Google Ads",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressCountry: "IN",
                  },
                  founder: { "@type": "Person", name: "Anuj Mishra" },
                  sameAs: ["https://linkedin.com"],
                },
                {
                  "@type": "Person",
                  name: "Anuj Mishra",
                  url: "https://anuj4u.in",
                  jobTitle: "Video Editor & Growth Marketing Specialist",
                  email: "contact@anuj4u.in",
                  knowsAbout: [
                    "Video Editing",
                    "Social Media Management",
                    "Google Ads",
                    "YouTube Channel Management",
                    "AI Automation",
                  ],
                  sameAs: ["https://linkedin.com"],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://anuj4u.in/#website",
                  url: "https://anuj4u.in",
                  name: "Anuj Mishra",
                  inLanguage: "en",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col justify-between bg-surface text-on-surface antialiased">
        <MotionProvider />
        <Navbar />
        <main className="flex-grow pt-[68px]">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
