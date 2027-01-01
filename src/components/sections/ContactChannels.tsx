"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";

const email = "tetiana.levchenko.work@gmail.com";

const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tetianalevchenko/" },
  { label: "Behance", href: "https://www.behance.net/tetianalevchenko" },
  { label: "Telegram", href: "https://t.me/tetiana_levchenko1" },
];

// Поле натискання посилання: не менше 24px заввишки. TextLink не приймає className.
const hitArea = "*:inline-block *:py-2";

export function ContactChannels() {
  const [copied, setCopied] = useState(false);

  // Через дві секунди кнопка знову пропонує скопіювати.
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Браузер не дав доступ до буфера: адресу видно текстом, її можна виділити.
    }
  }

  return (
    // До lg канали один під одним, далі в рядок.
    <section id="contact-channels" data-hero="buttons" className="flex flex-col items-start gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-8">
      <div className={hitArea}>
        <TextLink href={`mailto:${email}`}>{email}</TextLink>
      </div>
      {/* До lg кнопка на всю ширину. */}
      <div className="flex flex-col self-stretch lg:self-auto">
        <Button variant="secondary" fullWidth onClick={copyEmail}>
          {copied ? "Скопійовано" : "Скопіювати пошту"}
        </Button>
      </div>
      {/* Контейнер є на сторінці завжди, щоб скринрідер оголосив копіювання. */}
      <p role="status" className="sr-only">
        {copied ? "Скопійовано" : ""}
      </p>
      <ul className="flex flex-col items-start gap-2 lg:flex-row lg:gap-6">
        {profiles.map((profile) => (
          <li key={profile.label} className={hitArea}>
            <TextLink href={profile.href} target="_blank" rel="noopener noreferrer">
              {profile.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
