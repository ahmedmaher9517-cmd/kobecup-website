"use client";

import { useRouter } from "next/navigation";
import { ReviewForm } from "@/components/review-form";
import type { CatalogProduct } from "@/lib/catalog";

export function ReviewsComposer({ products }: { products: CatalogProduct[] }) {
  const router = useRouter();
  return <ReviewForm products={products} onSubmitted={() => router.refresh()} />;
}
