import type { Collection } from "@/types/content";
import { cn } from "@/utils/cn";
import { EMBLEM_THEMES } from "./collectionTheme";

interface CoverArtProps {
  collection: Collection;
  large?: boolean;
  className?: string;
}

/** Cara de la portada; se adapta al contenedor, ya sea una cubierta de estante o la apertura del libro. */
export function CoverArt({ collection, large = false, className }: CoverArtProps) {
  const theme = EMBLEM_THEMES[collection.emblem];
  const Icon = theme.icon;

  return (
    <div
      className={cn("relative flex h-full w-full overflow-hidden", className)}
      style={{ background: theme.background }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/55 via-black/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-sm border sm:inset-4"
        style={{ borderColor: `${theme.foil}55` }}
      />
      <div className="relative flex w-full flex-col items-center justify-center gap-3 px-[12%] py-[10%] text-center">
        <p
          className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.3em]"
          style={{ color: theme.foil }}
        >
          Colección {collection.numeral}
        </p>
        <span
          className={cn(
            "flex items-center justify-center rounded-full border",
            large ? "size-16" : "size-11",
          )}
          style={{ borderColor: `${theme.foil}88`, color: theme.foil }}
        >
          <Icon aria-hidden="true" className={large ? "size-7" : "size-5"} />
        </span>
        <h3
          className={cn(
            "font-serif italic leading-tight text-balance text-starlight",
            large ? "text-3xl md:text-4xl" : "text-[1.05rem] sm:text-xl lg:text-[1.3rem]",
          )}
        >
          {collection.title}
        </h3>
        <span aria-hidden="true" className="text-xs" style={{ color: theme.foil }}>
          ✦
        </span>
        <p className={cn("font-serif text-starlight/60", large ? "text-base" : "text-xs sm:text-sm")}>
          {collection.subtitle}
        </p>
      </div>
    </div>
  );
}

export function BookCover({ collection }: { collection: Collection }) {
  return (
    <div className="aspect-[3/4] w-full overflow-hidden rounded-r-lg rounded-l-sm shadow-[0_24px_50px_-20px_rgb(0,0,0,0.9),0_0_0_1px_rgb(197_167_255/0.12)]">
      <CoverArt collection={collection} />
    </div>
  );
}
