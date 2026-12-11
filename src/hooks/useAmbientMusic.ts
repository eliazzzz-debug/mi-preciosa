import { useCallback, useEffect, useRef, useState } from "react";
import { AmbientMusic, isAmbientMusicSupported } from "@/audio/ambientMusic";

export interface AmbientMusicControls {
  playing: boolean;
  supported: boolean;
  failed: boolean;
  toggle: () => void;
}

export function useAmbientMusic(): AmbientMusicControls {
  const engineRef = useRef<AmbientMusic | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const supported = isAmbientMusicSupported();

  useEffect(() => () => engineRef.current?.dispose(), []);

  const toggle = useCallback(() => {
    if (!engineRef.current) engineRef.current = new AmbientMusic();
    const engine = engineRef.current;

    if (playing) {
      engine.stop();
      setPlaying(false);
      return;
    }

    engine
      .start()
      .then(() => {
        setFailed(false);
        setPlaying(true);
      })
      .catch(() => setFailed(true));
  }, [playing]);

  return { playing, supported, failed, toggle };
}
