import type { LiteraryPiece } from "@/types/content";
import { cn } from "@/utils/cn";

const baseText = "font-serif text-[1.2rem] leading-[1.75] text-deep sm:text-[1.28rem]";

export function PieceText({ piece }: { piece: LiteraryPiece }) {
  switch (piece.form) {
    case "verse":
      return (
        <div className={cn(baseText, "mx-auto w-fit max-w-full space-y-6")}>
          {piece.blocks.map((block) => (
            <p key={block} className="whitespace-pre-line text-pretty">
              {block}
            </p>
          ))}
        </div>
      );

    case "letter":
      return (
        <div className={cn(baseText, "space-y-5")}>
          {piece.greeting && <p className="hand-text text-[1.75rem] text-amethyst">{piece.greeting}</p>}
          {piece.blocks.map((block) => (
            <p key={block} className="text-pretty">
              {block}
            </p>
          ))}
          {piece.farewell && (
            <p className="hand-text pt-2 text-right text-[1.65rem] text-amethyst">{piece.farewell}</p>
          )}
        </div>
      );

    case "fragment":
      return (
        <div className="mx-auto max-w-xl space-y-5 text-center font-serif text-[1.5rem] italic leading-snug text-deep sm:text-[1.9rem]">
          {piece.blocks.map((block) => (
            <p key={block} className="whitespace-pre-line text-balance">
              {block}
            </p>
          ))}
        </div>
      );

    case "prose":
      return (
        <div className={cn(baseText, "drop-cap space-y-5")}>
          {piece.blocks.map((block) => (
            <p key={block} className="whitespace-pre-line text-pretty">
              {block}
            </p>
          ))}
        </div>
      );
  }
}
