import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { GraduationCap, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass-navy shadow-elevated py-2" : "bg-navy py-3",
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
          data-ocid="header.logo_link"
        >
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shadow-gold flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-navy" />
          </div>
          <div className="leading-tight">
            <span className="block font-display font-bold text-white text-sm tracking-wide group-hover:text-gold transition-colors duration-200">
              Gandhi Centenary
            </span>
            <span className="block text-xs text-gold/80 tracking-widest uppercase font-body">
              High School · Est. 1969
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "px-3 py-2 text-sm font-body font-medium rounded-md transition-smooth",
                pathname === link.href
                  ? "text-gold bg-white/10"
                  : "text-white/85 hover:text-gold hover:bg-white/10",
              )}
              data-ocid={`header.nav_${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/admissions"
            className="ml-3 px-4 py-2 bg-gold text-navy text-sm font-body font-semibold rounded-md hover:bg-yellow-300 transition-smooth shadow-gold"
            data-ocid="header.admissions_cta"
          >
            Apply Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white hover:text-gold transition-smooth p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          data-ocid="header.mobile_menu_toggle"
          type="button"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0",
        )}
        aria-label="Mobile navigation"
      >
        <div className="bg-navy border-t border-gold/20 px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "block px-4 py-3 text-sm font-body font-medium rounded-md transition-smooth",
                pathname === link.href
                  ? "text-gold bg-white/10"
                  : "text-white/85 hover:text-gold hover:bg-white/10",
              )}
              data-ocid={`header.mobile_nav_${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/admissions"
            className="block mt-3 px-4 py-3 bg-gold text-navy text-sm font-body font-semibold rounded-md text-center hover:bg-yellow-300 transition-smooth"
            data-ocid="header.mobile_admissions_cta"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
