import { Link } from "@tanstack/react-router";
import {
  Facebook,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

const socialLinks: any[] = [];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Gold divider line */}
      <div className="h-1 gradient-accent" />

      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-navy" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base leading-tight">
                  Gandhi Centenary
                </p>
                <p className="text-gold/80 text-xs tracking-widest uppercase">
                  High School
                </p>
              </div>
            </div>
            <p className="text-white/65 text-sm font-body leading-relaxed mb-5">
              57 years of academic excellence in Sangareddy. Shaping tomorrow's
              leaders since 1969.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-smooth text-white/70"
                  data-ocid={`footer.social_${label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold text-gold text-sm tracking-widest uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/65 text-sm font-body hover:text-gold transition-smooth flex items-center gap-2 group"
                    data-ocid={`footer.link_${link.label.toLowerCase().replace(" ", "_")}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold transition-smooth flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-display font-semibold text-gold text-sm tracking-widest uppercase mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <a
                  href="https://maps.app.goo.gl/wrmqwpEMUtY71W3d8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/65 text-sm font-body hover:text-gold transition-smooth"
                >
                  Gandhi Centenary High School,
                  <br />
                  Sangareddy, Telangana — 502001
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:+916305818044"
                  className="text-white/65 text-sm font-body hover:text-gold transition-smooth"
                >
                  +91 63058 18044
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="mailto:gchssrd01@gmail.com"
                  className="text-white/65 text-sm font-body hover:text-gold transition-smooth"
                >
                  gchssrd01@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Map embed placeholder */}
          <div>
            <h3 className="font-display font-semibold text-gold text-sm tracking-widest uppercase mb-5">
              Location
            </h3>
            <div className="rounded-lg overflow-hidden border border-white/10 h-36 bg-white/5 flex items-center justify-center">
              <iframe
                title="School location map"
                src="https://maps.google.com/maps?q=Gandhi%20Centenary%20High%20School,%20Sangareddy&z=16&output=embed"
                className="w-full h-full opacity-80"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/45 text-sm font-body">
            © {new Date().getFullYear()} Gandhi Centenary High School,
            Sangareddy. All rights reserved.
          </p>
          <p className="text-white/35 text-xs font-body">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="text-gold/60 hover:text-gold transition-smooth"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
