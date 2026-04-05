import { Github, Linkedin, Mail, ArrowRight, Terminal } from "lucide-react";
import heroPhoto from "@/assets/hero-photo.jpeg";
import { useTypingEffect } from "@/hooks/useTypingEffect";

const HeroSection = () => {
  const { displayed, done } = useTypingEffect(
    "CREATE EXPLORE EXPAND CONQUER",
    35,
    800
  );

  return (
    <section id="home" className="min-h-screen flex items-center pt-14 relative overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border border-primary/5 rounded-lg rotate-12 animate-float" />
      <div className="absolute bottom-32 left-1/4 w-14 h-14 border border-primary/10 rounded-sm rotate-45" style={{ animation: "float 8s ease-in-out infinite 2s" }} />
      <div className="absolute top-1/3 right-10 w-10 h-10 border border-accent/10 rounded-sm -rotate-12" style={{ animation: "float 7s ease-in-out infinite 1s" }} />
      <div className="absolute bottom-20 right-1/4 w-3 h-3 bg-primary/20 rounded-full" style={{ animation: "float 5s ease-in-out infinite 0.5s" }} />
      <div className="absolute top-40 left-1/3 w-2 h-2 bg-accent/20 rounded-full" style={{ animation: "float 4s ease-in-out infinite 1.5s" }} />

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        {/* Text */}
        <div className="lg:col-span-3 space-y-6">
          {/* Terminal-style greeting */}
          <div className="flex items-center gap-2 animate-fade-up stagger-1">
            <Terminal size={14} className="text-accent" />
            <span className="text-xs font-mono text-accent">~/bharathi-mohan</span>
          </div>

          <h1 className="text-4xl md:text-[52px] font-mono font-bold text-foreground animate-fade-up stagger-1 leading-tight">
            Bharathi Mohan<span className="text-primary animate-pulse">.</span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 font-sans animate-fade-up stagger-2">
            I'm a{" "}
            <span className="text-primary underline decoration-primary/40 underline-offset-4 decoration-2 hover:decoration-primary transition-all cursor-default">
              Data Analyst
            </span>{" "}
            and{" "}
            <span className="text-primary underline decoration-primary/40 underline-offset-4 decoration-2 hover:decoration-primary transition-all cursor-default">
              Front-End Engineer
            </span>
          </p>

          <div className="animate-fade-up stagger-3 min-h-[3rem]">
            <p className="text-muted-foreground font-mono text-sm max-w-lg">
              <span className="text-primary">{'>'}</span>{" "}
              {displayed}
              {!done && <span className="inline-block w-2 h-4 bg-primary/80 ml-0.5 animate-pulse" />}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 animate-fade-up stagger-4">
            <a
              href="#contacts"
              className="group flex items-center gap-2 px-6 py-2.5 border border-primary text-primary font-mono text-sm rounded-md hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-[0_0_20px_hsl(271_91%_65%_/_0.3)]"
            >
              contact me <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="flex gap-5 pt-2 animate-fade-up stagger-5">
            <a href="https://github.com/bharathix2512" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/bharathi-mohan-a77b75351" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>

          <div className="flex items-center gap-2 pt-4 animate-fade-up stagger-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            <span className="text-sm text-muted-foreground font-mono">
              Currently working on{" "}
              <a href="#projects" className="text-accent hover:underline underline-offset-2 transition-all">
                a patent idea
              </a>
            </span>
          </div>
        </div>

        {/* Photo */}
        <div className="lg:col-span-2 flex justify-center animate-fade-up stagger-3">
          <div className="relative">
            {/* Glow behind photo */}
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full scale-125" />
            
            {/* Decorative squares */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border border-primary/20 rounded-sm rotate-12" style={{ animation: "float 7s ease-in-out infinite" }} />
            <div className="absolute -bottom-6 -right-6 w-12 h-12 border border-primary/15 rounded-sm -rotate-6" style={{ animation: "float 8s ease-in-out infinite 1s" }} />
            <div className="absolute top-1/2 -right-10 w-6 h-6 border border-accent/20 rounded-sm rotate-45" style={{ animation: "float 5s ease-in-out infinite 2s" }} />
            <div className="absolute -top-8 right-8 w-4 h-4 border border-primary/25 rounded-sm" style={{ animation: "float 6s ease-in-out infinite 0.5s" }} />

            {/* Code badge */}
            <div className="absolute -left-12 top-8 hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-secondary/80 border border-border rounded-md backdrop-blur-sm z-10">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-[10px] font-mono text-muted-foreground">online</span>
            </div>

            <div className="w-64 h-80 md:w-72 md:h-96 rounded-lg overflow-hidden animate-float relative">
              <img
                src={heroPhoto}
                alt="Bharathi Mohan"
                className="w-full h-full object-cover brightness-90 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 to-primary/5 rounded-lg" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
