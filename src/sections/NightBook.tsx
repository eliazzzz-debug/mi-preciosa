import { useRef, useState, type KeyboardEvent } from "react";
import { BookReader } from "@/components/book/BookReader";
import { SectionShell } from "@/components/SectionShell";
import { useExploration } from "@/context/ExplorationContext";
import { nightBookChapters } from "@/data/nightBook";
import { cn } from "@/utils/cn";

export default function NightBook() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const { markExplored } = useExploration();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const chapter = nightBookChapters[chapterIndex];

  const selectChapter = (target: number, focus = false) => {
    setChapterIndex(target);
    if (target !== chapterIndex) markExplored("noches");
    if (focus) tabRefs.current[target]?.focus();
  };

  const handleTabKey = (event: KeyboardEvent) => {
    const count = nightBookChapters.length;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectChapter((chapterIndex + 1) % count, true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectChapter((chapterIndex - 1 + count) % count, true);
    }
  };

  return (
    <SectionShell
      id="noches"
      eyebrow="para cada tipo de noche"
      title="El libro de las noches"
      intro="Cuatro capítulos para abrir según cómo llegues hasta aquí. No hace falta leerlos en orden."
    >
      <div
        role="tablist"
        aria-label="Capítulos del libro de las noches"
        onKeyDown={handleTabKey}
        className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {nightBookChapters.map((entry, position) => {
          const selected = position === chapterIndex;
          return (
            <button
              key={entry.id}
              ref={(node) => {
                tabRefs.current[position] = node;
              }}
              id={`capitulo-${entry.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="panel-capitulo"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectChapter(position)}
              className={cn(
                "flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-3 text-left font-serif text-[1.05rem] leading-snug transition-colors",
                selected
                  ? "border-lavender/60 bg-lavender/15 text-starlight"
                  : "border-lavender/15 text-starlight/70 hover:bg-lavender/5",
              )}
            >
              <span className="hand-text shrink-0 text-2xl text-lavender">{position + 1}</span>
              {entry.title}
            </button>
          );
        })}
      </div>

      <div
        id="panel-capitulo"
        role="tabpanel"
        aria-labelledby={`capitulo-${chapter.id}`}
        className="glass mt-5 overflow-hidden rounded-2xl"
      >
        <BookReader
          key={chapter.id}
          heading={`Capítulo ${chapterIndex + 1} · ${chapter.title}`}
          pieces={chapter.pieces}
          variant="inline"
          onPageChange={() => markExplored("noches")}
        />
      </div>
    </SectionShell>
  );
}
