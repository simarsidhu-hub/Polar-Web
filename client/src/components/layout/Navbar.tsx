import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Truck, Phone, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Tracking", href: "#tracking" },
    { name: "Business Solutions", href: "#business" },
    { name: "Careers", href: "#careers" },
    { name: "Contact", href: "#contact-us" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-gray-200 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-white p-1.5 rounded-lg group-hover:bg-secondary transition-colors">
            <Truck className="h-6 w-6" />
          </div>
          <span className={cn("text-xl md:text-2xl font-display font-bold tracking-tight", isScrolled ? "text-primary" : "text-primary")}>
            POLAR <span className="text-secondary">LOGISTICS</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-secondary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="#quote" className="contents">
            <Button className="bg-primary hover:bg-primary/90 text-white font-medium rounded-full px-6">
              Request Quote
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg p-4 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-medium text-gray-700 py-2 border-b border-gray-50 hover:text-secondary"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="#quote" className="contents" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full bg-primary text-white mt-2">
              Request Quote
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
}
