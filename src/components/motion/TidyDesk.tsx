"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Draggable, gsap, useGSAP } from "@/lib/gsap";
import { deskItems } from "./DeskItems";

/*
 * «Наведи порядок»: предмети лежать безладно, їх можна тягати мишкою чи пальцем, а кнопка складає їх у ряд.
 * Ряд задає сітка в CSS, безлад — це зсуви від місць у ній. Тягати можна лише в межах стільниці,
 * тому предмети не закривають текст і кнопку блоку. Зі зменшеним рухом стають на місця одразу, без польоту.
 */

// Для кожного предмета: біля якого місця в ряду він лежить, зсув убік (частка ширини), зсув угору-вниз (px), поворот.
const mess = [
  { slot: 1, dx: 0.3, y: -18, rotation: -18 },
  { slot: 0, dx: -0.2, y: 20, rotation: 34 },
  { slot: 3, dx: 0.4, y: 12, rotation: -52 },
  { slot: 2, dx: -0.4, y: -20, rotation: 22 },
  { slot: 5, dx: 0.1, y: 18, rotation: -34 },
  { slot: 4, dx: -0.1, y: -12, rotation: 48 },
];

const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function TidyDesk() {
  const scope = useRef<HTMLDivElement>(null);
  const [tidy, setTidy] = useState(false);
  // Обробники GSAP читають поточний стан звідси; після повернення на сторінку він той самий.
  const tidyRef = useRef(false);

  function place(animate: boolean) {
    const desk = scope.current?.querySelector<HTMLElement>("[data-desk]");
    // Ширина 0: Next сховав сторінку, міряти нічого.
    if (!desk?.clientWidth) return;
    const items = gsap.utils.toArray<HTMLElement>("[data-desk-item]", desk);
    const to = items.map((item, index) => {
      if (tidyRef.current) return { x: 0, y: 0, rotation: 0 };
      const { slot, dx, y, rotation } = mess[index];
      const half = item.offsetWidth / 2;
      // Повернутий предмет ширший за себе, тому від краю тримаємо запас.
      const reach = half * 1.42;
      const target = items[slot].offsetLeft + half + dx * item.offsetWidth;
      return { x: gsap.utils.clamp(reach, desk.clientWidth - reach, target) - (item.offsetLeft + half), y, rotation };
    });
    items.forEach((item, index) => {
      if (animate && !isCalm()) {
        gsap.to(item, { ...to[index], duration: 0.7, delay: index * 0.05, ease: "back.inOut(1.2)", overwrite: true });
      } else {
        gsap.set(item, { ...to[index], overwrite: true });
      }
    });
  }

  useGSAP(
    () => {
      const desk = scope.current?.querySelector<HTMLElement>("[data-desk]");
      if (!desk) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-desk-item]", desk);

      let width = 0;
      const resize = new ResizeObserver(() => {
        if (!desk.clientWidth || desk.clientWidth === width) return;
        width = desk.clientWidth;
        place(false);
      });
      resize.observe(desk);

      const draggables = Draggable.create(items, {
        type: "x,y",
        bounds: desk,
        cursor: "grab",
        activeCursor: "grabbing",
        onDragStart() {
          gsap.killTweensOf(this.target);
          // Щось посунули — знову безлад, наступне натискання кнопки прибирає.
          tidyRef.current = false;
          setTidy(false);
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
  function toggle() {
    tidyRef.current = !tidyRef.current;
    setTidy(tidyRef.current);
    place(true);
  }

  return (
    <div ref={scope} className="flex flex-col items-start gap-4">
      <div
        data-desk
        aria-hidden="true"
        className="relative grid w-full grid-cols-6 justify-items-center gap-2 rounded-card border border-dashed border-line py-8"
      >
        {deskItems.map((item) => (
          <div key={item.key} data-desk-item className="w-full max-w-12 select-none">
            {item}
          </div>
        ))}
      </div>
      <Button variant="secondary" onClick={toggle} aria-pressed={tidy}>
        Навести порядок
      </Button>
    </div>
  );
}
