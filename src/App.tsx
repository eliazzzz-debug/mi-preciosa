import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Navigation } from "@/components/Navigation";
import { NebulaLayer } from "@/components/NebulaLayer";
import { StarField, type StarFieldMode } from "@/components/StarField";
import { RECIPIENT, type SectionId } from "@/config/sections";
import { ExplorationProvider } from "@/context/ExplorationContext";
import { useScrollLock } from "@/hooks/useDialogBehavior";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useAmbientMusic } from "@/hooks/useAmbientMusic";
import { IntroScreen } from "@/sections/IntroScreen";
import { SecretRoom } from "@/sections/SecretRoom";
import { Welcome } from "@/sections/Welcome";
import { scrollToSection } from "@/utils/scroll";

const Library = lazy(() => import("@/sections/Library"));
const Constellation = lazy(() => import("@/sections/Constellation"));
const Garden = lazy(() => import("@/sections/Garden"));
const Observatory = lazy(() => import("@/sections/Observatory"));
const NightBook = lazy(() => import("@/sections/NightBook"));
const SecretDoor = lazy(() => import("@/sections/SecretDoor"));

type Stage = "intro" | "warping" | "main";

const WARP_DURATION_MS = 2300;

function LazySection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <ErrorBoundary label={label}>
      <Suspense fallback={<div className="min-h-dvh" aria-hidden="true" />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

function resolveStarMode(stage: Stage, secretOpen: boolean): StarFieldMode {
  if (secretOpen) return "recede";
  return stage === "warping" ? "warp" : "drift";
}

export default function App() {
  const [stage, setStage] = useState<Stage>("intro");
  const [secretOpen, setSecretOpen] = useState(false);
  const warpTimer = useRef<number | null>(null);
  const music = useAmbientMusic();
  const activeSection = useActiveSection(stage === "main");

  useScrollLock(stage !== "main");

  useEffect(
    () => () => {
      if (warpTimer.current !== null) window.clearTimeout(warpTimer.current);
    },
    [],
  );

  const enterUniverse = useCallback(() => {
    setStage("warping");
    warpTimer.current = window.setTimeout(() => {
      window.scrollTo(0, 0);
      setStage("main");
    }, WARP_DURATION_MS);
  }, []);

  const closeSecretRoom = useCallback(() => setSecretOpen(false), []);
  const openSecretRoom = useCallback(() => setSecretOpen(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <ExplorationProvider>
        <StarField mode={resolveStarMode(stage, secretOpen)} />
        <NebulaLayer />

        {stage === "main" && (
          <div className="relative z-10">
            <a
              href="#inicio"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-deep focus:px-4 focus:py-2"
            >
              Saltar al contenido
            </a>
            <Navigation activeSection={activeSection} music={music} onNavigate={scrollToSection} />
            <main>
              <Welcome onNavigate={scrollToSection} />
              <LazySection label="Biblioteca">
                <Library />
              </LazySection>
              <LazySection label="Constelación">
                <Constellation />
              </LazySection>
              <LazySection label="Jardín">
                <Garden />
              </LazySection>
              <LazySection label="Observatorio">
                <Observatory />
              </LazySection>
              <LazySection label="Libro de las noches">
                <NightBook />
              </LazySection>
              <LazySection label="Habitación secreta">
                <SecretDoor
                  onEnter={openSecretRoom}
                  onNavigate={(id: SectionId) => scrollToSection(id)}
                />
              </LazySection>
            </main>
            <footer className="px-6 pb-14 text-center">
              <p className="hand-text text-3xl text-lavender">con cariño, para {RECIPIENT}</p>
              <button
                type="button"
                onClick={() => scrollToSection("inicio")}
                className="mt-3 min-h-11 rounded-full px-5 text-sm text-starlight/60 hover:text-starlight"
              >
                Volver al principio
              </button>
            </footer>
          </div>
        )}

        <AnimatePresence>
          {stage !== "main" && <IntroScreen key="intro" leaving={stage === "warping"} onEnter={enterUniverse} />}
        </AnimatePresence>

        <AnimatePresence>{secretOpen && <SecretRoom key="secret" onClose={closeSecretRoom} />}</AnimatePresence>
      </ExplorationProvider>
    </MotionConfig>
  );
}
