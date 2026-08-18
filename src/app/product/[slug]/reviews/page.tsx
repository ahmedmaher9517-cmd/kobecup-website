import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductReviews } from "@/components/product-reviews";
import { SITE_URL, fetchProduct, fetchReviews } from "@/lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) return { title: "المنتج غير موجود" };
  return {
    title: `تقييم ${product.name_ar} | كوبي كاب`,
    description: `آراء الناس في ${product.name_ar} — اكتب رأيك أو ابعت فيديو.`,
    alternates: { canonical: `${SITE_URL}/product/${product.slug}/reviews` },
  };
}

export default async function ProductReviewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();
  const reviews = await fetchReviews({ sku: product.sku, limit: 60 });

  return (
    <div className="px-4 md:px-6 py-8 md:py-12 max-w-4xl mx-auto">
      <nav aria-label="مسار التصفح" className="text-sm opacity-70 mb-6 flex gap-2">
        <Link href="/" className="hover:text-forest">
          الرئيسية
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/product/${product.slug}`} className="hover:text-forest">
          {product.name_ar}
        </Link>
        <span aria-hidden>/</span>
        <span>التقييمات</span>
      </nav>
      <ProductReviews product={product} reviews={reviews} />
    </div>
  );
}
