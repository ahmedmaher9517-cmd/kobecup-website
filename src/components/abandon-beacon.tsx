"use client";

import { useEffect } from "react";
import { apiUrl } from "@/lib/catalog";

export function AbandonBeacon() {
  useEffect(() => {
    function ping() {
      const id = localStorage.getItem("kobecup_cart");
      if (!id) return;
      const token = localStorage.getItem("kobecup_token");
      void fetch(apiUrl(`/api/v1/cart/${id}/abandon`), {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        keepalive: true,
      });
    }
    const timer = window.setTimeout(ping, 45_000);
    window.addEventListener("pagehide", ping);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", ping);
    };
  }, []);
  return null;
}
