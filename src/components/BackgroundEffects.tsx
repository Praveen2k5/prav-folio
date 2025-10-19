const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite',
          }}
        />
      </div>

      {/* Scan lines */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--foreground)) 2px, hsl(var(--foreground)) 4px)',
            animation: 'scanlines 8s linear infinite',
          }}
        />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-[10%] w-24 h-24 border-2 border-primary/10 rounded-lg rotate-12 animate-float" />
      <div className="absolute top-[40%] right-[15%] w-16 h-16 border-2 border-secondary/10 rotate-45 animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-[30%] left-[20%] w-20 h-20 border-2 border-accent/10 rounded-full animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-[60%] right-[25%] w-12 h-12 border-2 border-primary/10 rotate-[30deg] animate-float" style={{ animationDelay: "1.5s" }} />
      
      {/* Additional small dots */}
      <div className="absolute top-[25%] left-[40%] w-3 h-3 bg-primary/20 rounded-full animate-pulse" />
      <div className="absolute top-[70%] right-[40%] w-2 h-2 bg-secondary/20 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
      <div className="absolute bottom-[20%] left-[60%] w-4 h-4 bg-accent/20 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Large gradient orbs - more visible */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-secondary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
      
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-40 h-40 border-l-2 border-t-2 border-primary/10 rounded-tl-3xl" />
      <div className="absolute top-0 right-0 w-40 h-40 border-r-2 border-t-2 border-secondary/10 rounded-tr-3xl" />
      <div className="absolute bottom-0 left-0 w-40 h-40 border-l-2 border-b-2 border-accent/10 rounded-bl-3xl" />
      <div className="absolute bottom-0 right-0 w-40 h-40 border-r-2 border-b-2 border-primary/10 rounded-br-3xl" />
    </div>
  );
};

export default BackgroundEffects;
