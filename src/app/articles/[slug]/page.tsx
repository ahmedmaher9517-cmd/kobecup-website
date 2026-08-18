import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticle } from "@/lib/articles";
import { SITE_URL, asset } from "@/lib/catalog";
import { ButtonLink } from "@/components/ui/button";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "المقال غير موجود" };
  return {
    title: `${article.title} | كوبي كاب`,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: `${SITE_URL}/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      images: [article.image],
      locale: "ar_EG",
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "ar-EG",
    author: { "@type": "Organization", name: "Kobe Cup", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Kobe Cup",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo.png` },
    },
    mainEntityOfPage: `${SITE_URL}/articles/${article.slug}`,
    keywords: article.keywords.join(", "),
  };

  const others = ARTICLES.filter((item) => item.slug !== article.slug);

  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-sm opacity-70 mb-6 flex gap-2">
        <Link href="/" className="hover:text-forest">
          الرئيسية
        </Link>
        <span aria-hidden>/</span>
        <Link href="/articles" className="hover:text-forest">
          المقالات
        </Link>
      </nav>
      <div className="relative aspect-[16/8] mb-8 overflow-hidden bg-ink/5">
        <Image src={asset(article.image)} alt={article.imageAlt} fill sizes="768px" className="object-cover" priority />
      </div>
      <p className="text-sm opacity-60 mb-3">{article.date}</p>
      <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-8">{article.title}</h1>
      <div className="leading-8 space-y-4">
        {article.blocks.map((block, index) => {
          if (block.type === "h2") {
            return (
              <h2 key={index} className="text-2xl font-bold pt-6">
                {block.text}
              </h2>
            );
          }
          if (block.type === "p") {
            return <p key={index}>{block.text}</p>;
          }
          if (block.type === "ol") {
            return (
              <ol key={index} className="list-decimal pe-6 space-y-2">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          }
          return (
            <ul key={index} className="list-disc pe-6 space-y-2">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        })}
      </div>
      <div className="mt-10">
        <ButtonLink href={article.shopHref}>{article.shopCta}</ButtonLink>
      </div>
      <section className="mt-16 border-t border-ink/12 pt-8">
        <h2 className="font-bold mb-4">مقالات تانية</h2>
        <ul className="space-y-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/articles/${item.slug}`} className="hover:text-forest underline underline-offset-4">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
