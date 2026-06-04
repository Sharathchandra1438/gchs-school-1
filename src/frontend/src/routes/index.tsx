import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { createRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  Star,
  Users,
} from "lucide-react";
import { TopStudents } from "@/components/sections/TopStudents";
import { Route as rootRoute } from "./__root";

const stats = [
  { label: "Years of Excellence", value: 57, suffix: "" },
  { label: "Students Enrolled", value: 1500, suffix: "+" },
  { label: "Expert Faculty", value: 30, suffix: "+" },
  { label: "State Rank Holders", value: 200, suffix: "+" },
];

const highlights = [
  {
    icon: Award,
    title: "Academic Excellence",
    description:
      "Consistent top results in board examinations with multiple state rank holders every year.",
  },
  {
    icon: BookOpen,
    title: "Digital Learning",
    description:
      "Smart classrooms with interactive boards and e-learning resources for every class.",
  },
  {
    icon: Users,
    title: "Holistic Development",
    description:
      "Sports, arts, cultural programs, and leadership workshops beyond academics.",
  },
  {
    icon: Star,
    title: "First in Sangareddy",
    description:
      "Pioneering English-medium education since 1969, shaping generations of leaders.",
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    role: "Parent — Class X",
    quote:
      "GCHS has been transformative for my son. The quality of education, the dedicated teachers, and the modern infrastructure are truly world-class for Sangareddy.",
  },
  {
    name: "Priya Reddy",
    role: "Alumni, IIT Hyderabad",
    quote:
      "My foundation in science and mathematics at GCHS gave me the confidence to crack IIT. The school truly shaped who I am today.",
  },
  {
    name: "Dr. Srinivas Rao",
    role: "Parent — Class VII",
    quote:
      "The digital classrooms and the personal attention each child receives is exceptional. I am proud to be part of the GCHS family.",
  },
];

const announcements = [
  {
    date: "May 5, 2026",
    title: "Annual Sports Day — Registrations Open",
    category: "Events",
  },
  {
    date: "Apr 28, 2026",
    title: "Class X Board Results: 98% Pass Rate",
    category: "Achievements",
  },
  {
    date: "Apr 15, 2026",
    title: "Summer Admissions 2026-27 Now Open",
    category: "Admissions",
  },
  {
    date: "Mar 30, 2026",
    title: "Science Exhibition Winners Announced",
    category: "Events",
  },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url(/assets/generated/whole_building.JPG)",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
        data-ocid="home.hero_section"
      >
        <div className="absolute inset-0 gradient-hero" />
        <div className="relative z-10 container mx-auto px-4 pt-24 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 text-gold" />
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              First English-Medium School in Sangareddy
            </span>
          </div>
          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6 max-w-4xl mx-auto">
            57 Years of
            <span className="text-gold block">Excellence in Education</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-body max-w-2xl mx-auto mb-10 leading-relaxed">
            Nurturing young minds with world-class education, modern
            infrastructure, and values that last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/admissions"
              className="px-8 py-3.5 bg-gold text-navy font-body font-semibold rounded-md hover:bg-yellow-300 transition-smooth shadow-gold flex items-center gap-2"
              data-ocid="home.hero_admissions_cta"
            >
              Apply for Admissions <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="px-8 py-3.5 border border-white/40 text-white font-body font-medium rounded-md hover:border-gold hover:text-gold transition-smooth backdrop-blur-sm flex items-center gap-2"
              data-ocid="home.hero_about_cta"
            >
              Explore Our School <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold/50" />
          <span className="text-xs font-body tracking-widest uppercase">
            Scroll
          </span>
        </div>
      </section>

      {/* Top Students Slider */}
      <TopStudents />

      {/* Highlights */}
      <section
        className="py-20 bg-background"
        data-ocid="home.highlights_section"
      >
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-12">
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              Why Choose GCHS
            </span>
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
              A Legacy of Academic Excellence
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-smooth h-full group">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gold/15 transition-smooth">
                    <item.icon className="w-6 h-6 text-primary group-hover:text-gold transition-smooth" />
                  </div>
                  <h3 className="font-display font-semibold text-navy text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* News & Announcements */}
      <section className="py-20 bg-background" data-ocid="home.news_section">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <ScrollReveal>
              <span className="text-gold text-xs font-body tracking-widest uppercase">
                Latest Updates
              </span>
              <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
                News & Announcements
              </h2>
            </ScrollReveal>
            <Link
              to="/contact"
              className="text-primary text-sm font-body font-medium hover:text-gold transition-smooth flex items-center gap-1 flex-shrink-0"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {announcements.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 80}>
                <div className="bg-card border border-border rounded-xl p-5 hover:shadow-elevated hover:-translate-y-1 transition-smooth group cursor-pointer">
                  <span
                    className={`text-xs font-body font-semibold px-2 py-0.5 rounded-full ${
                      item.category === "Admissions"
                        ? "bg-gold/15 text-gold"
                        : item.category === "Achievements"
                          ? "bg-green-100 text-green-700"
                          : "bg-primary/10 text-primary"
                    }`}
                  >
                    {item.category}
                  </span>
                  <p className="text-xs text-muted-foreground font-body mt-3 mb-2">
                    {item.date}
                  </p>
                  <h4 className="font-body font-semibold text-navy text-sm leading-snug group-hover:text-primary transition-smooth">
                    {item.title}
                  </h4>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-20 bg-navy relative overflow-hidden"
        data-ocid="home.cta_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 50%, #D4AF37 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-4">
              Begin Your Journey at GCHS
            </h2>
            <p className="text-white/65 text-lg font-body mb-8 max-w-xl mx-auto">
              Join hundreds of students who chose excellence. Admissions open
              for 2026–27.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/admissions"
                className="px-8 py-3.5 bg-gold text-navy font-body font-semibold rounded-md hover:bg-yellow-300 transition-smooth shadow-gold inline-flex items-center gap-2 justify-center"
                data-ocid="home.cta_apply_button"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3.5 border border-white/30 text-white font-body font-medium rounded-md hover:border-gold hover:text-gold transition-smooth inline-flex items-center gap-2 justify-center"
                data-ocid="home.cta_contact_button"
              >
                Contact Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
