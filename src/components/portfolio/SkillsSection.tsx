import { useScrollReveal } from "@/hooks/useScrollReveal";

const skillCategories = [
  {
    title: "Languages",
    icon: "{ }",
    skills: ["Java", "Python", "HTML5", "CSS3", "TypeScript"],
  },
  {
    title: "Frameworks",
    icon: "⚛",
    skills: ["React.js", "Tailwind CSS", "Node.js", "Express"],
  },
  {
    title: "Tools",
    icon: "⚙",
    skills: ["GitHub", "VS Code", "Power BI", "Tableau", "Excel", "Google AI Studio", "Anti Gravity"],
  },
  {
    title: "Databases",
    icon: "🛢",
    skills: ["MongoDB", "Firebase", "SQL", "Supabase"],
  },
  {
    title: "Other",
    icon: "✦",
    skills: [
      "Data Cleaning",
      "Data Visualization",
      "EDA",
      "Dashboard Creation",
      "Responsive Design",
      "Pandas",
      "NumPy",
      "Seaborn",
      "Matplotlib",
    ],
  },
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <h2 className="text-2xl font-mono mb-12">
            <span className="text-primary">#</span>skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {skillCategories.map((cat, i) => (
              <div
                key={cat.title}
                className="group bg-card border border-border rounded-lg p-5 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_25px_-10px_hsl(271_91%_65%_/_0.2)]"
                style={{
                  transitionDelay: isVisible ? `${i * 80}ms` : "0ms",
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(20px)",
                }}
              >
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border group-hover:border-primary/20 transition-colors">
                  <span className="text-base">{cat.icon}</span>
                  <h3 className="font-mono font-bold text-primary text-sm">
                    {cat.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm font-mono text-foreground/70 hover:text-foreground hover:pl-1 transition-all duration-200 cursor-default"
                    >
                      <span className="text-primary/40 mr-1.5">›</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { label: "Projects Built", value: "4+" },
              { label: "Technologies", value: "20+" },
              { label: "GitHub Repos", value: "10+" },
              { label: "Cups of Coffee", value: "∞" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="text-center py-4 border border-border rounded-lg bg-card hover:border-primary/20 transition-all duration-300"
                style={{
                  transitionDelay: isVisible ? `${(i + 5) * 80}ms` : "0ms",
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(12px)",
                }}
              >
                <div className="text-2xl font-mono font-bold text-primary">{stat.value}</div>
                <div className="text-xs font-mono text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
