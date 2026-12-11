import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { ObservatoryScene } from "@/components/observatory/ObservatoryScene";
import { SectionShell } from "@/components/SectionShell";
import { thoughtVariants } from "@/animations/variants";
import { useExploration } from "@/context/ExplorationContext";
import { observatoryThoughts } from "@/data/observatory";
import { createShuffleBag } from "@/utils/random";

const TELESCOPE_ANGLES: readonly number[] = [-52, -38, -26, -16, -62];

interface Gift {
  id: number;
  text: string;
  variantIndex: number;
}

export default function Observatory() {
  const nextThought = useRef(createShuffleBag(observatoryThoughts));
  const [gift, setGift] = useState<Gift | null>(null);
  const [count, setCount] = useState(0);
  const { markExplored } = useExploration();

  const giftThought = () => {
    const id = count + 1;
    const previousVariant = gift?.variantIndex ?? -1;
    let variantIndex = Math.floor(Math.random() * thoughtVariants.length);
    if (variantIndex === previousVariant) variantIndex = (variantIndex + 1) % thoughtVariants.length;

    setGift({ id, text: nextThought.current(), variantIndex });
    setCount(id);
    markExplored("observatorio");
  };

  const variant = gift ? thoughtVariants[gift.variantIndex] : null;
  const telescopeAngle = TELESCOPE_ANGLES[count % TELESCOPE_ANGLES.length];

  return (
    <SectionShell
      id="observatorio"
      eyebrow="desde la ventana, con el telescopio"
      title="El observatorio de los pensamientos"
      intro="Hay más de treinta pensamientos guardados entre estas estrellas. Pídele uno al cielo."
    >
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
        <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-lavender/20 shadow-[0_30px_80px_-40px_rgb(112_69_166/0.8)]">
          <ObservatoryScene telescopeAngle={telescopeAngle} pulseKey={count} />
        </div>

        <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 text-center">
          <div
            className="glass flex min-h-48 w-full items-center justify-center rounded-3xl px-6 py-8"
            style={{ perspective: 800 }}
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {gift && variant ? (
                <motion.p
                  key={gift.id}
                  initial={variant.initial}
                  animate={variant.animate}
                  exit={variant.exit}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="font-serif text-[1.5rem] italic leading-snug text-balance text-starlight md:text-[1.75rem]"
                >
                  {gift.text}
                </motion.p>
              ) : (
                <motion.p
                  key="espera"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-serif text-lg text-starlight/70"
                >
                  El telescopio ya está apuntando. Solo falta que pidas algo.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={giftThought}
            className="inline-flex min-h-14 items-center gap-3 rounded-full border border-lavender/60 bg-amethyst/40 px-8 text-base font-medium text-starlight shadow-[0_0_40px_-10px_rgb(197_167_255/0.7)] transition-colors hover:bg-amethyst/60"
          >
            <Sparkles aria-hidden="true" className="size-5 text-lavender" />
            Regálame un pensamiento
          </button>

          <p className="font-sans text-xs uppercase tracking-[0.2em] text-lavender/80">
            Pensamientos recibidos · {count}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
