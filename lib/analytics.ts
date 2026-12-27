// Lightweight analytics helper for GA4 (gtag) and optional Plausible.

type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetOrEvent: string,
      params?: EventProps
    ) => void;
    plausible?: (
      eventName: string,
      options?: { props?: EventProps; callback?: () => void }
    ) => void;
  }
}

export function trackEvent(name: string, props?: EventProps): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", name, props);
  }
  if (typeof window.plausible === "function") {
    window.plausible(name, props ? { props } : undefined);
  }
}

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-PJWYJKWX6T";
export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "";
export const ANALYTICS_ENABLED = PLAUSIBLE_DOMAIN.length > 0;
