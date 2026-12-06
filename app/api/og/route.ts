import { OgImage } from "@/lib/og";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const title =
    searchParams.get("title") ??
    "I Build Your Presence & Authority Across Video & Social.";
  const subtitle =
    searchParams.get("subtitle") ??
    "Strategy, High-Retention Editing, Thumbnails & Channel Growth · YouTube, Instagram, LinkedIn & Podcasts";

  return OgImage({ title, subtitle }) as unknown as Response;
}
