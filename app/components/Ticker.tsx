"use client";

import Marquee from "react-fast-marquee";

const ITEMS = [
  "PORTIX OS",
  "KERNEL x86_64",
  "RUST",
  "FREESTANDING",
  "BUILD: NIGHTLY",
  "NO_STD",
  "BUDDY ALLOCATOR",
  "VGA FRAMEBUFFER",
];

export default function Ticker() {
  return (
    <div className="border-y border-zinc-800 py-2.5 overflow-hidden">
      <Marquee speed={40} gradient={false} autoFill>
        {ITEMS.map((item, i) => (
          <span
            key={i}
            className="font-mono text-xs text-zinc-600 tracking-widest uppercase"
          >
            {item}
            <span className="mx-6 text-zinc-800">—</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}