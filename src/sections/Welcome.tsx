import { motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { EXPLORABLE_SECTIONS, RECIPIENT, SECTIONS, SITE_TITLE, type SectionId } from "@/config/sections";
import { useExploration } from "@/context/ExplorationContext";
import { staggerChildren, fadeUp } from "@/animations/variants";
import { cn } from "@/utils/cn";

interface WelcomeProps {
  onNavigate: (id: SectionId) => void;
}

export function Welcome({ onNavigate }: WelcomeProps) {
  const { explored, total } = useExploration();
  const stops = SECTIONS.filter((section) =>
    (EXPLORABLE_SECTIONS as readonly SectionId[]).includes(section.id),
  );

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative flex min-h-dvh flex-col items-center justify-center px-5 pb-16 pt-24 text-center"
    >
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-3xl flex-col items-center"
      >
        <motion.p variants={fadeUp} className="hand-text text-3xl text-blush md:text-4xl">
          para {RECIPIENT}
        </motion.p>
        <motion.h1
          id="inicio-titulo"
          variants={fadeUp}
          className="text-glow mt-2 font-serif text-[clamp(2.6rem,9vw,5.8rem)] italic leading-[1.05] text-balance text-starlight"
        >
          {SITE_TITLE}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-pretty text-starlight/80 md:text-xl"
        >
          Este lugar no tiene mapa, solo rincones: una biblioteca con cuatro libros, una constelación que
          aparece si la miras con paciencia, un jardín de frases, un observatorio de pensamientos y un libro
          para cada tipo de noche. Pasea sin orden. Si te quedas el tiempo suficiente, se abrirá una puerta.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 w-full max-w-2xl">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-lavender/80">
            Tu recorrido · {explored.size} de {total}
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
            {stops.map((stop) => {
              const visited = explored.has(stop.id as (typeof EXPLORABLE_SECTIONS)[number]);
              const Icon = visited ? Check : stop.icon;
              return (
                <li key={stop.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(stop.id)}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                      visited
                        ? "border-lavender/60 bg-lavender/15 text-starlight"
                        : "border-lavender/25 text-starlight/80 hover:bg-lavender/10",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-4 text-lavender" />
                    {stop.shortLabel}
                    {visited && <span className="sr-only"> (visitado)</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => onNavigate("biblioteca")}
        aria-label="Bajar a la biblioteca"
        className="absolute bottom-6 inline-flex size-12 animate-float items-center justify-center rounded-full border border-lavender/30 text-lavender"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <ChevronDown aria-hidden="true" className="size-6" />
      </motion.button>
    </section>
  );
}
