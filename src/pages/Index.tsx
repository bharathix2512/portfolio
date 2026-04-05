import Navbar from "@/components/portfolio/Navbar";
import SideNav from "@/components/portfolio/SideNav";
import HeroSection from "@/components/portfolio/HeroSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import AboutSection from "@/components/portfolio/AboutSection";
import ContactsSection from "@/components/portfolio/ContactsSection";
import Footer from "@/components/portfolio/Footer";
import { useActiveSection } from "@/hooks/useActiveSection";

const Index = () => {
  const { active, sections } = useActiveSection();

  return (
    <div className="dark min-h-screen">
      <Navbar activeSection={active} />
      <SideNav active={active} sections={sections} />
      <main>
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
