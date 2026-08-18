"use client";

import Image from "next/image";
import { useState } from "react";
import { PackShot } from "@/components/pack-shot";
import { asset } from "@/lib/catalog";

export function ProductGallery({
  images,
  alt,
  captions,
  backSrc,
}: {
  images: string[];
  alt: string;
  captions?: string[];
  backSrc?: string;
}) {
  const [current, setCurrent] = useState(0);
  const gallery = images.length > 0 ? images : [""];

  return (
    <div className="space-y-3">
      <PackShot
        src={gallery[current]}
        alt={captions?.[current] ? `${alt} — ${captions[current]}` : alt}
        backSrc={backSrc}
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
      />
      {captions?.[current] ? (
        <p className="text-sm text-center opacity-70">{captions[current]}</p>
      ) : null}
      {gallery.length > 1 ? (
        <div className="flex gap-2" role="tablist" aria-label="صور المنتج">
          {gallery.map((src, index) => (
            <button
              key={`${src}-${index}`}
              role="tab"
              aria-selected={index === current}
              aria-label={captions?.[index] ?? `صورة ${index + 1}`}
              onClick={() => setCurrent(index)}
              className={`relative size-16 bg-paper border ${
                index === current ? "border-forest" : "border-ink/15"
              }`}
            >
              <Image src={asset(src)} alt="" fill sizes="64px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
