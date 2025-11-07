import { useState, useEffect } from "react";
import { Github, Linkedin, Instagram, Sparkles } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = ["About", "Projects", "Services", "Contact"];
  
  const socialLinks = [
    { icon: Github, href: "https://github.com/Praveen2k5", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/praveen-g-b56994268/", label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com/ohh.itz_prav/", label: "Instagram" },
  ];

  return (
    <>
      {/* Creative floating navbar */}
      <nav
        className={`hidden lg:block fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? "scale-95" : "scale-100"
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative">
          {/* Glow effect - enhanced on hover */}
          <div className={`absolute inset-0 bg-gradient-button blur-xl rounded-full animate-glow transition-opacity duration-500 ${
            isHovered ? "opacity-40" : "opacity-20"
          }`} />
          
          {/* Main nav container */}
          <div className={`relative bg-card/80 backdrop-blur-xl border rounded-full px-8 py-4 shadow-2xl transition-all duration-500 ${
            isHovered ? "border-primary/40 bg-card/90" : "border-primary/20"
          }`}>
            {/* Animated border */}
            <div className="absolute inset-0 rounded-full bg-gradient-button opacity-0 hover:opacity-10 transition-opacity" />
            
            <div className="flex items-center gap-8">
              {/* Logo */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="relative group"
              >
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                    <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full" />
                  </div>
                  <span className="text-xl font-heading font-bold gradient-text whitespace-nowrap">
                    Praveen G
                  </span>
                </div>
              </button>

              {/* Separator */}
              <div className="w-px h-6 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

              {/* Nav items - enhanced visibility on navbar hover */}
              <div className="hidden lg:flex items-center gap-6">
                {navItems.map((item, index) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`relative text-sm font-semibold transition-all duration-300 group ${
                      isHovered 
                        ? "text-foreground scale-110" 
                        : "text-foreground/60 scale-100"
                    }`}
                    style={{ 
                      animationDelay: `${index * 0.1}s`,
                      transitionDelay: `${index * 0.05}s`
                    }}
                  >
                    {item}
                    {/* Animated dot indicator */}
                    <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full transition-all duration-300 ${
                      isHovered ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    } group-hover:!opacity-100 group-hover:!scale-150 group-hover:shadow-glow-pink`} />
                    {/* Expanding underline */}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-button group-hover:w-full transition-all duration-300" />
                    {/* Background highlight on hover */}
                    <span className="absolute inset-0 -z-10 bg-gradient-button opacity-0 group-hover:opacity-10 rounded-lg blur-sm transition-opacity duration-300" />
                  </button>
                ))}
              </div>

              {/* Separator */}
              <div className="w-px h-6 bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden lg:block" />

              {/* Social links - enhanced on navbar hover */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-125 ${
                      isHovered 
                        ? "bg-muted/80 scale-110" 
                        : "bg-muted/50 scale-100"
                    }`}
                    style={{ transitionDelay: `${index * 0.05}s` }}
                    aria-label={social.label}
                  >
                    {/* Icon glow on hover */}
                    <div className="absolute inset-0 rounded-full bg-gradient-button opacity-0 group-hover:opacity-40 blur-md transition-opacity" />
                    <social.icon className={`w-4 h-4 transition-colors relative z-10 ${
                      isHovered ? "text-foreground/80" : "text-foreground/60"
                    } group-hover:text-background`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Decorative corner accents */}
          <div className="absolute -top-1 -left-1 w-3 h-3 border-l-2 border-t-2 border-primary/30 rounded-tl-lg" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 border-r-2 border-b-2 border-secondary/30 rounded-br-lg" />
        </div>
      </nav>

      {/* Mobile menu button - appears on small screens */}
      <Sheet>
        <SheetTrigger asChild>
          <button
            className="lg:hidden fixed top-6 right-6 z-50 w-12 h-12 flex items-center justify-center bg-card/80 backdrop-blur-xl border border-primary/20 rounded-full shadow-lg"
            aria-label="Open menu"
          >
            <div className="flex flex-col gap-1.5">
              <span className="w-5 h-0.5 bg-gradient-button rounded-full" />
              <span className="w-5 h-0.5 bg-gradient-button rounded-full" />
              <span className="w-3 h-0.5 bg-gradient-button rounded-full" />
            </div>
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="border-l border-primary/20 bg-card/95 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="relative group"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                <span className="text-xl font-heading font-bold gradient-text whitespace-nowrap">Praveen G</span>
              </div>
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <SheetClose asChild key={item}>
                <button
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-lg font-semibold text-foreground/90 hover:text-foreground text-left px-2 py-2 rounded-md hover:bg-muted/50 transition"
                >
                  {item}
                </button>
              </SheetClose>
            ))}
          </div>
          <div className="mt-6 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="mt-4 flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-muted/70 hover:bg-muted transition"
                aria-label={social.label}
              >
                <div className="absolute inset-0 rounded-full bg-gradient-button opacity-0 group-hover:opacity-30 blur-md transition-opacity" />
                <social.icon className="w-5 h-5 text-foreground group-hover:text-background relative z-10" />
              </a>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Navigation;
