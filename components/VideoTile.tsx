"use client";

import { useState } from "react";
import YtThumb from "@/components/YtThumb";
import VideoModal from "@/components/VideoModal";

export default function VideoTile({
  id,
  title,
  client,
  niche,
  tag,
  vertical = false,
}: {
  id: string;
  title: string;
  client: string;
  niche?: string;
  tag?: string;
  vertical?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="reveal group block w-full card-glow spotlight p-0 text-center focus-visible:outline-none"
        aria-label={`Play ${title}`}
      >
        <div className={`relative w-full overflow-hidden bg-surface-container ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
          <YtThumb id={id} alt={title} vertical={vertical} className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="p-3.5 text-left">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant mb-0.5">{client}</p>
          <h3 className="text-[14.5px] font-semibold text-on-surface leading-snug line-clamp-2">{title}</h3>
        </div>
      </button>
      {open && <VideoModal id={id} vertical={vertical} title={title} onClose={() => setOpen(false)} />}
    </>
  );
}
