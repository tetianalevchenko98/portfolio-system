import { TidyDesk } from "@/components/motion/TidyDesk";

export function AboutDesk() {
  return (
    // z-10: предмет, який тягнуть по сторінці, лежить поверх тексту й футера.
    <section id="about-desk" data-reveal className="relative z-10">
      <TidyDesk />
    </section>
  );
}
