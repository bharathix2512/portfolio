import { useState, useEffect } from "react";
import { Menu, X, Github } from "lucide-react";

const navLinks = [
  { label: "home", href: "#home" },
  { label: "works", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "about-me", href: "#about-me" },
  { label: "contacts", href: "#contacts" },
];

interface NavbarProps {
  activeSection: string;
}

const Navbar = ({ activeSection }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (label: string) => {
    if (label === "works") return activeSection === "projects";
    return activeSection === label;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/95 backdrop-blur-md border-b border-border shadow-[0_4px_20px_-5px_hsl(0_0%_0%_/_0.5)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#home" className="font-mono font-bold text-foreground text-lg group">
            Bharathi<span className="text-primary group-hover:animate-pulse">.</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative font-mono text-sm px-3 py-1.5 rounded-md transition-all duration-300 ${
                  isActive(link.label)
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {isActive(link.label) && (
                  <span className="text-primary mr-0.5">#</span>
                )}
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/bharathix2512"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
            >
              <Github size={18} />
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[60] bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-500 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-5 right-6 text-muted-foreground hover:text-foreground hover:rotate-90 transition-all duration-300"
        >
          <X size={28} />
        </button>
        <div className="flex flex-col gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`font-mono text-2xl transition-all duration-500 hover:translate-x-2 ${
                mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: mobileOpen ? `${i * 80 + 100}ms` : "0ms" }}
            >
              <span className="text-primary">#</span>
              <span className={`${isActive(link.label) ? "text-primary" : "text-foreground"}`}>
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
