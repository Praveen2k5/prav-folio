import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroAvatar from "@/assets/prav.webp";
import { useEffect, useRef, useState } from "react";
import { downloadFile, getResumeUrl } from "@/lib/download";

const Hero = () => {
  const [downloading, setDownloading] = useState(false);
  const hoverRaf = useRef<number | null>(null);
  const hoverStart = useRef<number | null>(null);
  const [hoverProgress, setHoverProgress] = useState(0); // 0..1
  const [hoverUsed, setHoverUsed] = useState(false); // prevent accidental multiple downloads per load
  const [canHover, setCanHover] = useState(false); // enable after initial cooldown
  const percent = Math.round(hoverProgress * 100);

  // Fullscreen: double-tap/double-click gesture
  const lastTapTimeRef = useRef<number>(0);
  const lastTapPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastFsToggleRef = useRef<number>(0);

  const isFullscreen = () => {
    return Boolean(
      document.fullscreenElement ||
        // @ts-ignore - webkit prefixed API for Safari
        (document as any).webkitFullscreenElement
    );
  };

  const enterFullscreen = async () => {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if ((el as any).webkitRequestFullscreen) {
        // @ts-ignore Safari/iOS
        await (el as any).webkitRequestFullscreen();
      }
    } catch (err) {
      // Non-blocking: ignore errors
      console.warn("Fullscreen request failed", err);
    }
  };

  const exitFullscreen = async () => {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        // @ts-ignore Safari/iOS
        await (document as any).webkitExitFullscreen();
      }
    } catch (err) {
      console.warn("Exit fullscreen failed", err);
    }
  };

  const toggleFullscreen = async () => {
    const now = Date.now();
    // Debounce rapid toggles
    if (now - lastFsToggleRef.current < 600) return;
    lastFsToggleRef.current = now;
    if (!isFullscreen()) {
      await enterFullscreen();
    } else {
      await exitFullscreen();
    }
  };

  const handleTouchEndFullscreen = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    const now = Date.now();
    const TAP_WINDOW_MS = 300;
    const MOVE_THRESHOLD_PX = 20;

    if (now - lastTapTimeRef.current < TAP_WINDOW_MS && lastTapPosRef.current) {
      const dx = Math.abs(touch.clientX - lastTapPosRef.current.x);
      const dy = Math.abs(touch.clientY - lastTapPosRef.current.y);
      if (dx < MOVE_THRESHOLD_PX && dy < MOVE_THRESHOLD_PX) {
        // Double-tap detected: toggle fullscreen
        toggleFullscreen();
        lastTapTimeRef.current = 0;
        lastTapPosRef.current = null;
        return;
      }
    }

    // First tap: store time and position
    lastTapTimeRef.current = now;
    lastTapPosRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadFile(getResumeUrl(), "Praveen-G-Resume.pdf");
    } catch (e) {
      console.error("Resume download failed:", e);
    } finally {
      setDownloading(false);
    }
  };

  const HOVER_DURATION_MS = 2500;
  const INITIAL_COOLDOWN_MS = 4000;
  const tickHover = (ts: number) => {
    if (hoverStart.current == null) hoverStart.current = ts;
    const elapsed = ts - hoverStart.current;
    const p = Math.min(1, elapsed / HOVER_DURATION_MS);
    setHoverProgress(p);
    if (p >= 1) {
      // reached threshold: ask for explicit confirmation instead of auto-download
      cancelHoverLoop();
      setHoverUsed(true);
      handleDownload();
      return;
    }
    hoverRaf.current = window.requestAnimationFrame(tickHover);
  };

  const startHoverLoop = () => {
  if (downloading || hoverUsed || !canHover) return;
    if (hoverRaf.current) cancelHoverLoop();
    hoverStart.current = null;
    setHoverProgress(0);
    hoverRaf.current = window.requestAnimationFrame(tickHover);
  };

  const cancelHoverLoop = () => {
    if (hoverRaf.current) {
      window.cancelAnimationFrame(hoverRaf.current);
      hoverRaf.current = null;
    }
    hoverStart.current = null;
  };

  // Initial cooldown + cleanup on unmount
  useEffect(() => {
    const id = window.setTimeout(() => setCanHover(true), INITIAL_COOLDOWN_MS);
    return () => {
      window.clearTimeout(id);
      if (hoverRaf.current) cancelHoverLoop();
    };
  }, []);

  const renderLetters = (text: string) => (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="letter-reveal"
          style={{ animationDelay: `${i * 0.08}s`   }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </>
  );

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      // Prevent double-tap zoom and make taps feel responsive
      style={{ touchAction: "manipulation" }}
      onTouchEnd={handleTouchEndFullscreen}
      onDoubleClick={() => toggleFullscreen()}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/50 backdrop-blur rounded-full border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Software Developer</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-tight">
              Hi, I'm <span className="gradient-text text-shadow-glow  ">{renderLetters("Praveen G")}</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-2xl text-muted-foreground font-light">
              Software developer crafting fast, reliable web apps with clean code and delightful UX. 
            </p>
            
            <div
              className="flex gap-4 justify-center md:justify-start pt-4"
            >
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
            {/* Hover progress bar + helper text below the buttons */}
            <div
              className="mt-4 space-y-2"
            >
              <div className="relative w-full max-w-md mx-auto md:mx-0 h-2 rounded-full overflow-hidden border border-primary/20 bg-muted/40">
                <div
                  className="absolute left-0 top-0 h-full rounded-full"
                  style={{
                    width: `${hoverProgress * 100}%`,
                    background: 'linear-gradient(90deg, #ff7ab6, #a78bfa)',
                    minWidth: percent > 0 ? '3px' : undefined,
                    zIndex: 1,
                  }}
                />
                {percent > 0 && (
                  <span
                    className="pointer-events-none absolute -top-5 z-10 text-[10px] leading-none font-medium text-foreground select-none"
                    style={{
                      left: `${Math.min(percent, 98)}%`,
                      marginLeft: "6px",
                      whiteSpace: "nowrap",
                    }}
                    aria-hidden
                  >
                    {percent}%
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground text-center md:text-left">
                Hover the image to download resume
              </p>
            </div>
          </div>

          {/* 3D Avatar */}
          <div className="relative animate-slide-up aos-item" style={{ animationDelay: "0.2s" }}>
            <div
              className="relative mx-auto w-full max-w-lg"
              onMouseEnter={startHoverLoop}
              onMouseLeave={() => { cancelHoverLoop(); setHoverProgress(0); }}
              onPointerDown={(e) => {
                if (e.pointerType === "touch" || e.pointerType === "pen") startHoverLoop();
              }}
              onPointerUp={(e) => {
                if (e.pointerType === "touch" || e.pointerType === "pen") { cancelHoverLoop(); setHoverProgress(0); }
              }}
              onPointerCancel={(e) => {
                if (e.pointerType === "touch" || e.pointerType === "pen") { cancelHoverLoop(); setHoverProgress(0); }
              }}
            >
              {/* Glow effect behind avatar */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-hero opacity-30 blur-3xl rounded-full" />
              
              {/* Avatar image */}
              <img
                src={heroAvatar}
                alt="Praveen G - Software Developer"
                className="relative z-10 w-full h-auto animate-float drop-shadow-2xl"
              />
              
              {/* Floating elements */}
              <div className="pointer-events-none absolute top-10 right-0 w-16 h-16 bg-primary/30 rounded-full blur-xl animate-float" style={{ animationDelay: "0.5s" }} />
              <div className="pointer-events-none absolute bottom-20 left-0 w-20 h-20 bg-secondary/30 rounded-full blur-xl animate-float" style={{ animationDelay: "1.5s" }} />

              {/* Progress UI moved below the buttons */}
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
