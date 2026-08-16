import type { ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  className?: string;
  slow?: boolean;
};

export function Marquee({ items, className = "", slow = false }: MarqueeProps) {
  const loop = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${slow ? "marquee-track-slow" : "marquee-track"}`}
      >
        {loop.map((item, index) => (
          <div key={index} className="flex items-center">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
