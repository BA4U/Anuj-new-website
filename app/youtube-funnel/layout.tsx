import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audit My YouTube Channel",
  description:
    "Paste your YouTube channel link and get a free 30-day plan with hooks, titles, thumbnail ideas and your top fix, delivered to your inbox.",
  alternates: { canonical: "/youtube-funnel" },
  openGraph: {
    title: "Free YouTube Channel Audit | Anuj Mishra",
    description:
      "Paste your YouTube channel link and get a free 30-day plan with hooks, titles, thumbnail ideas and your top fix, delivered to your inbox.",
    url: "https://anuj4u.in/youtube-funnel",
    type: "website",
  },
};

export default function YouTubeFunnelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
