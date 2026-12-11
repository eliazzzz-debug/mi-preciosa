import { useCallback, useEffect, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, List } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { LiteraryPiece } from "@/types/content";
import { cn } from "@/utils/cn";
import { PieceText } from "./PieceText";

interface BookReaderProps {
  heading: string;
  pieces: readonly LiteraryPiece[];
  variant: "dialog" | "inline";
  toolbarExtra?: ReactNode;
  onPageChange?: (index: number) => void;
}

const SWIPE_DISTANCE = 70;

export function BookReader({ heading, pieces, variant, toolbarExtra, onPageChange }: BookReaderProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [indexOpen, setIndexOpen] = useState(false);
  const isSpread = useMediaQuery("(min-width: 900px)");
  const isTouch = useMediaQuery("(pointer: coarse)");
  const total = pieces.length;
  const piece = pieces[index];

  const goTo = useCallback(
    (target: number) => {
      if (target < 0 || target >= total || target === index) return;
      setDirection(target > index ? 1 : -1);
      setIndex(target);
      setIndexOpen(false);
      onPageChange?.(target);
    },
    [index, total, onPageChange],
  );

  const handleKey = useCallback(
    (key: string) => {
      if (key === "ArrowRight") goTo(index + 1);
      else if (key === "ArrowLeft") goTo(index - 1);
    },
    [goTo, index],
  );

  useEffect(() => {
    if (variant !== "dialog") return;
    const listener = (event: KeyboardEvent) => handleKey(event.key);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [variant, handleKey]);

  const handleDragEnd = (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE) goTo(index + 1);
    else if (info.offset.x > SWIPE_DISTANCE) goTo(index - 1);
  };

  const isDialog = variant === "dialog";

  return (
    <div
      className={cn("flex min-h-0 flex-col", isDialog && "h-full")}
      onKeyDown={isDialog ? undefined : (event: ReactKeyboardEvent) => handleKey(event.key)}
    >
      <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5">
        <p className="truncate font-sans text-[0.7rem] font-medium uppercase tracking-[0.22em] text-lavender/80">
          {heading}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setIndexOpen((open) => !open)}
            aria-expanded={indexOpen}
            aria-label="Índice del libro"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-starlight/80 hover:bg-lavender/10"
          >
            <List aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Índice</span>
          </button>
          {toolbarExtra}
        </div>
      </div>

      <div className="h-0.5 bg-lavender/10">
        <motion.div
          className="h-full bg-lavender/70"
          animate={{ width: `${((index + 1) / total) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className={cn("relative", isDialog ? "min-h-0 flex-1" : "min-h-[26rem]")}>
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.article
            key={piece.id}
            custom={direction}
            variants={{
              enter: (dir: number) => ({
                opacity: 0,
                x: dir * 36,
                rotateY: isSpread ? dir * -14 : 0,
              }),
              center: { opacity: 1, x: 0, rotateY: 0 },
              exit: (dir: number) => ({
                opacity: 0,
                x: dir * -36,
                rotateY: isSpread ? dir * 14 : 0,
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: "easeOut" }}
            drag={isTouch ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            style={{ transformPerspective: 1600 }}
            aria-labelledby={`pieza-${piece.id}`}
            className={cn(
              "paper relative grid grid-cols-1 min-[900px]:grid-cols-2",
              isDialog ? "h-full overflow-y-auto thin-scrollbar" : "min-h-[26rem]",
            )}
          >
            <header className="flex flex-col items-center justify-center gap-3 px-6 pb-2 pt-8 text-center min-[900px]:bg-gradient-to-l min-[900px]:from-deep/10 min-[900px]:to-transparent min-[900px]:px-14 min-[900px]:py-14">
              <p className="hand-text text-2xl text-amethyst">
                {index + 1} de {total}
              </p>
              <h3
                id={`pieza-${piece.id}`}
                className="font-serif text-[2rem] italic leading-tight text-balance text-deep min-[900px]:text-[2.6rem]"
              >
                {piece.title}
              </h3>
              <span aria-hidden="true" className="text-amethyst/70">
                ✦
              </span>
            </header>
            <div className="relative flex flex-col justify-center px-6 pb-10 pt-4 min-[900px]:bg-gradient-to-r min-[900px]:from-deep/10 min-[900px]:to-transparent min-[900px]:px-14 min-[900px]:py-14">
              <PieceText piece={piece} />
            </div>
          </motion.article>
        </AnimatePresence>

        <AnimatePresence>
          {indexOpen && (
            <motion.nav
              aria-label="Índice del libro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="thin-scrollbar absolute inset-0 z-20 overflow-y-auto bg-void/95 p-4 backdrop-blur"
            >
              <ol className="mx-auto max-w-xl space-y-1">
                {pieces.map((entry, entryIndex) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => goTo(entryIndex)}
                      aria-current={entryIndex === index ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left font-serif text-lg text-starlight/80 hover:bg-lavender/10",
                        entryIndex === index && "bg-lavender/15 text-starlight",
                      )}
                    >
                      <span className="w-6 shrink-0 font-sans text-xs text-lavender">{entryIndex + 1}</span>
                      {entry.title}
                    </button>
                  </li>
                ))}
              </ol>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-5">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Texto anterior"
          className="inline-flex min-h-12 min-w-12 items-center justify-center gap-1 rounded-full border border-lavender/30 px-4 text-sm text-starlight transition-colors hover:bg-lavender/10 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
          <span className="hidden sm:inline">Anterior</span>
        </button>
        <p className="font-sans text-xs tracking-[0.2em] text-lavender" aria-hidden="true">
          {index + 1} / {total}
        </p>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === total - 1}
          aria-label="Texto siguiente"
          className="inline-flex min-h-12 min-w-12 items-center justify-center gap-1 rounded-full border border-lavender/30 px-4 text-sm text-starlight transition-colors hover:bg-lavender/10 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      <p role="status" className="sr-only">
        Texto {index + 1} de {total}: {piece.title}
      </p>
    </div>
  );
}
