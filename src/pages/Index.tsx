import Navigation from "@/components/portfolio/Navigation";
import Hero from "@/components/portfolio/Hero";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import AchievementsSection from "@/components/portfolio/AchievementsSection";
import Footer from "@/components/portfolio/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ExperienceSection />
      <AchievementsSection />
      <Footer />
    </div>
  );
};

export default Index;
