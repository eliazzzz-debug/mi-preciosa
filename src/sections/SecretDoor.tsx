import { motion } from "motion/react";
import { Check, DoorOpen, Lock } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { EXPLORABLE_SECTIONS, getSectionLabel, type SectionId } from "@/config/sections";
import { useExploration } from "@/context/ExplorationContext";
import { cn } from "@/utils/cn";

interface SecretDoorProps {
  onEnter: () => void;
  onNavigate: (id: SectionId) => void;
}

export default function SecretDoor({ onEnter, onNavigate }: SecretDoorProps) {
  const { explored, total, unlocked } = useExploration();

  return (
    <SectionShell
      id="habitacion"
      eyebrow="al final del pasillo"
      title="La habitación secreta"
      intro={
        unlocked
          ? "Ya has pasado por todos los rincones. La puerta está abierta."
          : "Hay una puerta que se abre cuando has paseado por cada rincón. Y si prefieres no esperar, también se deja empujar."
      }
      className="pb-32"
    >
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <div className="relative">
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-0 h-8 rounded-full bg-lavender/40 blur-2xl"
            animate={{ opacity: unlocked ? [0.5, 1, 0.5] : 0.25 }}
            transition={{ duration: 3.4, repeat: Infinity }}
          />
          <svg viewBox="0 0 140 200" className="relative h-60 w-auto md:h-72" role="img" aria-label="Una puerta pequeña con luz bajo el marco">
            <path d="M16 196V78a54 54 0 0 1 108 0v118z" fill="#150a2a" stroke="#C5A7FF" strokeOpacity={unlocked ? 0.9 : 0.4} strokeWidth="2" />
            <path d="M30 196V80a40 40 0 0 1 80 0v116z" fill="#21113D" stroke="#7045A6" strokeWidth="1.5" />
            <path d="M70 40v156" stroke="#7045A6" strokeWidth="1" strokeOpacity="0.7" />
            <circle cx="92" cy="128" r="4" fill={unlocked ? "#E8C9E8" : "#7045A6"} />
            <rect x="30" y="192" width="80" height="4" fill="#F5F0FF" opacity={unlocked ? 0.95 : 0.3} />
          </svg>
        </div>

        <ul className="mt-8 flex gap-3" aria-label={`Rincones visitados: ${explored.size} de ${total}`}>
          {EXPLORABLE_SECTIONS.map((id) => {
            const visited = explored.has(id);
            return (
              <li
                key={id}
                title={getSectionLabel(id)}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full border",
                  visited ? "border-lavender bg-lavender/20 text-starlight" : "border-lavender/25 text-lavender/40",
                )}
              >
                {visited ? <Check aria-hidden="true" className="size-4" /> : <Lock aria-hidden="true" className="size-3.5" />}
                <span className="sr-only">
                  {getSectionLabel(id)}: {visited ? "visitado" : "pendiente"}
                </span>
              </li>
            );
          })}
        </ul>

        {!unlocked && (
          <ul className="mt-5 flex flex-wrap justify-center gap-2 text-sm">
            {EXPLORABLE_SECTIONS.filter((id) => !explored.has(id)).map((id) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onNavigate(id)}
                  className="min-h-11 rounded-full px-3 text-starlight/70 underline decoration-lavender/40 underline-offset-4 hover:text-starlight"
                >
                  Falta: {getSectionLabel(id)}
                </button>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={onEnter}
          className={cn(
            "mt-8 inline-flex min-h-14 items-center gap-3 rounded-full border px-7 text-base font-medium transition-colors",
            unlocked
              ? "border-lavender/60 bg-amethyst/40 text-starlight shadow-[0_0_40px_-8px_rgb(197_167_255/0.7)] hover:bg-amethyst/60"
              : "border-lavender/30 text-starlight/85 hover:bg-lavender/10",
          )}
        >
          <DoorOpen aria-hidden="true" className="size-5 text-lavender" />
          {unlocked ? "Entrar en la habitación" : "Prefiero entrar ahora"}
        </button>
      </div>
    </SectionShell>
  );
}
