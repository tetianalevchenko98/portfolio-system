import { TextLink } from "@/components/TextLink";

const email = "tetiana.levchenko.work@gmail.com";

const pages = [
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tetianalevchenko/" },
  { label: "Behance", href: "https://www.behance.net/tetianalevchenko" },
  { label: "Telegram", href: "https://t.me/tetiana_levchenko1" },
];

// Поле натискання посилання: не менше 24px заввишки. TextLink не приймає className.
const hitArea = "*:inline-block *:py-2";

export function Footer() {
  return (
    // До md все в колонку, далі в рядок з переносом. «©» притиснутий праворуч.
    <footer id="footer" className="flex flex-col gap-6">
      <span aria-hidden="true" data-reveal="line" className="h-px w-full bg-line" />
      <div className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center md:gap-x-4 md:gap-y-3 lg:gap-x-6">
        <ul className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:gap-x-4 lg:gap-x-6">
          {pages.map((page) => (
            <li key={page.href} data-reveal className={hitArea}>
              <TextLink href={page.href}>{page.label}</TextLink>
            </li>
          ))}
          <li data-reveal className={hitArea}>
            <TextLink href={`mailto:${email}`}>{email}</TextLink>
          </li>
          {profiles.map((profile) => (
            <li key={profile.label} data-reveal className={hitArea}>
              <TextLink href={profile.href} target="_blank" rel="noopener noreferrer">
                {profile.label}
              </TextLink>
            </li>
          ))}
        </ul>
        <p data-reveal className="text-body text-ink-muted md:ml-auto">© 2026 Тетяна Левченко</p>
      </div>
    </footer>
  );
}
