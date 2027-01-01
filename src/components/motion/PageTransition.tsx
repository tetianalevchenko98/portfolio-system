"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

/*
 * Crossfade між сторінками. Коли міняється адреса, React запускає View Transition браузера,
 * і той плавно переводить увесь екран зі старої сторінки в нову. Порожній елемент лише запускає перехід:
 * саму сторінку в ViewTransition не загортаємо, інакше прокручена сторінка під час переходу їхала б.
 * Стилі переходу в globals.css. Кнопки «Назад» і «Вперед» у браузері React не анімує.
 */
export function PageTransition() {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname}>
      <span aria-hidden="true" className="pointer-events-none fixed size-1" />
    </ViewTransition>
  );
}
