import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ResourcesSection from "@/components/ResourcesSection";
import CalculationSection from "@/components/CalculationSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ResourcesSection />
        <CalculationSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
