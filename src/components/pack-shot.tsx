"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "@/lib/catalog";

type Face = "front" | "back";
type Motion = "none" | "to-back" | "to-front" | "spin";

export function PackShot({
  src,
  alt,
  href,
  backSrc,
  priority = false,
  sizes = "(min-width: 768px) 25vw, 50vw",
  spin = true,
  className = "",
}: {
  src: string;
  alt: string;
  href?: string;
  backSrc?: string;
  priority?: boolean;
  sizes?: string;
  spin?: boolean;
  className?: string;
}) {
  const [face, setFace] = useState<Face>("front");
  const [motion, setMotion] = useState<Motion>("none");

  useEffect(() => {
    setFace("front");
    setMotion("none");
  }, [src, backSrc]);

  function flip() {
    if (motion !== "none") return;
    if (backSrc) {
      setMotion(face === "front" ? "to-back" : "to-front");
      return;
    }
    setMotion("spin");
  }

  function onAnimationEnd() {
    if (motion === "to-back") setFace("back");
    if (motion === "to-front") setFace("front");
    setMotion("none");
  }

  const animClass =
    motion === "to-back"
      ? "animate-pack-to-back"
      : motion === "to-front"
        ? "animate-pack-to-front"
        : motion === "spin"
          ? "animate-pack-spin"
          : "";

  const restTransform = face === "back" && motion === "none" ? "rotateY(180deg)" : undefined;

  const faceNode = (imageSrc: string, flipped = false) => (
    <div
      className="absolute inset-0"
      style={{
        backfaceVisibility: "hidden",
        transform: flipped ? "rotateY(180deg)" : undefined,
      }}
    >
      <Image
        src={asset(imageSrc)}
        alt={flipped ? `${alt} — ظهر الباكت` : alt}
        fill
        loading={priority && !flipped ? "eager" : "lazy"}
        fetchPriority={priority && !flipped ? "high" : "auto"}
        sizes={sizes}
        className="object-contain"
      />
    </div>
  );

  const frame = (
    <div className={`relative aspect-square overflow-hidden bg-paper border border-ink/15 ${className}`}>
      <div className="absolute inset-0 p-2 md:p-3" style={{ perspective: "1100px" }}>
        <div
          className={`relative h-full w-full ${animClass}`}
          style={{
            transformStyle: "preserve-3d",
            transform: restTransform,
          }}
          onAnimationEnd={onAnimationEnd}
        >
          {faceNode(src)}
          {backSrc ? faceNode(backSrc, true) : null}
        </div>
      </div>
    </div>
  );

  const label = backSrc
    ? face === "back"
      ? "ارجع لوش الباكت"
      : "اقلب وشوف الضهر"
    : "لف الكيس بهدوء 360 درجة";

  return (
    <div className="relative">
      {href ? (
        <Link
          href={href}
          className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          {frame}
        </Link>
      ) : (
        frame
      )}
      {spin ? (
        <button
          type="button"
          onClick={flip}
          aria-label={label}
          aria-pressed={face === "back"}
          className="absolute bottom-2 end-2 z-10 min-w-8 h-8 px-1.5 flex items-center justify-center bg-forest text-cream text-[10px] font-bold tracking-wide hover:bg-forest/90"
        >
          {face === "back" ? "وش" : "360°"}
        </button>
      ) : null}
    </div>
  );
}
