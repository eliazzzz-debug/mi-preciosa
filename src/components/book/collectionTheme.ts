import { Feather, Mail, Sparkles, Star, type LucideIcon } from "lucide-react";
import type { CollectionEmblem } from "@/types/content";

interface EmblemTheme {
  icon: LucideIcon;
  background: string;
  foil: string;
}

export const EMBLEM_THEMES: Record<CollectionEmblem, EmblemTheme> = {
  quill: {
    icon: Feather,
    background: "linear-gradient(155deg, #2e1860 0%, #21113d 48%, #110823 100%)",
    foil: "#C5A7FF",
  },
  star: {
    icon: Star,
    background: "linear-gradient(155deg, #1a1042 0%, #3c2478 52%, #1b0f3d 100%)",
    foil: "#F5F0FF",
  },
  envelope: {
    icon: Mail,
    background: "linear-gradient(155deg, #4a2662 0%, #2b1347 55%, #190a2c 100%)",
    foil: "#E8C9E8",
  },
  sparkles: {
    icon: Sparkles,
    background: "linear-gradient(155deg, #66399f 0%, #2f1a5a 52%, #150a2a 100%)",
    foil: "#C5A7FF",
  },
};
