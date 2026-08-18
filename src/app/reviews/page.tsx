import type { Metadata } from "next";
import { ReviewCard } from "@/components/review-card";
import { ReviewsComposer } from "@/components/reviews-composer";
import { SITE_URL, fetchProducts, fetchReviews } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "آراء الناس",
  description: "آراء محبّين قهوة كوبي كاب — اكتب رأيك أو ابعت فيديو.",
  alternates: { canonical: `${SITE_URL}/reviews` },
};

export default async function ReviewsPage() {
  const [products, reviews] = await Promise.all([
    fetchProducts().catch(() => []),
    fetchReviews({ limit: 60 }).catch(() => []),
  ]);

  return (
    <div className="px-4 md:px-6 py-8 md:py-12 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">آراء الناس</h1>
      <p className="opacity-70 mb-10">اكتب ملاحظة قصيرة أو ارفع فيديو لكوبك. اختار الباكت اللي جرّبته.</p>

      <div className="grid md:grid-cols-2 gap-10 mb-14">
        <div>
          <h2 className="text-xl font-bold mb-3">قول رأيك</h2>
          <p className="opacity-75 leading-7 mb-4">لكل باكت صفحة تقييم خاصة كمان، من صفحة المنتج.</p>
        </div>
        <ReviewsComposer products={products} />
      </div>

      {reviews.length === 0 ? (
        <p className="opacity-70">لسه مفيش تقييمات — كون أول واحد.</p>
      ) : (
        <ul className="grid md:grid-cols-2 gap-4">
          {reviews.map((review) => (
            <li key={review.id || `${review.sku}-${review.created_at}-${review.name}`}>
              <ReviewCard review={review} showProduct />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
