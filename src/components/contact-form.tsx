"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { apiUrl } from "@/lib/catalog";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(apiUrl("/api/v1/leads"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact: phone, name, message, source: "contact" }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(typeof payload.detail === "string" ? payload.detail : "حاول تاني");
        return;
      }
      setSent(true);
    } catch {
      setError("حاول تاني بعد شوية");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <p className="bg-cream border border-ink/15 p-6 text-center">
        وصلتنا رسالتك. هنرد عليك على الموبايل في أقرب وقت.
      </p>
    );
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="space-y-5 bg-cream border border-ink/12 p-6">
      <Field label="الاسم">
        {(props) => <Input {...props} name="name" required autoComplete="name" />}
      </Field>
      <Field label="الموبايل">
        {(props) => <Input {...props} name="phone" type="tel" required autoComplete="tel" dir="ltr" />}
      </Field>
      <Field label="الرسالة">
        {(props) => <Textarea {...props} name="message" required rows={5} />}
      </Field>
      {error ? <p className="text-sm text-forest">{error}</p> : null}
      <Button type="submit" size="lg" full loading={busy}>
        إرسال
      </Button>
    </form>
  );
}
