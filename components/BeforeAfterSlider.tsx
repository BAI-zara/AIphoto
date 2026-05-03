"use client";

import { useState } from "react";

type BeforeAfterSliderProps = {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
};

export function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Original",
  afterLabel = "Generated"
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="w-full">
      <div className="relative aspect-[4/5] min-h-[360px] overflow-hidden rounded-xl bg-mist shadow-soft">
        <img
          src={before}
          alt={beforeLabel}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={after}
            alt={afterLabel}
            className="h-full w-full object-cover"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 w-1 bg-white shadow-[0_0_0_1px_rgba(17,24,39,0.12)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-ink shadow-soft">
            ||
          </div>
        </div>
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm">
          {afterLabel}
        </div>
        <div className="absolute bottom-4 right-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white">
          {beforeLabel}
        </div>
        <input
          aria-label="Compare original and generated image"
          type="range"
          min="18"
          max="82"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="absolute inset-x-4 bottom-4 h-10 cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
