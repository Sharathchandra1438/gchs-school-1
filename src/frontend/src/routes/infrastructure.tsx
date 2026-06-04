import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { createRoute } from "@tanstack/react-router";
import {
  BookOpen,
  Droplets,
  Dumbbell,
  Monitor,
  Smile,
  Tablet,
} from "lucide-react";
import { Route as rootRoute } from "./__root";

const facilities = [
  {
    icon: Monitor,
    title: "Computer Laboratory",
    description:
      "State-of-the-art computer lab equipped with 60+ high-speed systems, broadband internet, and the latest educational software. Students from Class V onwards receive regular computer training.",
    image: "/assets/generated/computerlab.JPG",
  },
  {
    icon: BookOpen,
    title: "Central Library",
    description:
      "A rich collection of 12,000+ books, periodicals, encyclopaedias, and digital resources. Our library fosters a love for reading and provides research support for every grade.",
    image: "/assets/generated/library.JPG",
  },
  {
    icon: Dumbbell,
    title: "Sports Playground",
    description:
      "A sprawling ground for cricket, football, volleyball, and athletics. We believe physical fitness is as important as academic achievement, and our facilities reflect that commitment.",
    image: "/assets/generated/ground.JPG",
  },
  {
    icon: Smile,
    title: "Pre-Primary Wing",
    description:
      "Specially designed colorful classrooms for KG classes with age-appropriate furniture, learning corners, and play-based curriculum to make early learning joyful.",
    image: "/assets/generated/primary.jpeg",
  },
  {
    icon: Tablet,
    title: "Digital Classrooms",
    description:
      "Every classroom is equipped with an interactive smart board, projector, and e-learning tools. Our teachers are trained to deliver engaging digital lessons every day.",
    image: "/assets/generated/digitalclassroom.JPG",
  },
  {
    icon: Droplets,
    title: "Clean Drinking Water",
    description:
      "RO-purified drinking water stations are available throughout the campus, ensuring students have access to clean, safe drinking water at all times.",
    image: "/assets/generated/uvWaterPurifier.JPG",
  },
];

function InfrastructurePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-navy pt-36 pb-20 relative overflow-hidden"
        data-ocid="infra.hero_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 40%, #D4AF37 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-gold text-xs font-body tracking-widest uppercase">
            Our Facilities
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mt-3 mb-5">
            World-Class Infrastructure
          </h1>
          <p className="text-white/70 text-lg font-body max-w-2xl mx-auto">
            Modern, safe, and inspiring facilities built to support holistic
            learning and development.
          </p>
        </div>
      </section>

      {/* Facilities grid */}
      <section
        className="py-20 bg-background"
        data-ocid="infra.facilities_section"
      >
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {facilities.map((facility, i) => (
              <ScrollReveal
                key={facility.title}
                delay={80}
                direction={i % 2 === 0 ? "left" : "right"}
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
                  style={i % 2 !== 0 ? { direction: "rtl" } : {}}
                >
                  <div style={i % 2 !== 0 ? { direction: "ltr" } : {}}>
                    <div className="inline-flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center">
                        <facility.icon className="w-5 h-5 text-gold" />
                      </div>
                      <span className="text-gold text-xs font-body tracking-widest uppercase">
                        Facility {i + 1}
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-navy text-2xl md:text-3xl mb-4">
                      {facility.title}
                    </h2>
                    <p className="text-muted-foreground font-body leading-relaxed text-base">
                      {facility.description}
                    </p>
                  </div>
                  <div style={i % 2 !== 0 ? { direction: "ltr" } : {}}>
                    <div className="rounded-2xl overflow-hidden shadow-elevated border border-border">
                      <img
                        src={facility.image}
                        alt={facility.title}
                        className="w-full h-64 md:h-72 object-cover hover:scale-105 transition-all duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                {i < facilities.length - 1 && (
                  <div className="mt-16 border-t border-border" />
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/infrastructure",
  component: InfrastructurePage,
});
