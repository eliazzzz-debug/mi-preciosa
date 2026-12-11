import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { RotateCcw, SkipForward } from "lucide-react";
import { ChiikawaSky } from "@/components/constellation/ChiikawaSky";
import { RevealText } from "@/components/RevealText";
import { SectionShell } from "@/components/SectionShell";
import { useExploration } from "@/context/ExplorationContext";
import {
  chiikawaStars,
  constellationCredit,
  constellationFinalMessage,
} from "@/data/constellation";
import { hasReached, useConstellationSequence, type ConstellationPhase } from "@/hooks/useConstellationSequence";

const SELECTABLE_COUNT = chiikawaStars.filter((star) => star.message !== undefined).length;

const PHASE_CAPTION: Record<ConstellationPhase, string> = {
  idle: "El cielo espera.",
  sky: "Cae la noche…",
  scatter: "Aparecen algunas estrellas, sueltas, sin dibujo todavía.",
  gather: "Empiezan a encenderse y buscan su lugar.",
  connect: "Una línea de luz las va uniendo.",
  complete: "Casi. Ya se le adivina la sonrisa.",
  message: "",
};

export default function Constellation() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.4 });
  const { phase, start, replay, skip } = useConstellationSequence(Boolean(reduceMotion));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [discovered, setDiscovered] = useState<ReadonlySet<string>>(new Set());
  const { markExplored } = useExploration();

  useEffect(() => {
    if (inView) start();
  }, [inView, start]);

  useEffect(() => {
    if (phase === "message" || discovered.size > 0) markExplored("constelacion");
  }, [phase, discovered, markExplored]);

  const selectStar = (id: string) => {
    setSelectedId(id);
    setDiscovered((current) => new Set(current).add(id));
  };

  const selected = chiikawaStars.find((star) => star.id === selectedId);
  const finished = phase === "message";
  const running = phase !== "idle" && !finished;

  return (
    <SectionShell
      id="constelacion"
      eyebrow="una forma hecha de luz"
      title="La constelación"
      intro="Mira el cielo con un poco de paciencia: algunas estrellas se juntan para dibujar a alguien muy dulce."
    >
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
        <div ref={stageRef} className="mx-auto w-full max-w-[34rem]">
          <ChiikawaSky
            phase={phase}
            selectedId={selectedId}
            discoveredIds={discovered}
            onSelect={selectStar}
          />
        </div>

        <div className="mx-auto flex w-full max-w-xl flex-col gap-5 text-center lg:text-left">
          <p role="status" className="min-h-6 font-serif text-lg italic text-starlight/70">
            {PHASE_CAPTION[phase]}
          </p>

          <AnimatePresence>
            {finished && (
              <motion.blockquote key="mensaje" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <RevealText
                  text={`«${constellationFinalMessage}»`}
                  wordDelay={0.11}
                  className="text-glow font-serif text-[1.7rem] italic leading-snug text-balance text-starlight md:text-4xl"
                />
              </motion.blockquote>
            )}
          </AnimatePresence>

          {hasReached(phase, "connect") && (
            <div className="glass min-h-36 rounded-2xl p-5" aria-live="polite">
              <AnimatePresence mode="wait">
                {selected ? (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="hand-text text-2xl text-lavender">{selected.title}</p>
                    <p className="mt-1 font-serif text-xl leading-relaxed text-starlight">{selected.message}</p>
                  </motion.div>
                ) : (
                  <motion.p
                    key="pista"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-serif text-lg text-starlight/75"
                  >
                    Toca cualquiera de las estrellas más brillantes: cada una guarda una frase pequeña.
                  </motion.p>
                )}
              </AnimatePresence>
              <p className="mt-3 font-sans text-xs uppercase tracking-[0.2em] text-lavender/80">
                Estrellas descubiertas · {discovered.size} de {SELECTABLE_COUNT}
              </p>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {running && (
              <button
                type="button"
                onClick={skip}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lavender/30 px-5 text-sm text-starlight/85 hover:bg-lavender/10"
              >
                <SkipForward aria-hidden="true" className="size-4" />
                Ver la constelación completa
              </button>
            )}
            {finished && (
              <button
                type="button"
                onClick={() => {
                  setSelectedId(null);
                  replay();
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lavender/30 px-5 text-sm text-starlight/85 hover:bg-lavender/10"
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                Ver cómo aparece otra vez
              </button>
            )}
          </div>

          <p className="text-xs leading-relaxed text-starlight/55">{constellationCredit}</p>
        </div>
      </div>
    </SectionShell>
  );
}
