"use client";

import { useId, useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PawBeans, PawSilhouette } from "./CatPaw";

/*
 * Лапка полює за курсором з трьох боків кнопки: знизу, згори й справа, назустріч його руху.
 * Причаюється, стрибає, хапає курсор або промахується й шкрябає навздогін. Стан самої кнопки лишається на Tailwind.
 * Діє лише у відступах між краєм і текстом та ззовні: текст не закриває ніколи. Коли курсор над текстом,
 * чатує біля найближчого краю й шкрябає по ньому.
 * На тач-екранах з'являється при натисканні. Зі зменшеним рухом не рухається взагалі:
 * лише плавно проявляється на місці біля нижнього краю й так само зникає.
 * Шар декоративний: не ловить кліків і ширший за кнопку лише на 16px, тому горизонтального скролу не дає.
 */

const sides = ["bottom", "top", "right"] as const;
type Side = (typeof sides)[number];
type Phase = "rest" | "lurk" | "strike" | "grip" | "miss" | "scratch" | "back";

const size = 26; // розмір лапки
const slow = 3; // що більше, то повільніше полює
const bleed = { x: 16, y: 32 }; // наскільки шар виходить за кнопку, px (-inset-x-4, -inset-y-8)
const edge = 32; // права лапка не заходить далі цього відступу від краю, px (px-8 кнопки)
const linger = 1.8; // скільки лапка ще полює після короткого дотику, с

type Paw = {
  side: Side;
  x: number | null;
  y: number;
  slide: number;
  open: number;
  rects: SVGRectElement[];
  arms: SVGPathElement[];
  outlines: SVGGElement[];
  lights: SVGGElement[];
  toes: SVGGElement[];
  beanShade: SVGGElement;
  beans: SVGGElement;
};

const set = (element: Element, attributes: Record<string, string | number>) => {
  for (const key in attributes) element.setAttribute(key, String(attributes[key]));
};

