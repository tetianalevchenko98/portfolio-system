"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CatPaw } from "./CatPaw";

/*
 * Лапка, що виглядає з-за верхнього краю кнопки й торкається курсора. Стан самої кнопки лишається на Tailwind.
 * Лише для мишки: на тач-екранах її немає. Вона не ловить кліків і заходить на кнопку тільки до тексту.
 * Зі зменшеним рухом лише проявляється там, де курсор увійшов.
 */
export function PawHover({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const area = scope.current;
      const paw = area?.querySelector<HTMLElement>("[data-paw]");
      const art = paw?.firstElementChild;
      if (!area || !paw || !art) return;

      const queries = { motion: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" };
      gsap.matchMedia().add(queries, (context) => {
        const calm = Boolean(context.conditions?.calm);
        gsap.set(paw, { xPercent: -50, autoAlpha: 0 });
        // Лапка схована нижче краю рамки, яка її обрізає.
        if (!calm) gsap.set(art, { yPercent: 100 });
        const follow = gsap.quickTo(paw, "x", { duration: 0.25, ease: "power3.out" });

        // Від країв відступаємо, щоб лапка не звисала з круглого кута.
        const position = (event: PointerEvent) => {
          const box = area.getBoundingClientRect();
          return gsap.utils.clamp(24, box.width - 24, event.clientX - box.left);
        };

        const enter = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const x = position(event);
          gsap.set(paw, { x });
          follow(x, x);
          gsap.to(paw, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
          if (!calm) gsap.to(art, { yPercent: 0, duration: 0.35, ease: "back.out(2)", overwrite: true });
        };
        const move = (event: PointerEvent) => {
          if (event.pointerType === "mouse") follow(position(event));
        };
        const leave = () => {
          gsap.to(paw, { autoAlpha: 0, duration: 0.2, delay: calm ? 0 : 0.1, overwrite: "auto" });
          if (!calm) gsap.to(art, { yPercent: 100, duration: 0.25, ease: "power2.in", overwrite: true });
        };

        area.addEventListener("pointerenter", enter);
        if (!calm) area.addEventListener("pointermove", move);
        area.addEventListener("pointerleave", leave);

        return () => {
          area.removeEventListener("pointerenter", enter);
          area.removeEventListener("pointermove", move);
          area.removeEventListener("pointerleave", leave);
          // Твіни з обробників контекст не записує, тому прибираємо самі.
          gsap.killTweensOf([paw, art]);
          gsap.set([paw, art], { clearProps: "all" });
        };
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="relative flex flex-col">
      {children}
      <span data-paw aria-hidden="true" className="pointer-events-none invisible absolute -top-6 left-0 overflow-hidden">
        <CatPaw />
      </span>
    </div>
  );
}
