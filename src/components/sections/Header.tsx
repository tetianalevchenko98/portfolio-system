import { Button } from "@/components/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

export function Header() {
  return (
    <header id="header" className="flex flex-wrap items-center gap-4 border-b border-line py-6">
      <p className="mr-auto font-heading text-title md:flex-1">Тетяна Левченко</p>
      <Navigation />
      <div className="ml-auto flex items-center justify-end gap-3 md:ml-0 md:flex-1">
        <Button variant="secondary" href="#contacts">
          Написати
        </Button>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
