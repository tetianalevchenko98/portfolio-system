"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CatPawShape } from "./CatPaw";

/*
 * Ілюстрація сторінки 404: котяча лапка скидає сторінку зі столу, аркуш падає й перекидається.
 * Розмітка — це кінцевий кадр (аркуш на підлозі), анімація починається зі столу.
 * Зі зменшеним рухом ілюстрація лише проявляється.
 */
export function FallingPage() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const paw = root.querySelector("[data-paw-art]");
      const sheet = root.querySelector("[data-sheet]");
      const swoosh = root.querySelector("[data-swoosh]");

      const queries = { motion: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" };
      gsap.matchMedia().add(queries, (context) => {
        gsap.fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.6 });
        if (context.conditions?.calm) return;

        gsap
          .timeline({ delay: 0.5 })
          .set(sheet, { x: -80, y: -120, rotation: -12, transformOrigin: "50% 50%" }, 0)
          .set(swoosh, { opacity: 0 }, 0)
          .set(paw, { x: -28 }, 0)
          // Штовхає: спершу повільно, потім рішуче.
          .to(paw, { x: -18, duration: 0.25, ease: "power1.out" }, 0.3)
          .to(sheet, { x: -70, duration: 0.25, ease: "power1.out" }, 0.3)
          .to(paw, { x: 0, duration: 0.25, ease: "power2.in" }, 0.85)
          .to(sheet, { x: -52, rotation: 8, duration: 0.25, ease: "power2.in" }, 0.85)
          // Падає й перекидається. 360 разом із нахилом у розмітці дає той самий кут.
          .to(sheet, { x: 0, duration: 0.8, ease: "power1.out" }, 1.1)
          .to(sheet, { y: 0, duration: 0.8, ease: "power2.in" }, 1.1)
          .to(sheet, { rotation: 360, duration: 0.8, ease: "none" }, 1.1)
          .to(swoosh, { opacity: 1, duration: 0.3 }, 1.4)
          .to(sheet, { y: -10, duration: 0.15, ease: "power2.out" })
          .to(sheet, { y: 0, duration: 0.2, ease: "power2.in" });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} aria-hidden="true" className="w-full max-w-sm">
      <svg viewBox="0 0 320 220" className="block w-full fill-surface stroke-ink" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Підлога і стіл. */}
        <path d="M8 212H312" className="stroke-line" />
        <path d="M24 94V212M150 94V212" className="fill-none" />
        <rect x="-6" y="84" width="182" height="10" rx="5" />
        <g data-paw-art>
          <path d="M-40 45H116V67H-40" />
          {/* Та сама лапка, що й на головній, повернута пальцями праворуч. */}
          <g transform="translate(104 84) rotate(-90) scale(1.4)" strokeWidth="1.4">
            <CatPawShape />
          </g>
        </g>
        <path data-swoosh d="M196 92C212 102 222 116 226 132M214 82C236 94 250 112 254 134" className="fill-none stroke-ink-muted" />
        <g transform="translate(244 172)">
          <g data-sheet>
            <g transform="rotate(12)">
              <path d="M-26 -32H14L26 -20V32H-26Z" />
              <path d="M14 -32V-20H26" />
              <text y="2" textAnchor="middle" fontSize="20" className="fill-accent stroke-none font-heading">
                404
              </text>
              <path d="M-16 13H16M-16 21H8" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
