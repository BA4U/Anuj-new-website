import type { Metadata } from "next";
import WorkShell from "@/components/WorkShell";
import VideoTile from "@/components/VideoTile";
import { LONG_FORM, CONTENT_TYPES } from "@/lib/work-data";

export const metadata: Metadata = {
  title: "Podcasts & Interviews | Anuj Mishra",
  description: "Full studio podcast episodes, remote multi-cam interviews, and creator dialogues edited by Anuj Mishra.",
  alternates: { canonical: "/work/podcasts" },
  openGraph: {
    title: "Podcasts & Interviews | Anuj Mishra",
    url: "https://anuj4u.in/work/podcasts",
    type: "website",
  },
};

export default function PodcastsPage() {
  const podcastGroup = CONTENT_TYPES.find((g) => g.key === "podcast");
  const videos = (podcastGroup?.ids ?? [])
    .map((id) => LONG_FORM.find((v) => v.id === id))
    .filter(Boolean) as typeof LONG_FORM;

  return (
    <WorkShell
      pill="Podcasts"
      title="Podcasts &"
      accent="interviews."
      desc="Full video episodes, remote interviews, and multi-platform podcast production."
      ctaTitle="Want your podcast here?"
      ctaText="Send your show link for a free audit."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {videos.map((v) => (
          <VideoTile key={v.id} {...v} />
        ))}
      </div>
    </WorkShell>
  );
}
