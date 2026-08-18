"use client";

import Link from "next/link";
import type { ProductReview } from "@/lib/catalog";

export function StarRating({
  value,
  label,
}: {
  value: number;
  label?: string;
}) {
  const rounded = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <p className="text-amber tracking-tight" aria-label={label ?? `${rounded} من 5`}>
      {"★".repeat(rounded)}
      <span className="opacity-30">{"★".repeat(5 - rounded)}</span>
    </p>
  );
}

export function ReviewCard({
  review,
  showProduct = false,
}: {
  review: ProductReview;
  showProduct?: boolean;
}) {
  return (
    <article className="bg-cream border border-ink/12 p-4 md:p-5 h-full flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold">{review.name}</p>
          {review.verified ? <p className="text-xs text-forest mt-0.5">مشتري موثّق</p> : null}
        </div>
        <StarRating value={review.rating} />
      </div>
      {review.video_url ? (
        <video
          className="mt-3 w-full aspect-video bg-ink/10 object-cover"
          src={review.video_url}
          controls
          playsInline
          preload="metadata"
        />
      ) : null}
      {review.text ? <p className="mt-3 leading-7 flex-1">{review.text}</p> : null}
      {showProduct && review.product_slug ? (
        <Link
          href={`/product/${review.product_slug}/reviews`}
          className="mt-4 text-sm underline underline-offset-4 hover:text-forest"
        >
          {review.product_name_ar || "شوف المنتج"}
        </Link>
      ) : null}
    </article>
  );
}
