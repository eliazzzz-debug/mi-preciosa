import { useCallback, useEffect, useState } from "react";

export type ConstellationPhase =
  | "idle"
  | "sky"
  | "scatter"
  | "gather"
  | "connect"
  | "complete"
  | "message";

const PHASE_ORDER: readonly ConstellationPhase[] = [
  "idle",
  "sky",
  "scatter",
  "gather",
  "connect",
  "complete",
  "message",
];

const PHASE_DURATION_MS: Partial<Record<ConstellationPhase, number>> = {
  sky: 1300,
  scatter: 2200,
  gather: 2400,
  connect: 3900,
  complete: 1800,
};

export function hasReached(current: ConstellationPhase, target: ConstellationPhase): boolean {
  return PHASE_ORDER.indexOf(current) >= PHASE_ORDER.indexOf(target);
}

export interface ConstellationSequence {
  phase: ConstellationPhase;
  start: () => void;
  replay: () => void;
  skip: () => void;
}

export function useConstellationSequence(instant: boolean): ConstellationSequence {
  const [phase, setPhase] = useState<ConstellationPhase>("idle");

  useEffect(() => {
    const duration = PHASE_DURATION_MS[phase];
    if (duration === undefined) return;
    const next = PHASE_ORDER[PHASE_ORDER.indexOf(phase) + 1];
    const timer = window.setTimeout(() => setPhase(next), duration);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const start = useCallback(() => {
    setPhase((current) => (current === "idle" ? (instant ? "message" : "sky") : current));
  }, [instant]);

  const replay = useCallback(() => setPhase(instant ? "message" : "sky"), [instant]);
  const skip = useCallback(() => setPhase("message"), []);

  return { phase, start, replay, skip };
}
