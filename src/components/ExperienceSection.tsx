import ScrollReveal from "./ScrollReveal";
import { Briefcase , ExternalLink } from "lucide-react";

const experiences = [
  {
    title: "AI & ML Engineering Intern",
    company: "Mahindra Research Valley",
    location: "Chengalpattu, TN",
    period: "Feb 2026 – Apr 2026",
    desc: "Working on RAG systems and Simulation Automation for next-gen automotive intelligence.",
    link: "https://drive.google.com/file/d/1PLZJ2eGWQY4gjMNQIlkZioVxPzL1bRr8/view?usp=sharing",
  },
  {
    title: "AI & ML Engineering Intern",
    company: "Infosmite",
    location: "Tirunelveli, TN",
    period: "Jun 2024 – Feb 2026",
    desc: "Developed real-time voice-controlled AI wheelchair and ML-driven software solutions for accessibility.",
    link: "https://drive.google.com/file/d/16z5bE4jkp_Qt-DIYXeAJWmEjwl9c3Dcd/view?usp=sharing",   
  },
  {
    title: "Data Scientist Intern",
    company: "Quantanics Techserv",
    location: "Madurai, TN",
    period: "Jan 2024 – Feb 2024",
    desc: "Optimized data pipelines, reducing data processing time by 40% through efficient data wrangling and feature engineering.",
    link: "https://drive.google.com/file/d/1mTHbcXn9l6zA-2kBrGDEtB4SSriPPF0q/view?usp=sharing",  
  },
  {
    title: "IoT & Embedded Intern",
    company: "Marcello Tech",
    location: "Tiruchirappalli, TN",
    period: "Nov 2023 – Dec 2023",
    desc: "Built embedded systems and IoT applications using Arduino and NodeMCU.",
    link: "https://drive.google.com/file/d/16z5bE4jkp_Qt-DIYXeAJWmEjwl9c3Dcd/view?usp=sharing", 
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-24 md:py-32 px-6">
    <div className="max-w-4xl mx-auto">
      <ScrollReveal>
        <p className="font-mono text-sm text-primary tracking-wider mb-3">{"// EXPERIENCE"}</p>
        <h2 className="section-heading mb-16">Career Timeline</h2>
      </ScrollReveal>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="flex gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 rounded-full glass glow-border flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="glass rounded-xl p-6 flex-1 glow-border-hover transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <h3 className="text-lg font-semibold">{exp.title}</h3>
                    <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-primary text-sm font-medium mb-2">
                    {exp.company} · {exp.location}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{exp.desc}</p>
                  
                  {/* ✅ ADD THIS PART - Link Section */}
                  {exp.link && (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-primary hover:text-primary/80 text-sm font-medium transition-colors duration-200"
                    >
                      View Certificate
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;