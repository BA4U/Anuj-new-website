import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: "Video and written testimonials from creators, podcast hosts, and founders working with Anuj Mishra.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: "Client Testimonials | Anuj Mishra",
    description: "Verified feedback from creators, founders, and brands.",
    url: "https://anuj4u.in/testimonials",
    type: "website",
  },
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
