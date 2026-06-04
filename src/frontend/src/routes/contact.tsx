import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { createRoute } from "@tanstack/react-router";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Route as rootRoute } from "./__root";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Gandhi Centenary High School, Sangareddy, Telangana — 502001",
    href: "https://maps.app.goo.gl/wrmqwpEMUtY71W3d8",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 63058 18044",
    href: "tel:+916305818044",
  },
  {
    icon: Mail,
    label: "Email",
    value: "gchssrd01@gmail.com",
    href: "mailto:gchssrd01@gmail.com",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon–Sat: 8:00 AM – 4:00 PM",
    href: null,
  },
];

function ContactPage() {

  return (
    <>
      <section
        className="bg-navy pt-36 pb-20 relative overflow-hidden"
        data-ocid="contact.hero_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 50%, #D4AF37 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-gold text-xs font-body tracking-widest uppercase">
            We&apos;d love to hear from you
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mt-3 mb-5">
            Get in Touch
          </h1>
          <p className="text-white/70 text-lg font-body max-w-xl mx-auto">
            Reach out to us for admissions, general inquiries, or to schedule a
            campus visit.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background" data-ocid="contact.info_section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact cards */}
            <div className="space-y-8">
              <ScrollReveal>
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-navy text-3xl mb-2">
                    Contact Information
                  </h2>
                  <p className="text-muted-foreground font-body text-lg mb-8">
                    Have questions? Our team is here to help. Reach out through
                    any of these channels.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {contactInfo.map((item) => (
                    <div
                      key={item.label}
                      className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-smooth flex flex-col items-start gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-gold" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-gold text-xs font-body font-bold tracking-widest uppercase mb-1">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-navy font-display font-semibold text-base hover:text-primary transition-smooth break-words"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-navy font-display font-semibold text-base break-words">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Map */}
            <ScrollReveal delay={200} direction="right">
              <div className="rounded-2xl overflow-hidden border border-border shadow-xl h-[500px] bg-muted/30 relative group">
                <iframe
                  title="School location"
                  src="https://maps.google.com/maps?q=Gandhi%20Centenary%20High%20School,%20Sangareddy&z=16&output=embed"
                  className="w-full h-full grayscale-[20%] group-hover:grayscale-0 transition-smooth"
                  loading="lazy"
                  allowFullScreen
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <a
                    href="https://maps.app.goo.gl/wrmqwpEMUtY71W3d8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 bg-white/90 backdrop-blur-md text-navy text-center font-body font-bold rounded-xl shadow-lg hover:bg-gold hover:text-navy transition-smooth"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
