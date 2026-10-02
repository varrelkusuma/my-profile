import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type AudioClip = {
  id: string;
  label: string;
  prompt: string;
  src: string;
  tags?: string[];
  note?: string;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AudioClipPlayer({
  clip,
  isActive,
  onPlay,
  onStop,
}: {
  clip: AudioClip;
  isActive: boolean;
  onPlay: (id: string) => void;
  onStop: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isActive) {
      void audio.play().catch(() => setMissing(true));
    } else {
      audio.pause();
      audio.currentTime = 0;
      setProgress(0);
    }
  }, [isActive]);

  return (
    <article className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => {
            if (missing) return;
            if (isActive) onStop();
            else onPlay(clip.id);
          }}
          disabled={missing}
          aria-label={isActive ? `Pause ${clip.label}` : `Play ${clip.label}`}
          className={cn(
            "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors",
            missing
              ? "cursor-not-allowed border-border bg-muted text-muted-foreground"
              : isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-accent",
          )}
        >
          {isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </button>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-medium text-sm">{clip.label}</h4>
            {clip.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed italic">
            “{clip.prompt}”
          </p>

          {clip.note && <p className="text-xs text-muted-foreground">{clip.note}</p>}

          {missing ? (
            <p className="text-xs text-muted-foreground">
              Clip not attached yet. Add a file at{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-[11px]">{clip.src}</code>
            </p>
          ) : (
            <div className="flex items-center gap-3 pt-1">
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.01}
                value={progress}
                aria-label={`${clip.label} playback position`}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  const audio = audioRef.current;
                  if (!audio) return;
                  audio.currentTime = next;
                  setProgress(next);
                }}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
              <span className="w-16 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
                {formatTime(progress)} / {formatTime(duration)}
              </span>
            </div>
          )}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={clip.src}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
        onEnded={onStop}
        onError={() => setMissing(true)}
      />
    </article>
  );
}
