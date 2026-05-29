import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";
import { ExternalLink, Eye, Brain, Mic, Newspaper, Leaf } from "lucide-react";

import imgZegion from "@/assets/project-vision helmet.png";
import imgFieldMonitor from "@/assets/project-field-monitor.png";
import imgWheelchair from "@/assets/project-wheelchair.png";
import imgNews from "@/assets/project-news.png";
import imgChatbot from "@/assets/project-chatbot.png";
import imgColdmail from "@/assets/project-coldmail.png";

const projects = [
  {
    title: "AI based Vision Helmet",
    desc: "A voice-controlled AI-powered vision assistant designed for Blind People. Frank provides real-time visual description, reads text, recognizes faces, make voice calls and serves as an alternative to Smart glasses ",
    tech: ["LLM", "Speech Recognition", "OpenCV", "Python"],
    icon: Eye,
    image: imgZegion,
    link: "https://github.com/chinu2004/Vision-Helmet",
  },
  {
    title: "AI Field Monitor",
    desc: "Bridging AI and Agriculture: An autonomous system that identifies mango diseases and delivers precise medicinal treatment via IoT.",
    tech: ["ESP32 Cam", "TF Lite", "IoT", "Python"],
    icon: Leaf,
    image: imgFieldMonitor,
    link: "https://github.com/chinu2004/Mango-Leaf-Disease-Detection",
  },
  {
    title: "Voice Control Wheelchair",
    desc: "Empowering mobility through voice. A real-time AI system to assist individuals with disabilities in navigating their environment.",
    tech: ["Python", "AI", "Hardware Integration"],
    icon: Mic,
    image: imgWheelchair,
    link: "https://github.com/chinu2004/Voice-controll-wheel-chair",
  },
  {
    title: "News Research Tool",
    desc: "Leveraging LangChain to transform how we consume news — get instant, relevant answers directly from any source URL.",
    tech: ["LangChain", "Python", "NLP", "Streamlit"],
    icon: Newspaper,
    image: imgNews,
    link: "https://news-research-tool-zhttarxqqbwipqywtrgh7c.streamlit.app",
  },
  {
    title: "Mr. Chinu Chatbot",
    desc: "A company chatbot leveraging LangChain and CSV data to answer customer questions with accuracy and context.",
    tech: ["LangChain", "Python", "Streamlit"],
    icon: Brain,
    image: imgChatbot,
    link: "https://company-chatbot-attppywfhupjsipeyfgwc4.streamlit.app",
  },
  {
    title: "Cold Mail Generator",
    desc: "Scrapes job information from URLs and generates tailored cold emails using LangChain's intelligent pipeline.",
    tech: ["LangChain", "Web Scraping", "Python"],
    icon: ExternalLink,
    image: imgColdmail,
    link: "https://cold-mail-generator-kyawktdabxojkrrqjgzf6s.streamlit.app",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 md:py-32 px-6">
    <div className="max-w-6xl mx-auto">
      <ScrollReveal>
        <p className="font-mono text-sm text-primary tracking-wider mb-3">{"// PROJECTS"}</p>
        <h2 className="section-heading mb-16">Featured Work</h2>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {projects.map((project, i) => (
          <ScrollReveal key={i} delay={i * 0.08}>
            <TiltCard className="h-full">
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="block h-full cursor-pointer group/link">
                <div className="glass rounded-xl overflow-hidden h-full flex flex-col glow-border-hover transition-all duration-300 group">
                  {/* Project image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                    <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                      <project.icon className="w-4 h-4 text-primary" />
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-semibold mb-2 group-hover/link:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.4}>
        <div className="flex justify-center mt-12">
          <a
            href="https://github.com/chinu2004"
            target="_blank"
            rel="noopener noreferrer"
            className="glass glow-border hover:glow-border-hover px-8 py-4 rounded-full font-medium text-sm flex items-center gap-3 transition-all duration-300 active:scale-[0.97] group"
          >
            <ExternalLink className="w-5 h-5 group-hover:text-primary transition-colors" />
            <span className="group-hover:text-primary transition-colors">View All Projects on GitHub</span>
          </a>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default ProjectsSection;
