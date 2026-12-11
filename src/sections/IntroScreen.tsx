import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { RevealText } from "@/components/RevealText";
import { RECIPIENT } from "@/config/sections";

interface IntroScreenProps {
  leaving: boolean;
  onEnter: () => void;
}

const INTRO_QUOTE =
  "«En algún rincón del infinito existe un universo que no necesita millones de estrellas para ser hermoso. Le basta una sola razón para brillar».";

export function IntroScreen({ leaving, onEnter }: IntroScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-y-auto"
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      role="region"
      aria-label="Introducción"
    >
      <motion.div
        className="mx-auto flex min-h-dvh max-w-4xl flex-col items-center justify-center px-6 py-12 text-center"
        animate={leaving ? { opacity: 0, scale: 1.12, filter: "blur(10px)" } : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.3, ease: "easeIn" }}
      >
        <RevealText
          text={INTRO_QUOTE}
          wordDelay={0.07}
          startDelay={0.6}
          className="text-glow font-serif text-[clamp(1.35rem,3.6vw+0.5vh,2.9rem)] italic leading-[1.4] text-balance text-starlight"
        />

        <motion.p
          className="hand-text mt-8 text-[clamp(1.6rem,3vw,2.6rem)] text-blush"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 1.2 }}
        >
          Bienvenida a tu universo, {RECIPIENT}.
        </motion.p>

        <motion.button
          type="button"
          onClick={onEnter}
          disabled={leaving}
          className="group mt-10 inline-flex min-h-14 items-center gap-3 rounded-full border border-lavender/50 bg-deep/60 px-7 py-3 font-sans text-sm font-medium tracking-wide text-starlight shadow-[0_0_40px_-8px_rgb(197_167_255/0.6)] backdrop-blur transition-colors hover:bg-amethyst/50 focus-visible:bg-amethyst/50 disabled:cursor-wait sm:text-base"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.6, duration: 1 }}
          whileTap={{ scale: 0.97 }}
        >
          <Sparkles aria-hidden="true" className="size-5 text-lavender transition-transform group-hover:rotate-12" />
          Descubrir este pequeño infinito
        </motion.button>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #F5F0FF 0%, rgb(197 167 255 / 0.85) 35%, rgb(112 69 166 / 0.6) 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? [0, 0, 0.95] : 0 }}
        transition={{ duration: 2, times: [0, 0.45, 1], ease: "easeIn" }}
      />
    </motion.div>
  );
}
