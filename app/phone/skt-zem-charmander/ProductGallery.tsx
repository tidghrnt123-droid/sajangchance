"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [selected, setSelected] = useState(0);
  const photo = photos[selected];
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-gray-100 bg-white">
        <Image src={photo.src} alt={photo.alt} fill preload={selected === 0}
          sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
      </div>
      <div className="mt-3 flex gap-3" aria-label="상품 사진 선택">
        {photos.map((item, i) => (
          <button key={item.src} type="button" aria-label={item.alt} aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 bg-white ${selected === i ? "border-blue-600" : "border-gray-200"}`}>
            <Image src={item.src} alt="" fill sizes="80px" className="object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}
