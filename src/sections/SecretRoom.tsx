import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { RevealText } from "@/components/RevealText";
import { finalMessages } from "@/data/finalMessage";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";
import { cn } from "@/utils/cn";

interface SecretRoomProps {
  onClose: () => void;
}

const WORD_DELAY_S = 0.17;
const FIRST_MESSAGE_MS = 5600;
const LIGHT_APPEARS_MS = 2800;
const HOLD_MS = 4800;
const lastIndex = finalMessages.length - 1;

const countWords = (text: string): number => text.split(" ").length;

export function SecretRoom({ onClose }: SecretRoomProps) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useDialogBehavior(true, onClose);
  const timersRef = useRef<number[]>([]);
  const [lightOn, setLightOn] = useState(false);
  const [messageIndex, setMessageIndex] = useState(-1);
  const [finished, setFinished] = useState(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const pace = reduceMotion ? 0.4 : 1;
    const later = (callback: () => void, ms: number) => {
      timersRef.current.push(window.setTimeout(callback, ms * pace));
    };

    later(() => setLightOn(true), LIGHT_APPEARS_MS);

    let cursor = FIRST_MESSAGE_MS;
    finalMessages.forEach((message, index) => {
      later(() => setMessageIndex(index), cursor);
      cursor += countWords(message.text) * WORD_DELAY_S * 1000 + (index < lastIndex ? HOLD_MS : 2600);
    });
    later(() => setFinished(true), cursor);

    return clearTimers;
  }, [reduceMotion, clearTimers]);

  const skipToEnd = () => {
    clearTimers();
    setLightOn(true);
    setMessageIndex(lastIndex);
    setFinished(true);
  };

  const current = messageIndex >= 0 ? finalMessages[messageIndex] : null;
  const isFinalMessage = messageIndex === lastIndex;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Habitación secreta"
      tabIndex={-1}
      className="fixed inset-0 z-[70] overflow-y-auto focus:outline-none"
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{ backgroundColor: "rgba(2,1,6,0.96)" }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.6 : 3.2, ease: "easeInOut" }}
    >
      <div className="flex min-h-dvh flex-col items-center justify-center gap-10 px-6 py-20 text-center">
        <div className="relative flex size-28 items-center justify-center" aria-hidden="true">
          <AnimatePresence>
            {lightOn && (
              <motion.div
                className="absolute"
                initial={{ opacity: 0, scale: 0.1 }}
                animate={{ opacity: 1, scale: isFinalMessage ? 1.9 : 1 }}
                transition={{ duration: isFinalMessage ? 3 : 2.4, ease: "easeOut" }}
              >
                <div
                  className="size-3 animate-glow rounded-full bg-starlight"
                  style={{
                    boxShadow:
                      "0 0 18px 6px rgb(245 240 255 / 0.85), 0 0 80px 26px rgb(197 167 255 / 0.45), 0 0 160px 60px rgb(112 69 166 / 0.25)",
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex min-h-[13rem] w-full max-w-3xl items-start justify-center" aria-live="polite">
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.id}
                exit={{ opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.9 }}
              >
                <RevealText
                  text={current.text}
                  wordDelay={WORD_DELAY_S}
                  className={cn(
                    "font-serif italic leading-snug text-balance text-starlight",
                    isFinalMessage
                      ? "text-glow text-[clamp(2rem,6vw,3.8rem)]"
                      : "text-[clamp(1.4rem,3.4vw,2.2rem)] text-starlight/90",
                  )}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex h-14 items-center">
          {finished && (
            <motion.button
              type="button"
              onClick={onClose}
              className="min-h-12 rounded-full border border-lavender/40 px-7 text-sm tracking-wide text-starlight/90 hover:bg-lavender/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4 }}
            >
              Volver al universo
            </motion.button>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 top-0 flex items-center justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))]">
        {finished ? (
          <span />
        ) : (
          <button
            type="button"
            onClick={skipToEnd}
            className="min-h-11 rounded-full px-4 text-sm text-starlight/60 hover:text-starlight"
          >
            Saltar
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Salir de la habitación"
          className="inline-flex size-11 items-center justify-center rounded-full text-starlight/70 hover:bg-lavender/10 hover:text-starlight"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
    </motion.div>
  );
}
