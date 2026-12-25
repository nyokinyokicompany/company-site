"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

// 小さいロゴは名刺とそろえる。
export function LogoSprout() {
  return (
    <svg className="logo-sprout" viewBox="-33 -22 66 58" aria-hidden="true" focusable="false">
      <path d="M0 22 V-3" stroke="#559933" strokeWidth="5" strokeLinecap="round" />
      <path d="M-1 4 C-25 4 -30 -10 -30 -19 C-12 -19 -1 -13 -1 4 Z" fill="#62b542" />
      <path d="M1 4 C25 4 30 -10 30 -19 C12 -19 1 -13 1 4 Z" fill="#96ce34" />
      <circle cy="25" r="9" fill="#ffc72d" stroke="#ffffff" strokeWidth="2" />
    </svg>
  );
}

// 茎の曲線に沿って、左からの光と根元の陰を重ねる。
function Stem() {
  return (
    <svg className="stem" viewBox="0 0 100 150" fill="none">
      <defs>
        <linearGradient id="stalk">
          <stop stopColor="#66810c" />
          <stop offset=".25" stopColor="#afc427" />
          <stop offset=".7" stopColor="#8daa10" />
          <stop offset="1" stopColor="#4c7206" />
        </linearGradient>
        <linearGradient id="root" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".5" stopColor="#466700" stopOpacity="0" />
          <stop offset="1" stopColor="#304900" stopOpacity=".92" />
        </linearGradient>
        <filter id="diffuse"><feGaussianBlur stdDeviation="2" /></filter>
        <path id="curve" d="M39 21 Q48 5 58 20 C40 61 70 92 60 144 Q52 150 39 144 C51 100 24 60 39 21Z" />
      </defs>
      <use href="#curve" fill="url(#stalk)" />
      <path stroke="#476104" strokeWidth="5" filter="url(#diffuse)" d="M55 18 C36 61 66 92 56 143" />
      <path stroke="#ebef78" strokeWidth="6" filter="url(#diffuse)" d="M45 20 C30 60 57 100 45 142" />
      <path stroke="#f3f993" opacity=".68" d="M42 21 C32 51 45 77 47 102" />
      <use href="#curve" fill="url(#root)" />
    </svg>
  );
}

function followPointer(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== "mouse") return;
  const scene = event.currentTarget;
  const box = scene.getBoundingClientRect();
  scene.style.setProperty("--x", String((event.clientX - box.left) / box.width - 0.5));
  scene.style.setProperty("--y", String((event.clientY - box.top) / box.height - 0.5));
}

export function HeroSprout() {
  const button = useRef<HTMLButtonElement>(null);
  const [round, setRound] = useState(0);

  // 別タブやスクロール位置の復元で、見える前に育ち終わるのを防ぐ。
  useEffect(() => {
    if (round !== 0 || !button.current) return;
    let inView = !("IntersectionObserver" in window);
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (!inView || document.hidden || document.readyState !== "complete") return;
      // 先に押された場合は手動再生を優先する。
      timer = window.setTimeout(() => setRound((n) => n || 1), 300);
    }

    const observer = inView ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    observer?.observe(button.current);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("load", schedule);
    schedule();
    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("load", schedule);
    };
  }, [round]);

  return (
    <button
      ref={button}
      type="button"
      className="hero-sprout"
      aria-label="若葉をもう一度生やす"
      onClick={() => setRound((n) => n + 1)}
      onPointerMove={followPointer}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--x");
        currentTarget.style.removeProperty("--y");
      }}
    >
      <span className="scene" aria-hidden="true">
        <span key={round} className="growth" data-waiting={round === 0 ? "" : undefined}>
          <span className="old-soldier" />
          <span className="moss" />
          <span className="shade" />
          <span className="plant">
            <span className="stalk">
              <Stem />
              <span className="leaf left" />
              <span className="leaf right" />
            </span>
          </span>
          <span className="pop pop-grow">にょき にょき〜</span>
          <span className="pop pop-burst">ポン！</span>
          <span className="sparks">
            <i /><i /><i /><i /><i /><i />
          </span>
        </span>
        <span className="gleam" />
        <span className="gleam small" />
        <span className="gleam gold" />
      </span>
      <span className="again" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10a8.2 8.2 0 1 0-1.6 7.5M20 4v6h-6" />
        </svg>
      </span>
    </button>
  );
}
