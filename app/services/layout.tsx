import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Retainers",
  description:
    "YouTube channel management, video editing, SaaS demo videos, LinkedIn authority content, and targeted YouTube Ads by Anuj Mishra.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services & Retainers | Anuj Mishra",
    description: "Turnkey YouTube, Instagram, LinkedIn, and Podcast production services.",
    url: "https://anuj4u.in/services",
    type: "website",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
