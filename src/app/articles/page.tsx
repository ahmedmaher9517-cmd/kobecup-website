import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { SITE_URL, asset } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "مقالات القهوة",
  description:
    "طريقة تحضير القهوة التركي في الكنكة، الفرق بين التحميص الفاتح والوسط والغامق، وسنجل أوريجن ضد التركي في مصر.",
  alternates: { canonical: `${SITE_URL}/articles` },
};

export default function ArticlesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-12">
      <h1 className="text-4xl font-bold mb-3">المقالات</h1>
      <p className="opacity-75 mb-10 max-w-2xl leading-8">
        شروحات من المحمّصة: تحضير، تحميص، واختيار الكوب في البيت المصري.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {ARTICLES.map((article) => (
          <Link key={article.slug} href={`/articles/${article.slug}`} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
              <Image
                src={asset(article.image)}
                alt={article.imageAlt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h2 className="mt-4 font-bold text-lg leading-7 group-hover:text-forest">{article.title}</h2>
            <p className="mt-2 text-sm opacity-75 leading-7">{article.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
