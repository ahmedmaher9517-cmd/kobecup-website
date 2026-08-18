"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

type Params = { category?: string; q?: string; max_price?: string };

function href(params: Params, patch: Partial<Params>) {
  const next = { ...params, ...patch };
  const query = new URLSearchParams();
  if (next.category) query.set("category", next.category);
  if (next.q) query.set("q", next.q);
  if (next.max_price) query.set("max_price", next.max_price);
  const qs = query.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export function ShopNav({ params }: { params: Params }) {
  const { t, locale } = useI18n();
  const keys = Object.keys(t.categories) as Array<keyof typeof t.categories>;
  return (
    <>
      <div className="md:hidden -mx-4 px-4 overflow-x-auto">
        <div className="flex gap-2 w-max pb-1">
          <Link
            href={href(params, { category: undefined })}
            className={`px-4 py-2 text-sm border whitespace-nowrap ${
              !params.category ? "bg-forest text-cream border-forest" : "border-ink/20"
            }`}
          >
            {locale === "en" ? "All" : "الكل"}
          </Link>
          {keys.map((key) => (
            <Link
              key={key}
              href={href(params, { category: key })}
              className={`px-4 py-2 text-sm border whitespace-nowrap ${
                params.category === key ? "bg-forest text-cream border-forest" : "border-ink/20"
              }`}
            >
              {t.categories[key]}
            </Link>
          ))}
        </div>
      </div>
      <aside className="hidden md:block space-y-8">
        <div>
          <h2 className="font-bold mb-3">{locale === "en" ? "Category" : "التصنيف"}</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href={href(params, { category: undefined })}
                className={!params.category ? "font-bold text-forest" : "hover:text-forest"}
              >
                {locale === "en" ? "All" : "الكل"}
              </Link>
            </li>
            {keys.map((key) => (
              <li key={key}>
                <Link
                  href={href(params, { category: key })}
                  className={params.category === key ? "font-bold text-forest" : "hover:text-forest"}
                >
                  {t.categories[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-bold mb-3">{locale === "en" ? "Price" : "السعر"}</h2>
          <ul className="space-y-2 text-sm">
            {[
              ["", locale === "en" ? "All prices" : "كل الأسعار"],
              ["250", locale === "en" ? "Up to 250 EGP" : "حتى 250 ج.م"],
              ["350", locale === "en" ? "Up to 350 EGP" : "حتى 350 ج.م"],
              ["500", locale === "en" ? "Up to 500 EGP" : "حتى 500 ج.م"],
            ].map(([value, label]) => (
              <li key={value || "all"}>
                <Link
                  href={href(params, { max_price: value || undefined })}
                  className={
                    (params.max_price ?? "") === value ? "font-bold text-forest" : "hover:text-forest"
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
