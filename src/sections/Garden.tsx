import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Shuffle } from "lucide-react";
import { Flower } from "@/components/garden/Flower";
import { SectionShell } from "@/components/SectionShell";
import { useExploration } from "@/context/ExplorationContext";
import { gardenPhrases } from "@/data/garden";
import { createShuffleBag } from "@/utils/random";

export default function Garden() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [bloomed, setBloomed] = useState<ReadonlySet<number>>(new Set());
  const nextRandom = useRef(createShuffleBag(gardenPhrases.map((_, index) => index)));
  const { markExplored } = useExploration();

  const openFlower = (index: number) => {
    setOpenIndex(index);
    setBloomed((current) => new Set(current).add(index));
    markExplored("jardin");
  };

  const toggleFlower = (index: number) => {
    if (openIndex === index) setOpenIndex(null);
    else openFlower(index);
  };

  const phrase = openIndex === null ? null : gardenPhrases[openIndex];

  return (
    <SectionShell
      id="jardin"
      eyebrow="flores que se abren al tocarlas"
      title="El jardín de las palabras bonitas"
      intro="Cada flor guarda una frase. Ninguna se abre con prisa: toca una y espera a que despliegue los pétalos."
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="flower-glow">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 rounded-[50%] opacity-80"
          style={{ background: "radial-gradient(ellipse at 50% 100%, rgb(112 69 166 / 0.4), transparent 70%)" }}
        />
        <ul className="relative mx-auto grid max-w-5xl grid-cols-4 gap-x-1 gap-y-2 sm:grid-cols-6 sm:gap-x-3 lg:grid-cols-8">
          {gardenPhrases.map((entry, index) => (
            <li key={entry.id} style={{ marginTop: `${((index * 7) % 4) * 0.7}rem` }}>
              <Flower
                index={index}
                total={gardenPhrases.length}
                open={openIndex === index}
                onToggle={() => toggleFlower(index)}
              />
            </li>
          ))}
        </ul>

        <div className="sticky bottom-4 z-10 mx-auto mt-8 max-w-2xl" aria-live="polite">
          <AnimatePresence mode="wait">
            {phrase ? (
              <motion.figure
                key={phrase.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.45 }}
                className="glass rounded-2xl px-6 py-5 text-center"
              >
                <blockquote className="font-serif text-[1.35rem] italic leading-snug text-balance text-starlight md:text-2xl">
                  {phrase.text}
                </blockquote>
              </motion.figure>
            ) : (
              <motion.p
                key="pista"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass rounded-2xl px-6 py-4 text-center font-serif text-lg text-starlight/80"
              >
                Elige una flor. Hay {gardenPhrases.length} y ninguna repite lo que dice.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => openFlower(nextRandom.current())}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lavender/35 px-6 text-sm text-starlight hover:bg-lavender/10"
        >
          <Shuffle aria-hidden="true" className="size-4 text-lavender" />
          Abrir una flor al azar
        </button>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-lavender/80">
          Flores abiertas · {bloomed.size} de {gardenPhrases.length}
        </p>
      </div>
    </SectionShell>
  );
}
