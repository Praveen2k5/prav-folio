import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackgroundEffects from "@/components/BackgroundEffects";
import AOSSection from "@/components/AOSSection";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <BackgroundEffects />
      <div className="relative z-10">
        <Navigation />
        <AOSSection variant="fade-up">
          <Hero />
        </AOSSection>
        <AOSSection variant="slide-left">
          <About />
        </AOSSection>
        {/* Services: keep original (no section-level AOS wrapper) */}
        <Services />
        <AOSSection variant="zoom-in">
          <Projects />
        </AOSSection>
        <AOSSection variant="slide-right">
          <Contact />
        </AOSSection>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
