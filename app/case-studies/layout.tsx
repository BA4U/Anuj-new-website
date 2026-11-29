import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies & Client Testimonials",
  description:
    "Hear directly from creators, founders, and brands working with Anuj Mishra—including Tim Cakir (AI Operator), Cosmo Taylor, Victor Chan, and Dr. Maurice Maurer.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies & Client Testimonials | Anuj Mishra",
    description: "Video testimonials, YouTube Studio analytics, and client feedback.",
    url: "https://anuj4u.in/case-studies",
    type: "website",
  },
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
