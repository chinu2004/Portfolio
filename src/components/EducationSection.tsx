import ScrollReveal from "./ScrollReveal";
import { GraduationCap } from "lucide-react";

const EducationSection = () => (
  <section id="education" className="py-24 md:py-32 px-6">
    <div className="max-w-4xl mx-auto">
      <ScrollReveal>
        <p className="font-mono text-sm text-primary tracking-wider mb-3">{"// EDUCATION"}</p>
        <h2 className="section-heading mb-16">Academic Background</h2>
      </ScrollReveal>

      <div className="space-y-6">
        <ScrollReveal>
          <div className="glass rounded-xl p-6 glow-border-hover transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">B.Tech in AI & Data Science</h3>
                <p className="text-primary text-sm font-medium">Minor in Business Analytics</p>
                <p className="text-muted-foreground text-sm mt-1">
                  Francis Xavier Engineering College · Sep 2022 – May 2026
                </p>
                <div className="mt-3 inline-flex items-center gap-2 font-mono text-sm px-3 py-1.5 rounded-full bg-primary/10 text-primary">
                  CGPA: 8.75 / 10
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="glass rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Higher Secondary (Grade 12)</h3>
                <p className="text-muted-foreground text-sm">SAV Balakrishna · 536/600 (89%) · 2022</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="glass rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Secondary School (Grade 10)</h3>
                <p className="text-muted-foreground text-sm">SAV Balakrishna · 496/500 (99.2%) · 2020</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default EducationSection;
