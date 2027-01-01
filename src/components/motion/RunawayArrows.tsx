"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/*
 * Стрілочки-втікачі біля заголовка: тікають від курсора чи дотику в межах своєї смуги, повертаються
 * і знову показують на картки кейсів. Декоративні: не ловлять кліків. Зі зменшеним рухом стоять на місці.
 */

// Де лежить кожна стрілочка у смузі: частки вільної ширини й висоти.
const homes = [
  [0.04, 0.6],
  [0.2, 0.05],
  [0.4, 0.75],
  [0.56, 0.2],
  [0.76, 0.9],
  [0.96, 0.35],
];

const reach = 80; // з якої відстані стрілочка помічає курсор, px
const leap = 72; // наскільки відстрибує, px

export function RunawayArrows() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const field = scope.current;
      if (!field) return;
      const arrows = gsap.utils.toArray<HTMLElement>("[data-arrow]", field);
      const page = field.closest("main");

      // Кут від дому стрілочки до найближчої по горизонталі картки. Без карток — донизу.
      const aim = (arrow: HTMLElement) => {
        const box = field.getBoundingClientRect();
        const x = box.left + arrow.offsetLeft + arrow.offsetWidth / 2;
        const y = box.top + arrow.offsetTop + arrow.offsetHeight / 2;
        let best = { angle: 90, gap: Infinity };
        page?.querySelectorAll<HTMLElement>('[data-reveal="card"]').forEach((element) => {
          const card = element.getBoundingClientRect();
          const dx = card.left + card.width / 2 - x;
          const angle = (Math.atan2(card.top + card.height / 2 - y, dx) * 180) / Math.PI;
          if (card.width && Math.abs(dx) < best.gap) best = { angle, gap: Math.abs(dx) };
        });
        return best.angle;
      };

      const queries = { motion: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" };
      gsap.matchMedia().add(queries, (context) => {
        const calm = Boolean(context.conditions?.calm);
        const point = () => arrows.forEach((arrow) => gsap.set(arrow, { x: 0, y: 0, rotation: aim(arrow) }));

        // Спрацьовує одразу, а також коли змінилася ширина чи сторінку знову показали.
        const resize = new ResizeObserver(() => {
          if (field.clientWidth) point();
        });
        resize.observe(field);
        if (calm) return () => resize.disconnect();

        const returns = arrows.map((arrow) =>
          gsap
            .delayedCall(0.9, () => {
              gsap.to(arrow, {
                x: 0,
                y: 0,
                rotation: `${aim(arrow)}_short`,
                duration: 0.8,
                ease: "back.out(1.4)",
                overwrite: true,
              });
            })
            .pause(),
        );

        const scare = (event: PointerEvent) => {
          const box = field.getBoundingClientRect();
          if (!box.width) return;
          const px = event.clientX - box.left;
          const py = event.clientY - box.top;
          arrows.forEach((arrow, index) => {
            const homeX = arrow.offsetLeft + arrow.offsetWidth / 2;
            const homeY = arrow.offsetTop + arrow.offsetHeight / 2;
            const dx = homeX + Number(gsap.getProperty(arrow, "x")) - px;
            const dy = homeY + Number(gsap.getProperty(arrow, "y")) - py;
            const distance = Math.hypot(dx, dy);
            if (distance > reach) return;
            const ux = distance ? dx / distance : 1;
            const uy = distance ? dy / distance : 0;
            const halfX = arrow.offsetWidth / 2;
            const halfY = arrow.offsetHeight / 2;
            const limitX = gsap.utils.clamp(halfX, box.width - halfX);
            const limitY = gsap.utils.clamp(halfY, box.height - halfY);
            let x = limitX(px + dx + ux * leap);
            const y = limitY(py + dy + uy * leap);
            // Загнана в кут: перестрибує на інший бік від курсора.
            if (Math.hypot(x - px, y - py) < reach / 2) x = limitX(px - Math.sign(ux || 1) * reach);
            gsap.to(arrow, {
              x: x - homeX,
              y: y - homeY,
              rotation: `${(Math.atan2(uy, ux) * 180) / Math.PI}_short`,
              duration: 0.35,
              ease: "power3.out",
              overwrite: true,
            });
            returns[index].restart(true);
          });
        };

        // Слухаємо вікно: сама смуга прозора для курсора й пальця.
        window.addEventListener("pointermove", scare, { passive: true });
        window.addEventListener("pointerdown", scare, { passive: true });

        return () => {
          resize.disconnect();
          window.removeEventListener("pointermove", scare);
          window.removeEventListener("pointerdown", scare);
          returns.forEach((call) => call.kill());
          gsap.killTweensOf(arrows);
        };
      });
    },
    { scope },
  );

  return (
    <div ref={scope} data-hero="text" aria-hidden="true" className="pointer-events-none relative h-16 flex-1 md:max-w-md">
      {homes.map(([x, y]) => (
        <span
          key={x}
          data-arrow
          className="absolute size-6 text-accent"
          style={{ left: `calc((100% - 1.5rem) * ${x})`, top: `calc((100% - 1.5rem) * ${y})` }}
        >
          <svg viewBox="0 0 24 24" className="size-full fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 13C8 11 13 11 20 12M14 6L21 12L14 18" />
          </svg>
        </span>
      ))}
    </div>
  );
}
