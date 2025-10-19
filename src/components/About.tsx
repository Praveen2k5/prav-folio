import { Code, Palette, Lightbulb } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Code,
      title: "Technical Expertise",
      description: "Proficient in industry-standard 3D software and rendering engines"
    },
    {
      icon: Palette,
      title: "Creative Vision",
      description: "Bringing unique artistic perspectives to every project"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Constantly exploring new techniques and pushing creative boundaries"
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-center mb-8 gradient-text">
            About Me
          </h2>
          
          <p className="text-lg md:text-xl text-center text-muted-foreground mb-12 leading-relaxed">
            I'm a 3D designer with a passion for creating immersive digital experiences. 
            My work combines technical precision with artistic creativity, bringing characters, 
            environments, and products to life through stunning visualizations.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-6 bg-card/50 backdrop-blur rounded-2xl border border-primary/10 hover:border-primary/30 transition-all duration-300 hover-scale"
                style={{ animationDelay: `${index * 0.1}s` }}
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
