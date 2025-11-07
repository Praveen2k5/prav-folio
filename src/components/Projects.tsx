import { ExternalLink, Sparkles } from "lucide-react";
import projectBloodImg from "@/assets/image.png";
import projectCarpoolImg from "@/assets/car.png";

const Projects = () => {
  const projects = [
    {
      title: "AI Voice Receptionist",
      category: "AI/Voice",
      color: "from-primary to-secondary",
      description: "Voice‑only assistant that manages appointments and queries using speech recognition and NLU.",
    },
    {
      title: "Blood Donation Platform",
      category: "Web Platform",
      color: "from-secondary to-accent",
      description: "Flask + SQL platform connecting donors and receivers with a simple, request‑first workflow.",
      image: projectBloodImg,
    },
    {
      title: "Carpooling App",
      category: "Mobile App",
      color: "from-accent to-primary",
      description: "React Native app to match commuters using geolocation with safety‑focused features.",
      image: projectCarpoolImg,
    },
    {
      title: "Outfit Suggestor (OOTD)",
      category: "Mobile App",
      color: "from-primary to-accent",
      description: "React Native app to manage your closet, track clean/dirty status, and save favorite outfits.",
    },
    {
      title: "Coming Soon",
      category: "Project",
      color: "from-secondary to-primary",
      description: "New build in progress — stay tuned.",
    },
    {
      title: "Coming Soon",
      category: "Project",
      color: "from-accent to-secondary",
      description: "New build in progress — stay tuned.",
    },
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-center mb-8 gradient-text">
          Featured Projects
        </h2>
        <p className="text-center text-muted-foreground text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-2">
          A selection of recent software projects across AI, web platforms, and mobile apps
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={`${project.title}-${index}`}
              className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* 3D card effect base */}
              <div className="absolute inset-0 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-3xl transform transition-all duration-500 group-hover:scale-[0.98] group-hover:rotate-1" />
              
              {/* Gradient background with enhanced glow */}
              <div className={`absolute inset-2 bg-gradient-to-br ${project.color} rounded-2xl opacity-90 transition-all duration-500 group-hover:opacity-100 group-hover:shadow-2xl`} />
              
              {/* Optional project image layer (styled to match theme) */}
              {"image" in project && project.image ? (
                <img
                  src={project.image as string}
                  alt={project.title}
                  className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] object-cover rounded-2xl opacity-90 transition-opacity duration-500 select-none pointer-events-none"
                />
              ) : null}
              
              {/* Animated border glow */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${project.color} blur-xl opacity-50`} />
              </div>

              {/* Glass morphism overlay (lighter when image is present) */}
              <div
                className={`absolute inset-2 rounded-2xl bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm ${
                  ("image" in project && project.image) ? "opacity-70" : ""
                }`}
              />
              
              {/* Grid pattern overlay (less opaque over photos) */}
              <div className={`absolute inset-0 ${("image" in project && project.image) ? "opacity-[0.08]" : "opacity-[0.15]"}`}>
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />
              </div>

              {/* Sparkle effects - more pronounced */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Sparkles className="absolute top-6 right-6 w-6 h-6 text-white animate-pulse" />
                <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-white rounded-full animate-ping" style={{ animationDelay: "0.3s" }} />
                <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDelay: "0.6s" }} />
                <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{ animationDelay: "0.9s" }} />
              </div>

              {/* Content - always visible but enhanced on hover */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between transition-all duration-500">
                {/* Top badge */}
                <div className="flex justify-end opacity-70 group-hover:opacity-100 transition-opacity">
                  <div className="px-3 py-1 bg-background/80 backdrop-blur-md rounded-full border border-white/20">
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Bottom content */}
                <div className="space-y-3 transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                  <div className="space-y-1">
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white drop-shadow-lg">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      {project.description}
                    </p>
                  </div>
                  
                  {/* View project button */}
                  <div className="flex items-center gap-2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="text-sm">View Project</span>
                    <ExternalLink className="w-4 h-4" />
                    <div className="ml-2 h-px flex-1 bg-white/30" />
                  </div>
                </div>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
