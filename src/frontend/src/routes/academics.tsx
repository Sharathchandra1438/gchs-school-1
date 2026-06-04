import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { createRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Beaker,
  BookOpen,
  Globe,
  Music,
  Palette,
  Trophy,
} from "lucide-react";
import { Route as rootRoute } from "./__root";

const classes = [
  {
    level: "Pre-Primary",
    classes: "LKG, UKG",
    desc: "Play-based, Montessori-inspired learning. Focus on foundational skills in a joyful environment.",
  },
  {
    level: "Primary",
    classes: "Class I – V",
    desc: "Strong foundations in English, Mathematics, Science, Telugu, Hindi, and Social Studies.",
  },
  {
    level: "Upper Primary",
    classes: "Class VI – VIII",
    desc: "Deeper subject exploration, project-based learning, and introduction to digital tools.",
  },
  {
    level: "Secondary",
    classes: "Class IX – X",
    desc: "Intensive preparation for board examinations with expert faculty and daily assessments.",
  },
];

const subjects = [
  {
    icon: BookOpen,
    name: "English & Languages",
    desc: "English, Telugu, and Hindi taught to international communication standards.",
  },
  {
    icon: Beaker,
    name: "Science & Technology",
    desc: "Lab-based learning in Physics, Chemistry, Biology with hands-on experiments.",
  },
  {
    icon: Globe,
    name: "Social Sciences",
    desc: "History, Geography, and Civics with an emphasis on critical thinking.",
  },
  {
    icon: Trophy,
    name: "Sports & Physical Ed.",
    desc: "Regular sports activities and physical education promoting fitness and teamwork.",
  },
  {
    icon: Palette,
    name: "Arts & Creativity",
    desc: "Drawing, craft, and cultural arts to nurture creative expression.",
  },
  {
    icon: Music,
    name: "Music & Cultural",
    desc: "Classical and contemporary music, dance, and cultural programs throughout the year.",
  },
];

const faculty = [
  {
    name: "Mr. Ramesh Verma",
    role: "Principal",
    subject: "Leadership & Administration",
    initials: "RV",
  },
  {
    name: "Mrs. Sunitha Reddy",
    role: "Vice Principal",
    subject: "English Literature",
    initials: "SR",
  },
  {
    name: "Mr. Anil Kumar",
    role: "Senior Faculty",
    subject: "Mathematics",
    initials: "AK",
  },
  {
    name: "Dr. Latha Prasad",
    role: "Senior Faculty",
    subject: "Science",
    initials: "LP",
  },
  {
    name: "Mrs. Kavitha Rao",
    role: "Faculty",
    subject: "Social Studies",
    initials: "KR",
  },
  {
    name: "Mr. Naresh Babu",
    role: "Faculty",
    subject: "Computer Science",
    initials: "NB",
  },
];

function AcademicsPage() {
  return (
    <>
      <section
        className="bg-navy pt-36 pb-20 relative overflow-hidden"
        data-ocid="academics.hero_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 60% 40%, #D4AF37 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-gold text-xs font-body tracking-widest uppercase">
            Our Curriculum
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mt-3 mb-5">
            Academic Excellence
          </h1>
          <p className="text-white/70 text-lg font-body max-w-2xl mx-auto">
            A rigorous, forward-looking curriculum designed to prepare students
            for the demands of the 21st century.
          </p>
        </div>
      </section>

      {/* Classes offered */}
      <section
        className="py-20 bg-background"
        data-ocid="academics.classes_section"
      >
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-12">
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              Classes Offered
            </span>
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
              From Pre-Primary to High School
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {classes.map((cls, i) => (
              <ScrollReveal key={cls.level} delay={i * 100}>
                <div className="bg-card border border-border rounded-xl p-6 shadow-card h-full hover:shadow-elevated hover:-translate-y-1 transition-smooth">
                  <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center mb-4">
                    <span className="font-display font-bold text-gold text-sm">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-navy text-lg mb-1">
                    {cls.level}
                  </h3>
                  <p className="text-gold text-xs font-body tracking-wide mb-3">
                    {cls.classes}
                  </p>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">
                    {cls.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section
        className="py-20 bg-muted/30"
        data-ocid="academics.subjects_section"
      >
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-12">
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              Curriculum Areas
            </span>
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
              Subjects & Co-Curricular
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((s, i) => (
              <ScrollReveal key={s.name} delay={i * 80}>
                <div className="bg-card border border-border rounded-xl p-6 shadow-card flex items-start gap-4 hover:shadow-elevated transition-smooth group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/15 transition-smooth">
                    <s.icon className="w-5 h-5 text-primary group-hover:text-gold transition-smooth" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-navy text-base mb-1">
                      {s.name}
                    </h4>
                    <p className="text-muted-foreground text-sm font-body leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>



      {/* CTA */}
      <section className="py-16 bg-muted/30" data-ocid="academics.cta_section">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="font-display font-bold text-navy text-2xl md:text-3xl mb-4">
              Ready to Enroll?
            </h2>
            <p className="text-muted-foreground font-body mb-6 max-w-lg mx-auto">
              Give your child the gift of quality education. Admissions open for
              2026–27.
            </p>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-navy font-body font-semibold rounded-md hover:bg-yellow-300 transition-smooth shadow-gold"
              data-ocid="academics.cta_admissions_button"
            >
              Apply for Admissions <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/academics",
  component: AcademicsPage,
});
