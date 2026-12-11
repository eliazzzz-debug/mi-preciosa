import type { Variants } from "motion/react";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export const staggerChildren: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export interface ThoughtVariant {
  initial: Record<string, number | string>;
  animate: Record<string, number | string>;
  exit: Record<string, number | string>;
}

/** Variaciones sutiles para que cada pensamiento aparezca de forma distinta. */
export const thoughtVariants: readonly ThoughtVariant[] = [
  {
    initial: { opacity: 0, y: 28, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: { opacity: 0, y: -16, filter: "blur(6px)" },
  },
  {
    initial: { opacity: 0, scale: 0.88, rotate: -2 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    exit: { opacity: 0, scale: 1.05 },
  },
  {
    initial: { opacity: 0, x: -36, skewX: 4 },
    animate: { opacity: 1, x: 0, skewX: 0 },
    exit: { opacity: 0, x: 36 },
  },
  {
    initial: { opacity: 0, y: -26, rotateX: 40 },
    animate: { opacity: 1, y: 0, rotateX: 0 },
    exit: { opacity: 0, y: 20 },
  },
  {
    initial: { opacity: 0, scale: 1.12, filter: "blur(12px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { opacity: 0, scale: 0.94, filter: "blur(8px)" },
  },
];
