import { Box, Film, Sparkles } from "lucide-react";

const Services = () => {
  const services = [
    {
      number: "01",
      icon: Box,
      title: "3D Modeling",
      description: "Creation of detailed high-poly characters, props, and environments tailored to your creative vision. Ideal for games, products, and visualizations."
    },
    {
      number: "02",
      icon: Sparkles,
      title: "Rendering",
      description: "High-quality photorealistic renders that showcase designs with realistic lighting, textures, and shadows for stunning visual impact."
    },
    {
      number: "03",
      icon: Film,
      title: "Animation",
      description: "Bringing 3D models to life with smooth character animations, product demos, and cinematic motion graphics."
    }
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-6xl md:text-8xl font-heading font-black text-center mb-16 tracking-tight">
          <span className="gradient-text text-shadow-glow">SERVICES</span>
        </h2>

        <div className="max-w-5xl mx-auto space-y-8">
          {services.map((service, index) => (
            <div
              key={service.number}
              className="group relative bg-card/30 backdrop-blur rounded-3xl border border-primary/10 overflow-hidden hover:border-primary/30 transition-all duration-500 hover-scale"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-button opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
              
              <div className="relative p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="text-7xl md:text-9xl font-heading font-black text-primary/20 group-hover:text-primary/40 transition-colors">
                    {service.number}
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-button rounded-xl flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-background" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-heading font-bold">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
