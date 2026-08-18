import { HomeView } from "@/components/home-view";
import { fetchProducts, fetchReviews, fetchSettings, type CatalogProduct, type ProductReview } from "@/lib/catalog";

export default async function HomePage() {
  let products: CatalogProduct[] = [];
  let reviews: ProductReview[] = [];
  let failed = false;
  const settings = await fetchSettings();
  try {
    products = await fetchProducts();
  } catch {
    failed = true;
  }
  try {
    reviews = await fetchReviews({ limit: 3 });
  } catch {
    reviews = [];
  }
  return <HomeView products={products} failed={failed} settings={settings} reviews={reviews} />;
}
