import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Strategy Call",
  description:
    "Pick a time on Anuj Mishra's calendar for a free 20-minute strategy call about YouTube growth, video editing, LinkedIn, or Podcasts.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Book a Strategy Call | Anuj Mishra",
    description: "Schedule a free 20-minute strategy call directly on the calendar.",
    url: "https://anuj4u.in/book",
    type: "website",
  },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
