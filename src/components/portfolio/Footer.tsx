import { Github, Linkedin, ArrowUp } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8 relative">
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-sm font-mono text-foreground">
            Bharathi<span className="text-primary">.</span>Mohan
          </p>
          <p className="text-xs font-mono text-muted-foreground">
            Data Analyst & Front-End Engineer
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/bharathix2512" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={16} />
          </a>
          <a href="https://www.linkedin.com/in/bharathi-mohan-a77b75351" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={16} />
          </a>
          <span className="text-xs text-border">|</span>
          <p className="text-xs font-mono text-muted-foreground">
            © 2025
          </p>
        </div>
      </div>
    </div>

    {/* Back to top */}
    <a
      href="#home"
      className="absolute right-6 -top-5 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:border-primary/50 hover:text-primary text-muted-foreground transition-all duration-300 hover:-translate-y-1"
      aria-label="Back to top"
    >
      <ArrowUp size={16} />
    </a>
  </footer>
);

export default Footer;
