"use client";

import { useState } from "react";
import Photo from "./Photo";
import { GALLERY, PHOTOS, type GalleryCategory } from "@/lib/content";

const FILTERS: ("All" | GalleryCategory)[] = ["All", "Dinners", "Workshops", "Walks", "Community events"];

export default function GalleryGrid() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const items = active === "All" ? GALLERY : GALLERY.filter((g) => g.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter photos">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="filter" aria-pressed={active === f} onClick={() => setActive(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="masonry">
        {items.map((g) => {
          const photo = PHOTOS[g.photo];
          return (
            <div key={`${g.photo}-${g.label}`} className={`tile ${g.shape}`}>
              <Photo src={photo.src} alt={photo.alt} caption={g.label} fill />
            </div>
          );
        })}
      </div>
    </>
  );
}
