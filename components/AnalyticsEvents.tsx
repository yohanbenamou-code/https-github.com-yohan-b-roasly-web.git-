"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

function placement(el: Element) {
  if (el.closest("footer")) return "footer";
  if (el.closest("#contact")) return "contact_section";
  if (el.closest("header")) return "header";
  return "page";
}

/** One delegated listener reports every contact click to GA4, without touching each link. */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      const cta = link.getAttribute("data-cta") ?? placement(link);

      if (href.includes("wa.me")) {
        trackEvent("whatsapp_click", { cta });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { cta });
      } else if (href.startsWith("tel:")) {
        trackEvent("phone_click", { cta });
      } else if (href === "#contact" || href.endsWith("#contact")) {
        trackEvent("cta_click", {
          cta,
          cta_text: (link.textContent ?? "").trim().slice(0, 60),
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
