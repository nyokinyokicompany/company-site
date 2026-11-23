"use client";

import { useState } from "react";

const sparks = [
  { x: -30, y: 2, color: "#ffd84d" },
  { x: -26, y: -15, color: "#ff91ad" },
  { x: -15, y: -26, color: "#78d66e" },
  { x: 0, y: -30, color: "#ffd84d" },
  { x: 15, y: -26, color: "#ff91ad" },
  { x: 26, y: -15, color: "#78d66e" },
  { x: 30, y: 2, color: "#ffd84d" },
];

// 名刺の表にある若葉。種→茎→葉の順に「にょきにょき〜ポン！」と生える。
function SproutSvg({ className, withSparks }: { className: string; withSparks?: boolean }) {
  return (
    <svg className={`${className} grow`} viewBox="-33 -22 66 58" aria-hidden="true" focusable="false">
      <g className="sway">
        <g className="wig">
          <path className="stem" d="M0 22 V-3" stroke="#4f9e42" strokeWidth="4" strokeLinecap="round" />
          <path className="lf l" d="M-1 4 C-25 4 -30 -10 -30 -19 C-12 -19 -1 -13 -1 4 Z" fill="#78d66e" />
          <path className="lf r" d="M1 4 C25 4 30 -10 30 -19 C12 -19 1 -13 1 4 Z" fill="#78d66e" />
        </g>
      </g>
      <circle className="seed" cy="25" r="9" fill="#ffd84d" stroke="#ffffff" strokeWidth="2" />
      {withSparks && (
        <g className="sparks">
          {sparks.map((s) => (
            <circle
              key={`${s.x},${s.y}`}
              className="spk"
              r="2.6"
              cy="-6"
              fill={s.color}
              style={{ "--x": `${s.x}px`, "--y": `${s.y}px` } as React.CSSProperties}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

export function LogoSprout() {
  return <SproutSvg className="logo-sprout" />;
}

export function HeroSprout() {
  // keyを変えると描き直されて、アニメーションが最初からもう一度流れる。
  const [round, setRound] = useState(0);
  return (
    <button
      type="button"
      className="hero-sprout"
      aria-label="若葉をもう一度生やす"
      onClick={() => setRound((n) => n + 1)}
    >
      <span key={round} className="hero-sprout-inner">
        <span className="pop pop-grow" aria-hidden="true">にょき にょき〜</span>
        <span className="pop pop-burst" aria-hidden="true">ポン！</span>
        <SproutSvg className="big-sprout" withSparks />
      </span>
    </button>
  );
}
