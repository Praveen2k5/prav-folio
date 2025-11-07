import { Code, Palette, Lightbulb, Terminal } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Code,
      title: "Full‑Stack Development",
      description: " React Native, Flask, HTML, CSS, and JavaScript with real‑world project experience",
    },
    {
      icon: Palette,
      title: "User‑Centric Design",
      description: "Focus on UX/UI (Figma), responsive web design, and clean, simple interactions",
    },
    {
      icon: Lightbulb,
      title: "AI & Data Science",
      description: "Strong interest with exposure to Pandas, NumPy, NLP basics, and data visualization",
    },
    {
      icon: Terminal,
      title: "Programming Languages",
      description: "Python, JavaScript , SQL, HTML, CSS",
    },
    
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-center mb-8 gradient-text">
            About Me
          </h2>
          
          <p className="text-lg md:text-xl text-center text-muted-foreground mb-12 leading-relaxed">
            I'm a Computer Science Engineering student with hands‑on experience building web and mobile applications
            that solve real‑world problems. Skilled in Python, Flask, React Native, SQL, HTML, CSS, and JavaScript.
            I’m deeply interested in AI, data science, and user‑centric app design, with practical experience gained
            through academic projects and an internship.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-16">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group p-6 bg-card/50 backdrop-blur rounded-2xl border border-primary/10 hover:border-primary/30 transition-all duration-300 hover-scale ${index % 2 === 0 ? "aos-item-left" : "aos-item-right"}`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  // stagger children
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  // @ts-ignore custom CSS var
                  "--aos-item-delay": `${index * 100}ms`,
                } as React.CSSProperties}
              >
                <div className="w-12 h-12 bg-gradient-button rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-background" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
