import type { KeyboardEvent } from "react";
import { motion } from "motion/react";
import {
  CONSTELLATION_VIEWBOX,
  chiikawaOutline,
  chiikawaStars,
  chiikawaStrokes,
} from "@/data/constellation";
import { hasReached, type ConstellationPhase } from "@/hooks/useConstellationSequence";
import type { ConstellationStar } from "@/types/content";
import { closedSmoothPath, polylinePath } from "@/utils/geometry";
import { createSeededRandom } from "@/utils/random";

const { width: VIEW_WIDTH, height: VIEW_HEIGHT } = CONSTELLATION_VIEWBOX;

const starById = new Map(chiikawaStars.map((star) => [star.id, star]));

function getStar(id: string): ConstellationStar {
  const star = starById.get(id);
  if (!star) throw new Error(`Estrella desconocida: ${id}`);
  return star;
}

const silhouettePath = closedSmoothPath(chiikawaOutline.map(getStar), 0.55);
// El primer trazo es el contorno: se dibuja con la curva suave que pasa por cada estrella.
const strokePaths = chiikawaStrokes.map((ids, index) =>
  index === 0 ? silhouettePath : polylinePath(ids.map(getStar)),
);
const STROKE_TIMING = [
  { delay: 0, duration: 2.6 },
  { delay: 2.7, duration: 0.55 },
  { delay: 3.0, duration: 0.55 },
  { delay: 3.3, duration: 0.5 },
] as const;

const scatterRandom = createSeededRandom(2024);
const scatteredPositions = new Map(
  chiikawaStars.map((star) => [
    star.id,
    { x: 24 + scatterRandom() * (VIEW_WIDTH - 48), y: 24 + scatterRandom() * (VIEW_HEIGHT - 48) },
  ]),
);

const backdropRandom = createSeededRandom(77);
const backdropStars = Array.from({ length: 44 }, () => ({
  x: backdropRandom() * VIEW_WIDTH,
  y: backdropRandom() * VIEW_HEIGHT,
  r: 0.5 + backdropRandom() * 1.1,
  delay: backdropRandom() * 4,
}));

interface ChiikawaSkyProps {
  phase: ConstellationPhase;
  selectedId: string | null;
  discoveredIds: ReadonlySet<string>;
  onSelect: (id: string) => void;
}

export function ChiikawaSky({ phase, selectedId, discoveredIds, onSelect }: ChiikawaSkyProps) {
  const connecting = hasReached(phase, "connect");

  return (
    <svg
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      role="group"
      aria-label="Constelación con la silueta de Chiikawa"
      className="mx-auto h-auto max-h-[78vh] w-full select-none"
      style={{ touchAction: "manipulation" }}
    >
      <defs>
        <linearGradient id="sky-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#080711" />
          <stop offset="0.6" stopColor="#140a2b" />
          <stop offset="1" stopColor="#21113D" />
        </linearGradient>
        <radialGradient id="sky-nebula" cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#7045A6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#7045A6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="star-glow">
          <stop offset="0" stopColor="#F5F0FF" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#C5A7FF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#C5A7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cheek-glow">
          <stop offset="0" stopColor="#E8C9E8" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#E8C9E8" stopOpacity="0.4" />
          <stop offset="1" stopColor="#E8C9E8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="body-fill" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#F5F0FF" stopOpacity="0.2" />
          <stop offset="1" stopColor="#C5A7FF" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      <rect width={VIEW_WIDTH} height={VIEW_HEIGHT} rx="28" fill="url(#sky-gradient)" />
      <rect width={VIEW_WIDTH} height={VIEW_HEIGHT} rx="28" fill="url(#sky-nebula)" />
      <rect
        width={VIEW_WIDTH}
        height={VIEW_HEIGHT}
        rx="28"
        fill="none"
        stroke="#C5A7FF"
        strokeOpacity="0.2"
      />

      {backdropStars.map((star, index) => (
        <circle
          key={index}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill="#F5F0FF"
          className="animate-twinkle"
          style={{ animationDelay: `${star.delay}s` }}
        />
      ))}

      <motion.path
        d={silhouettePath}
        fill="url(#body-fill)"
        stroke="#C5A7FF"
        strokeOpacity="0.4"
        strokeWidth="1"
        initial={false}
        animate={{ opacity: hasReached(phase, "complete") ? 1 : 0 }}
        transition={{ duration: 1.6 }}
      />

      {strokePaths.map((path, index) => (
        <g key={path}>
          <motion.path
            d={path}
            fill="none"
            stroke="#C5A7FF"
            strokeWidth="6"
            strokeOpacity="0.14"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: connecting ? 1 : 0 }}
            transition={connecting ? { ...STROKE_TIMING[index], ease: "easeInOut" } : { duration: 0.3 }}
          />
          <motion.path
            d={path}
            fill="none"
            stroke="#F5F0FF"
            strokeWidth="1.4"
            strokeOpacity="0.85"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: connecting ? 1 : 0 }}
            transition={connecting ? { ...STROKE_TIMING[index], ease: "easeInOut" } : { duration: 0.3 }}
          />
        </g>
      ))}

      {chiikawaStars.map((star, index) => (
        <StarNode
          key={star.id}
          star={star}
          index={index}
          phase={phase}
          selected={star.id === selectedId}
          discovered={discoveredIds.has(star.id)}
          onSelect={onSelect}
        />
      ))}
    </svg>
  );
}

