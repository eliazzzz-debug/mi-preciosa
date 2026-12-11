import type { ReactNode } from "react";
import { motion } from "motion/react";
import type { SectionId } from "@/config/sections";
import { fadeUp } from "@/animations/variants";
import { cn } from "@/utils/cn";

interface SectionShellProps {
  id: SectionId;
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
  children: ReactNode;
}

export function SectionShell({ id, eyebrow, title, intro, className, children }: SectionShellProps) {
  const titleId = `${id}-titulo`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("relative px-4 py-20 sm:px-8 md:py-28", className)}
    >
      <div className="mx-auto max-w-6xl">
        <motion.header
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
        >
          <p className="hand-text text-2xl text-lavender md:text-3xl">{eyebrow}</p>
          <h2
            id={titleId}
            className="text-glow mt-1 font-serif text-4xl italic leading-tight text-balance text-starlight md:text-6xl"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-4 font-serif text-lg leading-relaxed text-pretty text-starlight/75 md:text-xl">
              {intro}
            </p>
          )}
        </motion.header>
        {children}
      </div>
    </section>
  );
}
