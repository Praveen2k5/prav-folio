import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Character Design",
      category: "3D Modeling",
      color: "from-primary to-secondary"
    },
    {
      title: "Product Visualization",
      category: "Rendering",
      color: "from-secondary to-accent"
    },
    {
      title: "Motion Graphics",
      category: "Animation",
      color: "from-accent to-primary"
    },
    {
      title: "Environment Art",
      category: "3D Modeling",
      color: "from-primary to-accent"
    },
    {
      title: "Brand Assets",
      category: "Rendering",
      color: "from-secondary to-primary"
    },
    {
      title: "Character Animation",
      category: "Animation",
      color: "from-accent to-secondary"
    }
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-heading font-bold text-center mb-8 gradient-text">
          Featured Projects
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-16 max-w-2xl mx-auto">
          A selection of recent work showcasing 3D modeling, rendering, and animation projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer hover-tilt transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
              
              {/* Sparkle effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-4 right-4 w-2 h-2 bg-white rounded-full animate-ping" />
                <div className="absolute bottom-8 left-8 w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDelay: "0.5s" }} />
                <div className="absolute top-1/2 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{ animationDelay: "1s" }} />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-accent uppercase tracking-wider">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-foreground/80 pt-2">
                    <span className="text-sm">View Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Overlay pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '32px 32px'
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
