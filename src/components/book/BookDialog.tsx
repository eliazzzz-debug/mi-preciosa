import { useState } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";
import type { Collection } from "@/types/content";
import { BookReader } from "./BookReader";
import { CoverArt } from "./BookCover";

interface BookDialogProps {
  collection: Collection;
  onClose: () => void;
}

const coverVariants = {
  closed: {
    rotateY: 0,
    opacity: 1,
    transition: { duration: 0.75, ease: [0.5, 0, 0.2, 1], opacity: { duration: 0.2 } },
  },
  open: {
    rotateY: -112,
    opacity: 0,
    transition: {
      duration: 1.1,
      delay: 0.35,
      ease: [0.5, 0, 0.2, 1],
      opacity: { duration: 0.45, delay: 0.95 },
    },
  },
} as const;

export function BookDialog({ collection, onClose }: BookDialogProps) {
  const [closing, setClosing] = useState(false);
  const dialogRef = useDialogBehavior(true, () => setClosing(true));

  return (
    <motion.div
      className="fixed inset-0 z-[55] flex items-stretch justify-center bg-void/85 backdrop-blur-sm md:items-center md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ duration: 0.35, delay: closing ? 0.45 : 0 }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${collection.title}, colección ${collection.numeral}`}
        tabIndex={-1}
        className="relative h-dvh w-full focus:outline-none md:h-[min(88vh,780px)] md:max-w-6xl"
        style={{ perspective: 2400 }}
      >
        <div className="glass relative flex h-full flex-col overflow-hidden pt-[env(safe-area-inset-top)] md:rounded-2xl md:pt-0">
          <BookReader
            heading={`${collection.numeral} · ${collection.title}`}
            pieces={collection.pieces}
            variant="dialog"
            toolbarExtra={
              <button
                type="button"
                onClick={() => setClosing(true)}
                aria-label="Cerrar el libro"
                className="inline-flex size-11 items-center justify-center rounded-full text-starlight/90 hover:bg-lavender/10"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            }
          />
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden shadow-2xl md:rounded-2xl"
          style={{ transformOrigin: "left center", backfaceVisibility: "hidden" }}
          variants={coverVariants}
          initial="closed"
          animate={closing ? "closed" : "open"}
          onAnimationComplete={() => {
            if (closing) onClose();
          }}
        >
          <CoverArt collection={collection} large />
        </motion.div>
      </div>
    </motion.div>
  );
}
