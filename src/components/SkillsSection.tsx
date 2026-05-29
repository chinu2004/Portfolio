import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import { Code2, Brain, MessageSquare, BarChart, Rocket } from "lucide-react";

// Helper for DevIcons or SimpleIcons
const getSvgUrl = (name: string, isSimpleIcon = false) => {
  if (isSimpleIcon) return `https://cdn.simpleicons.org/${name}`;
  return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;
};

const skillCategories = [
  {
    title: "LANGUAGES & TOOLS",
    icon: Code2,
    skills: [
      { name: "Python", iconUrl: getSvgUrl("python"), icon: "P", bgWhite: false },
      { name: "C", iconUrl: getSvgUrl("c"), icon: "C", bgWhite: false },
      { name: "Java", iconUrl: getSvgUrl("java"), icon: "J", bgWhite: false },
      { name: "C++", iconUrl: getSvgUrl("cplusplus"), icon: "C++", bgWhite: false },
      { name: "SQL", iconUrl: getSvgUrl("sqldeveloper"), icon: "SQL", bgWhite: false },
      { name: "Git", iconUrl: getSvgUrl("git"), icon: "Git", bgWhite: false },
      { name: "Flask", iconUrl: getSvgUrl("flask/white", true), icon: "F", bgWhite: false }, // Use white version for dark theme
      { name: "Streamlit", iconUrl: getSvgUrl("streamlit"), icon: "S", bgWhite: false },
    ]
  },
  {
    title: "ML & AI",
    icon: Brain,
    skills: [
      { name: "TensorFlow", iconUrl: getSvgUrl("tensorflow"), icon: "T", bgWhite: false },
      { name: "Scikit-Learn", iconUrl: getSvgUrl("scikitlearn"), icon: "S", bgWhite: false },
      { name: "OpenCV", iconUrl: getSvgUrl("opencv"), icon: "O", bgWhite: false },
      { name: "PyTorch", iconUrl: getSvgUrl("pytorch"), icon: "P", bgWhite: false },
      { name: "CNN", icon: "C", colorClass: "text-orange-400" },
      { name: "RNN", icon: "R", colorClass: "text-orange-400" },
      { name: "LSTM", icon: "L", colorClass: "text-orange-400" },
      { name: "BERT", icon: "B", colorClass: "text-orange-400" },
      { name: "LangChain", iconUrl: getSvgUrl("langchain/white", true), icon: "L", bgWhite: false },
    ]
  },
  {
    title: "NLP",
    icon: MessageSquare,
    skills: [
      { name: "Spacy", iconUrl: getSvgUrl("spacy/white", true), icon: "S", bgWhite: false },
      { name: "NLTK", icon: "N", colorClass: "text-orange-400" },
      { name: "Gensim", icon: "G", colorClass: "text-orange-400" },
      { name: "FastText", iconUrl: getSvgUrl("fasttext/white", true), icon: "F", bgWhite: false },
      { name: "Transformers", iconUrl: getSvgUrl("huggingface", true), icon: "T", bgWhite: false },
    ]
  },
  {
    title: "DATA & ANALYTICS",
    icon: BarChart,
    skills: [
      { name: "Pandas", iconUrl: getSvgUrl("pandas"), icon: "P", bgWhite: true }, // Add white bg to pandas for visibility if needed, or leave transparent
      { name: "NumPy", iconUrl: getSvgUrl("numpy"), icon: "N", bgWhite: false },
      { name: "Matplotlib", iconUrl: getSvgUrl("matplotlib"), icon: "M", bgWhite: false },
      { name: "Seaborn", icon: "S", colorClass: "text-orange-400" },
      { name: "Power BI", iconUrl: getSvgUrl("powerbi/F2C811", true), icon: "P", bgWhite: false },
    ]
  },
  {
    title: "CLOUD & DEPLOY",
    icon: Rocket,
    skills: [
      { name: "AWS", iconUrl: getSvgUrl("amazonwebservices"), icon: "AWS", bgWhite: true }, // original is dark, needs white bg
      { name: "GCP", iconUrl: getSvgUrl("googlecloud"), icon: "GCP", bgWhite: false },
      { name: "Vercel", iconUrl: getSvgUrl("vercel/white", true), icon: "V", bgWhite: false },
      { name: "Docker", iconUrl: getSvgUrl("docker"), icon: "D", bgWhite: false },
    ]
  }
];

const techLogos = [
  "Python", "TensorFlow", "OpenCV", "LangChain", "Flask",
  "AWS", "GCP", "Kotlin", "Streamlit", "Git", "SQL", "Docker",
];

const SkillsSection = () => (
  <section id="skills" className="py-24 md:py-32 px-6">
    <div className="max-w-5xl mx-auto">
      <ScrollReveal>
        <p className="font-mono text-sm text-primary tracking-wider mb-3">{"// SKILLS"}</p>
        <h2 className="section-heading mb-6">04. Skills & Tools</h2>
      </ScrollReveal>

      {/* Scrolling tech ticker */}
      <ScrollReveal delay={0.1}>
        <div className="relative overflow-hidden mb-16 py-4">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10" />
          <motion.div
            animate={{ x: [0, -600] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {[...techLogos, ...techLogos].map((tech, i) => (
              <span
                key={i}
                className="glass px-5 py-2.5 rounded-full font-mono text-sm text-muted-foreground inline-flex items-center gap-2 flex-shrink-0"
              >
                <span className="w-2 h-2 rounded-full bg-primary/60" />
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8">
        {skillCategories.map((cat, ci) => (
          <ScrollReveal key={ci} delay={ci * 0.12}>
            <div className="glass rounded-xl p-6 h-full group glow-border-hover transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <cat.icon className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold text-primary">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, si) => (
                  <div
                    key={si}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md glass border border-white/5 text-foreground font-medium text-sm transition-colors group-hover:bg-primary/5"
                  >
                    {skill.iconUrl ? (
                      <span className={`flex items-center justify-center w-5 h-5 rounded ${skill.bgWhite ? 'bg-white/90 p-0.5' : ''}`}>
                        <img src={skill.iconUrl} alt={skill.name} className="w-full h-full object-contain" />
                      </span>
                    ) : (
                      <span 
                        className={`flex items-center justify-center w-5 h-5 rounded bg-primary/10 text-[10px] font-bold ${skill.colorClass || ''}`}
                      >
                        {skill.icon}
                      </span>
                    )}
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
