"use client";

import { useRef, type CSSProperties } from "react";
import { Button } from "@/components/Button";
import { Draggable, gsap, useGSAP } from "@/lib/gsap";
import { deskItems, DeskSurface } from "./DeskItems";

/*
 * «Наведи порядок»: предмети стоять на місцях, відвідувач тягає їх по всій видимій сторінці,
 * а кнопка повертає кожен на місце. Місця задає CSS (.desk у globals.css), безлад — це зсуви x, y від них.
 * Зі зменшеним рухом предмети не нахиляються й повертаються одразу.
 */

const maxTilt = 8; // нахил під час перетягування, градуси

const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

// Сцена: 1000×470 на широкому екрані, 400×470 на телефоні.
function placement({ width, wide, narrow }: (typeof deskItems)[number]) {
  return {
    "--x": percent(wide[0], 1000),
    "--y": percent(wide[1], 470),
    "--w": percent(width, 1000),
    ...(narrow && {
      "--nx": percent(narrow[0], 400),
      "--ny": percent(narrow[1], 470),
      "--nw": percent(width, 400),
    }),
  } as CSSProperties;
}

export function TidyDesk() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const desk = scope.current?.querySelector<HTMLElement>("[data-desk]");
      if (!desk) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-desk-item]", desk);

      // Інша ширина — інша сцена: старі зсуви вже не пасують, тому все стає на місця.
      let width = 0;
      const resize = new ResizeObserver(() => {
        // Ширина 0: Next сховав сторінку.
        if (!desk.clientWidth || desk.clientWidth === width) return;
        if (width) gsap.set(items, { x: 0, y: 0, rotation: 0, overwrite: true });
        width = desk.clientWidth;
      });
      resize.observe(desk);

      const draggables = Draggable.create(items, {
        type: "x,y",
        cursor: "grab",
        activeCursor: "grabbing",
        onPress() {
          const item = this.target as HTMLElement;
          gsap.killTweensOf(item);
          // Межі — видима частина сторінки. Запас на те, що нахилений предмет ширший за себе.
          const box = item.getBoundingClientRect();
          const pad = (Math.max(box.width, box.height) * Math.sin((maxTilt * Math.PI) / 180)) / 2;
          this.applyBounds({
            minX: Math.min(this.x, this.x - box.left + pad),
            maxX: Math.max(this.x, this.x + document.documentElement.clientWidth - box.right - pad),
            minY: Math.min(this.y, this.y - box.top + pad),
            maxY: Math.max(this.y, this.y + window.innerHeight - box.bottom - pad),
          });
        },
        onDragStart() {
          if (isCalm()) return;
          gsap.to(this.target, { rotation: gsap.utils.random(-maxTilt, maxTilt), duration: 0.2, overwrite: "auto" });
        },
      });

      return () => {
        resize.disconnect();
        draggables.forEach((draggable) => draggable.kill());
        gsap.killTweensOf(items);
      };
    },
    { scope },
  );

  // Політ зупиняє прибирання useGSAP (killTweensOf), тому contextSafe тут не потрібен.
  function tidy() {
    const items = gsap.utils.toArray<HTMLElement>("[data-desk-item]", scope.current);
    const home = { x: 0, y: 0, rotation: 0, overwrite: true };
    if (isCalm()) {
      gsap.set(items, home);
      gsap.set(items, { clearProps: "zIndex" });
      return;
    }
    // Без перельоту: з ним предмет біля краю міг би вискочити за екран.
    gsap.to(items, {
      ...home,
      duration: 0.9,
      ease: "power3.inOut",
      stagger: 0.04,
      onComplete: () => {
        gsap.set(items, { clearProps: "zIndex" });
      },
    });
  }

  return (
    <div ref={scope} className="flex flex-col items-start gap-4">
      <div data-desk aria-hidden="true" className="desk relative w-full">
        <DeskSurface />
        {deskItems.map((item) => (
          <div
            key={item.key}
            data-desk-item
            className={`desk-item select-none ${item.narrow ? "" : "hidden md:block"}`}
            style={placement(item)}
          >
            {item.art}
          </div>
        ))}
      </div>
      <Button variant="secondary" onClick={tidy}>
        Навести порядок
      </Button>
    </div>
  );
}
