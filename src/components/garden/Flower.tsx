import { motion } from "motion/react";

interface FlowerStyle {
  petals: number;
  petalColor: string;
  edgeColor: string;
  centerColor: string;
  petalWidth: number;
  petalLength: number;
}

const FLOWER_STYLES: readonly FlowerStyle[] = [
  { petals: 6, petalColor: "#C5A7FF", edgeColor: "#9b78e0", centerColor: "#F5F0FF", petalWidth: 7, petalLength: 19 },
  { petals: 5, petalColor: "#E8C9E8", edgeColor: "#cf9bd0", centerColor: "#FFE9B8", petalWidth: 9, petalLength: 17 },
  { petals: 8, petalColor: "#F5F0FF", edgeColor: "#cbbbee", centerColor: "#C5A7FF", petalWidth: 5.5, petalLength: 20 },
  { petals: 5, petalColor: "#9a6bd1", edgeColor: "#7045A6", centerColor: "#E8C9E8", petalWidth: 9, petalLength: 18 },
  { petals: 10, petalColor: "#f2b5d8", edgeColor: "#d986bb", centerColor: "#FFE9B8", petalWidth: 4.5, petalLength: 16 },
  { petals: 7, petalColor: "#9fb2ff", edgeColor: "#7b8ff0", centerColor: "#F5F0FF", petalWidth: 6.5, petalLength: 18 },
];

const HEAD_HEIGHTS: readonly number[] = [46, 62, 54, 72, 50, 66, 58, 76];

interface FlowerProps {
  index: number;
  total: number;
  open: boolean;
  onToggle: () => void;
}

export function Flower({ index, total, open, onToggle }: FlowerProps) {
  const style = FLOWER_STYLES[index % FLOWER_STYLES.length];
  const headY = HEAD_HEIGHTS[(index * 3) % HEAD_HEIGHTS.length];
  const bend = index % 2 === 0 ? 11 : -11;
  const stemPath = `M50 168 C ${50 + bend} 138, ${50 - bend} 104, 50 ${headY}`;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={open}
      aria-label={`Flor ${index + 1} de ${total}: ${open ? "abierta" : "cerrada, pulsa para abrirla"}`}
      className="group relative block w-full touch-manipulation rounded-2xl"
    >
      <svg
        viewBox="0 0 100 170"
        aria-hidden="true"
        className="h-auto w-full origin-bottom animate-sway overflow-visible transition-transform duration-300 group-hover:scale-105"
        style={{ animationDelay: `${(index % 7) * 0.55}s` }}
      >
        <path d={stemPath} fill="none" stroke="#7a52b3" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M50 134 q18 -16 30 -5 q-14 15 -30 5z" fill="#5b3a8f" opacity="0.85" />
        <path d="M50 116 q-18 -15 -30 -4 q14 14 30 4z" fill="#4a2f7a" opacity="0.85" />

        <motion.circle
          cx="50"
          cy={headY}
          r="36"
          fill="url(#flower-glow)"
          style={{ color: style.petalColor }}
          initial={false}
          animate={{ opacity: open ? 0.95 : 0.3 }}
          transition={{ duration: 0.6 }}
        />

        {Array.from({ length: style.petals }, (_, petalIndex) => (
          <g key={petalIndex} transform={`rotate(${(360 / style.petals) * petalIndex} 50 ${headY})`}>
            <motion.ellipse
              cx="50"
              fill={style.petalColor}
              stroke={style.edgeColor}
              strokeWidth="0.7"
              initial={false}
              animate={
                open
                  ? { cy: headY - style.petalLength * 0.78, rx: style.petalWidth, ry: style.petalLength }
                  : { cy: headY - 6, rx: 3.4, ry: 7.5 }
              }
              transition={{
                duration: 0.75,
                delay: open ? petalIndex * 0.035 : 0,
                ease: [0.34, 1.4, 0.5, 1],
              }}
            />
          </g>
        ))}

        <motion.circle
          cx="50"
          cy={headY}
          fill={style.centerColor}
          initial={false}
          animate={{ r: open ? 5.8 : 4 }}
          transition={{ duration: 0.5 }}
        />
      </svg>
    </button>
  );
}
