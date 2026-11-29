"use client";

import { useState } from "react";
import YtThumb from "@/components/YtThumb";
import VideoModal from "@/components/VideoModal";

export default function VideoTile({
  id,
  title,
  client,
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
  const [hovered, setHovered] = useState(false);

  return (
    <>
      <div
        className={`group block w-full card-glow spotlight overflow-hidden ${
          vertical ? "rounded-[20px] p-1.5" : "p-0"
        }`}
        onMouseEnter={() => {
          if (vertical) setHovered(true);
        }}
        onMouseLeave={() => {
          if (vertical) setHovered(false);
        }}
      >
        <div
          className={`relative w-full overflow-hidden bg-surface-container ${
            vertical ? "aspect-[9/16] rounded-[15px] bg-neutral-950" : "aspect-video"
          }`}
        >
          {vertical && hovered ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={title}
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative w-full h-full block cursor-pointer focus:outline-none"
              aria-label={`Play ${title}`}
            >
              <YtThumb
                id={id}
                alt={title}
                vertical={vertical}
                className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`w-full text-left block cursor-pointer focus:outline-none ${
            vertical ? "px-2 pt-2.5 pb-1.5" : "p-3.5"
          }`}
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant mb-0.5 truncate">
            {client}
          </p>
          <h3 className="text-[14px] font-semibold text-on-surface leading-snug line-clamp-2 min-h-[2.5em]">
            {title}
          </h3>
        </button>
      </div>
      {open && <VideoModal id={id} vertical={vertical} title={title} onClose={() => setOpen(false)} />}
    </>
  );
}
