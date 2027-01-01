import { Words } from "@/components/motion/Words";

export function ContactIntro() {
  return (
    <section id="contact-intro" className="flex flex-col gap-4">
      <h1 data-hero="title" className="font-heading text-heading lg:text-display">
        <Words text="Контакти" />
      </h1>
      <p data-hero="text" className="text-lead text-ink-muted">
        Розкажіть про проєкт або просто напишіть. Відповім протягом 24 годин у робочі дні
      </p>
    </section>
  );
}
