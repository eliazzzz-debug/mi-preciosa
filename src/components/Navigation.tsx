import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Sparkles, X } from "lucide-react";
import { SECTIONS, SITE_TITLE, type SectionId } from "@/config/sections";
import { useExploration } from "@/context/ExplorationContext";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";
import type { AmbientMusicControls } from "@/hooks/useAmbientMusic";
import { cn } from "@/utils/cn";
import { MusicToggle } from "./MusicToggle";

interface NavigationProps {
  activeSection: SectionId;
  music: AmbientMusicControls;
  onNavigate: (id: SectionId) => void;
}

export function Navigation({ activeSection, music, onNavigate }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { explored, total } = useExploration();
  const menuRef = useDialogBehavior(menuOpen, () => setMenuOpen(false));

  const navigate = (id: SectionId) => {
    setMenuOpen(false);
    window.setTimeout(() => onNavigate(id), menuOpen ? 120 : 0);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-lavender/10 bg-void/70 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 lg:h-16 lg:px-6">
        <button
          type="button"
          onClick={() => navigate("inicio")}
          className="flex min-h-11 items-center gap-2 text-left font-serif text-lg italic text-starlight"
          aria-label={`${SITE_TITLE}: volver al inicio`}
        >
          <Sparkles aria-hidden="true" className="size-5 shrink-0 text-lavender" />
          <span className="hidden xl:inline">{SITE_TITLE}</span>
        </button>

        <nav aria-label="Secciones" className="hidden items-center gap-0.5 lg:flex">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => navigate(section.id)}
              aria-current={activeSection === section.id ? "true" : undefined}
              className={cn(
                "relative min-h-11 rounded-full px-3 text-[0.82rem] font-medium tracking-wide text-starlight/70 transition-colors hover:text-starlight xl:px-4",
                activeSection === section.id && "text-starlight",
              )}
            >
              {section.shortLabel}
              {activeSection === section.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3 bottom-1.5 h-px bg-lavender"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MusicToggle music={music} />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir el menú de secciones"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="inline-flex size-11 items-center justify-center rounded-full border border-lavender/25 text-lavender lg:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de secciones"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-void/95 px-5 pb-8 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-xl focus:outline-none"
          >
            <div className="flex items-center justify-between">
              <p className="hand-text text-2xl text-lavender">Tu recorrido · {explored.size}/{total}</p>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar el menú"
                className="inline-flex size-11 items-center justify-center rounded-full border border-lavender/25 text-lavender"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <ul className="mt-6 flex flex-1 flex-col justify-center gap-1">
              {SECTIONS.map((section, index) => {
                const Icon = section.icon;
                return (
                  <motion.li
                    key={section.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.04 }}
                  >
                    <button
                      type="button"
                      onClick={() => navigate(section.id)}
                      aria-current={activeSection === section.id ? "true" : undefined}
                      className={cn(
                        "flex min-h-14 w-full items-center gap-4 rounded-2xl px-4 text-left font-serif text-2xl text-starlight/80",
                        activeSection === section.id && "bg-lavender/10 text-starlight",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5 shrink-0 text-lavender" />
                      {section.label}
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
