"use client";

import { useRouter } from "next/navigation";
import { ReviewCard, StarRating } from "@/components/review-card";
import { ReviewForm } from "@/components/review-form";
import type { CatalogProduct, ProductReview } from "@/lib/catalog";

export function ProductReviews({
  product,
  reviews,
}: {
  product: CatalogProduct;
  reviews: ProductReview[];
}) {
  const router = useRouter();
  const avg =
    reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;

  return (
    <div className="space-y-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">تقييمات {product.name_ar}</h2>
          {reviews.length > 0 ? (
            <div className="mt-2 flex items-center gap-2">
              <StarRating value={avg} label={`${avg.toFixed(1)} من 5`} />
              <span className="text-sm opacity-70">
                {avg.toFixed(1)} · {reviews.length} تقييم
              </span>
            </div>
          ) : (
            <p className="mt-2 opacity-70">لسه مفيش تقييمات — كون أول واحد.</p>
          )}
        </div>
      </div>

      {reviews.length > 0 ? (
        <ul className="grid md:grid-cols-2 gap-4">
          {reviews.map((review) => (
            <li key={review.id || `${review.sku}-${review.created_at}-${review.name}`}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      ) : null}

      <div>
        <h3 className="text-xl font-bold mb-3">أرسل رأيك في القهوة</h3>
        <p className="opacity-75 mb-4">اكتب تقييم أو ارفع فيديو لكوبك بعد ما تشرّبها.</p>
        <ReviewForm products={[product]} defaultSku={product.sku} onSubmitted={() => router.refresh()} />
      </div>
    </div>
  );
}
