import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Reel Hooks Generator",
  description:
    "Generate 10 scroll-stopping short-form video hooks for Instagram Reels and YouTube Shorts in 30 seconds.",
  alternates: { canonical: "/reel-hooks" },
  openGraph: {
    title: "Free Reel Hooks Generator | Anuj Mishra",
    description: "10 scroll-stopping hook ideas for your next Reel or Short.",
    url: "https://anuj4u.in/reel-hooks",
    type: "website",
  },
};

export default function ReelHooksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
