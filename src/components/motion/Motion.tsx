"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/*
 * Обгортка руху. Що анімувати, кажуть атрибути в серверній розмітці:
 * - data-hero="label | title | text | buttons | photo": вихід першого екрана;
 * - data-reveal, data-reveal="words | line | photo": поява при скролі;
 * - data-reveal-children: прямі діти зʼявляються при скролі (крім тих, що мають data-own чи data-reveal);
 * - data-parallax: фото трохи рухається за скролом.
 * До появи елементи ховає CSS у globals.css.
 * Зі зменшеним рухом (prefers-reduced-motion) усе лише плавно проявляється: без зсувів, розкриття, малювання й паралакса.
 * Next не видаляє попередню сторінку, а ховає її і запускає ефекти знову, коли до неї повертаються. Тому:
 * - перший екран (data-hero) виходить по черзі при кожному відкритті;
 * - показаний при скролі елемент отримує data-revealed і лишається видимим, без повтору.
 */

const hidden = ":not([data-revealed])";
const scrollTargets = `[data-reveal]${hidden}, [data-reveal-children] > :not([data-reveal], [data-own])${hidden}`;

// Коли в черзі виходу першого екрана стартує кожна частина, секунди. Разом не довше 1,5 с.
const introStart: Record<string, number> = { label: 0, title: 0.15, text: 0.5, buttons: 0.7, photo: 0.4 };

function show(element: HTMLElement, delay: number, duration: number, calm: boolean) {
  const kind = element.dataset.hero ?? element.dataset.reveal;
  const from: gsap.TweenVars = { opacity: 0 };
  const to: gsap.TweenVars = { opacity: 1, delay, duration, ease: "power3.out", clearProps: "opacity,transform" };

  if (calm) {
    // Лише прозорість. Заголовок проявляється цілим, тому слова не чіпаємо.
    gsap.fromTo(element, from, { ...to, clearProps: "opacity" });
  } else if (kind === "title" || kind === "words") {
    // Слова вже розділені на сервері компонентом Words.
    const spread = duration * 0.4;
    gsap.fromTo(
      element.querySelectorAll("[data-word]"),
      { ...from, yPercent: 80 },
      { ...to, yPercent: 0, duration: duration - spread, stagger: { amount: spread } },
    );
  } else if (kind === "line") {
    gsap.fromTo(element, { scaleX: 0, transformOrigin: "left center" }, { ...to, opacity: undefined, scaleX: 1, ease: "power2.inOut" });
  } else if (kind === "photo") {
    wipe(element, delay, duration);
  } else {
    gsap.fromTo(element, { ...from, y: 48 }, { ...to, y: 0 });
    const cover = element.dataset.reveal === "card" ? element.querySelector<HTMLElement>("img") : null;
    if (cover) wipe(cover, delay + 0.1, duration);
  }

  // Після стартового стану, щоб між CSS і GSAP не було блимання.
  element.dataset.revealed = "";
}

/** Фото розкривається згори вниз. transform не чіпаємо: ним керує паралакс. */
function wipe(element: HTMLElement, delay: number, duration: number) {
  gsap.fromTo(
    element,
    { clipPath: "inset(0% 0% 100% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", delay, duration, ease: "power2.inOut", clearProps: "clipPath" },
  );
}

function parallax(element: HTMLElement) {
  // Фото з першого екрана стартує зі свого місця, решта проходить через нього.
  const onFirstScreen = element.getBoundingClientRect().top + window.scrollY < window.innerHeight;
  gsap.fromTo(
    element,
    { y: onFirstScreen ? 0 : 16 },
    {
      y: -16,
      ease: "none",
      scrollTrigger: { trigger: element, start: "clamp(top bottom)", end: "clamp(bottom top)", scrub: true },
    },
  );
}

export function Motion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      // Обидві умови: обробник працює завжди, а зміна системного налаштування перезапускає його.
      const queries = { motion: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" };
      gsap.matchMedia().add(queries, (context) => {
        const calm = Boolean(context.conditions?.calm);
        document.documentElement.dataset.motion = "";

        root.querySelectorAll<HTMLElement>("[data-hero]").forEach((element) => {
          const kind = element.dataset.hero ?? "";
          show(element, introStart[kind] ?? 0, kind === "photo" ? 1 : 0.7, calm);
        });

        const reveal = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
          const entered = entries
            .filter((entry) => entry.isIntersecting && !(entry.target as HTMLElement).hasAttribute("data-revealed"))
            .map((entry) => entry.target as HTMLElement);
          const step = Math.min(0.12, 0.6 / entered.length);
          context.add(() => {
            entered.forEach((element, order) => {
              observer.unobserve(element);
              show(element, order * step, 0.7, calm);
            });
          });
        };

        // Елемент зʼявляється, коли його верх піднімається вище 88% висоти екрана.
        const inView = new IntersectionObserver(reveal, { rootMargin: "0px 0px -12% 0px" });
        // Те, що стоїть у самому низу сторінки, так високо не підніметься: досить, щоб його стало видно.
        // Чи воно внизу, міряємо в цю мить, а не наперед: вміст сторінки може доїхати пізніше за футер.
        const atBottom = new IntersectionObserver((entries, observer) => {
          const last = entries.filter((entry) => {
            const fromBottom = document.documentElement.scrollHeight - entry.boundingClientRect.top - window.scrollY;
            return fromBottom < window.innerHeight * 0.15;
          });
          reveal(last, observer);
        });

        root.querySelectorAll<HTMLElement>(scrollTargets).forEach((element) => {
          inView.observe(element);
          atBottom.observe(element);
        });
        if (!calm) root.querySelectorAll<HTMLElement>("[data-parallax]").forEach(parallax);

        return () => {
          inView.disconnect();
          atBottom.disconnect();
        };
      });
    },
    { scope },
  );

  // contents: обгортка не впливає на сітку й відступи сторінки.
  return (
    <div ref={scope} className="contents">
      {children}
    </div>
  );
}
