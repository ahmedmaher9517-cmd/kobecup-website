"use client";

import Link from "next/link";
import { ReviewCard } from "@/components/review-card";
import type { ProductReview } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

export function TestimonialsSection({ reviews }: { reviews: ProductReview[] }) {
  const { locale } = useI18n();
  const title = locale === "en" ? "What people say" : "آراء الناس";
  const cta = locale === "en" ? "Share your review" : "قول رأيك";
  const more = locale === "en" ? "Read all reviews" : "كل الآراء";

  return (
    <section className="px-6 py-14 max-w-6xl mx-auto border-t border-ink/10">
      <div className="flex items-baseline justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Link href="/reviews" className="text-sm underline underline-offset-4 hover:text-forest">
          {cta}
        </Link>
      </div>

      {reviews.length === 0 ? (
        <p className="opacity-70">
          {locale === "en" ? "Be the first to share a tasting note." : "كون أول واحد يشارك ذوقه."}{" "}
          <Link href="/reviews" className="underline underline-offset-4 hover:text-forest">
            {cta}
          </Link>
        </p>
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {reviews.slice(0, 3).map((review) => (
              <ReviewCard key={review.id || `${review.sku}-${review.created_at}`} review={review} showProduct />
            ))}
          </div>
          <Link href="/reviews" className="inline-block font-semibold underline underline-offset-4 hover:text-forest">
            {more} · {cta}
          </Link>
        </>
      )}
    </section>
  );
}
