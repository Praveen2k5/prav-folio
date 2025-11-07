import React, { PropsWithChildren, useEffect, useMemo, useRef, useState } from "react";

type Variant = "fade-up" | "slide-left" | "slide-right" | "zoom-in" | "tilt-in";
const pool: Variant[] = ["fade-up", "slide-left", "slide-right", "zoom-in", "tilt-in"];
let shuffled: Variant[] | null = null;
let idx = 0;
function nextVariant(): Variant {
  if (!shuffled) {
    shuffled = [...pool].sort(() => Math.random() - 0.5);
  }
  const v = shuffled[idx % shuffled.length];
  idx += 1;
  return v;
}

export default function AOSSection({ children, variant, threshold = 0.15 }: PropsWithChildren<{ variant?: Variant; threshold?: number }>) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const chosen = useMemo(() => variant ?? nextVariant(), [variant]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf: number | null = null;
    const max = 12;
    const onScroll = () => {
      if (!inView) return;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const delta = (center - window.innerHeight / 2) / (window.innerHeight / 2);
        const y = Math.max(-1, Math.min(1, delta)) * max;
        el.style.setProperty("--aos-parallax-y", `${y}px`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [inView]);

  return (
    <div ref={ref} className={`aos-init aos-variant-${chosen} ${inView ? "aos-in" : ""}`}>
      {children}
    </div>
  );
}
