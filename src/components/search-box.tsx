"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { apiUrl, formatEgp, type CatalogProduct } from "@/lib/catalog";

export function SearchBox({
  onNavigate,
  placeholder = "دور على قهوة...",
}: {
  onNavigate?: () => void;
  placeholder?: string;
}) {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<CatalogProduct[]>([]);
  const [busy, setBusy] = useState(false);
  const [openList, setOpenList] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const listId = useId();

  useEffect(() => {
    if (q.trim().length < 2) {
      setHits([]);
      setBusy(false);
      return;
    }
    setBusy(true);
    const timer = setTimeout(() => {
      void fetch(apiUrl(`/api/v1/products?q=${encodeURIComponent(q)}`))
        .then((r) => r.json())
        .then((d: { products: CatalogProduct[] }) => {
          setHits(d.products.slice(0, 6));
          setActive(-1);
          setOpenList(true);
        })
        .catch(() => setHits([]))
        .finally(() => setBusy(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [q]);

  useEffect(() => {
    function onOutside(event: MouseEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpenList(false);
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  function go(href: string) {
    setOpenList(false);
    onNavigate?.();
    router.push(href);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!q.trim()) return;
    go(`/shop?q=${encodeURIComponent(q)}`);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpenList(false);
      return;
    }
    if (!openList || hits.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % hits.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i <= 0 ? hits.length - 1 : i - 1));
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      go(`/product/${hits[active].slug}`);
    }
  }

  const showList = openList && q.trim().length >= 2;

  return (
    <div ref={wrapRef} className="relative w-full">
      <form onSubmit={onSubmit} role="search">
        <label htmlFor={`${listId}-input`} className="sr-only">
          ابحث في المنتجات
        </label>
        <input
          id={`${listId}-input`}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setOpenList(true)}
          onKeyDown={onKeyDown}
          type="search"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          placeholder={placeholder}
          className="w-full bg-cream/10 border border-cream/30 px-3 py-2 text-sm text-cream placeholder:text-cream/60 focus:border-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        />
      </form>
      {showList ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute top-full mt-1 inset-x-0 bg-cream text-ink shadow-2xl z-30 max-h-80 overflow-y-auto border border-ink/10"
        >
          {busy && hits.length === 0 ? (
            <li className="px-3 py-3 text-sm opacity-70">بندوّر...</li>
          ) : hits.length === 0 ? (
            <li className="px-3 py-3 text-sm opacity-70">مفيش نتايج لـ «{q}»</li>
          ) : (
            hits.map((product, index) => (
              <li key={product.sku} role="option" aria-selected={index === active}>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={() => {
                    setOpenList(false);
                    onNavigate?.();
                  }}
                  onMouseEnter={() => setActive(index)}
                  className={`flex justify-between gap-3 px-3 py-2.5 text-sm ${
                    index === active ? "bg-paper" : ""
                  }`}
                >
                  <span className="truncate">{product.name_ar}</span>
                  <span className="opacity-70 shrink-0">{formatEgp(product.price)}</span>
                </Link>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
