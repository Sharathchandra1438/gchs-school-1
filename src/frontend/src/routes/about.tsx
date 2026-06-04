import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { createRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Heart, Target } from "lucide-react";
import { Route as rootRoute } from "./__root";

const milestones = [
  {
    year: "1969",
    event: "Founded as the first English-medium school in Sangareddy",
  },
  {
    year: "1975",
    event: "Expanded to include secondary classes; first board exam batch",
  },
  {
    year: "1985",
    event: "New building constructed, accommodating 500+ students",
  },
  {
    year: "1995",
    event: "Computer lab established — ahead of its time in the region",
  },
  {
    year: "2005",
    event: "Library renovated with 10,000+ volumes and digital catalog",
  },
  { year: "2015", event: "Digital classrooms installed in all sections" },
  {
    year: "2024",
    event: "Pre-primary wing inaugurated with modern Montessori setup",
  },
];

const values = [
  {
    icon: Target,
    title: "Academic Rigor",
    desc: "We uphold the highest standards of teaching and learning.",
  },
  {
    icon: Eye,
    title: "Visionary Thinking",
    desc: "Preparing students for the challenges of a rapidly changing world.",
  },
  {
    icon: Heart,
    title: "Character Building",
    desc: "Nurturing compassion, integrity, and leadership in every student.",
  },
];

function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section
        className="bg-navy pt-36 pb-20 relative overflow-hidden"
        data-ocid="about.hero_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 60%, #D4AF37 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-gold text-xs font-body tracking-widest uppercase">
            Our Story
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mt-3 mb-5">
            About Gandhi Centenary High School
          </h1>
          <p className="text-white/70 text-lg font-body max-w-2xl mx-auto">
            57 years of shaping young minds, building character, and pioneering
            excellence in education.
          </p>
        </div>
      </section>

      {/* History */}
      <section
        className="py-20 bg-background"
        data-ocid="about.history_section"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="text-gold text-xs font-body tracking-widest uppercase">
                  Our History
                </span>
                <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2 mb-5">
                  A Pioneer Since 1969
                </h2>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">
                  Gandhi Centenary High School was founded in 1969 — the year of
                  the centenary of Mahatma Gandhi — as a tribute to Durgabai Deshmukh. GCHS was the{" "}
                  <strong className="text-navy">
                    first English-medium school in Sangareddy
                  </strong>
                  , breaking new ground in quality education for the region.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">
                  Starting with humble beginnings and a vision for academic
                  excellence, GCHS has grown into one of the most respected
                  institutions in Telangana. For over five decades, we have
                  nurtured generations of doctors, engineers, civil servants,
                  and entrepreneurs.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed mb-6">
                  Today, with modern digital classrooms, a well-stocked library,
                  state-of-the-art computer labs, and dedicated faculty, GCHS
                  continues to set the benchmark for quality education in
                  Sangareddy.
                </p>
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-navy font-body font-semibold rounded-md hover:bg-yellow-300 transition-smooth shadow-gold"
                  data-ocid="about.cta_admissions"
                >
                  Join Our Legacy <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src="/assets/generated/whole_building.JPG"
                  alt="GCHS campus"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <p className="font-display font-bold text-navy text-2xl">
                      57+
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      Years of Excellence
                    </p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <p className="font-display font-bold text-navy text-2xl">
                      500+
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      Students
                    </p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <p className="font-display font-bold text-navy text-2xl">
                      30+
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      Expert Faculty
                    </p>
                  </div>
                  <div className="bg-gold/15 rounded-lg p-4 text-center">
                    <p className="font-display font-bold text-gold text-2xl">
                      #1
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      English-Medium in Sangareddy
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-muted/30" data-ocid="about.vision_section">
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-12">
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              Our Purpose
            </span>
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
              Vision, Mission & Values
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <ScrollReveal delay={100}>
              <div className="bg-card border border-border rounded-xl p-8 shadow-card h-full">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display font-semibold text-navy text-xl mb-3">
                  Our Vision
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  To be the foremost educational institution in Telangana —
                  producing well-rounded individuals who lead with knowledge,
                  courage, and compassion in a globally competitive world.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="bg-card border border-border rounded-xl p-8 shadow-card h-full">
                <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center mb-4">
                  <Target className="w-5 h-5 text-navy" />
                </div>
                <h3 className="font-display font-semibold text-navy text-xl mb-3">
                  Our Mission
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  To provide a holistic, value-based education through modern
                  pedagogy, experienced faculty, and an environment that
                  encourages curiosity, creativity, and critical thinking.
                </p>
              </div>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 100}>
                <div className="bg-card border border-border rounded-xl p-6 shadow-card flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <v.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-navy text-base mb-1">
                      {v.title}
                    </h4>
                    <p className="text-muted-foreground text-sm font-body leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline
      <section
        className="py-20 bg-background"
        data-ocid="about.timeline_section"
      >
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-12">
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              Our Journey
            </span>
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
              Milestones Through the Decades
            </h2>
          </ScrollReveal>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-border hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <ScrollReveal
                  key={m.year}
                  delay={i * 80}
                  direction={i % 2 === 0 ? "left" : "right"}
                >
                  <div
                    className={`flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                  >
                    <div className="md:w-1/2 md:px-10">
                      <div className="bg-card border border-border rounded-xl p-5 shadow-card hover:shadow-elevated transition-smooth">
                        <span className="text-gold font-display font-bold text-xl">
                          {m.year}
                        </span>
                        <p className="text-foreground/80 font-body text-sm mt-1 leading-relaxed">
                          {m.event}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex w-0 relative justify-center">
                      <div className="absolute top-4 w-4 h-4 rounded-full bg-gold border-2 border-white shadow -translate-x-1/2" />
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
