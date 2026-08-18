"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";
import { apiUrl, type CatalogProduct } from "@/lib/catalog";

type Mode = "text" | "video";

export function ReviewForm({
  products,
  defaultSku = "",
  onSubmitted,
}: {
  products: CatalogProduct[];
  defaultSku?: string;
  onSubmitted?: () => void;
}) {
  const [mode, setMode] = useState<Mode>("text");
  const [sku, setSku] = useState(defaultSku || products[0]?.sku || "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [video, setVideo] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!sku) {
      setError("اختار المنتج");
      return;
    }
    if (mode === "text" && !text.trim()) {
      setError("اكتب رأيك في القهوة");
      return;
    }
    if (mode === "video" && !video) {
      setError("ارفع فيديو أو حوّل لكتابة رأيك");
      return;
    }
    const data = new FormData();
    data.set("sku", sku);
    data.set("rating", String(rating));
    data.set("name", name.trim());
    data.set("phone", phone.trim());
    data.set("text", text.trim());
    if (video) data.set("video", video);
    const token = typeof window !== "undefined" ? localStorage.getItem("kobecup_token") : null;
    setBusy(true);
    const res = await fetch(apiUrl("/api/v1/reviews"), {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: data,
    });
    setBusy(false);
    if (!res.ok) {
      const payload = (await res.json().catch(() => null)) as { detail?: string } | null;
      setError(typeof payload?.detail === "string" ? payload.detail : "ما قدرناش نسجّل رأيك");
      return;
    }
    setDone(true);
    setText("");
    setVideo(null);
    onSubmitted?.();
  }

  if (done) {
    return <Notice tone="good">شكرًا — رأيك وصل، وهيظهر مع آراء محبّين القهوة.</Notice>;
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} className="space-y-4 bg-cream border border-ink/12 p-5 md:p-6">
      <div className="flex gap-2" role="tablist" aria-label="نوع الرأي">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "text"}
          onClick={() => setMode("text")}
          className={`px-3 py-1.5 text-sm font-semibold ${mode === "text" ? "bg-forest text-cream" : "border border-ink/20"}`}
        >
          رأي مكتوب
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "video"}
          onClick={() => setMode("video")}
          className={`px-3 py-1.5 text-sm font-semibold ${mode === "video" ? "bg-forest text-cream" : "border border-ink/20"}`}
        >
          فيديو
        </button>
      </div>

      {defaultSku ? null : (
        <div className="space-y-1.5">
          <label htmlFor="review-product" className="block text-sm font-semibold">
            المنتج
          </label>
          <Select id="review-product" value={sku} onChange={(e) => setSku(e.target.value)} required>
            <option value="">اختار قهوتك</option>
            {products.map((product) => (
              <option key={product.sku} value={product.sku}>
                {product.name_ar}
              </option>
            ))}
          </Select>
        </div>
      )}

      <Field label="اسمك">
        {(props) => <Input {...props} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />}
      </Field>
      <Field label="الموبايل (اختياري)">
        {(props) => (
          <Input {...props} value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" autoComplete="tel" dir="ltr" />
        )}
      </Field>

      <div className="space-y-1.5">
        <span className="block text-sm font-semibold">التقييم</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`${star} من 5`}
              aria-pressed={rating === star}
              className={`text-2xl leading-none ${star <= rating ? "text-amber" : "text-ink/25"}`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      {mode === "text" ? (
        <Field label="رأيك في القهوة">
          {(props) => (
            <Textarea {...props} value={text} onChange={(e) => setText(e.target.value)} rows={4} required />
          )}
        </Field>
      ) : (
        <div className="space-y-1.5">
          <label htmlFor="review-video" className="block text-sm font-semibold">
            فيديو قصير (mp4 أو webm، لحد 25 ميجا)
          </label>
          <input
            id="review-video"
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            onChange={(e) => setVideo(e.target.files?.[0] ?? null)}
            className="block w-full text-sm file:me-3 file:border-0 file:bg-forest file:text-cream file:px-3 file:py-2 file:font-semibold"
            required
          />
          <Field label="تعليق قصير (اختياري)">
            {(props) => (
              <Textarea {...props} value={text} onChange={(e) => setText(e.target.value)} rows={2} />
            )}
          </Field>
        </div>
      )}

      {error ? <Notice tone="danger">{error}</Notice> : null}
      <Button type="submit" loading={busy} size="lg">
        أرسل رأيك
      </Button>
    </form>
  );
}
