import { Fragment } from "react";
import { motion } from "motion/react";

interface RevealTextProps {
  text: string;
  className?: string;
  wordDelay?: number;
  startDelay?: number;
}

export function RevealText({ text, className, wordDelay = 0.14, startDelay = 0 }: RevealTextProps) {
  const words = text.split(" ");

  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: startDelay + index * wordDelay, duration: 0.9, ease: "easeOut" }}
            >
              {word}
            </motion.span>{" "}
          </Fragment>
        ))}
      </span>
    </p>
  );
}
