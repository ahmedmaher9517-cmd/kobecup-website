"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

export function VisitBeacon() {
  const path = usePathname();

  useEffect(() => {
    track("pageview", { path });
  }, [path]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest("button, a, [data-track]");
      if (!(el instanceof HTMLElement)) return;
      const label = (el.getAttribute("data-track") || el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80);
      if (label) track("click", { button: label, path });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);

  return null;
}
