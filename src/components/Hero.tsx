import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroAvatar from "@/assets/hero-avatar.png";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/50 backdrop-blur rounded-full border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Creative Designer</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
              Hi, I'm <span className="gradient-text text-shadow-glow">Praveen G</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground font-light">
              A passionate 3D designer crafting joyful and memorable experiences 💫
            </p>
            
            <div className="flex gap-4 justify-center md:justify-start pt-4">
              <Button
                onClick={scrollToContact}
                className="bg-gradient-button hover:opacity-90 text-foreground px-8 py-6 text-lg font-semibold rounded-full animate-glow shadow-glow-pink"
              >
                Contact Me
              </Button>
              <Button
                variant="outline"
                className="border-primary/30 hover:bg-primary/10 px-8 py-6 text-lg rounded-full"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Work
              </Button>
            </div>
          </div>

          {/* 3D Avatar */}
          <div className="relative animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative mx-auto w-full max-w-lg">
              {/* Glow effect behind avatar */}
              <div className="absolute inset-0 bg-gradient-hero opacity-30 blur-3xl rounded-full" />
              
              {/* Avatar image */}
              <img
                src={heroAvatar}
                alt="Praveen G - 3D Designer"
                className="relative z-10 w-full h-auto animate-float drop-shadow-2xl"
              />
              
              {/* Floating elements */}
              <div className="absolute top-10 right-0 w-16 h-16 bg-primary/30 rounded-full blur-xl animate-float" style={{ animationDelay: "0.5s" }} />
              <div className="absolute bottom-20 left-0 w-20 h-20 bg-secondary/30 rounded-full blur-xl animate-float" style={{ animationDelay: "1.5s" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
