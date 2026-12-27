import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import MotionProvider from "@/components/MotionProvider";

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-PJWYJKWX6T";

export const metadata: Metadata = {
  metadataBase: new URL("https://anuj4u.in"),
  title: {
    default: "Anuj Mishra | Social Media Manager & Content Strategist",
    template: "%s | Anuj Mishra",
  },
  description: "Social media manager and content strategist helping B2B businesses, founders, and creators grow on LinkedIn, YouTube, Instagram, and Podcasts.",
  keywords: [
    "Anuj Mishra",
    "Social Media Manager",
    "B2B Content Strategist",
    "YouTube Channel Management",
    "YouTube Video Editor",
    "LinkedIn Content Strategist",
    "Podcast Video Editor",
    "AI Video Editing",
    "Claude AI Content Workflow",
    "DaVinci Resolve Editor",
    "Descript Editor",
    "Thumbnail Designer",
  ],
  authors: [{ name: "Anuj Mishra", url: "https://anuj4u.in" }],
  creator: "Anuj Mishra",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Anuj Mishra",
    locale: "en_US",
    title: "Anuj Mishra | Social Media Manager & B2B Content Strategist",
    description: "Helping B2B businesses, founders, and creators grow on LinkedIn, YouTube, Instagram, and Podcasts. 540+ videos produced, 100M+ views, 45+ clients served.",
    url: "https://anuj4u.in",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Anuj Mishra - Social Media Manager & B2B Content Strategist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Mishra | Social Media Manager & B2B Content Strategist",
    description: "Helping B2B businesses, founders, and creators grow on LinkedIn, YouTube, Instagram, and Podcasts.",
    images: ["/api/og"],
  },
  icons: {
    icon: [{ url: "/anuj-logo.jpg", type: "image/jpeg" }],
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
                  "@type": ["Organization", "ProfessionalService"],
                  "@id": "https://anuj4u.in/#business",
                  name: "Anuj Mishra",
                  alternateName: "anuj4u",
                  url: "https://anuj4u.in",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://anuj4u.in/anuj-logo.jpg",
                  },
                  image: "https://anuj4u.in/api/og",
                  description:
                    "Social media manager and B2B content strategist helping businesses, founders, and creators grow on LinkedIn, YouTube, Instagram, and Podcasts.",
                  email: "contact@anuj4u.in",
                  telephone: "+91-9123997677",
                  priceRange: "$$",
                  areaServed: "Worldwide",
                  serviceType: [
                    "Social Media Management",
                    "B2B Content Strategy",
                    "YouTube Channel Management",
                    "Video Editing",
                    "Podcast Production",
                    "Short-Form Reels & Shorts",
                    "Thumbnail Design",
                    "LinkedIn Content Strategy",
                    "Google & YouTube Ads",
                  ],
                  address: {
                    "@type": "PostalAddress",
                    addressCountry: "IN",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "sales",
                    email: "contact@anuj4u.in",
                    url: "https://anuj4u.in/contact",
                    availableLanguage: ["English", "Hindi"],
                  },
                  founder: { "@id": "https://anuj4u.in/#person" },
                  sameAs: [
                    "https://www.linkedin.com/in/byanuj4u/",
                    "https://www.youtube.com/@4uanuj",
                    "https://t.me/anujmishra4u",
                  ],
                },
                {
                  "@type": "Person",
                  "@id": "https://anuj4u.in/#person",
                  name: "Anuj Mishra",
                  url: "https://anuj4u.in",
                  image: "https://anuj4u.in/anuj-logo.jpg",
                  jobTitle: "Social Media Manager & B2B Content Strategist",
                  description:
                    "Helps B2B businesses, founders, and creators grow on LinkedIn, YouTube, Instagram, and Podcasts from scripting and editing to publishing and analytics.",
                  email: "contact@anuj4u.in",
                  knowsAbout: [
                    "Social Media Management",
                    "B2B Content Strategy",
                    "YouTube Channel Management",
                    "LinkedIn Content Strategy",
                    "Video Editing",
                    "Podcast Production",
                    "Thumbnail Design",
                    "Google Ads",
                    "AI Content Workflows",
                  ],
                  worksFor: { "@id": "https://anuj4u.in/#business" },
                  sameAs: [
                    "https://www.linkedin.com/in/byanuj4u/",
                    "https://www.youtube.com/@4uanuj",
                    "https://t.me/anujmishra4u",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://anuj4u.in/#website",
                  url: "https://anuj4u.in",
                  name: "Anuj Mishra",
                  description:
                    "Social media management, B2B content strategy, video editing, and free growth tools by Anuj Mishra.",
                  publisher: { "@id": "https://anuj4u.in/#business" },
                  inLanguage: "en",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col justify-between bg-surface text-on-surface antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
        <MotionProvider />
        <Navbar />
        <main className="flex-grow pt-[68px]">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
