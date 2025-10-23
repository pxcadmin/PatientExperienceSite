import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services", hasDropdown: true },
    { href: "/blog", label: "Blog" },
    { href: "/shop", label: "The Puzzle Shop" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center space-x-2 hover-elevate rounded-md px-2 py-1 cursor-pointer">
              <div className="text-xl font-bold">
                <span className="text-primary">PX</span>
                <span className="text-foreground">C</span>
              </div>
              <div className="hidden sm:block text-xs text-muted-foreground">
                Patient eXperience Consulting
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <DropdownMenu key={link.href}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="hover-elevate"
                        data-testid="button-services-menu"
                      >
                        {link.label}
                        <ChevronDown className="ml-1 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56 max-h-96 overflow-y-auto">
                      <DropdownMenuItem asChild>
                        <Link href="/services" data-testid="link-services-overview">
                          Services Overview
                        </Link>
                      </DropdownMenuItem>
                      <div className="px-2 py-1.5">
                        <div className="text-xs font-semibold text-muted-foreground mb-1">
                          Central Florida
                        </div>
                      </div>
                      {FLORIDA_COUNTIES.filter(c => c.region === "Central Florida").map((county) => (
                        <DropdownMenuItem key={county.slug} asChild>
                          <Link href={`/services/${county.slug}`} data-testid={`link-county-${county.slug}`}>
                            {county.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                      <div className="px-2 py-1.5 mt-2">
                        <div className="text-xs font-semibold text-muted-foreground mb-1">
                          Southern Florida
                        </div>
                      </div>
                      {FLORIDA_COUNTIES.filter(c => c.region === "Southern Florida").map((county) => (
                        <DropdownMenuItem key={county.slug} asChild>
                          <Link href={`/services/${county.slug}`} data-testid={`link-county-${county.slug}`}>
                            {county.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }

              return (
                <Button
                  key={link.href}
                  variant="ghost"
                  className={`hover-elevate ${location === link.href ? "bg-muted" : ""}`}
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

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-2">
            <Button
              variant="default"
              size="default"
              asChild
              data-testid="button-book-session"
            >
              <a href="#book-session">
                Book Strategy Session
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover-elevate rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-border mt-2">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                className="w-full justify-start hover-elevate"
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
              variant="default"
              className="w-full"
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
