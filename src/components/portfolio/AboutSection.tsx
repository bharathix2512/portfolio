import aboutPhoto from "@/assets/about-photo.jpeg";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const funFacts = [
  "I like winter more than summer",
  "Python is my favorite language",
  "Currently pursuing B.Tech AI&DS",
  "Cool vibe coder",
  "Data tells stories, I translate them",
  "Baller ⚽",
  "Visca Barca ❤️",
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { ref: eduRef, isVisible: eduVisible } = useScrollReveal();


  return (
    <section id="about-me" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-mono mb-2">
          <span className="text-primary">#</span>about-me
        </h2>
        <p className="text-sm text-muted-foreground font-mono mb-12">Who am I?</p>

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-5 gap-12 items-start transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="lg:col-span-3 space-y-5 text-foreground/80 font-sans leading-[1.8]">
            <p>
              I'm <span className="text-primary font-medium">Bharathi Mohan</span>, a data analyst and front-end engineer who enjoys 
              transforming raw data into meaningful insights and intuitive digital 
              experiences. I work at the intersection of logic and design, using 
              analytical thinking to uncover patterns and front-end skills to present 
              them in a clean, user-friendly way.
            </p>
            <p>
              My journey has been shaped by hands-on learning, building projects, and 
              constantly refining my technical and creative abilities. I'm currently 
              pursuing my B.Tech in AI & Data Science at K. Ramakrishnan College of 
              Engineering, Trichy (2024–2028 batch).
            </p>
            <p>
              What drives me is curiosity and the desire to create something impactful. 
              I'm always exploring new tools, improving my workflow, and pushing myself 
              to solve problems more efficiently. I believe in consistency, innovation, 
              and standing out by building solutions that not only work well but also 
              feel seamless to users.
            </p>

            {/* Education Card */}
            <div
              ref={eduRef}
              className={`mt-8 p-4 border border-border rounded-lg bg-card space-y-3 transition-all duration-700 ${
                eduVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <h4 className="font-mono text-sm text-primary flex items-center gap-2">
                <GraduationCap size={16} /> Education
              </h4>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-1 h-full min-h-[3rem] bg-primary/30 rounded-full mt-1" />
                  <div>
                    <p className="text-sm font-mono text-foreground">B.Tech AI & Data Science</p>
                    <p className="text-xs text-muted-foreground">K. Ramakrishnan College of Engineering, Trichy</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><Calendar size={10} /> 2024 – 2028</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1 h-full min-h-[2.5rem] bg-primary/20 rounded-full mt-1" />
                  <div>
                    <p className="text-sm font-mono text-foreground">Higher Secondary</p>
                    <p className="text-xs text-muted-foreground">St. Joseph's Matriculation HSS, Thanjavur</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h3 className="font-mono text-lg mb-4">
                <span className="text-primary">#</span>my-fun-facts
              </h3>
              <div className="flex flex-wrap gap-2">
                {funFacts.map((fact, i) => (
                  <span
                    key={fact}
                    className="px-3 py-1.5 text-sm font-mono text-foreground/70 border border-primary/25 bg-primary/5 rounded-full hover:border-primary/50 hover:bg-primary/10 hover:text-foreground transition-all duration-300 cursor-default"
                    style={{
                      transitionDelay: isVisible ? `${i * 50}ms` : "0ms",
                    }}
                  >
                    {fact}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/8 blur-3xl rounded-full scale-110" />
              <div className="w-56 h-72 md:w-64 md:h-80 rounded-lg overflow-hidden animate-float relative">
                <img
                  src={aboutPhoto}
                  alt="Bharathi Mohan"
                  className="w-full h-full object-cover brightness-90 contrast-110 grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-primary/5 rounded-lg" />
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-10 h-10 border border-primary/15 rounded-sm rotate-12" />
              <div className="absolute -top-3 -right-3 w-6 h-6 border border-accent/15 rounded-sm -rotate-6" />
              
              {/* Location tag */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 bg-card/90 border border-border rounded-full backdrop-blur-sm">
                <MapPin size={10} className="text-primary" />
                <span className="text-[10px] font-mono text-muted-foreground">Thanjavur, IN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
