interface SideNavProps {
  active: string;
  sections: string[];
}

const sectionLabels: Record<string, string> = {
  home: "Home",
  projects: "Projects",
  skills: "Skills",
  "about-me": "About",
  contacts: "Contacts",
};

const SideNav = ({ active, sections }: SideNavProps) => {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
      {sections.map((s) => (
        <a
          key={s}
          href={`#${s}`}
          className="group flex items-center gap-2 transition-all duration-300"
          aria-label={`Go to ${s}`}
        >
          <div
            className={`rounded-full transition-all duration-300 ${
              active === s
                ? "w-3 h-3 bg-primary shadow-[0_0_8px_hsl(271_91%_65%_/_0.5)]"
                : "w-2.5 h-2.5 border border-primary/30 group-hover:border-primary/60"
            }`}
          />
          <span
            className={`text-[10px] font-mono transition-all duration-300 ${
              active === s
                ? "opacity-100 text-primary translate-x-0"
                : "opacity-0 group-hover:opacity-100 text-muted-foreground -translate-x-1 group-hover:translate-x-0"
            }`}
          >
            {sectionLabels[s] || s}
          </span>
        </a>
      ))}
    </div>
  );
};

export default SideNav;
