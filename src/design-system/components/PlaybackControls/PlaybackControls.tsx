import * as React from "react";
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { ToggleGroup, ToggleGroupItem } from "../ToggleGroup";

export interface PlaybackControlsProps extends React.HTMLAttributes<HTMLDivElement> {
  playing: boolean;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onFirst?: () => void;
  onLast?: () => void;
  atStart?: boolean;
  atEnd?: boolean;
  /** Multiplicadores ofrecidos. Omítelo para no mostrar el selector. */
  speeds?: readonly number[];
  speed?: number;
  onSpeedChange?: (speed: number) => void;
}

/**
 * Transporte para una reproducción paso a paso: ir al principio, atrás,
 * reproducir o pausar, adelante, ir al final, y el multiplicador de velocidad.
 *
 * El botón de reproducir es el único `primary`: es la acción principal y así
 * se distingue de los saltos, que son secundarios.
 *
 * Las teclas se enlazan fuera de aquí (el reproductor las escucha en `window`),
 * así que los botones solo necesitan nombre accesible, no atajo propio.
 */
export const PlaybackControls = React.forwardRef<HTMLDivElement, PlaybackControlsProps>(
  (
    {
      className,
      playing,
      onToggle,
      onPrev,
      onNext,
      onFirst,
      onLast,
      atStart = false,
      atEnd = false,
      speeds,
      speed = 1,
      onSpeedChange,
      ...props
    },
    ref,
  ) => (
    <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
      {onFirst && (
        <Button variant="ghost" size="sm" aria-label="First step" disabled={atStart} onClick={onFirst}>
          <ChevronFirst aria-hidden="true" />
        </Button>
      )}

      <Button variant="ghost" size="sm" aria-label="Previous step" disabled={atStart} onClick={onPrev}>
        <ChevronLeft aria-hidden="true" />
      </Button>

      <Button
        variant="primary"
        size="sm"
        aria-label={playing ? "Pause" : "Play"}
        aria-pressed={playing}
        onClick={onToggle}
        className="w-20"
      >
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        {playing ? "Pause" : "Play"}
      </Button>

      <Button variant="ghost" size="sm" aria-label="Next step" disabled={atEnd} onClick={onNext}>
        <ChevronRight aria-hidden="true" />
      </Button>

      {onLast && (
        <Button variant="ghost" size="sm" aria-label="Last step" disabled={atEnd} onClick={onLast}>
          <ChevronLast aria-hidden="true" />
        </Button>
      )}

      {speeds && speeds.length > 0 && onSpeedChange && (
        <ToggleGroup
          type="single"
          variant="segmented"
          aria-label="Playback speed"
          value={String(speed)}
          onValueChange={(v) => v && onSpeedChange(Number(v))}
          className="ml-1"
        >
          {speeds.map((s) => (
            <ToggleGroupItem key={s} value={String(s)} aria-label={`${s} times speed`}>
              {s}×
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
    </div>
  ),
);
PlaybackControls.displayName = "PlaybackControls";
