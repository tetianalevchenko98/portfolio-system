import type { Metadata } from "next";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactIntro } from "@/components/sections/ContactIntro";

export const metadata: Metadata = {
  title: "Контакти",
  description:
    "Пошта, LinkedIn, Behance, Telegram або форма заявки. Відповім протягом 24 годин у робочі дні.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col gap-8 lg:gap-section">
      <ContactIntro />
      <ContactChannels />
      <section id="contact-form">
        <ContactForm title="Або напишіть тут" showReplyTime={false} />
      </section>
    </main>
  );
}
