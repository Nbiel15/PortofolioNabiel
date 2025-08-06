import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-hero-bg text-hero-text px-6">
      <div className="container mx-auto text-center">
        <div className="animate-fade-in">
          <p className="hidden md:block text-lg text-muted-foreground mb-6">
            Hello! I'm Muhammad Nabiel, Multi-disciplinary Professional.
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            I'm Managing{" "}
            <span className="block">Digital</span>
            <span className="block">Projects With</span>
            <span className="block text-muted-foreground">Emphasis</span>
            <span className="block text-muted-foreground">On Excellence</span>
          </h1>
          <div className="flex justify-center mb-12">
            <Button 
              onClick={() => scrollToSection('experience')}
              size="lg" 
              className="px-8 py-4 text-lg rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Let's Talk →
            </Button>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A multidisciplinary professional harnessing the power of technology, 
            strategy, and creativity to achieve business goals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;