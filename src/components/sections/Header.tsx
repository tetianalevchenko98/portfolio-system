import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

export function Header() {
  return (
    <header id="header" className="flex flex-col">
      <div className="flex py-6">
        <Navigation>
          <LanguageSwitcher />
        </Navigation>
      </div>
      <span aria-hidden="true" data-reveal="line" className="h-px w-full bg-line" />
    </header>
  );
}
