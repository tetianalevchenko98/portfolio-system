import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactIntro } from "@/components/sections/ContactIntro";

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
