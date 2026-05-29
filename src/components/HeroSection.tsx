import { motion } from "framer-motion";
import Typewriter from "./Typewriter";
import { Download, Linkedin, Github, Mail } from "lucide-react";
import avatarImg from "@/assets/avatar.png";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-sm text-muted-foreground tracking-wider mb-4">
              {"// AI & ML ENGINEER"}
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter leading-[0.95] text-balance mb-6">
              Prakash<br />
              <span className="text-muted-foreground">Chinu</span>{" "}
              <span className="glow-text">G</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-xl md:text-2xl font-medium h-10 mb-8"
          >
            <Typewriter words={["AI Researcher", "Computer Vision Expert", "Machine Learning Engineer"]} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-muted-foreground text-lg max-w-xl mb-10 leading-relaxed"
          >
            Specializing in Computer Vision, NLP, and AI-driven automation. 
            Building intelligent systems that bridge innovation and impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex items-center gap-4 flex-wrap justify-center lg:justify-start"
          >
            <a
              href="/resume.pdf"
              download
              className="glass glow-border hover:glow-border-hover px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2 transition-all duration-300 active:scale-[0.97]"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/in/prakash-chinu-g", label: "LinkedIn" },
                { icon: Github, href: "https://github.com/chinu2004", label: "GitHub" },
                { icon: Mail, href: "mailto:prakashchinu55@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass w-11 h-11 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-border transition-all duration-300 active:scale-[0.95]"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0)" }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex-shrink-0"
        >
          <div className="relative w-56 h-56 md:w-72 md:h-72">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-transparent to-primary/10 animate-pulse-glow" />
            {/* Outer ring */}
            <div className="absolute inset-1 rounded-full border border-primary/20" />
            {/* Image */}
            <div className="absolute inset-3 rounded-full overflow-hidden border-2 border-primary/30">
              <img
                src={avatarImg}
                alt="Prakash Chinu G - AI/ML Engineer"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating status badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-1.5 text-xs font-mono text-primary glow-border"
            >
              ● Open to Work
            </motion.div>
          </div>

          {/* Orbiting dots */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary/50"
              style={{
                top: '50%', left: '50%',
              }}
              animate={{
                x: [Math.cos((i * 2 * Math.PI) / 3) * 140, Math.cos((i * 2 * Math.PI) / 3 + Math.PI) * 140],
                y: [Math.sin((i * 2 * Math.PI) / 3) * 140, Math.sin((i * 2 * Math.PI) / 3 + Math.PI) * 140],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
