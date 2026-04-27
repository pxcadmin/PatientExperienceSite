import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, ArrowLeft, Search, Phone, MapPin, Calendar } from "lucide-react";
import { useSEO } from "@/lib/useSEO";
import { AuroraBackdrop } from "@/components/effects/AuroraBackdrop";
import { BeamCard } from "@/components/effects/BeamCard";

export default function NotFound() {
  useSEO({
    title: "Page Not Found (404) | Patient eXperience Consulting",
    description:
      "The page you're looking for doesn't exist. Explore PXC's services, the Unified PX System, the Practice Professionals Playground, or book your free strategy session.",
    path: "/404",
    noindex: true,
  });

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[80vh] px-4 bg-black overflow-hidden">
      <AuroraBackdrop opacity={0.12} />

      <div className="relative z-10 text-center space-y-8 max-w-2xl">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-[#47d8ff] font-bold">
            Lost in the system
          </p>
          <div
            className="text-[8rem] sm:text-[11rem] font-black leading-none bg-clip-text text-transparent bg-gradient-to-br from-[#FB0000] via-[#AEA1EA] to-[#47d8ff]"
            style={{ fontFamily: "Nunito, sans-serif" }}
            data-testid="text-404"
          >
            404
          </div>
        </div>

        <div className="space-y-4">
          <h1
            className="text-3xl sm:text-4xl font-bold text-white"
            style={{ fontFamily: "Nunito, sans-serif" }}
          >
            This Page Took an Unscheduled{" "}
            <span className="text-[#FB0000]">PTO Day</span>
          </h1>
          <p className="text-base sm:text-lg text-[#AEA1EA] max-w-lg mx-auto">
            The page you're looking for doesn't exist — but your free strategy
            session does. Let's get your practice off the burnout treadmill.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <Button
            size="lg"
            className="bg-[#FB0000] hover:bg-[#FB0000] text-white shadow-[0_0_18px_rgba(251,0,0,0.55)] hover:shadow-[0_8px_30px_rgba(251,0,0,0.75)] transition-all duration-200 hover:-translate-y-1 hover:scale-105"
            asChild
            data-testid="button-home"
          >
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Go Home
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-[#47d8ff] text-[#47d8ff] hover:bg-[#47d8ff]/10"
            onClick={() => window.history.back()}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Go Back
          </Button>
        </div>

        <BeamCard cyan className="mt-10 text-left">
          <div className="bg-black/85 rounded-xl p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-[#47d8ff] font-bold mb-4">
              Try one of these instead
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: Search, label: "Practice Clarity & AI Readiness Assessment", href: "/services#assessment" },
                { icon: Calendar, label: "Book a Free Strategy Session", href: "/contact" },
                { icon: MapPin, label: "Florida County Pages", href: "/services" },
                { icon: Phone, label: "Call (941) 239-2309", href: "tel:+19412392309" },
              ].map(({ icon: Icon, label, href }) => {
                const isExternal = href.startsWith("tel:");
                const inner = (
                  <span className="flex items-center gap-3 p-3 rounded-md bg-white/5 hover-elevate text-sm text-white">
                    <Icon className="h-4 w-4 text-[#47d8ff] flex-shrink-0" />
                    <span className="font-medium">{label}</span>
                  </span>
                );
                return isExternal ? (
                  <a
                    key={label}
                    href={href}
                    data-testid={`link-suggestion-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={label}
                    href={href}
                    data-testid={`link-suggestion-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </BeamCard>
      </div>
    </div>
  );
}
