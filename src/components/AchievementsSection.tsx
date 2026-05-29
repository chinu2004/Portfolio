import ScrollReveal from "./ScrollReveal";
import { Trophy, Medal, Award } from "lucide-react";

const achievements = [
  { icon: Trophy, title: "1st Place — Hack the Mountain", subtitle: "Hackathon, Gujarat", color: "text-yellow-400" },
  { icon: Medal, title: "Top 20 — Tech Expo", subtitle: "IIT Guwahati, Assam", color: "text-primary" },
  { icon: Trophy, title: "1st Prize — Project Expo", subtitle: "AMRITA University", color: "text-yellow-400" },
  { icon: Award, title: "Top 15 — IEEE Project Expo", subtitle: "St. Xavier's", color: "text-primary" },
  { icon: Medal, title: "3rd Prize — Ignite Innovations", subtitle: "PCI Design", color: "text-orange-400" },
];

const AchievementsSection = () => (
  <section id="achievements" className="py-24 md:py-32 px-6">
    <div className="max-w-5xl mx-auto">
      <ScrollReveal>
        <p className="font-mono text-sm text-primary tracking-wider mb-3">{"// ACHIEVEMENTS"}</p>
        <h2 className="section-heading mb-16">Wall of Fame</h2>
      </ScrollReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((a, i) => (
          <ScrollReveal key={i} delay={i * 0.08}>
            <div className="glass rounded-xl p-6 text-center glow-border-hover transition-all duration-300 group">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                <a.icon className={`w-6 h-6 ${a.color}`} />
              </div>
              <h3 className="font-semibold mb-1">{a.title}</h3>
              <p className="text-sm text-muted-foreground">{a.subtitle}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
