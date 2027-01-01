import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

export function Header() {
  return (
    // z-20: шапка з меню завжди вища за вміст. Без цього view-transition-name (globals.css) замикає меню
    // в шарі шапки, і фото з паралаксом чи стіл (z-10) малюються поверх нього.
    <header id="header" className="relative z-20 flex flex-col">
      <div className="flex py-6">
        <Navigation>
          <LanguageSwitcher />
        </Navigation>
      </div>
      <span aria-hidden="true" data-reveal="line" className="h-px w-full bg-line" />
    </header>
  );
}
