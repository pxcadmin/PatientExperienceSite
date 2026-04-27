import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { MagneticButton } from "@/components/effects/MagneticButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logoImage from "@assets/3D_LOGO_1765187876831.png";

import Patient_eXperience_Consulting__Hoodies_ from "@assets/Patient eXperience Consulting (Hoodies).png";

const FLORIDA_COUNTIES = [
  // Central Florida
  { name: "Orange County", slug: "orange", region: "Central Florida" },
  { name: "Seminole County", slug: "seminole", region: "Central Florida" },
  { name: "Lake County", slug: "lake", region: "Central Florida" },
  { name: "Polk County", slug: "polk", region: "Central Florida" },
  { name: "Volusia County", slug: "volusia", region: "Central Florida" },
  { name: "Osceola County", slug: "osceola", region: "Central Florida" },
  
  // Southern Florida
  { name: "Miami-Dade County", slug: "miami-dade", region: "Southern Florida" },
  { name: "Broward County", slug: "broward", region: "Southern Florida" },
  { name: "Palm Beach County", slug: "palm-beach", region: "Southern Florida" },
  { name: "Lee County", slug: "lee", region: "Southern Florida" },
  { name: "Collier County", slug: "collier", region: "Southern Florida" },
  { name: "Hillsborough County", slug: "hillsborough", region: "Southern Florida" },
  { name: "Pinellas County", slug: "pinellas", region: "Southern Florida" },
  { name: "Sarasota County", slug: "sarasota", region: "Southern Florida" },
  { name: "Manatee County", slug: "manatee", region: "Southern Florida" },
  { name: "Charlotte County", slug: "charlotte", region: "Southern Florida" },
];

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services", hasDropdown: true },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-white/10 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/80 transition-shadow duration-300 ${scrolled ? "shadow-[0_4px_24px_rgba(71,216,255,0.15)]" : ""}`}
      data-scrolled={scrolled}
      data-testid="site-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center transition-all duration-300 ease-out ${scrolled ? "h-16 mt-0 mb-0" : "h-52 mt-[-32px] mb-[-32px]"}`}
        >
          {/* Logo - Left */}
          <Link href="/" data-testid="link-home" className="mr-8">
            <div className="flex items-center hover-elevate rounded-md cursor-pointer">
              <img
                src={Patient_eXperience_Consulting__Hoodies_}
                alt="Patient Experience Consulting - From Patients to Profits"
                className={`w-auto transition-all duration-300 ease-out ${scrolled ? "h-12 py-0" : "h-48 pt-[20px] pb-[20px]"}`}
              />
            </div>
          </Link>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Desktop Navigation - Center */}
          <nav className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                const isServicesActive = location === link.href || location.startsWith("/services/");
                return (
                  <DropdownMenu key={link.href}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className={`text-xl font-bold ${isServicesActive ? "bg-[#AEA1EA]/50 text-[#47d8ff]" : "text-[#AEA1EA] hover:text-[#47d8ff] hover:bg-[#AEA1EA]/30"}`}
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                        data-testid="button-services-menu"
                      >
                        {link.label}
                        <ChevronDown className="ml-1 h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56 max-h-96 overflow-y-auto bg-black border-white/10">
                      <DropdownMenuItem asChild className="text-white hover:text-[#47d8ff] hover:bg-white/5 focus:bg-white/5 focus:text-[#47d8ff]">
                        <Link href="/services" data-testid="link-services-overview">
                          Services Overview
                        </Link>
                      </DropdownMenuItem>
                      <div className="px-2 py-1.5">
                        <div className="text-xs font-semibold text-[#AEA1EA] mb-1">
                          Central Florida
                        </div>
                      </div>
                      {FLORIDA_COUNTIES.filter(c => c.region === "Central Florida").map((county) => (
                        <DropdownMenuItem key={county.slug} asChild className="text-white hover:text-[#47d8ff] hover:bg-white/5 focus:bg-white/5 focus:text-[#47d8ff]">
                          <Link href={`/services/${county.slug}`} data-testid={`link-county-${county.slug}`}>
                            {county.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                      <div className="px-2 py-1.5 mt-2">
                        <div className="text-xs font-semibold text-[#AEA1EA] mb-1">
                          Southern Florida
                        </div>
                      </div>
                      {FLORIDA_COUNTIES.filter(c => c.region === "Southern Florida").map((county) => (
                        <DropdownMenuItem key={county.slug} asChild className="text-white hover:text-[#47d8ff] hover:bg-white/5 focus:bg-white/5 focus:text-[#47d8ff]">
                          <Link href={`/services/${county.slug}`} data-testid={`link-county-${county.slug}`}>
                            {county.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }

              const isActive = location === link.href;
              return (
                <Button
                  key={link.href}
                  variant="ghost"
                  className={`text-xl font-bold ${isActive ? "bg-[#AEA1EA]/50 text-[#47d8ff]" : "text-[#AEA1EA] hover:text-[#47d8ff] hover:bg-[#AEA1EA]/30"}`}
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                  asChild
                  data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Link href={link.href}>
                    {link.label}
                  </Link>
                </Button>
              );
            })}
          </nav>

          {/* Spacer */}
          <div className="flex-1" />

          {/* CTA Button - Right */}
          <div className="hidden md:flex items-center ml-8">
            <MagneticButton>
              <Button
                className="bg-[#FB0000] hover:bg-[#FB0000] text-xl font-extrabold transition-all duration-200 hover:-translate-y-1 hover:scale-105 shadow-[0_0_18px_rgba(251,0,0,0.55)] hover:shadow-[0_8px_30px_rgba(251,0,0,0.75)] text-[#ffffff]"
                style={{ fontFamily: 'Nunito, sans-serif' }}
                asChild
                data-testid="button-book-session"
              >
                <a href="#book-session">
                  Book Strategy Session
                </a>
              </Button>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover-elevate rounded-md text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-white/10 mt-2">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                className="w-full justify-start text-[#AEA1EA] hover:text-[#47d8ff] hover:bg-white/5 text-lg font-bold"
                style={{ fontFamily: 'Nunito, sans-serif' }}
                onClick={() => setMobileMenuOpen(false)}
                asChild
                data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Link href={link.href}>
                  {link.label}
                </Link>
              </Button>
            ))}
            <Button
              className="w-full bg-[#FB0000] hover:bg-[#FB0000] text-black text-lg font-bold"
              style={{ fontFamily: 'Nunito, sans-serif' }}
              asChild
              data-testid="mobile-button-book-session"
            >
              <a href="#book-session">
                Book Strategy Session
              </a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
