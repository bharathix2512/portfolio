import { ExternalLink, Github, ArrowRight, Star } from "lucide-react";
import quizImg from "@/assets/quiz-app.jpeg";
import healthImg from "@/assets/healthsense-ai.jpeg";
import focusImg from "@/assets/focusflow.jpeg";
import habitxImg from "@/assets/habitx.jpeg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Project {
  name: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  category: "complete-app" | "small-project";
  image?: string;
  featured?: boolean;
  bannerColor?: string;
}

const projects: Project[] = [
  {
    name: "HealthSense AI",
    description: "AI-powered health risk predictor and analysis",
    fullDescription: "Risk predictor and analysis using user inputs and reports. Provides personalized, data-driven health risk monitoring and explainable AI insights.",
    techStack: ["React", "Tailwind", "Node.js", "Express", "TypeScript", "Supabase"],
    category: "complete-app",
    image: healthImg,
    featured: true,
  },
  {
    name: "Quiz Application",
    description: "Technical quiz platform for programming languages",
    fullDescription: "Interactive quiz application for technical languages like Python, Java, C, C++ and more. Test your knowledge across multiple subjects.",
    techStack: ["React", "Tailwind", "Node.js", "TypeScript", "Firebase"],
    category: "complete-app",
    image: quizImg,
  },
  {
    name: "FocusFlow",
    description: "Personal productivity and task management",
    fullDescription: "A personal productivity tool for tracking remaining tasks and maintaining focus on what matters most.",
    techStack: ["React", "Tailwind", "Supabase", "TypeScript"],
    category: "small-project",
    image: focusImg,
  },
  {
    name: "HabitX",
    description: "Daily habit tracking and analysis",
    fullDescription: "Track and analyze daily habits with gamification elements, streaks, and progress insights to build consistency.",
    techStack: ["React", "Tailwind", "Express", "Supabase"],
    category: "small-project",
    image: habitxImg,
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`group bg-card border border-border rounded-lg overflow-hidden transition-all duration-500 ${
        project.featured ? "md:col-span-2" : ""
      } ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Banner */}
      <div className="h-44 overflow-hidden relative">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-3xl font-mono font-bold text-foreground/20"
            style={{ backgroundColor: project.bannerColor || "#a855f7" }}
          >
            {project.name.split(" ").map(w => w[0]).join("")}
          </div>
        )}
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
        
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-primary/90 rounded-full text-[10px] font-mono text-primary-foreground backdrop-blur-sm">
            <Star size={10} fill="currentColor" /> featured
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 space-y-3 relative">
        {/* Purple accent line */}
        <div className="absolute top-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        
        <h3 className="font-mono font-bold text-foreground group-hover:text-primary transition-colors">
          {project.name}
        </h3>
        
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span key={tech} className="text-[10px] font-mono text-muted-foreground bg-secondary px-1.5 py-0.5 rounded border border-border">
              {tech}
            </span>
          ))}
        </div>
        
        <p className="text-sm text-muted-foreground font-sans leading-relaxed">
          {project.fullDescription}
        </p>
        
        <div className="flex gap-3 pt-2">
        </div>
      </div>

      {/* Bottom glow on hover */}
      <div className="h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
};

const ProjectsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const completeApps = projects.filter((p) => p.category === "complete-app");
  const smallProjects = projects.filter((p) => p.category === "small-project");

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={headerRef}
          className={`flex items-center justify-between mb-12 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-2xl font-mono">
            <span className="text-primary">#</span>projects
          </h2>
          <a href="#projects" className="group text-sm font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
            view all <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <h3 className="text-lg font-mono text-muted-foreground mb-6">
          <span className="text-primary">#</span>complete-apps
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {completeApps.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>

        <h3 className="text-lg font-mono text-muted-foreground mb-6">
          <span className="text-primary">#</span>small-projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {smallProjects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
