export type PieceForm = "prose" | "verse" | "letter" | "fragment";

export interface LiteraryPiece {
  id: string;
  title: string;
  form: PieceForm;
  /** Cada bloque es un párrafo o una estrofa (los saltos de línea se respetan). */
  blocks: readonly string[];
  greeting?: string;
  farewell?: string;
}

export type CollectionEmblem = "quill" | "star" | "envelope" | "sparkles";

export interface Collection {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  emblem: CollectionEmblem;
  pieces: readonly LiteraryPiece[];
}

export interface Chapter {
  id: string;
  title: string;
  pieces: readonly LiteraryPiece[];
}

export interface GardenPhrase {
  id: string;
  text: string;
}

export interface ConstellationStar {
  id: string;
  x: number;
  y: number;
  /** Las estrellas con mensaje son seleccionables. */
  title?: string;
  message?: string;
}

export interface FinalMessage {
  id: string;
  text: string;
}
