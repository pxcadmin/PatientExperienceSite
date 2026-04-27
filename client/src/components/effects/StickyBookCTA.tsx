import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

/**
 * StickyBookCTA — bottom-right pill that fades in after the user has
 * scrolled ~600px. Auto-hides whenever the contact form is in view (the
 * user is already at the next step) or when the user is on /contact.
 */
export function StickyBookCTA() {
  const [scrolled, setScrolled] = useState(false);
  const [contactInView, setContactInView] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    let observer: IntersectionObserver | null = null;
    let raf = 0;

    const attach = () => {
      const target =
        document.querySelector("#contact-form") ||
        document.querySelector("[data-contact-form]") ||
        document.querySelector("form");
      if (!target) {
        raf = window.requestAnimationFrame(attach);
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setContactInView(entry.isIntersecting);
          }
        },
        { rootMargin: "0px", threshold: 0.15 }
      );
      observer.observe(target);
    };

    setContactInView(false);
    raf = window.requestAnimationFrame(attach);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [location]);

  const onContactRoute = location.startsWith("/contact");
  const visible = scrolled && !contactInView && !onContactRoute;

  if (!visible) return null;

  return (
    <Link
      href="/contact"
      className="pxc-sticky-cta-in fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#FB0000] text-white text-sm font-extrabold px-5 py-3 shadow-[0_8px_30px_rgba(251,0,0,0.55)] hover:shadow-[0_12px_40px_rgba(251,0,0,0.75)] transition-shadow"
      style={{ fontFamily: "Nunito, sans-serif" }}
      data-testid="sticky-book-cta"
    >
      Book Strategy Session
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
