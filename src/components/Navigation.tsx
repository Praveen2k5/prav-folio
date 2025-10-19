import { useState, useEffect } from "react";
import { Github, Linkedin, Instagram, Sparkles } from "lucide-react";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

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
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  ];

  return (
    <>
      {/* Creative floating navbar */}
      <nav
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? "scale-95" : "scale-100"
        }`}
      >
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-button opacity-20 blur-xl rounded-full animate-glow" />
          
          {/* Main nav container */}
          <div className="relative bg-card/80 backdrop-blur-xl border border-primary/20 rounded-full px-8 py-4 shadow-2xl">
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

              {/* Nav items */}
              <div className="hidden lg:flex items-center gap-6">
                {navItems.map((item, index) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="relative text-sm font-medium text-foreground/80 hover:text-foreground transition-colors group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {item}
                    {/* Animated dot indicator */}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {/* Expanding underline */}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-button group-hover:w-full transition-all duration-300" />
                  </button>
                ))}
              </div>

              {/* Separator */}
              <div className="w-px h-6 bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden lg:block" />

              {/* Social links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-9 h-9 flex items-center justify-center rounded-full bg-muted/50 hover:bg-gradient-button transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    {/* Icon glow on hover */}
                    <div className="absolute inset-0 rounded-full bg-gradient-button opacity-0 group-hover:opacity-30 blur-md transition-opacity" />
                    <social.icon className="w-4 h-4 text-foreground/60 group-hover:text-background transition-colors relative z-10" />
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
      <button
        className="lg:hidden fixed top-6 right-6 z-50 w-12 h-12 flex items-center justify-center bg-card/80 backdrop-blur-xl border border-primary/20 rounded-full shadow-lg"
        onClick={() => {
          // Toggle mobile menu - simplified for now
          const firstSection = document.getElementById("about");
          if (firstSection) firstSection.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <div className="flex flex-col gap-1.5">
          <span className="w-5 h-0.5 bg-gradient-button rounded-full" />
          <span className="w-5 h-0.5 bg-gradient-button rounded-full" />
          <span className="w-3 h-0.5 bg-gradient-button rounded-full" />
        </div>
      </button>
    </>
  );
};

export default Navigation;
