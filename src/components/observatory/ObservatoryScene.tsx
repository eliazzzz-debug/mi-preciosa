import { motion } from "motion/react";
import { createSeededRandom } from "@/utils/random";

const random = createSeededRandom(404);
const windowStars = Array.from({ length: 38 }, () => ({
  x: 120 + random() * 240,
  y: 24 + random() * 300,
  r: 0.5 + random() * 1.3,
  delay: random() * 4,
}));

const WINDOW_PATH = "M110 340 V140 A130 130 0 0 1 370 140 V340 Z";
const PIVOT = { x: 160, y: 300 };

interface ObservatorySceneProps {
  telescopeAngle: number;
  pulseKey: number;
}

export function ObservatoryScene({ telescopeAngle, pulseKey }: ObservatorySceneProps) {
  return (
    <svg
      viewBox="0 0 480 420"
      role="img"
      aria-label="Una ventana en arco que da a un cielo nocturno con luna, y un telescopio apuntando hacia las estrellas"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="obs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0820" />
          <stop offset="0.65" stopColor="#2a1658" />
          <stop offset="1" stopColor="#6b4aa3" />
        </linearGradient>
        <radialGradient id="obs-moon-glow">
          <stop offset="0" stopColor="#C5A7FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#C5A7FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="obs-floor-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C5A7FF" stopOpacity="0.22" />
          <stop offset="1" stopColor="#C5A7FF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="obs-lamp">
          <stop offset="0" stopColor="#E8C9E8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E8C9E8" stopOpacity="0" />
        </radialGradient>
        <clipPath id="obs-window-clip">
          <path d={WINDOW_PATH} />
        </clipPath>
      </defs>

      <rect width="480" height="420" fill="#0f0820" />
      <rect y="352" width="480" height="68" fill="#080611" />

      <g clipPath="url(#obs-window-clip)">
        <rect x="100" y="0" width="280" height="350" fill="url(#obs-sky)" />
        {windowStars.map((star, index) => (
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

        <motion.g key={`moon-${pulseKey}`} initial={{ scale: 1 }} animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 1.6 }} style={{ transformOrigin: "292px 112px", transformBox: "view-box" }}>
          <circle cx="292" cy="112" r="88" fill="url(#obs-moon-glow)" />
          <circle cx="292" cy="112" r="34" fill="#F5F0FF" />
          <circle cx="280" cy="102" r="6" fill="#d9ccef" />
          <circle cx="303" cy="124" r="8" fill="#d9ccef" />
          <circle cx="296" cy="97" r="3.5" fill="#d9ccef" />
          <circle cx="278" cy="125" r="3" fill="#d9ccef" />
        </motion.g>

        <motion.g
          key={`shoot-${pulseKey}`}
          initial={{ x: 360, y: 30, opacity: 0 }}
          animate={pulseKey > 0 ? { x: 170, y: 120, opacity: [0, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <line x1="0" y1="0" x2="-46" y2="-14" stroke="#F5F0FF" strokeWidth="1.6" strokeLinecap="round" />
          <circle r="2.2" fill="#F5F0FF" />
        </motion.g>

        <path d="M100 312 Q150 276 205 298 T300 290 T380 306 V350 H100Z" fill="#1d1040" />
        <path d="M100 330 Q170 306 240 326 T380 322 V350 H100Z" fill="#140a2c" />
      </g>

      <path d={WINDOW_PATH} fill="none" stroke="#C5A7FF" strokeOpacity="0.55" strokeWidth="5" />
      <line x1="240" y1="10" x2="240" y2="340" stroke="#21113D" strokeWidth="5" />
      <line x1="110" y1="196" x2="370" y2="196" stroke="#21113D" strokeWidth="5" />
      <rect x="94" y="340" width="292" height="14" rx="3" fill="#2a1650" stroke="#C5A7FF" strokeOpacity="0.25" />

      <path d="M110 354 L370 354 L440 420 L40 420Z" fill="url(#obs-floor-light)" />

      <g stroke="#3b2573" strokeWidth="4.5" strokeLinecap="round">
        <line x1={PIVOT.x} y1={PIVOT.y} x2="108" y2="410" />
        <line x1={PIVOT.x} y1={PIVOT.y} x2="162" y2="414" />
        <line x1={PIVOT.x} y1={PIVOT.y} x2="214" y2="410" />
      </g>
      <g
        style={{
          transform: `rotate(${telescopeAngle}deg)`,
          transformOrigin: `${PIVOT.x}px ${PIVOT.y}px`,
          transformBox: "view-box",
          transition: "transform 1.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <rect x={PIVOT.x - 22} y={PIVOT.y - 9} width="132" height="18" rx="6" fill="#2d1a5c" stroke="#C5A7FF" strokeOpacity="0.5" />
        <rect x={PIVOT.x + 86} y={PIVOT.y - 12} width="30" height="24" rx="5" fill="#3b2573" stroke="#C5A7FF" strokeOpacity="0.5" />
        <rect x={PIVOT.x - 30} y={PIVOT.y - 5} width="12" height="10" rx="3" fill="#C5A7FF" opacity="0.7" />
        <rect x={PIVOT.x + 20} y={PIVOT.y - 9} width="4" height="18" fill="#C5A7FF" opacity="0.35" />
      </g>
      <circle cx={PIVOT.x} cy={PIVOT.y} r="7" fill="#7045A6" stroke="#E8C9E8" strokeOpacity="0.6" />

      <circle cx="420" cy="380" r="46" fill="url(#obs-lamp)" className="animate-glow" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      <rect x="412" y="372" width="16" height="30" rx="4" fill="#2a1650" />
      <circle cx="420" cy="368" r="5" fill="#E8C9E8" />
    </svg>
  );
}
