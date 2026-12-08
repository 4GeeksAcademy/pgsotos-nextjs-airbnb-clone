"use client";

import { useState } from "react";

interface PhotoGalleryProps {
  photos: string[];
  title: string;
}

const gradients = [
  "from-zinc-200 to-zinc-300",
  "from-rose-100 to-rose-200",
  "from-sky-100 to-sky-200",
  "from-amber-100 to-amber-200",
  "from-emerald-100 to-emerald-200",
  "from-violet-100 to-violet-200",
];

const buttonClass =
  "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600";

const PhotoGallery = ({ photos, title }: PhotoGalleryProps) => {
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const previous = () => setIndex((current) => (current - 1 + total) % total);
  const next = () => setIndex((current) => (current + 1) % total);

  return (
    <section aria-label="Photo gallery" className="relative">
      <div
        role="img"
        aria-label={`${photos[index]} photo placeholder for ${title}`}
        className={`grid aspect-4/3 w-full place-items-center bg-linear-to-br text-zinc-600 md:rounded-2xl ${gradients[index % gradients.length]}`}
      >
        {photos[index]}
      </div>
      <button type="button" onClick={previous} aria-label="Previous photo" className={`${buttonClass} left-3`}>
        <span aria-hidden="true">‹</span>
      </button>
      <button type="button" onClick={next} aria-label="Next photo" className={`${buttonClass} right-3`}>
        <span aria-hidden="true">›</span>
      </button>
      <p
        aria-live="polite"
        className="absolute right-3 bottom-3 rounded-full bg-black/60 px-3 py-1 text-sm text-white"
      >
        <span className="sr-only">Photo </span>
        {index + 1} / {total}
      </p>
    </section>
  );
};

export default PhotoGallery;
