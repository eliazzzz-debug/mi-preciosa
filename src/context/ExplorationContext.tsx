import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  EXPLORABLE_SECTIONS,
  STORAGE_KEY,
  type ExplorableSectionId,
} from "@/config/sections";
import { readStoredList, writeStoredList } from "@/utils/storage";

interface ExplorationValue {
  explored: ReadonlySet<ExplorableSectionId>;
  total: number;
  unlocked: boolean;
  markExplored: (id: ExplorableSectionId) => void;
}

const ExplorationContext = createContext<ExplorationValue | null>(null);

function loadInitialProgress(): Set<ExplorableSectionId> {
  const stored = readStoredList(STORAGE_KEY);
  return new Set(EXPLORABLE_SECTIONS.filter((id) => stored.includes(id)));
}

export function ExplorationProvider({ children }: { children: ReactNode }) {
  const [explored, setExplored] = useState<Set<ExplorableSectionId>>(loadInitialProgress);

  const markExplored = useCallback((id: ExplorableSectionId) => {
    setExplored((current) => {
      if (current.has(id)) return current;
      const next = new Set(current).add(id);
      writeStoredList(STORAGE_KEY, [...next]);
      return next;
    });
  }, []);

  const value = useMemo<ExplorationValue>(
    () => ({
      explored,
      total: EXPLORABLE_SECTIONS.length,
      unlocked: explored.size >= EXPLORABLE_SECTIONS.length,
      markExplored,
    }),
    [explored, markExplored],
  );

  return <ExplorationContext.Provider value={value}>{children}</ExplorationContext.Provider>;
}

export function useExploration(): ExplorationValue {
  const context = useContext(ExplorationContext);
  if (!context) throw new Error("useExploration debe usarse dentro de ExplorationProvider");
  return context;
}
