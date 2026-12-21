"use client";
import { useEffect, useState } from "react";
import type { ProjectImage } from "@/lib/data";
import { Close } from "./Icons";

export default function Gallery({ images }: { images: ProjectImage[] }) {
  const [i, setI] = useState<number | null>(null);
  useEffect(() => {
    if (i === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((x) => (x === null ? x : (x + 1) % images.length));
      if (e.key === "ArrowLeft") setI((x) => (x === null ? x : (x - 1 + images.length) % images.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [i, images.length]);
  return (
    <>
      <div className="gallery">
        {images.map((im, n) => (
          <figure key={im.src}>
            <button onClick={() => setI(n)} aria-label={`Enlarge: ${im.caption}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.src} alt={im.caption} loading="lazy" />
            </button>
            <figcaption>{im.caption}</figcaption>
          </figure>
        ))}
      </div>
      {i !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setI(null)}>
          <button className="icon-btn" onClick={() => setI(null)} aria-label="Close"><Close /></button>
          {images.length > 1 && <button className="icon-btn lb-nav prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setI((i - 1 + images.length) % images.length); }}>&larr;</button>}
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[i].src} alt={images[i].caption} />
            <figcaption>{images[i].caption} ({i + 1}/{images.length})</figcaption>
          </figure>
          {images.length > 1 && <button className="icon-btn lb-nav next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setI((i + 1) % images.length); }}>&rarr;</button>}
        </div>
      )}
    </>
  );
}
