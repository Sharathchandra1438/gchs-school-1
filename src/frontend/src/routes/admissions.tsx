import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { createRoute } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

const steps = [
  {
    step: "01",
    title: "Admission Form",
    desc: "Collect the admission form from the school office.",
  },
  {
    step: "02",
    title: "Submit Documents",
    desc: "Submit filled form with birth certificate, previous school TC, passport photos, and address proof.",
  },
  {
    step: "03",
    title: "Entrance Assessment",
    desc: "Students from Class III onwards appear for a simple assessment test to understand their learning level.",
  },
  {
    step: "04",
    title: "Interaction & Interview",
    desc: "Parents and students meet the principal for a brief orientation and interaction session.",
  },
  {
    step: "05",
    title: "Confirm Admission",
    desc: "Upon selection, pay the admission fees to confirm enrollment and collect the welcome kit.",
  },
];

const eligibility = [
  "Age: LKG — 3+ years as of June 1st; UKG — 4+ years as of June 1st; Class I — 5+ years",
  "Previous academic records (Class II and above)",
  "Transfer Certificate from last school (if applicable)",
  "Valid address proof of parent/guardian",
  "Birth certificate (original + photocopy)",
];

interface FormState {
  parentName: string;
  studentName: string;
  classApplying: string;
  phone: string;
  email: string;
  message: string;
}

function AdmissionsPage() {
  const [form, setForm] = useState<FormState>({
    parentName: "",
    studentName: "",
    classApplying: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section
        className="bg-navy pt-36 pb-20 relative overflow-hidden"
        data-ocid="admissions.hero_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 40% 60%, #D4AF37 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-gold text-xs font-body tracking-widest uppercase">
            Admissions 2026–27
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mt-3 mb-5">
            Join the GCHS Family
          </h1>
          <p className="text-white/70 text-lg font-body max-w-2xl mx-auto">
            Begin your journey of excellence. We welcome students from Nursery
            to Class X.
          </p>
        </div>
      </section>

      {/* Process */}
      <section
        className="py-20 bg-background"
        data-ocid="admissions.process_section"
      >
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-12">
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              How to Apply
            </span>
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
              Admission Process
            </h2>
          </ScrollReveal>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-0.5 -translate-x-px bg-border" />
            <div className="space-y-8">
              {steps.map((s, i) => (
                <ScrollReveal
                  key={s.step}
                  delay={i * 100}
                  direction={i % 2 === 0 ? "left" : "right"}
                >
                  <div
                    className={`flex items-start gap-5 md:gap-0 ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}
                  >
                    <div className="md:w-5/12">
                      <div className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth">
                        <span className="text-gold font-display font-bold text-2xl">
                          {s.step}
                        </span>
                        <h3 className="font-display font-semibold text-navy text-lg mt-1 mb-2">
                          {s.title}
                        </h3>
                        <p className="text-muted-foreground text-sm font-body leading-relaxed">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex items-start justify-center w-2/12">
                      <div className="mt-6 w-4 h-4 rounded-full bg-gold border-2 border-white shadow" />
                    </div>
                    <div className="hidden md:block md:w-5/12" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section
        className="py-20 bg-muted/30"
        data-ocid="admissions.eligibility_section"
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal className="text-center mb-10">
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              Requirements
            </span>
            <h2 className="font-display font-bold text-navy text-3xl md:text-4xl mt-2">
              Eligibility Criteria
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="bg-card border border-border rounded-xl p-8 shadow-card">
              <ul className="space-y-4">
                {eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80 font-body text-sm leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admissions",
  component: AdmissionsPage,
});
