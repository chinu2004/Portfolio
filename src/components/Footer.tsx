import { Linkedin, Github, Mail } from "lucide-react";

const Footer = () => (
  <footer className="py-12 px-6 border-t border-border">
    <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © 2026 Prakash Chinu G. Crafted with precision.
      </p>
      <div className="flex items-center gap-4">
        {[
          { icon: Linkedin, href: "https://www.linkedin.com/in/prakash-chinu-g" },
          { icon: Github, href: "https://github.com/chinu2004" },
          { icon: Mail, href: "mailto:prakashchinu55@gmail.com" },
        ].map(({ icon: Icon, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
