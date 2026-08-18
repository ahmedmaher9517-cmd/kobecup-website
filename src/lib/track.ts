const API = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";
const SESSION_KEY = "kc_sid";

export function storeSessionId() {
  if (typeof window === "undefined") return "";
  let id = window.localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function trafficSource() {
  if (typeof window === "undefined") return "مباشر";
  const params = new URLSearchParams(window.location.search);
  const utm = params.get("utm_source");
  if (utm) return utm.slice(0, 120);
  const ref = document.referrer;
  if (!ref) return "مباشر";
  try {
    const host = new URL(ref).hostname.replace(/^www\./, "");
    const here = window.location.hostname.replace(/^www\./, "");
    if (host === here) return "داخلي";
    return host.slice(0, 120);
  } catch {
    return "مباشر";
  }
}

export function track(
  type: "pageview" | "click" | "checkout" | "add_to_cart" | "purchase",
  extra?: { button?: string; path?: string },
) {
  if (typeof window === "undefined") return;
  const payload = JSON.stringify({
    type,
    path: extra?.path || window.location.pathname,
    source: trafficSource(),
    button: extra?.button || "",
    session: storeSessionId(),
  });
  void fetch(`${API}/api/v1/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => undefined);
}