export function PawHover({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const area = scope.current;
      const layer = area?.querySelector<SVGSVGElement>("[data-paw-layer]");
      const button = area?.firstElementChild as HTMLElement | null;
      if (!area || !layer || !button) return;

      const queries = { motion: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" };
      gsap.matchMedia().add(queries, (context) => {
        const calm = Boolean(context.conditions?.calm);
        const all = <T extends Element>(root: Element, selector: string) => Array.from(root.querySelectorAll<T>(selector));
        const paws = Object.fromEntries(
          sides.map((side) => {
            const group = layer.querySelector(`[data-side="${side}"]`)!;
            const paw: Paw = {
              side,
              x: null,
              y: 0,
              slide: 0,
              open: 1,
              rects: all(layer, `[data-clip="${side}"] rect`),
              arms: all(group, "[data-arm]"),
              outlines: all(group, "[data-body]"),
              lights: all(group, "[data-light]"),
              toes: all(group, "[data-toes]"),
              beanShade: group.querySelector("[data-bean-shade]")!,
              beans: group.querySelector("[data-beans]")!,
            };
            return [side, paw];
          }),
        ) as Record<Side, Paw>;

        // Без руху видимість керується лише прозорістю всього шару.
        if (calm) gsap.set(layer, { autoAlpha: 0 });

        let on = false;
        // Підказка: лапка визирає знизу, доки кнопку ще не чіпали. Лише там, де є мишка.
        let hint = window.matchMedia("(hover: hover)").matches;
        let ticking = false;
        let last = 0;
        // Курсор відносно кнопки та його швидкість, px/с.
        let mx = 0;
        let my = 0;
        let vx = 0;
        let vy = 0;
        let seen = 0;
        let client = { x: 0, y: 0 };
        let phase: Phase = "rest";
        let since = 0;
        let wait = 0;
        let cat = paws.bottom;
        let from = [0, 0];
        let goal = [0, 0];
        // Прямокутник тексту в пікселях кнопки: туди лапка не заходить.
        let text = { left: 0, right: 0, top: 0, bottom: 0 };

        const measure = () => {
          const range = document.createRange();
          range.selectNodeContents(button);
          const box = button.getBoundingClientRect();
          const words = range.getBoundingClientRect();
          const kx = button.offsetWidth / box.width;
          const ky = button.offsetHeight / box.height;
          text = {
            left: (words.left - box.left) * kx,
            right: (words.right - box.left) * kx,
            top: (words.top - box.top) * ky,
            bottom: (words.bottom - box.top) * ky,
          };
        };
        const overText = () => mx > text.left && mx < text.right && my > text.top && my < text.bottom;

        // Не пускає лапку на текст: запас — найдальший пальчик з обводкою.
        const keepOff = (paw: Paw) => {
          const reach = (size / 106) * 68 * Math.max(paw.open, 1) + 2;
          if (paw.side === "top") paw.y = Math.min(paw.y, text.top - reach);
          else if (paw.side === "bottom") paw.y = Math.max(paw.y, text.bottom + reach);
          else paw.x = Math.max(paw.x!, text.right + reach, button.offsetWidth - edge);
        };

        // З якого боку нападати: назустріч руху курсора.
        const pick = (stay = false): Paw => {
          // Курсор над текстом: найближчий край.
          if (overText()) {
            const w = button.offsetWidth;
            const h = button.offsetHeight;
            if (w - mx < Math.min(my, h - my)) return paws.right;
            return my < h / 2 ? paws.top : paws.bottom;
          }
          if (Math.hypot(vx, vy) < 50) {
            if (stay) return cat;
            // Курсор стоїть: щоразу з іншого боку.
            return paws[gsap.utils.random(sides.filter((side) => side !== cat.side))];
          }
          if (Math.abs(vx) > Math.abs(vy) * 1.3) {
            if (vx > 0) return paws.right;
            if (stay && cat.side !== "right") return cat;
            return cat.side === "bottom" ? paws.top : paws.bottom;
          }
          return vy > 0 ? paws.bottom : paws.top;
        };

        const draw = (paw: Paw, root: number[], w: number, h: number, r: number) => {
          const u = size / 106;
          const far = 600;
          const x = paw.x!;
          const y = paw.y;
          // Видно на кнопці та з протилежного боку, але не за краєм, з-за якого лапка вилазить.
          set(paw.rects[0], { x: 0, y: 0, width: w, height: h, rx: r });
          set(
            paw.rects[1],
            paw.side === "right"
              ? { x: -far, y: -far, width: far + w - r, height: far * 2 + h }
              : { x: -far, width: far * 2 + w, y: paw.side === "top" ? r : -far, height: far + h - r },
          );
          const angle = (Math.atan2(y - root[1], x - root[0]) * 180) / Math.PI + 90;
          // Рука гнеться плавно: контрольна точка лежить на прямій від краю.
          const middle = paw.side === "right" ? [(x + root[0]) / 2, root[1]] : [root[0], (y + root[1]) / 2];
          const d = `M${root}Q${middle} ${x} ${y}`;
          const [outline, shade, light] = paw.arms;
          set(outline, { d, "stroke-width": 68 * u });
          set(shade, { d, "stroke-width": 56 * u });
          set(light, { d, "stroke-width": 44 * u, transform: `translate(${-3 * u} ${-6 * u})` });
          const place = (dx: number, dy: number, scale: number) =>
            `translate(${x + dx * u} ${y + dy * u}) rotate(${angle}) scale(${u * scale})`;
          paw.outlines.forEach((body) => set(body, { transform: place(0, 0, 1) }));
          paw.lights.forEach((body) => set(body, { transform: place(-3, -6, 0.88) }));
          set(paw.beanShade, { transform: place(1, 3, 1) });
          set(paw.beans, { transform: place(-2, -3, 0.94) });
          paw.toes.forEach((group) => set(group, { transform: `scale(${paw.open})` }));
        };

        const frame = () => {
          const w = button.offsetWidth;
          const h = button.offsetHeight;
          // Ширина 0: Next сховав сторінку.
          if (!w) return sleep();
          const now = performance.now();
          const dt = Math.min((now - last) / 1000 || 0.016, 0.032);
          last = now;
          const s = size;
          const r = Math.min(parseFloat(getComputedStyle(button).borderTopLeftRadius) || 0, h / 2, w / 2);
          if (now - seen > 60) {
            vx *= 0.85;
            vy *= 0.85;
          }

          if (calm) {
            // Лапки стоять: нижня визирає на своєму місці, решта за краєм. Змінюється лише прозорість.
            for (const paw of Object.values(paws)) {
              paw.slide = paw.side === "right" ? h / 2 : w - r * 1.3;
              const d = paw.side === "bottom" ? s * 0.15 : s;
              [paw.x, paw.y] =
                paw.side === "right" ? [w + d, paw.slide] : [paw.slide, paw.side === "top" ? -d : h + d];
              keepOff(paw);
              const root =
                paw.side === "right" ? [w + s * 2.4, paw.slide] : [paw.slide, paw.side === "top" ? -s * 2.4 : h + s * 2.4];
              draw(paw, root, w, h, r);
            }
            gsap.to(layer, { autoAlpha: on || hint ? 1 : 0, duration: 0.3, ease: "none", overwrite: "auto" });
            return sleep();
          }

          const along = (paw: Paw) =>
            paw.side === "right" ? gsap.utils.clamp(h * 0.4, h * 0.6, my) : gsap.utils.clamp(r, w - r, mx);
          const place = (paw: Paw, d: number) =>
            paw.side === "right" ? [w + d, paw.slide] : [paw.slide, paw.side === "top" ? -d : h + d];
          const next = (name: Phase, ms: number) => {
            phase = name;
            since = now;
            wait = ms;
            from = [cat.x!, cat.y];
          };
          const jumpTo = (paw: Paw) => {
            cat = paw;
            cat.slide = along(cat);
            [cat.x, cat.y] = place(cat, s);
          };

          for (const paw of Object.values(paws)) {
            if (paw.x !== null) continue;
            paw.slide = paw.side === "right" ? h / 2 : w - r * 1.3;
            [paw.x, paw.y] = place(paw, s);
          }

          const t = wait ? gsap.utils.clamp(0, 1, (now - since) / wait) : 1;
          const done = t === 1;
          const gap = Math.hypot(mx - cat.x!, my - cat.y);
          const fast = 1 - Math.exp(-dt * 13);
          const over = on && overText();

          if (!on) {
            if (phase !== "rest") next("rest", 0);
          } else if (over && (phase === "strike" || phase === "grip" || phase === "miss")) {
            // Курсор заліз на текст: лапка за ним не тягнеться.
            next("scratch", 1200);
          } else if (phase === "rest" && done) {
            jumpTo(pick());
            next("lurk", (230 + Math.random() * 160) * slow);
          } else if (phase === "lurk") {
            // Причаїлась: видно лише пальчики, тремтить.
            cat.slide += (along(cat) - cat.slide) * fast;
            const q = place(cat, s * 0.22 + Math.sin(now / 48) * s * 0.04 * t);
            cat.x! += (q[0] - cat.x!) * fast;
            cat.y += (q[1] - cat.y) * fast;
            const turn = now - since > 160 && t < 0.8 ? pick(true) : cat;
            if (turn !== cat) {
              // Курсор повернув: перебігає на інший бік.
              jumpTo(turn);
              next("lurk", 200 * slow);
            } else if (done && over) {
              next("scratch", 1200);
            } else if (done) {
              // Цілиться туди, де курсор зараз буде.
              const root = place(cat, s * 2.4);
              const ax = mx + gsap.utils.clamp(-34, 34, vx * 0.07);
              const ay = my + gsap.utils.clamp(-18, 18, vy * 0.07);
              const d = Math.hypot(ax - root[0], ay - root[1]) || 1;
              goal = [ax - ((ax - root[0]) / d) * s * 0.25, ay - ((ay - root[1]) / d) * s * 0.25];
              next("strike", 105 * slow + 50);
            }
          } else if (phase === "strike") {
            const e = 1 - Math.pow(1 - t, 3);
            cat.x = from[0] + (goal[0] - from[0]) * e;
            cat.y = from[1] + (goal[1] - from[1]) * e;
            if (done) {
              if (Math.hypot(mx - cat.x, my - cat.y) < s * 0.8) next("grip", 840);
              else next("miss", 260);
            }
          } else if (phase === "grip") {
            // Схопила й тягне до себе.
            const root = place(cat, s);
            const d = Math.hypot(root[0] - mx, root[1] - my) || 1;
            const pull = s * (0.15 + 0.4 * t);
            cat.x! += (mx + ((root[0] - mx) / d) * pull - cat.x!) * fast;
            cat.y += (my + ((root[1] - my) / d) * pull - cat.y) * fast;
            if (done || gap > s * 1.7) next("back", 170 * slow);
          } else if (phase === "miss") {
            // Промах: шкрябає навздогін.
            const d = gap || 1;
            const reach = Math.min(s * 0.8, d);
            const e = Math.sin((t * Math.PI) / 2);
            cat.x = from[0] + ((mx - cat.x!) / d) * reach * e * 0.6;
            cat.y = from[1] + ((my - cat.y) / d) * reach * e * 0.6;
            if (done) next("back", 170 * slow);
          } else if (phase === "scratch") {
            // Шкрябає по краю: туди-сюди вздовж нього, кігтиками від тексту назовні.
            const sweep = Math.sin(t * Math.PI * 6);
            const q = place(cat, s * 0.1 + Math.abs(sweep) * s * 0.2);
            const side = cat.side === "right" ? 1 : 0;
            const aside = along(cat) + sweep * s * 0.45;
            q[side] = aside;
            cat.slide += (along(cat) - cat.slide) * fast;
            cat.x! += (q[0] - cat.x!) * fast;
            cat.y += (q[1] - cat.y) * fast;
            const turn = pick(true);
            if (over && turn !== cat) {
              jumpTo(turn);
              next("lurk", 200 * slow);
            } else if (done || !over) next("back", 170 * slow);
          } else if (phase === "back") {
            const q = place(cat, s);
            const e = t * t * (3 - 2 * t);
            cat.x = from[0] + (q[0] - from[0]) * e;
            cat.y = from[1] + (q[1] - from[1]) * e;
            if (done) next("rest", (60 + Math.random() * 200) * slow);
          }

          let busy = on;
          for (const paw of Object.values(paws)) {
            if (phase === "rest" || paw !== cat) {
              // Решта лапок ховається; нижня може визирати.
              const out = paw.side === "bottom" && hint;
              const q = place(paw, out ? s * 0.15 : s);
              const k = 1 - Math.exp(-dt * 8);
              paw.x! += (q[0] - paw.x!) * k;
              paw.y += (q[1] - paw.y) * k;
              if (Math.hypot(q[0] - paw.x!, q[1] - paw.y) > 0.2) busy = true;
            }
            const want = paw === cat ? ({ strike: 1.18, miss: 1.12, grip: 0.8 } as Partial<Record<Phase, number>>)[phase] ?? 1 : 1;
            paw.open += (want - paw.open) * fast;
            keepOff(paw);
            draw(paw, place(paw, s * 2.4), w, h, r);
          }
          layer.style.visibility = "visible";
          if (!busy) sleep();
        };

        // Кадри йдуть від тікера GSAP і лише поки лапка рухається.
        const wake = () => {
          if (ticking) return;
          ticking = true;
          last = performance.now();
          gsap.ticker.add(frame);
        };
        function sleep() {
          ticking = false;
          gsap.ticker.remove(frame);
        }

        const aim = (event: PointerEvent, fresh: boolean) => {
          const box = button.getBoundingClientRect();
          const now = performance.now();
          const dt = Math.max(now - seen, 4) / 1000;
          // Натиснута кнопка трохи зменшена, тому перераховуємо у її власні пікселі.
          const x = ((event.clientX - box.left) * button.offsetWidth) / box.width;
          const y = ((event.clientY - box.top) * button.offsetHeight) / box.height;
          if (fresh) {
            vx = (event.movementX || 0) * 60;
            vy = (event.movementY || 0) * 60;
          } else if (dt < 0.2) {
            vx += ((x - mx) / dt - vx) * 0.35;
            vy += ((y - my) / dt - vy) * 0.35;
          }
          mx = x;
          my = y;
          seen = now;
          client = { x: event.clientX, y: event.clientY };
        };

        const stop = () => {
          on = false;
          wake();
        };
        const later = gsap.delayedCall(linger, stop).pause();

        const start = (event: PointerEvent) => {
          later.pause();
          // Міряємо заново: шрифт міг довантажитися вже після першого виміру.
          measure();
          // Мить, щоб зрозуміти напрямок.
          if (!on && phase === "rest") {
            since = performance.now();
            wait = 70;
          }
          aim(event, !on);
          on = true;
          hint = false;
          wake();
        };
        const near = (x: number, y: number) => {
          const m = 14; // ще трохи полює, коли курсор щойно вийшов за край
          return x >= -m && y >= -m && x <= button.offsetWidth + m && y <= button.offsetHeight + m;
        };
        const move = (event: PointerEvent) => {
          if (!on) return;
          aim(event, false);
          if (!near(mx, my)) stop();
        };
        const up = (event: PointerEvent) => {
          if (on && event.pointerType !== "mouse") later.restart(true);
        };
        const away = (event: PointerEvent) => {
          if (on && event.pointerType === "mouse") stop();
        };
        // Почався скрол пальцем: лапка відступає.
        const cancel = () => {
          if (on) stop();
        };
        // Кнопка виїхала з-під нерухомого курсора.
        const scroll = () => {
          if (!on || later.isActive()) return;
          const box = button.getBoundingClientRect();
          if (!near(client.x - box.left, client.y - box.top)) stop();
        };
        const focus = (event: FocusEvent) => {
          if (!(event.target as Element).matches(":focus-visible")) return;
          hint = true;
          wake();
        };
        const blur = () => {
          hint = false;
          wake();
        };

        area.addEventListener("pointerenter", start);
        area.addEventListener("pointerdown", start);
        area.addEventListener("focusin", focus);
        area.addEventListener("focusout", blur);
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerup", up);
        window.addEventListener("pointercancel", cancel);
        window.addEventListener("scroll", scroll, { passive: true });
        document.documentElement.addEventListener("pointerleave", away);

        // Спрацьовує одразу, а також коли змінилася ширина чи сторінку знову показали.
        const resize = new ResizeObserver(() => {
          measure();
          if (!on) for (const paw of Object.values(paws)) paw.x = null;
          wake();
        });
        resize.observe(button);

        return () => {
          resize.disconnect();
          sleep();
          later.kill();
          gsap.killTweensOf(layer);
          gsap.set(layer, { clearProps: "opacity,visibility" });
          area.removeEventListener("pointerenter", start);
          area.removeEventListener("pointerdown", start);
          area.removeEventListener("focusin", focus);
          area.removeEventListener("focusout", blur);
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          window.removeEventListener("pointercancel", cancel);
          window.removeEventListener("scroll", scroll);
          document.documentElement.removeEventListener("pointerleave", away);
        };
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="relative flex flex-col">
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute -inset-x-4 -inset-y-8 overflow-hidden">
        <svg data-paw-layer className="invisible block size-full">
          <g transform={`translate(${bleed.x} ${bleed.y})`}>
            {sides.map((side) => (
              <g key={side}>
                <clipPath id={`${id}${side}`} data-clip={side}>
                  <rect />
                  <rect />
                </clipPath>
                <g data-side={side} clipPath={`url(#${id}${side})`} className="fill-none" strokeLinecap="round">
                  {/* Контур, тінь, світло: рука й долоня в кожному шарі зливаються в одну форму. */}
                  <path data-arm className="stroke-ink" />
                  <g data-body className="fill-ink stroke-ink" strokeWidth="12">
                    <PawSilhouette />
                  </g>
                  <path data-arm className="stroke-line" />
                  <g data-body className="fill-line">
                    <PawSilhouette />
                  </g>
                  <path data-arm className="stroke-surface" />
                  <g data-light className="fill-surface">
                    <PawSilhouette />
                  </g>
                  <g data-bean-shade className="fill-ink">
                    <PawBeans />
                  </g>
                  <g data-beans className="fill-accent">
                    <PawBeans />
                  </g>
                </g>
              </g>
            ))}
          </g>
        </svg>
      </span>
    </div>
  );
}
