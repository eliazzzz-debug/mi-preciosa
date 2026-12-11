import { Volume2, VolumeX } from "lucide-react";
import type { AmbientMusicControls } from "@/hooks/useAmbientMusic";
import { cn } from "@/utils/cn";

interface MusicToggleProps {
  music: AmbientMusicControls;
  className?: string;
}

export function MusicToggle({ music, className }: MusicToggleProps) {
  if (!music.supported) return null;
  const Icon = music.playing ? Volume2 : VolumeX;

  return (
    <>
      <button
        type="button"
        onClick={music.toggle}
        aria-pressed={music.playing}
        aria-label={music.playing ? "Silenciar la música ambiental" : "Activar la música ambiental"}
        title={music.playing ? "Silenciar música" : "Activar música"}
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-full border border-lavender/25 text-lavender transition-colors hover:bg-lavender/10",
          music.playing && "bg-lavender/15 text-starlight",
          className,
        )}
      >
        <Icon aria-hidden="true" className="size-5" />
      </button>
      <span role="status" className="sr-only">
        {music.failed ? "No se pudo iniciar el audio en este navegador." : ""}
      </span>
    </>
  );
}
