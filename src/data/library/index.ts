import type { Collection } from "@/types/content";
import { heartLetters } from "./heartLetters";
import { poemsForAStar } from "./poemsForAStar";
import { smallUniverses } from "./smallUniverses";
import { thingsNeverSaid } from "./thingsNeverSaid";

export const collections: readonly Collection[] = [
  thingsNeverSaid,
  poemsForAStar,
  heartLetters,
  smallUniverses,
];
