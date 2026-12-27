import { TextLink } from "@/components/TextLink";

const email = "tetiana.levchenko.work@gmail.com";

const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tetianalevchenko/" },
  { label: "Behance", href: "https://www.behance.net/tetianalevchenko" },
  { label: "Telegram", href: "https://t.me/tetiana_levchenko1" },
];

export function Footer() {
  return (
    // До md все в колонку, далі в рядок з переносом. «©» притиснутий праворуч.
    <footer
      id="footer"
      className="flex flex-col items-start gap-4 border-t border-line pt-6 md:flex-row md:flex-wrap md:items-center md:gap-x-4 md:gap-y-3 lg:gap-x-6"
    >
      <ul className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center md:gap-x-4 md:gap-y-3 lg:gap-x-6">
        <li>
          <TextLink href={`mailto:${email}`}>{email}</TextLink>
        </li>
        {profiles.map((profile) => (
          <li key={profile.label}>
            <TextLink href={profile.href} target="_blank" rel="noopener noreferrer">
              {profile.label}
            </TextLink>
          </li>
        ))}
      </ul>
      <p className="text-body text-ink-muted md:ml-auto">© 2026 Тетяна Левченко</p>
    </footer>
  );
}
