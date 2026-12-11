import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookCover } from "@/components/book/BookCover";
import { BookDialog } from "@/components/book/BookDialog";
import { SectionShell } from "@/components/SectionShell";
import { useExploration } from "@/context/ExplorationContext";
import { collections } from "@/data/library";
import type { Collection } from "@/types/content";

export default function Library() {
  const [openCollection, setOpenCollection] = useState<Collection | null>(null);
  const { markExplored } = useExploration();

  const openBook = (collection: Collection) => {
    setOpenCollection(collection);
    markExplored("biblioteca");
  };

  return (
    <SectionShell
      id="biblioteca"
      eyebrow="cuatro libros, una sola estantería"
      title="La biblioteca"
      intro="Elige un libro y ábrelo. Se pasa de página con los botones, con las flechas del teclado o deslizando el dedo."
    >
      <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[16vw] pb-8 pt-4 sm:-mx-8 sm:px-[22vw] md:mx-0 md:grid md:grid-cols-2 md:justify-items-center md:gap-x-8 md:gap-y-12 md:overflow-visible md:px-0 lg:grid-cols-4">
        {collections.map((collection, position) => (
          <motion.li
            key={collection.id}
            className="w-[68vw] max-w-[290px] shrink-0 snap-center md:w-full md:max-w-[290px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: position * 0.08, duration: 0.7 }}
          >
            <motion.button
              type="button"
              onClick={() => openBook(collection)}
              aria-label={`Abrir «${collection.title}», colección ${collection.numeral}, ${collection.pieces.length} textos`}
              className="group block w-full text-left"
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.97 }}
            >
              <BookCover collection={collection} />
              <span className="mt-4 block text-center font-sans text-xs tracking-[0.18em] text-lavender uppercase">
                {collection.pieces.length} textos · abrir libro
              </span>
            </motion.button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {openCollection && (
          <BookDialog collection={openCollection} onClose={() => setOpenCollection(null)} />
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
