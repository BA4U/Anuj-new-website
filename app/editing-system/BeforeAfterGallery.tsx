"use client";

import { useMemo, useState } from "react";
import {
  BEFORE_AFTER_ITEMS,
  GALLERY_CATEGORIES,
  type BeforeAfterItem,
  type GalleryCategory,
} from "@/lib/before-after";
import YtThumb from "@/components/YtThumb";
import VideoModal from "@/components/VideoModal";
import CompareSlider from "./CompareSlider";

export default function BeforeAfterGallery() {
  const availableCategories = useMemo(() => {
    return GALLERY_CATEGORIES.filter((cat) =>
      BEFORE_AFTER_ITEMS.some((item) => item.category === cat)
    );
  }, []);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>(
    availableCategories[0] ?? "Talks"
  );
  const [modalItem, setModalItem] = useState<BeforeAfterItem | null>(null);

  const visibleItems = useMemo(
    () => BEFORE_AFTER_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  if (availableCategories.length === 0) return null;

  return (
    <div className="mt-9 sm:mt-11">
      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Example categories"
        className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-white/80 backdrop-blur-md border border-primary/10 shadow-[0_8px_24px_-14px_rgba(73,54,230,0.28)] mb-8 sm:mb-10"
      >
        {availableCategories.map((cat) => {
          const active = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? "bg-gradient-primary text-white shadow-[0_6px_18px_-8px_rgba(73,54,230,0.8)]"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-primary-fixed/60"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Gallery content */}
      <div
        className={
          visibleItems.length === 1
            ? "max-w-[920px] mx-auto"
            : activeCategory === "Shorts"
              ? "grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[820px] mx-auto"
              : visibleItems.length === 2
                ? "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[920px] mx-auto"
                : "grid grid-cols-1 md:grid-cols-3 gap-6"
        }
      >
        {visibleItems.map((item) => {
          const isRealPair = Boolean(item.raw && item.compareVideo && item.comparePoster);

          if (isRealPair) {
            return (
              <figure key={item.id} className="m-0">
                <CompareSlider
                  videoSrc={item.compareVideo!}
                  posterSrc={item.comparePoster!}
                  autoSweep={false}
                  initialPosition={46}
                  ariaLabel={`${item.title}: compare raw footage on the left with edited video on the right`}
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 mt-3.5 px-2">
                  <div className="text-left">
                    <span className="font-semibold text-on-surface text-[16px]">
                      {item.title}
                    </span>
                    <span className="text-on-surface-variant text-[14.5px] ml-2">
                      {item.person}
                    </span>
                  </div>
                  {(item.sourceLength || item.finalLength) && (
                    <span className="text-[13.5px] font-semibold text-primary tabular-nums">
                      {item.sourceLength} → {item.finalLength}
                    </span>
                  )}
                </figcaption>
              </figure>
            );
          }

          return (
            <figure key={item.id} className="m-0 group">
              <div className="glass-card rounded-[20px] p-1.5">
                <button
                  type="button"
                  onClick={() => setModalItem(item)}
                  className={`relative z-10 block w-full overflow-hidden rounded-[15px] bg-[#1a1824] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    item.vertical ? "aspect-[9/16]" : "aspect-video"
                  }`}
                  aria-label={`Play ${item.title}`}
                >
                  <YtThumb
                    id={item.edited}
                    alt={item.title}
                    vertical={item.vertical}
                    className="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white/95 backdrop-blur-sm text-on-surface flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
                      <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
                        <path d="M1.5 1 13 8 1.5 15Z" fill="#4936e6" />
                      </svg>
                    </span>
                  </span>
                  <span className="absolute left-3 bottom-3 bg-white/95 backdrop-blur-sm text-on-surface text-[12px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
                    Edited
                  </span>
                </button>
              </div>
              <figcaption className="mt-3 px-1 text-left">
                <div className="font-semibold text-on-surface text-[14.5px] leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </div>
                <div className="text-on-surface-variant text-[13.5px] mt-0.5">
                  {item.person}
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {modalItem && (
        <VideoModal
          id={modalItem.edited}
          vertical={modalItem.vertical}
          title={modalItem.title}
          onClose={() => setModalItem(null)}
        />
      )}
    </div>
  );
}
