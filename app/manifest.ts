import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anuj Mishra | Video Producer & Social Growth",
    short_name: "Anuj Mishra",
    description:
      "Video editing, AI-assisted workflows, and social media growth for creators and brands by Anuj Mishra.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#4936e6",
    icons: [
      {
        src: "/anuj-logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
        purpose: "any",
      },
    ],
  };
}
