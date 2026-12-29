import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

export function Header() {
  return (
    <header id="header" className="flex border-b border-line py-6">
      <Navigation>
        <LanguageSwitcher />
      </Navigation>
    </header>
  );
}
