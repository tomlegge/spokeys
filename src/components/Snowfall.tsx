import type { CSSProperties } from "react";

/** Fixed spread of flakes, so re-renders don't make the snow jump. */
const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: `${5 + ((i * 7) % 6)}px`,
  duration: `${10 + ((i * 5) % 9)}s`,
  delay: `${-((i * 11) % 19)}s`,
  drift: `${((i * 13) % 60) - 30}px`,
}));

/** Decorative only: ignores clicks, and is hidden for reduced motion. */
export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          style={
            {
              left: f.left,
              width: f.size,
              height: f.size,
              animationDuration: f.duration,
              animationDelay: f.delay,
              "--drift": f.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
