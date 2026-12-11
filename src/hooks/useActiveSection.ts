import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "@/config/sections";

const ACTIVATION_LINE = 0.4;

/** Usa scroll en lugar de IntersectionObserver porque las secciones perezosas se montan después. */
export function useActiveSection(enabled: boolean): SectionId {
  const [active, setActive] = useState<SectionId>("inicio");

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;

    const compute = () => {
      frame = 0;
      let current: SectionId = "inicio";
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * ACTIVATION_LINE) {
          current = section.id;
        }
      }
      setActive(current);
    };

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);

  return active;
}
