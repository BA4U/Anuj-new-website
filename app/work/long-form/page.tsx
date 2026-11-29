import type { Metadata } from "next";
import WorkShell from "@/components/WorkShell";
import VideoTile from "@/components/VideoTile";
import LongFormNicheNav from "@/components/LongFormNicheNav";
import { LONG_FORM, CONTENT_TYPES } from "@/lib/work-data";

export const metadata: Metadata = {
  title: "Long-form Video Editing Work: Podcasts, Demos, Tutorials",
  description: "Podcast interviews, SaaS product demos, educational tutorials, and tech videos edited by Anuj Mishra.",
  alternates: { canonical: "/work/long-form" },
  openGraph: { title: "Long-form Video Editing Work | Anuj Mishra", url: "https://anuj4u.in/work/long-form", type: "website" },
};

export default function LongFormPage() {
  const longFormGroups = CONTENT_TYPES.filter(
    (c) => c.key === "tech" || c.key === "educational"
  );
  const navCategories = longFormGroups.map((c) => ({
    key: c.key,
    title: c.title,
    count: c.ids.length,
  }));

  return (
    <WorkShell
      pill="Long-form"
      title="Long-form"
      accent="videos."
      desc="Tech breakdowns, tutorials, and educational YouTube videos."
      ctaTitle="Want your channel here?"
      ctaText="Send your channel link for a free audit."
    >
      <LongFormNicheNav categories={navCategories} />

      <div className="space-y-12 md:space-y-16">
        {longFormGroups.map((group) => (
          <section key={group.key} id={group.key} className="scroll-mt-32">
            <h2 className="text-[22px] md:text-[28px] font-bold tracking-tight text-on-surface mb-5">
              {group.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.ids.map((id) => {
                const v = LONG_FORM.find((x) => x.id === id);
                return v ? <VideoTile key={v.id} {...v} /> : null;
              })}
            </div>
          </section>
        ))}
      </div>
    </WorkShell>
  );
}
