import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

/**
 * StickyBookCTA — a bottom-right pill that fades in after the user
 * has scrolled ~600px. Always points to /contact for strategy session.
 */
export function StickyBookCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
