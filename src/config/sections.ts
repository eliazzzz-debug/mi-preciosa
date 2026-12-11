import {
  BookOpen,
  DoorOpen,
  Flower2,
  Moon,
  Sparkles,
  Star,
  Telescope,
  type LucideIcon,
} from "lucide-react";

export const SITE_TITLE = "El universo donde existes tú";
export const RECIPIENT = "Lorena";
export const STORAGE_KEY = "universo-lorena:recorrido";

export type SectionId =
  | "inicio"
  | "biblioteca"
  | "constelacion"
  | "jardin"
  | "observatorio"
  | "noches"
  | "habitacion";

export type ExplorableSectionId = Exclude<SectionId, "inicio" | "habitacion">;

export interface SectionDefinition {
  id: SectionId;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}

export const SECTIONS: readonly SectionDefinition[] = [
  { id: "inicio", label: "Inicio", shortLabel: "Inicio", icon: Sparkles },
  { id: "biblioteca", label: "Biblioteca", shortLabel: "Biblioteca", icon: BookOpen },
  { id: "constelacion", label: "Constelación", shortLabel: "Constelación", icon: Star },
  { id: "jardin", label: "Jardín de las palabras bonitas", shortLabel: "Jardín", icon: Flower2 },
  { id: "observatorio", label: "Observatorio", shortLabel: "Observatorio", icon: Telescope },
  { id: "noches", label: "Libro de las noches", shortLabel: "Noches", icon: Moon },
  { id: "habitacion", label: "Habitación secreta", shortLabel: "Secreta", icon: DoorOpen },
];

export const EXPLORABLE_SECTIONS: readonly ExplorableSectionId[] = [
  "biblioteca",
  "constelacion",
  "jardin",
  "observatorio",
  "noches",
];

export function getSectionLabel(id: SectionId): string {
  return SECTIONS.find((section) => section.id === id)?.label ?? id;
}