interface StarNodeProps {
  star: ConstellationStar;
  index: number;
  phase: ConstellationPhase;
  selected: boolean;
  discovered: boolean;
  onSelect: (id: string) => void;
}

function StarNode({ star, index, phase, selected, discovered, onSelect }: StarNodeProps) {
  const interactive = star.message !== undefined;
  const scattered = scatteredPositions.get(star.id) ?? star;
  const visible = hasReached(phase, "scatter");
  const placed = hasReached(phase, "gather");
  const lit = hasReached(phase, "connect");
  const selectable = interactive && lit;
  const isCheek = star.id.startsWith("cheek");
  const isEye = star.id.startsWith("eye");
  const coreRadius = isEye ? 5.6 : interactive ? 4.2 : 2.4;
  const glowRadius = interactive ? 22 : 11;
  const position = placed ? star : scattered;

  const handleKeyDown = (event: KeyboardEvent<SVGCircleElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(star.id);
    }
  };

  return (
    <motion.g
      initial={false}
      animate={{ x: position.x, y: position.y, opacity: visible ? 1 : 0 }}
      transition={{
        duration: placed ? 2 : 0.9,
        delay: placed ? (index % 9) * 0.07 : (index % 9) * 0.05,
        ease: "easeInOut",
      }}
    >
      {isCheek && lit && <circle r="26" fill="url(#cheek-glow)" opacity="0.7" />}
      <motion.circle
        fill="url(#star-glow)"
        initial={false}
        animate={{ r: lit ? glowRadius : placed ? glowRadius * 0.6 : glowRadius * 0.3, opacity: lit ? 0.9 : 0.4 }}
        transition={{ duration: 1.2 }}
      />
      <motion.circle
        fill={isCheek ? "#E8C9E8" : "#F5F0FF"}
        initial={false}
        animate={{ r: placed ? coreRadius : coreRadius * 0.6 }}
        transition={{ duration: 1.2 }}
      />
      {interactive && lit && (
        <path
          d="M-10 0H10M0 -10V10"
          stroke={isCheek ? "#E8C9E8" : "#F5F0FF"}
          strokeWidth="0.9"
          strokeLinecap="round"
          className="animate-twinkle"
          style={{ animationDelay: `${(index % 5) * 0.5}s` }}
        />
      )}
      {discovered && !selected && <circle r="9" fill="none" stroke="#C5A7FF" strokeOpacity="0.5" strokeWidth="0.8" />}
      {selected && (
        <motion.circle
          r="12"
          fill="none"
          stroke="#E8C9E8"
          strokeWidth="1.4"
          animate={{ r: [12, 16, 12], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      {selectable && (
        <>
          <circle
            r="26"
            fill="transparent"
            className="star-hit"
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-label={`${star.title}: descubrir mensaje`}
            aria-pressed={selected}
            onClick={() => onSelect(star.id)}
            onKeyDown={handleKeyDown}
          />
          <circle r="19" fill="none" stroke="#C5A7FF" strokeWidth="1.5" strokeDasharray="3 3" className="star-focus-ring" />
        </>
      )}
    </motion.g>
  );
}
